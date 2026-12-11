import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ref, push, set } from 'firebase/database';
import { db } from "../../firebase";
import Header from './header';
import Footer from './footer';

export default function NewsHeaderSection() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const categories = [
    { name: 'Բիզնես', path: '/blog/businessss' },
    { name: 'Կենսակերպ', path: '/hy/blog/lifestyle-blogs' },
    { name: 'Ներդրումներ', path: '/blog/investment' },
  ];

  const handleBlogAction = async (label, targetPath, itemType = 'link') => {
    try {
      const actionRef = push(ref(db, 'news_blog_clicks'));
      await set(actionRef, {
        label,
        itemType,
        targetPath,
        language: i18n.language,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Realtime Database error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden">
      {/* Վերևի հատված՝ Header */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-12">
        {/* 1. Breadcrumbs (Հացի փշրանքներ) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 font-medium"
        >
          <Link
            to="/"
            onClick={() => handleBlogAction('Գլխավոր', '/', 'breadcrumb')}
            className="hover:text-purple-700 transition-colors flex items-center shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
          </Link>
          <span className="text-gray-300">›</span>
          <span className="text-gray-900 font-semibold">{t('Բլոգ')}</span>
        </nav>

        {/* 2. Մեծ Վերնագիր */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
          {t('Բլոգ')}
        </h1>

        {/* 3. Զտման կոճակներ */}
        <div className="w-full flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
          {categories.map((cat) => {
            const isActive = location.pathname === cat.path;
            return (
              <Link
                key={cat.path}
                to={cat.path}
                onClick={() => handleBlogAction(cat.name, cat.path, 'category_filter')}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs ${
                  isActive
                    ? 'bg-purple-700 text-white shadow-purple-200'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200/60'
                }`}
              >
                {t(cat.name)}
              </Link>
            );
          })}

          {/* «Արխիվ» կոճակը */}
          <Link
            to="/blog/blog-archive"
            onClick={() => handleBlogAction('Արխիվ', '/blog/blog-archive', 'archive_button')}
            className={`inline-flex items-center space-x-1.5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${
              location.pathname === '/news' || location.pathname === '/news/all'
                ? 'bg-purple-700 text-white shadow-purple-200'
                : 'bg-purple-100 hover:bg-purple-200 text-purple-900'
            }`}
          >
            <span>{t('Արխիվ')}</span>
            <span className="text-base leading-none">›</span>
          </Link>
        </div>

        {/* 4. Առաջին բլոկ՝ Monthly Recap */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 p-5 sm:p-8 bg-white rounded-3xl border border-purple-100 shadow-sm">
          {/* Ձախ կողմ՝ Տեքստային հատված */}
          <div className="flex-1 space-y-3 sm:space-y-4 w-full">
            <Link
              to="/hy/blog/lifestyle-blogs"
              onClick={() =>
                handleBlogAction('Կենսակերպ - Monthly Recap', '/hy/blog/lifestyle-blogs', 'featured_tag')
              }
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors">
                {t('Կենսակերպ')}
              </span>
            </Link>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Monthly Recap')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Monthly Recap-ն օգնում է ամփոփել ամիսը, հասկանալ ձեռքբերումները, բաց թողածները և փոքր քայլերով կատարել մեծ ու արդյունավետ փոփոխություններ:'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              05.01.2026
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] h-56 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100">
            <img
              src="https://www.evoca.am/images-cache/blogs/1/17683779856926/780x585.png"
              alt={t('Monthly Recap')}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 5. Երկրորդ բլոկ՝ EvocaINVEST և 4 փոքր քարտերը */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-6 sm:pt-12 items-start">
          {/* Մեծ ձախ քարտը */}
          <Link
            to="/blog/investment"
            onClick={() =>
              handleBlogAction(
                'EvocaINVEST. Ինչպե՞ս կատարել գործարքներ',
                '/blog/investment',
                'blog_card_large'
              )
            }
            className="lg:col-span-7 space-y-4 sm:space-y-6 group cursor-pointer block min-w-0"
          >
            <div className="w-full aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-md bg-gray-100">
              <img
                src="https://www.evoca.am/images-cache/blogs/1/17186317173483/616x462.jpg"
                alt={t('EvocaINVEST. Ինչպե՞ս կատարել գործարքներ')}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-900 inline-block rounded-xs shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm tracking-wide uppercase">
                  {t('Ներդրումներ')}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-950 tracking-tight group-hover:text-purple-700 transition-colors break-words">
                {t('EvocaINVEST. Ինչպե՞ս կատարել գործարքներ')}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed break-words">
                {t(
                  'Այս բլոգում կներկայացնենք EvocaINVEST-ն, ինչպես նաև գործարքներ կնքելու համար առաջնային անհրաժեշտ գործիքներից օգտվելու քայլերը:'
                )}
              </p>
              <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1">
                17.06.2024
              </div>
            </div>
          </Link>

          {/* Աջի 4 փոքր քարտերը */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 min-w-0">
            <Link
              to="/blog/investment"
              onClick={() =>
                handleBlogAction(
                  'Ներդրումների կարելիներն ու չի կարելիները',
                  '/blog/investment',
                  'blog_card_small'
                )
              }
              className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
            >
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17138737784517/450x295.jpg"
                  alt={t('Ներդրումների կարելիներն ու չի կարելիները')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-purple-900 rounded-xs shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs uppercase">
                    {t('Ներդրումներ')}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                  {t('Ներդրումների կարելիներն ու չի կարելիները')}
                </h4>
                <div className="text-xs text-gray-400 font-medium">23.04.2024</div>
              </div>
            </Link>

            <Link
              to="/blog/investment"
              onClick={() =>
                handleBlogAction(
                  'Փոքր քայլերով դեպի մեծ եկամուտներ',
                  '/blog/investment',
                  'blog_card_small'
                )
              }
              className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
            >
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17128187874533/450x295.jpg"
                  alt={t('Փոքր քայլերով դեպի մեծ եկամուտներ')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-purple-900 rounded-xs shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs uppercase">
                    {t('Ներդրումներ')}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                  {t('Փոքր քայլերով դեպի մեծ եկամուտներ')}
                </h4>
                <div className="text-xs text-gray-400 font-medium">11.04.2024</div>
              </div>
            </Link>

            <Link
              to="/blog/businessss"
              onClick={() =>
                handleBlogAction(
                  'Ինչպե՞ս սկսել բիզնես: Guide from A to Z',
                  '/blog/businessss',
                  'blog_card_small'
                )
              }
              className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
            >
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16691870758279/450x295.jpg"
                  alt={t('Ինչպե՞ս սկսել բիզնես: Guide from A to Z')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-purple-900 rounded-xs shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs uppercase">
                    {t('Բիզնես')}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                  {t('Ինչպե՞ս սկսել բիզնես: Guide from A to Z')}
                </h4>
                <div className="text-xs text-gray-400 font-medium">05.01.2024</div>
              </div>
            </Link>

            <Link
              to="/hy/blog/lifestyle-blogs"
              onClick={() =>
                handleBlogAction(
                  'Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր կան',
                  '/hy/blog/lifestyle-blogs',
                  'blog_card_small'
                )
              }
              className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
            >
              <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16443271105456/450x295.png"
                  alt={t('Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր կան')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-purple-900 rounded-xs shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs uppercase">
                    {t('Կենսակերպ')}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                  {t('Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր կան')}
                </h4>
                <div className="text-xs text-gray-400 font-medium">09.02.2022</div>
              </div>
            </Link>
          </div>
        </div>

        {/* 6. Երրորդ բլոկ՝ Ամանորի քո Evocaգույն երազանքը */}
        <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-6 sm:gap-8 p-5 sm:p-8 bg-white rounded-3xl border border-purple-100 shadow-sm">
          {/* Աջ կողմ՝ Տեքստային հատված */}
          <div className="flex-1 space-y-3 sm:space-y-4 w-full">
            <Link
              to="/hy/blog/lifestyle-blogs"
              onClick={() =>
                handleBlogAction(
                  'Կենսակերպ - Ամանորի քո Evocaգույն երազանքը',
                  '/hy/blog/lifestyle-blogs',
                  'featured_tag'
                )
              }
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors">
                {t('Կենսակերպ')}
              </span>
            </Link>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Ամանորի քո Evocaգույն երազանքը')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Ավելի հաճելի է նվեր նվիրե՞լ, թե՞ ստանալ: Ինչպե՞ս երազանք պահել Ամանորի գիշերը: Ո՞րն է ամենաթրենդային նվերի տարբերակը: Բոլոր պատասխանները կգտնես բլոգում:'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              21.12.2023
            </div>
          </div>

          {/* Ձախ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] h-56 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100">
            <img
              src="https://www.evoca.am/images-cache/blogs/1/1703162335976/780x585.png"
              alt={t('Ամանորի քո Evocaգույն երազանքը')}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 7. Չորրորդ բլոկ՝ 3 հատանի նորությունների շարք */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-6 sm:pt-12">
          {/* Քարտ 1 */}
          <Link
            to="/blog/lifestyle-blogs/the-best-films-of-2021"
            onClick={() =>
              handleBlogAction(
                '2021-ը դարձել է կինո պրեմիերաների մրցավազք',
                '/blog/lifestyle-blogs/the-best-films-of-2021',
                'blog_card_3col'
              )
            }
            className="flex flex-col space-y-3 sm:space-y-4 bg-white group cursor-pointer min-w-0"
          >
            <div className="w-full aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-100 shadow-xs">
              <img
                src="https://www.evoca.am/images-cache/blogs/1/16329119822114/438x328.jpg"
                alt={t('Կենսակերպ')}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-purple-900 rounded-xs shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs uppercase">
                  {t('Կենսակերպ')}
                </span>
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-snug break-words">
                {t('2021-ը դարձել է կինո պրեմիերաների մրցավազք')}
              </h3>
              <div className="text-xs text-gray-400 font-medium">01.02.2021</div>
            </div>
          </Link>

          {/* Քարտ 2 */}
          <Link
            to="/blog/lifestyle-blogs/most-series-of-2021"
            onClick={() =>
              handleBlogAction(
                '2021-ի ամենասպասված 21 սերիալները',
                '/blog/lifestyle-blogs/most-series-of-2021',
                'blog_card_3col'
              )
            }
            className="flex flex-col space-y-3 sm:space-y-4 bg-white group cursor-pointer min-w-0"
          >
            <div className="w-full aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-100 shadow-xs">
              <img
                src="https://www.evoca.am/images-cache/blogs/1/16329974590876/438x328.png"
                alt={t('Կենսակերպ')}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-purple-900 rounded-xs shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs uppercase">
                  {t('Կենսակերպ')}
                </span>
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-snug break-words">
                {t('2021-ի ամենասպասված 21 սերիալները')}
              </h3>
              <div className="text-xs text-gray-400 font-medium">18.01.2021</div>
            </div>
          </Link>

          {/* Քարտ 3 */}
          <Link
            to="/blog/lifestyle-blogs/most-professions-future"
            onClick={() =>
              handleBlogAction(
                'Ապագայի ամենապահանջված մասնագիտությունները',
                '/blog/lifestyle-blogs/most-professions-future',
                'blog_card_3col'
              )
            }
            className="flex flex-col space-y-3 sm:space-y-4 bg-white group cursor-pointer min-w-0"
          >
            <div className="w-full aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-100 shadow-xs">
              <img
                src="https://www.evoca.am/images-cache/blogs/1/16335957379/438x328.png"
                alt={t('Կենսակերպ')}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-purple-900 rounded-xs shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs uppercase">
                  {t('Կենսակերպ')}
                </span>
              </div>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-snug break-words">
                {t('Ապագայի ամենապահանջված մասնագիտությունները')}
              </h3>
              <div className="text-xs text-gray-400 font-medium">22.06.2020</div>
            </div>
          </Link>
        </div>

        {/* 8. Ներքևի մեծ բաններ և քարտ (մոբայլում մաքուր հերթականությամբ՝ չսեղմվելու համար) */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-white border border-purple-50 my-6 sm:my-8">
          {/* Background Banner Image */}
          <img
            src="https://www.evoca.am/images-cache/blogs/1/16336923273854/1440x650.png"
            alt={t('Evoca-գույնի հոգեբանական նկարագիրը')}
            className="w-full h-56 sm:h-[460px] lg:h-[600px] object-cover"
          />

          {/* Content Card: հեռախոսով ներքևում մաքուր բլոկով, մեծ էկրանին՝ overlay */}
          <div className="p-5 sm:p-8 sm:absolute sm:bottom-8 sm:left-8 lg:bottom-10 lg:left-10 max-w-full sm:max-w-md bg-white sm:rounded-3xl sm:shadow-xl space-y-3 sm:space-y-4">
            <Link
              to="/hy/blog/lifestyle-blogs"
              onClick={() =>
                handleBlogAction(
                  'Կենսակերպ - Evoca-գույնի հոգեբանական նկարագիրը',
                  '/hy/blog/lifestyle-blogs',
                  'banner_tag'
                )
              }
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-sm tracking-wide uppercase group-hover:text-purple-700 transition-colors">
                {t('Կենսակերպ')}
              </span>
            </Link>

            <Link
              to="/blog/lifestyle-blogs/pantone-ultra-violet"
              onClick={() =>
                handleBlogAction(
                  'Evoca-գույնի հոգեբանական նկարագիրը',
                  '/blog/lifestyle-blogs/pantone-ultra-violet',
                  'banner_article'
                )
              }
              className="block group"
            >
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 leading-tight group-hover:text-purple-700 transition-colors break-words">
                {t('Evoca-գույնի հոգեբանական նկարագիրը')}
              </h2>
            </Link>

            <p className="text-gray-600 text-xs sm:text-sm lg:text-base leading-relaxed break-words">
              {t('Գույնը մարքեթինգային գործիք է: Այն ազդում է մարդու հոգեբանության վրա:')}
            </p>
          </div>
        </div>
      </main>

      {/* Ներքևի հատված՝ Footer */}
      <Footer />
    </div>
  );
}