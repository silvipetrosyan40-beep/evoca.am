import React, { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Ստուգում ենք URL-ը (ej-3, page-3, allpage3 կամ ?page=3), իսկ եթե չկա՝ լռելյայն 3-րդ էջն է
  const getPageFromUrl = () => {
    const pathMatch = location.pathname.match(/(?:ej-|page-|allpage)(\d+)/i);
    const queryPage = parseInt(searchParams.get('page') || '', 10);
    return pathMatch ? parseInt(pathMatch[1], 10) : queryPage || 3;
  };

  const [currentPage, setCurrentPage] = useState(getPageFromUrl);

  useEffect(() => {
    setCurrentPage(getPageFromUrl());
  }, [location.pathname, searchParams]);

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Էջերի ցանկը
  const pages = [1, 2, 3, 4, 5, 6, 7, 8];

  // Կատեգորիաների ցանկ
  const categories = [
    { name: 'Բոլորը', path: '/news' },
    { name: 'Գլխավոր', path: '/news/general' },
    { name: 'Բանկային', path: '/news/banking' },
    { name: 'Հարցազրույցներ', path: '/news/interviews' },
    { name: 'Պրոդուկտներ', path: '/news/products' },
    { name: 'Նորարարություններ', path: '/news/innovations' },
    { name: 'Կենսակերպ', path: '/news/lifestyle' },
    { name: 'Մրցանակներ', path: '/news/awards' },
    { name: 'CSR', path: '/news/csr' },
    { name: 'Այլ', path: '/news/other' },
  ];

  // Նկարում պատկերված նորությունների տվյալները
  const newsList = [
    {
      id: 1,
      title: 'Անսահմանափակ Lounge Key մուտք՝ նոր պայմաններով',
      date: '07.02.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17389374853499/510x383.png',
      path: '/news/allpage4/terms-and-conditions',
    },
    {
      id: 2,
      title: 'Նոր զեղչեր Evoca Mastercard քարտապանների համար',
      date: '07.02.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17389114240578/510x383.png',
      path: '/news/allpage4/mastercard-cardholders',
    },
    {
      id: 3,
      title: 'ՎՃարիր Evoca Visa քարտով և ստացիր 30% cashback buy.am-ում',
      date: '05.02.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17387624327634/510x383.jpg',
      path: 'card-get-cashback',
    },
    {
      id: 4,
      title: 'Ընդամենը Evoca Mastercard և 10% զեղչ iSpace խանութներում',
      date: '24.12.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17350261083272/510x383.png',
      path: '/news/allpage4/stores-get-discounts',
    },
    {
      id: 5,
      title: 'Շաաատ ամանորյա առաջարկներ Evoca Visa քարտապաններին',
      date: '23.12.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17352073225371/510x383.png',
      path: '/news/allpage4/visa-cardholders',
    },
    {
      id: 6,
      title: 'Ամանորյա առաջարկ Evoca Visa քարտապաններին',
      date: '18.12.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17345194462142/510x383.png',
      path: '/news/allpage4/cashback-new-offer',
    },
    {
      id: 7,
      title: 'Նվերներ շահելու հնարավորություն Evoca քարտապանների համար',
      date: '11.12.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17346144644078/510x383.png',
      path: '/news/allpage4/get-chance-to-win-gifts',
    },
    {
      id: 8,
      title: 'Black Friday-ի հատուկ առաջարկ Evoca Mastercard քարտապաններին',
      date: '27.11.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17327830533928/510x383.png',
      path: '/news/allpage4/cards-black-friday',
    },
    {
      id: 9,
      title: 'MoneyTun՝ նոր արագ դրամական փոխանցումների համակարգ Evoca-ում',
      date: '06.11.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17308934051939/510x383.png',
      path: '/news/allpage4/system-usa-armenia',
    },
    {
      id: 11,
      title: 'Evoca-ն միացել է UBPay արագ դրամական փոխանցումների համակարգին',
      date: '01.11.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17304683213703/510x383.jpg',
      path: '/news/allpage4/money-transfer-system',
    },
    {
      id: 12,
      title: 'Հիփոթեքային վարկ՝ ավելի ցածր տոկոսադրույքով',
      date: '24.10.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17297753797877/510x383.png',
      path: '/news/allpage5/loan-special-offer',
    },
    {
      id: 13,
      title: 'Վճարիր Evoca Mastercard-ով և ստացիր 30% զեղչ Glovo-ում',
      date: '14.10.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17289080193428/510x383.png',
      path: '/news/allpage5/discount-for-cardholders',
    },
    {
      id: 14,
      title: 'Առաջարկ Evoca Visa բոլոր քարտապաններին',
      date: '11.10.2024',
      image: 'https://www.evoca.am/images-cache/news/1/1728652233604/510x383.png',
      path: '/news/allpage5/buy-am-cashback',
    },
    {
      id: 15,
      title: 'Ավտովարկ՝ սկսած 9․9%-ից',
      date: '01.10.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17278577580017/510x383.png',
      path: '/news/allpage5/evoca-and-auto-gallery',
    },
    {
      id: 16,
      title: 'Փոփոխություններ Evoca Visa Infinite քարտապանների համար',
      date: '27.09.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17274358864927/510x383.png',
      path: '/news/allpage5/visa-infinite-cardholders',
    },
    {
      id: 17,
      title: 'UnionPay քարտեր` Evocabank-ից',
      date: '30.08.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17246741766038/510x383.png',
      path: '/news/allpage5/gold-and-business',
    },
    {
      id: 18,
      title: 'Վճարիր Evoca Mastercard-ով Glovo-ում և ստացիր 50% cashback',
      date: '28.08.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17250200104029/510x383.png',
      path: '/news/allpage5/new-offer-cashback',
    },
    {
      id: 19,
      title: 'Ամենամեծ ակցիան Evoca Visa քարտապանների համար',
      date: '26.08.2024',
      image: 'https://www.evoca.am/images-cache/news/1/1724744341029/510x383.png',
      path: '/news/allpage5/evoca-cardholders',
    },
    {
      id: 20,
      title: 'Նոր առաջարկներ Evoca Visa քարտապաններին',
      date: '26.07.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17219998278406/510x383.jpg',
      path: '/news/allpage5/cinema-star-armenia',
    },
    {
      id: 21,
      title: 'Նոր օվերդրաֆտ՝ EvocaHOME"',
      date: '03.07.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17199852468863/510x383.png',
      path: '/news/allpage5/product-evocahome',
    },
  ];

  const prevPage = Math.max(currentPage - 1, 1);
  const nextPage = Math.min(currentPage + 1, pages.length);

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Header */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8 w-full min-w-0">
        {/* 1. Breadcrumbs (Հացի փշրանքներ) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
        >
          <Link
            to="/"
            aria-label={t('Գլխավոր')}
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
          <Link to="/news" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Նորություններ')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold break-words min-w-0">
            {t('Պրոդուկտներ')}
          </span>
        </nav>

        {/* 2. Մեծ Վերնագիր */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
          {t('Նորություններ')}
        </h1>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
          {/* Կոճակների ցանկը */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-w-4xl min-w-0">
            {categories.map((cat) => {
              const isAllButton = cat.name === 'Բոլորը';
              const isActive =
                location.pathname === cat.path ||
                (isAllButton && location.pathname === '/news/all');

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
          <div className="flex flex-wrap items-center gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-fit max-w-full min-w-0">
            <div className="p-1.5 text-gray-400 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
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
              className="flex-1 sm:flex-none w-28 sm:w-32 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center min-w-0"
            />

            <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

            <input
              type="text"
              placeholder={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none w-28 sm:w-32 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center min-w-0"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-6 sm:gap-10 max-w-7xl mx-auto my-4 sm:my-6 font-sans min-w-0">
          {/* Ձախ կողմ՝ Տեքստային հատված */}
          <div className="flex-1 space-y-3 sm:space-y-4 w-full min-w-0">
            <Link
              to="/news/products"
              className="inline-flex items-center space-x-2 group w-fit no-underline"
            >
              <span className="w-3 h-3 bg-pink-500 rounded-sm inline-block shrink-0"></span>
              <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                {t('Պրոդուկտներ')}
              </span>
            </Link>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-purple-900 leading-tight break-words">
              {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Սեպտեմբերի 25-27-ը մասնակցիր լայնամասշտաբ Armenian Auto Show 2026-ին և օգտվիր Evocabank-ի կողմից առաջարկվող ավտովարկի հատուկ պայմաններից։'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              22.09.2026
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/17902383376936/780x585.png"
              alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* 4. Նորությունների Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-4 sm:pt-6 min-w-0">
          {newsList.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="flex flex-col bg-white rounded-2xl overflow-hidden group cursor-pointer border border-transparent hover:border-purple-100 hover:shadow-lg transition-all duration-300 min-w-0"
            >
              <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={t(item.title)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                />
              </div>

              <div className="py-3 sm:py-4 flex flex-col flex-grow justify-between space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-950 text-sm sm:text-base leading-snug group-hover:text-purple-700 transition-colors line-clamp-3 break-words">
                  {t(item.title)}
                </h3>
                <div className="text-xs text-gray-400 font-medium">{item.date}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* 5. Էջադրում (Pagination)՝ իրական Link հղումներով և կենտրոնացված */}
        <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 mx-auto min-w-0">
          <div className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-3 text-sm font-semibold max-w-4xl mx-auto">
            {/* Նախորդ էջի սլաք */}
            <Link
              to={`/hy/press/ej-${prevPage}`}
              onClick={() => setCurrentPage(prevPage)}
              aria-label={t('Նախորդ էջ')}
              className={`p-2 rounded-full transition-colors flex items-center justify-center shrink-0 ${
                currentPage === 1
                  ? 'text-gray-300 pointer-events-none'
                  : 'text-purple-700 hover:text-purple-900 hover:bg-purple-50/50'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
            </Link>

            {/* Էջերի հղումներ */}
            {pages.map((num) => {
              const isCurrent = currentPage === num;
              return (
                <Link
                  key={num}
                  to={`/hy/press/ej-${num}`}
                  onClick={() => setCurrentPage(num)}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer text-sm sm:text-base shrink-0 ${
                    isCurrent
                      ? 'bg-purple-700 text-white font-bold shadow-xs scale-105'
                      : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                  }`}
                >
                  {num}
                </Link>
              );
            })}

            {/* Հաջորդ էջի սլաք (գնում է 4-րդ էջ) */}
            <Link
              to={`/hy/press/ej-${nextPage}`}
              onClick={() => setCurrentPage(nextPage)}
              aria-label={t('Հաջորդ էջ')}
              className="p-2 rounded-full text-purple-700 hover:text-purple-900 hover:bg-purple-50/50 transition-colors cursor-pointer flex items-center justify-center shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}