import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ref, push, set } from 'firebase/database';
import { db } from '../../firebase';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // URL-ից ստանում ենք ընթացիկ էջը (եթե չկա, լռելյայն 1-ին էջն է)
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Կատեգորիաների ցանկ
  const categories = [
    { name: 'Բիզնես', path: '/blog/businessss' },
    { name: 'Կենսակերպ', path: '/hy/blog/lifestyle-blogs' },
    { name: 'Ներդրումներ', path: '/blog/investment' },
  ];

  // Նկարում պատկերված նորությունների տվյալները
  const newsList = [
    {
      id: 1,
      title: 'Ամեն ինչ բանկոմատների մասին',
      date: '31.01.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/16679076091685/510x383.jpg',
      path: '/blog/business/atm',
    },
    {
      id: 2,
      title: 'Ինչպե՞ս սկսել բիզնես։ Guide from A to Z',
      date: '05.01.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/16691870758279/510x383.jpg',
      path: '/blog/business/how-to-start-a-business',
    },
    {
      id: 3,
      title: 'Ֆինանսական ճգնաժամեր',
      date: '06.07.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16329967423394/510x383.png',
      path: '/blog/business/financial-crises',
    },
    {
      id: 4,
      title: 'Հաջողակ բանակցությունների 10 պատվիրանները',
      date: '18.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16336139236001/510x383.png',
      path: '/blog/business/successful-negotiations',
    },
    {
      id: 5,
      title: '15 համաշխարհային բիզնեսներ, որոնք ծնվել են ավտոտնակներում և…',
      date: '18.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16336898810327/510x383.png',
      path: '/blog/business/businneess',
    },
    {
      id: 6,
      title: 'Բիզնես էթիկա',
      date: '16.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16339589553963/510x383.png',
      path: '/blog/business/business-ethics',
    },
  ];

  const handleTrackAction = async (label, targetPath, itemType = 'link') => {
    try {
      const actionRef = push(ref(db, 'all_news_clicks'));
      await set(actionRef, {
        label,
        itemType,
        targetPath,
        page: currentPage,
        language: i18n.language,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Realtime Database error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* 1. Breadcrumbs (Հացի փշրանքներ) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 font-medium overflow-x-auto pb-1 sm:pb-0"
        >
          <Link
            to="/"
            onClick={() => handleTrackAction('Գլխավոր', '/', 'breadcrumb')}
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
          <span className="text-gray-300 shrink-0">›</span>
          <Link
            to="/hy/blog"
            onClick={() => handleTrackAction('Բլոգ', '/hy/blog', 'breadcrumb')}
            className="hover:text-purple-700 transition-colors shrink-0"
          >
            {t('Բլոգ')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold shrink-0">{t('Բիզնես')}</span>
        </nav>

        {/* 2. Մեծ Վերնագիր */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
          {t('Բոլորը')}
        </h1>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
          {/* Կոճակների ցանկը */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-w-4xl">
            {categories.map((cat) => {
              const isAllButton = cat.name === 'Բոլորը';
              const isActive =
                location.pathname === cat.path ||
                (isAllButton && location.pathname === '/news/all');

              return (
                <Link
                  key={cat.path}
                  to={cat.path}
                  onClick={() => handleTrackAction(cat.name, cat.path, 'category_filter')}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs ${
                    isActive
                      ? 'bg-purple-700 text-white shadow-purple-200'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200/60'
                  }`}
                >
                  {t(cat.name)}
                </Link>
              );
            })}
          </div>

          {/* Ամսաթվերի ֆիլտրի բլոկ */}
          <div className="flex flex-wrap items-center gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-fit max-w-full">
            <div className="p-1.5 text-gray-400 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            <input
              type="text"
              placeholder={t('Սկսած')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                handleTrackAction(`Start Date: ${e.target.value}`, location.pathname, 'date_filter');
              }}
              className="w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />

            <span className="text-gray-400 font-medium text-xs">-</span>

            <input
              type="text"
              placeholder={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                handleTrackAction(`End Date: ${e.target.value}`, location.pathname, 'date_filter');
              }}
              className="w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
        <div className="rounded-2xl sm:rounded-3xl p-2 sm:p-6 lg:p-10 flex flex-col lg:flex-row items-center gap-6 sm:gap-10 max-w-7xl mx-auto my-4 sm:my-6 font-sans min-w-0">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 p-5 sm:p-8 bg-white rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm w-full min-w-0">
            {/* Ձախ կողմ՝ Տեքստային հատված */}
            <div className="flex-1 space-y-3 sm:space-y-4 w-full min-w-0">
              <Link
                to="/blog/businessss"
                onClick={() => handleTrackAction('Կատեգորիա՝ Բիզնես', '/blog/businessss', 'featured_category')}
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors">
                  {t('Բիզնես')}
                </span>
              </Link>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Ինչպե՞ս սկսել բիզնես: Guide from A to Z')}
              </h2>

              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Եթե ուզում եք ունենալ այն, ինչը երբեք չեք ունեցել, սկսեք անել այն, ինչը երբեք չեք արել:')}
              </p>

              <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                05.01.2024
              </div>
            </div>

            {/* Աջ կողմ՝ Նկար */}
            <div className="w-full lg:w-[520px] h-56 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100">
              <img
                src="https://www.evoca.am/images-cache/blogs/1/16691870758279/780x585.jpg"
                alt={t('Ինչպե՞ս սկսել բիզնես: Guide from A to Z')}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4. Նորությունների Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 pt-4 sm:pt-6 min-w-0">
          {newsList.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              onClick={() => handleTrackAction(item.title, item.path, 'news_grid_card')}
              className="flex flex-col bg-white rounded-2xl overflow-hidden group cursor-pointer border border-transparent hover:border-purple-100 hover:shadow-lg transition-all duration-300 min-w-0"
            >
              <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden rounded-2xl">
                <img
                  src={item.image.trim()}
                  alt={t(item.title)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="py-3.5 sm:py-4 flex flex-col flex-grow justify-between space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-950 text-sm sm:text-base leading-snug group-hover:text-purple-700 transition-colors line-clamp-3 break-words">
                  {t(item.title)}
                </h3>
                <div className="text-xs text-gray-400 font-medium">
                  {item.date}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}