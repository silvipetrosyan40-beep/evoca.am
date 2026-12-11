import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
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
      title: 'Ֆիլմեր ֆինանսական աշխարհի էնտուզիաստների համար Մաս 1',
      date: '28.08.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17248413426642/510x383.png',
      path: '/blog/investment/films-about',
    },
    {
      id: 2,
      title: 'EvocaINVEST. ինչպե՞ս կատարել գործարքներ',
      date: '17.06.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17186317173483/510x383.jpg',
      path: '/blog/investment/evocainvest-tools',
    },
    {
      id: 3,
      title: 'Ինչպե՞ս կառավարել պորտֆելը։ Պորտֆելի կառավարման 3 փուլերը',
      date: '17.05.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17159356763697/510x383.jpg',
      path: '/blog/investment/stages-of',
    },
    {
      id: 4,
      title: 'Ներդրումների կարելիներն ու չի կարելիները',
      date: '23.04.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17138737784517/510x383.jpg',
      path: '/blog/investment/investment-decisions',
    },
    {
      id: 5,
      title: 'Փոքր քայլերով դեպի մեծ եկամուտներ',
      date: '11.04.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17128187874533/510x383.jpg',
      path: '/blog/investment/evoca-create',
    },
  ];

  const featuredNews = {
    category: 'Ներդրումներ',
    title: 'Ներդրումների կարելիներն ու չի կարելիները',
    summary:
      'Ներդրումներ կատարելիս՝ դժվար է կողմնորոշվել՝ որտեղի՞ց սկսել, ինչպե՞ս կայացնել որոշումներ: Այսօր կխոսենք ներդրումների կարելիների և չի կարելիների մասին:',
    date: '23.04.2024',
    image: 'https://www.evoca.am/images-cache/blogs/1/17138737784517/780x585.jpg',
    path: '/blog/investment/investment-decisions',
  };

  return (
    <div
      data-current-page={currentPage}
      className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden"
    >
      {/* Header */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 min-w-0">
        {/* 1. Breadcrumbs (Հացի փշրանքներ) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-gray-500 font-medium overflow-x-auto max-w-full pb-1 sm:pb-0"
        >
          <Link to="/" className="hover:text-purple-700 transition-colors flex items-center shrink-0">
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
          <Link to="/hy/blog" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Բլոգ')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs">
            {t('Ներդրումներ')}
          </span>
        </nav>

        {/* 2. Մեծ Վերնագիր */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
          {t('Բլոգ')}
        </h1>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-2 min-w-0">
          {/* Կոճակների ցանկը */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-w-4xl">
            {categories.map((cat) => {
              const isAllButton = cat.name === 'Բոլորը';
              const isActive =
                location.pathname === cat.path || (isAllButton && location.pathname === '/news/all');

              return (
                <Link
                  key={cat.name}
                  to={cat.path}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs shrink-0 ${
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
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-fit self-start lg:self-center min-w-0">
            <div className="p-1 text-gray-400 shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              aria-label={t('Սկսած')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 min-w-[92px] sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />

            <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

            <input
              type="text"
              placeholder={t('Մինչև')}
              aria-label={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 min-w-[92px] sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
        <div className="max-w-7xl mx-auto my-4 sm:my-6 font-sans min-w-0">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 p-5 sm:p-8 bg-white rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm min-w-0">
            {/* Ձախ կողմ՝ Տեքստային հատված */}
            <div className="flex-1 space-y-3 sm:space-y-4 min-w-0 w-full">
              <Link
                to="/blog/investment"
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors">
                  {t(featuredNews.category)}
                </span>
              </Link>

              <Link to={featuredNews.path} className="block group">
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight group-hover:text-purple-700 transition-colors break-words">
                  {t(featuredNews.title)}
                </h2>
              </Link>

              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t(featuredNews.summary)}
              </p>

              <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                {featuredNews.date}
              </div>
            </div>

            {/* Աջ կողմ՝ Նկար */}
            <Link
              to={featuredNews.path}
              className="w-full lg:w-[520px] aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 block"
            >
              <img
                src={featuredNews.image}
                alt={t(featuredNews.title)}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
        </div>

        {/* 4. Նորությունների Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 pt-4 sm:pt-6 min-w-0">
          {newsList.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="flex flex-col bg-white rounded-2xl overflow-hidden group cursor-pointer border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 min-w-0"
            >
              <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={t(item.title)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-3 sm:py-4 sm:px-2 flex flex-col flex-grow justify-between space-y-2.5 sm:space-y-3 min-w-0">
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