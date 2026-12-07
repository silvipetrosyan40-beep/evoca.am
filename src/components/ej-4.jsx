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

  // Նորությունների տվյալները
  const newsList = [
    {
      id: 1,
      title: 'Ամռան ամենաթեժ առաջարկը Evoca Mastercard քարտապաններին',
      date: '28.06.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17198393249017/510x383.png',
      path: '/news/allpage5/discount-by-mastercard',
    },
    {
      id: 2,
      title: 'Նոր առաջարկ Evoca քարտապանին Mastercard-ի կողմից',
      date: '14.06.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17183620725038/510x383.jpg',
      path: '/news/allpage6/glovo-kfc-cashback',
    },
    {
      id: 3,
      title: 'Արագ ու մատչելի ուղևորություններ Evoca Visa-ի և gg-ի հետ',
      date: '02.04.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17120655038002/510x383.png',
      path: '/news/allpage6/gg-new-offer',
    },
    {
      id: 4,
      title: 'МИР քարտերի սպասարկման դադարեցում',
      date: '19.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17108488972254/510x383.png',
      path: '/news/allpage6/service-termination',
    },
    {
      id: 5,
      title: 'Կանանց տոնին ընդառաջ նոր ակցիա Mastercard-ի հետ',
      date: '04.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17095305374369/510x383.png',
      path: '/news/allpage6/mastercard-cashback-new-offer',
    },
    {
      id: 16,
      title: '10-30% զեղչ Evoca քարտապաններին Գեդեոն Ռիխտերի կողմից',
      date: '19.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17083258332896/510x383.png',
      path: '/news/allpage6/richter-pharmacy-discounts',
    },
    {
      id: 7,
      title: 'Մատչելի ուղևորություններ Evoca քարտապանների համար',
      date: '13.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17078264819318/510x383.png',
      path: '/news/allpage6/visa-gg-discount',
    },
    {
      id: 8,
      title: 'Evoca Infinite քարտապան, դուք ունեք նոր, բաց թողնված առաջարկ',
      date: '26.01.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17062774608105/510x383.png',
      path: '/news/allpage6/unlimited-lounge-key',
    },
    {
      id: 9,
      title: 'Եղիր ամենաթրենդայինը՝ Evoca & Visa նոր առաջարկի շնորհիվ',
      date: '23.01.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17060165864075/510x383.jpg',
      path: '/news/allpage6/phubber-new-cooperation',
    },
    {
      id: 10,
      title: 'Նոր առաջարկներ Evoca Visa քարտապանների համար տոներին ընդառաջ',
      date: '08.12.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17020264857515/510x383.jpg',
      path: '/news/allpage6/hundred-gifts',
    },
    {
      id: 12,
      title: 'Նոր մրցույթ Mastercard քարտապանների համար',
      date: '22.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17006582017027/510x383.jpg',
      path: '/news/allpage6/mastercatd-new-competition',
    },
    {
      id: 13,
      title: 'Gold Friday Evocabank-ում',
      date: '17.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17002279384998/510x383.png',
      path: '/news/allpage6/gold-black-friday',
    },
    {
      id: 14,
      title: 'Նոր առաջարկներ Evoca Visa պրեմիում քարտապաններին',
      date: '02.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/1699363158978/510x383.png',
      path: '/news/allpage6/premium-cardholders',
    },
    {
      id: 15,
      title: 'Concierge ծառայություն Evoca Visa Infinite քարտապանների համար',
      date: '30.10.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16986493091932/510x383.jpg',
      path: '/news/allpage6/evoca-premium-cardholders',
    },
    {
      id: 16,
      title: 'ԶԵՂՉ Ria դրամական փոխանցումների համար',
      date: '29.09.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16959775884115/510x383.jpg',
      path: '/news/allpage7/evoca-ria-discount',
    },
    {
      id: 17,
      title: 'Հատուկ առաջարկ Evoca Mastercard քարտապանների համար',
      date: '08.09.2023',
      image: 'https://www.evoca.am/images-cache/news/1/1694160779169/510x383.jpg',
      path: '/news/allpage7/mastercard-sponsorship',
    },
    {
      id: 18,
      title: 'Նվերներ AKG-ում Evoca Visa քարտապանների համար',
      date: '29.08.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16933089541952/510x383.jpg',
      path: '/news/allpage7/evoca-visa-akg',
    },
    {
      id: 19,
      title: 'Առաջարկ Evoca Visa քարտապաններին Yandex Eats-ում',
      date: '15.08.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16920807934552/510x383.png',
      path: '/news/allpage7/visa-yandex-offer',
    },
    {
      id: 20,
      title: 'Ամենաշահավետ ճամփորդության առաջարկը մեր քարտապանների համար',
      date: '01.08.2023',
      image: 'https://www.evoca.am/images-cache/news/1/1690530464213/510x383.jpg',
      path: '/news/allpage7/visa-offer-flights',
    },
    {
      id: 21,
      title: 'Նոր առաջարկ Evoca Visa քարտապանների համար AlfaPharm-ից',
      date: '01.08.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16905291147807/510x383.png',
      path: '/news/allpage7/evoca-visa-new-offer',
    },
  ];

  const nextPage = Math.min(currentPage + 1, pages.length);
  const prevPage = Math.max(currentPage - 1, 1);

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

        {/* 5. Էջադրում (Pagination)՝ 3-րդ էջը ակտիվ, սլաքը տանում է 4-րդ էջ */}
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

            {/* Հաջորդ էջի սլաք (3-րդից անցնում է 4-րդ) */}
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