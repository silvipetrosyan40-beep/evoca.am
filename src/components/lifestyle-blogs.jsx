import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const categories = [
    { name: 'Բիզնես', path: '/blog/businessss' },
    { name: 'Կենսակերպ', path: '/hy/blog/lifestyle-blogs' },
    { name: 'Ներդրումներ', path: '/blog/investment' },
  ];

  const newsList = [
    {
      id: 1,
      title: 'Monthly Recap',
      date: '05.01.2026',
      image: 'https://www.evoca.am/images-cache/blogs/1/17683779856926/510x383.png',
      path: '/blog/lifestyle-blogs/monthly-recap-creation',
    },
    {
      id: 2,
      title: 'Habit Tracker',
      date: '05.01.2026',
      image: 'https://www.evoca.am/images-cache/blogs/1/17683792444137/510x383.png',
      path: '/blog/lifestyle-blogs/everything-about-habit-tracker',
    },
    {
      id: 3,
      title: 'Եվրոպայի լավագույն 5 Christmas Market-ները',
      date: '16.12.2025',
      image: 'https://www.evoca.am/images-cache/blogs/1/17658933558475/510x383.png',
      path: '/blog/lifestyle-blogs/top-5-christmas-markets-in-europe',
    },
    {
      id: 4,
      title: 'Սև ուրբաթի իրական գույնը',
      date: '24.11.2025',
      image: 'https://www.evoca.am/images-cache/blogs/1/17639790235101/510x383.png',
      path: '/blog/lifestyle-blogs/black-friday-2025-complete-guide-by-evoca',
    },
    {
      id: 5,
      title: 'Wheel of Life Balance',
      date: '01.11.2025',
      image: 'https://www.evoca.am/images-cache/blogs/1/17663897182479/510x383.png',
      path: '/blog/lifestyle-blogs/wheel-of-life-balance',
    },
    {
      id: 6,
      title: 'Evoca Calendar 2025. Երբ արվեստը հանդիպում է AI-ին',
      date: '16.05.2025',
      image: 'https://www.evoca.am/images-cache/blogs/1/17404671397799/510x383.png',
      path: '/blog/lifestyle-blogs/evoca-by-ai',
    },
    {
      id: 7,
      title: '99 խնդի՞ր, 1 լուծում՝ Evoca թվային քարտ',
      date: '28.11.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17327967150177/510x383.png',
      path: '/blog/lifestyle-blogs/with-evoca-digital-card',
    },
    {
      id: 8,
      title: 'Evoca Art',
      date: '23.10.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17296851097593/510x383.png',
      path: '/hy/blog/lifestyle-blogs/new-logos-yerevan-magazine',
    },
    {
      id: 9,
      title: 'Ուսանողական վա՞րկ, թե՞ ներդրում ապագայի համար',
      date: '22.07.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17216331113919/510x383.png',
      path: '/blog/lifestyle-blogs/facts-terms-of-bank',
    },
    {
      id: 10,
      title: 'Mann Deshi Bank – կանանց համար առաջին բանկը և բանկային դպրոցը',
      date: '07.03.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/17038544649688/510x383.png',
      path: '/blog/lifestyle-blogs/women-bank-new-blog',
    },
    {
      id: 11,
      title: 'Բոլորին հայտնի Մոնոպոլիա խաղի օրենքներն իրական կյանքում',
      date: '01.02.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/1703767719255/510x383.png',
      path: '/blog/lifestyle-blogs/mortgage-loan',
    },
    {
      id: 12,
      title: 'Ինչպե՞ս չդառնալ խարդախության զոհ',
      date: '26.01.2024',
      image: 'https://www.evoca.am/images-cache/blogs/1/1684499196192/510x383.png',
      path: '/blog/lifestyle-blogs/warning',
    },
    {
      id: 13,
      title: 'Ամանորի քո Evocaգույն երազանքը',
      date: '21.12.2023',
      image: 'https://www.evoca.am/images-cache/blogs/1/1703162335976/510x383.png',
      path: '/blog/lifestyle-blogs/card-new-year-dreams',
    },
    {
      id: 14,
      title: 'Սև Ուրբաթ, վարդագույն գնումներ',
      date: '17.11.2023',
      image: 'https://www.evoca.am/images-cache/blogs/1/17002203918441/510x383.jpg',
      path: '/blog/lifestyle-blogs/black-friday-sales',
    },
    {
      id: 15,
      title: 'Նվիրենք ամիսը մշակույթին',
      date: '05.05.2022',
      image: 'https://www.evoca.am/images-cache/blogs/1/16515644843588/510x383.png',
      path: '/blog/lifestyle-blogs/may',
    },
    {
      id: 16,
      title: 'Գումար խնայելն այնքան դժվար չէ, որքան կարծում եք',
      date: '07.03.2022',
      image: 'https://www.evoca.am/images-cache/blogs/1/16466487776012/510x383.png',
      path: '/blog/lifestyle-blogs/march',
    },
    {
      id: 17,
      title: 'Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր կան',
      date: '09.02.2022',
      image: 'https://www.evoca.am/images-cache/blogs/1/16443271105456/510x383.png',
      path: '/blog/lifestyle-blogs/february',
    },
    {
      id: 18,
      title: '2022-ի ամենասպասված 22 ֆիլմերը',
      date: '25.01.2022',
      image: 'https://www.evoca.am/images-cache/blogs/1/16430963363528/510x383.png',
      path: '/blog/lifestyle-blogs/movie-22',
    },
    {
      id: 19,
      title: 'Տարին սկսենք պլանավորելով',
      date: '01.01.2022',
      image: 'https://www.evoca.am/images-cache/blogs/1/164138504886/510x383.png',
      path: '/blog/lifestyle-blogs/new-year-planning',
    },
    {
      id: 20,
      title: '2021-ը դարձել է կինո պրեմիերաների մրցավազք',
      date: '01.02.2021',
      image: 'https://www.evoca.am/images-cache/blogs/1/16329119822114/510x383.jpg',
      path: '/blog/lifestyle-blogs/the-best-films-of-2021',
    },
    {
      id: 21,
      title: '2021-ի ամենասպասված 21 սերիալները',
      date: '18.01.2021',
      image: 'https://www.evoca.am/images-cache/blogs/1/16329974590876/510x383.png',
      path: '/blog/lifestyle-blogs/most-series-of-2021',
    },
    {
      id: 22,
      title: 'PIN կոդի և բանկային գաղտնաբառի գաղտնիության կարևորությունը',
      date: '02.07.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16329990024208/510x383.png',
      path: '/blog/lifestyle-blogs/card-pin-privacy',
    },
    {
      id: 23,
      title: 'Ինչպե՞ս արագ յուրացնել ինֆորմացիան',
      date: '26.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16330009199522/510x383.png',
      path: '/blog/lifestyle-blogs/how-to-absorb-information-faster',
    },
    {
      id: 24,
      title: 'SWOT: Վերլուծիր ինքդ քեզ',
      date: '26.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/1632999785005/510x383.png',
      path: '/blog/lifestyle-blogs/swot-analysis',
    },
    {
      id: 25,
      title: 'Վերջին տասնամյակներում կանանց դերը բիզնես աշխարհում մեծանում է',
      date: '22.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16335980806802/510x383.png',
      path: '/blog/lifestyle-blogs/woman-in-business',
    },
    {
      id: 26,
      title: 'Ապագայի ամենապահանջված մասնագիտությունները',
      date: '22.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16335957379/510x383.png',
      path: '/blog/lifestyle-blogs/most-professions-future',
    },
    {
      id: 27,
      title: 'Աշխատա՞նք ես փնտրում, սկսիր cv-ից',
      date: '18.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16336124216033/510x383.png',
      path: '/blog/lifestyle-blogs/cv',
    },
    {
      id: 28,
      title: 'Լոգոների ստեղծման պատմությունը',
      date: '18.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16339578030358/510x383.png',
      path: '/blog/lifestyle-blogs/logos',
    },
    {
      id: 29,
      title: 'Արհեստական ինտելեկտ VS մարդկային հմտություններ',
      date: '18.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/1633701982021/510x383.png',
      path: '/blog/lifestyle-blogs/artificial-intelligence',
    },
    {
      id: 30,
      title: 'Evoca-գույնի հոգեբանական նկարագիրը',
      date: '18.06.2020',
      image: 'https://www.evoca.am/images-cache/blogs/1/16336923273854/510x383.png',
      path: '/blog/lifestyle-blogs/pantone-ultra-violet',
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* 1. Breadcrumbs (Հացի փշրանքներ) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-gray-500 font-medium overflow-x-auto pb-1 sm:pb-0 min-w-0"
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
          <span className="text-gray-900 font-semibold truncate">{t('Կենսակերպ')}</span>
        </nav>

        {/* 2. Մեծ Վերնագիր */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
          {t('Բլոգ')}
        </h1>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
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
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs ${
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
          <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-50 p-1.5 sm:p-2 rounded-2xl border border-gray-200/80 w-fit max-w-full">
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
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-24 sm:w-28 min-w-0 bg-white border border-gray-200 rounded-xl px-2 sm:px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />

            <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

            <input
              type="text"
              placeholder={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-24 sm:w-28 min-w-0 bg-white border border-gray-200 rounded-xl px-2 sm:px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
        <div className="w-full my-4 sm:my-6 font-sans min-w-0">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 p-5 sm:p-8 bg-white rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm min-w-0">
            {/* Ձախ կողմ՝ Տեքստային հատված */}
            <div className="flex-1 space-y-3 sm:space-y-4 w-full min-w-0">
              <Link
                to="/hy/blog/lifestyle-blogs"
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Տարին սկսենք պլանավորելով')}
              </h2>

              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Նոր տարի, նոր սկիզբ և հնարավորություն դառնալու ավելի լավը:')}
              </p>

              <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                01.01.2022
              </div>
            </div>

            {/* Աջ կողմ՝ Նկար */}
            <div className="w-full lg:w-[520px] h-56 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100">
              <img
                src="https://www.evoca.am/images-cache/blogs/1/164138504886/780x585.png"
                alt={t('Տարին սկսենք պլանավորելով')}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4. Նորությունների Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-4 sm:pt-6 min-w-0">
          {newsList.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="flex flex-col bg-white rounded-2xl overflow-hidden group cursor-pointer border border-gray-100 hover:border-purple-200 hover:shadow-lg transition-all duration-300 min-w-0"
            >
              <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={t(item.title)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-3.5 sm:py-4 sm:px-3 flex flex-col flex-grow justify-between space-y-2.5 sm:space-y-3 min-w-0">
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