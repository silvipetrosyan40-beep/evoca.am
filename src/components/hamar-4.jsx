import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Ընթացիկ էջը (լռելյայն 4-րդ էջը՝ քանի որ 4-րդ էջի մեջ ես, նաև հասկանում է URL-ից ?page= կամ /hamar-4)
  const pathPageMatch = location.pathname.match(/hamar-(\d+)/);
  const currentPage = parseInt(
    searchParams.get('page') || (pathPageMatch ? pathPageMatch[1] : '4'),
    10
  );

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Էջերի ցանկը (2-րդ սլայդի տիրույթը՝ 2-ից 7)
  const paginationPages = [1,2, 3, 4, 5, 6, 7];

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
      title: '5,000 դրամ նվեր Evoca-ից',
      date: '15.11.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16685075309806/510x383.png',
      path: '/news/allpage8/visa-google-pay-cashback',
    },
    {
      id: 2,
      title: 'Գնիր կինոյի մեկ տոմս, ստացիր երկրորդը նվեր',
      date: '28.10.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16669679279883/510x383.jpg',
      path: '/news/allpage8/mastercard-applepay',
    },
    {
      id: 3,
      title: 'Evoca, Visa, Apple Pay և նվերներ',
      date: '11.10.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16654973686671/510x383.jpg',
      path: '/news/allpage8/visa-apple-pay',
    },
    {
      id: 4,
      title: 'Evoca, Visa x FIFA World Cup',
      date: '04.10.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16649730720599/510x383.jpg',
      path: '/news/allpage8/visa-fifa',
    },
    {
      id: 5,
      title: 'Հատուկ առաջարկ Evoca Visa քարտապանների համար',
      date: '08.09.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16639150948522/510x383.jpg',
      path: '/news/allpage9/visa-offers',
    },
    {
      id: 6,
      title: 'Հատուկ առաջարկ Դիլիջանում Visa պրեմիում քարտապանների համար',
      date: '06.09.2022',
      image: 'https://www.evoca.am/images-cache/news/1/1664263496412/510x383.jpg',
      path: '/news/allpage9/visa-dilijan',
    },
    {
      id: 7,
      title: 'Հատուկ առաջարկ Mastercard-ից',
      date: '16.08.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16608963243705/510x383.jpg',
      path: '/news/allpage9/mastercard-batumi',
    },
    {
      id: 8,
      title: 'Մեծ հնարավորություններ ձեր բիզնեսի համար Visa-ի հետ',
      date: '12.08.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16603126347212/510x383.jpg',
      path: '/news/allpage9/visa-business-promo',
    },
    {
      id: 9,
      title: 'Հաճելի ճամփորդություն Visa քարտերով',
      date: '27.07.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16589302340345/510x383.jpg',
      path: '/news/allpage9/visa-travel',
    },
    {
      id: 10,
      title: 'Evocabank-ը Coca-Cola Music Fest-ի ֆինանսական գործընկեր',
      date: '21.07.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16584156515382/510x383.jpg',
      path: '/news/allpage9/coca-cola-event',
    },
    {
      id: 11,
      title: 'Newmag Summer Fest Երազ այգում',
      date: '20.07.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16582170530236/510x383.png',
      path: '/news/allpage9/neww',
    },
    {
      id: 12,
      title: '10% զեղչ Yandex Taxi-ում Evoca Mastercard քարտապանների համար',
      date: '12.07.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16576103373008/510x383.png',
      path: '/news/allpage9/yandextaxi-mastercard',
    },
    {
      id: 13,
      title: 'Evocabank-ը Newmag Summer Fest-ի գլխավոր հովանավոր',
      date: '11.07.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16575374078522/510x383.jpg',
      path: '/news/allpage9/newmag-fest',
    },
    {
      id: 14,
      title: 'Զեղչեր Visa պրեմիում քարտապանների համար',
      date: '04.07.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16569426889573/510x383.jpg',
      path: '/news/allpage9/visa-22',
    },
    {
      id: 16,
      title: 'Visa-ի հետ արագ է և շահավետ',
      date: '16.06.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16553768592281/510x383.jpg',
      path: '/news/allpage9/visa-online-cashback',
    },
    {
      id: 18,
      title: 'Silicon Mountains Tech Summit Armenia 2022',
      date: '14.06.2022',
      image: 'https://www.evoca.am/images-cache/news/1/1655206072929/510x383.jpg',
      path: '/news/allpage9/silicon-mountains',
    },
    {
      id: 17,
      title: 'Մինչև 12% զեղչ Qatar Airways-ում',
      date: '05.05.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16517443863347/510x383.png',
      path: '/news/allpage9/qatar-mastercard',
    },
    {
      id: 18,
      title: '1,500 դրամ cashback Glovo-ում',
      date: '02.05.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16514777696197/510x383.png',
      path: '/news/allpage9/visa-glovoo',
    },
    {
      id: 19,
      title: 'Հատուկ առաջարկ Mastercard քարտապանների համար',
      date: '12.01.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16419837810663/510x383.jpg',
      path: '/news/allpage10/mastercard-iherb',
    },
    {
      id: 20,
      title: 'Հատուկ զեղչեր Yandex Taxi-ում Mastercard քարտապանների համար',
      date: '12.01.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16419778586068/510x383.png',
      path: '/news/allpage10/mastercard-yandex-go',
    },
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Header */}
        <Header />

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
              {t('Կենսակերպ')}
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
                    className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs whitespace-nowrap ${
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
            <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-fit self-start lg:self-center min-w-0">
              <div className="p-1 sm:p-1.5 text-gray-400 shrink-0">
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
                className="flex-1 min-w-0 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 sm:px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
              />

              <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

              <input
                type="text"
                placeholder={t('Մինչև')}
                onFocus={(e) => (e.target.type = 'date')}
                onBlur={(e) => !e.target.value && (e.target.type = 'text')}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="flex-1 min-w-0 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 sm:px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
              />
            </div>
          </div>

          {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ (Featured Hero) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-6 sm:gap-10 max-w-7xl mx-auto my-4 sm:my-6 font-sans overflow-hidden min-w-0">
            {/* Ձախ կողմ՝ Տեքստային հատված */}
            <div className="flex-1 space-y-3 sm:space-y-4 min-w-0 w-full">
              <Link
                to="/news/lifestyle"
                className="flex items-center space-x-2 group w-fit no-underline"
              >
                <span className="w-3 h-3 bg-lime-400 rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-purple-900 leading-tight break-words">
                {t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
              </h2>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Հոկտեմբերի 7-ին Երևանում անցկացվեց FinComm Armenia 2026 կոնֆերանսը` նվիրված banks.am-ի 20-ամյակին, որի գլխավոր գործընկերն էր Evocabank-ը։'
                )}
              </p>

              <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                08.10.2026
              </div>
            </div>

            {/* Աջ կողմ՝ Նկար */}
            <div className="w-full lg:w-[520px] aspect-[4/3] lg:aspect-auto lg:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/17915391966329/780x585.png"
                alt={t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          {/* 4. Նորությունների Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-2 sm:pt-6 min-w-0">
            {newsList.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="flex flex-col bg-white rounded-2xl overflow-hidden group cursor-pointer border border-gray-100 sm:border-transparent hover:border-purple-100 hover:shadow-lg transition-all duration-300 min-w-0"
              >
                <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={t(item.title)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                  />
                </div>

                <div className="p-3 sm:px-1 sm:py-4 flex flex-col flex-grow justify-between space-y-2.5 sm:space-y-3 min-w-0">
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

          {/* 5. Էջադրում (Pagination) — 4-րդ էջում և 2-րդ սլայդի մեջ (2–7) */}
          <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 mx-auto min-w-0">
            <div className="flex flex-col items-center gap-2 max-w-4xl mx-auto">
              <div className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-3 text-sm font-semibold">
                {/* Նախորդ էջի սլաք */}
                <Link
                  to={`/hy/lifestyle/hamar-${Math.max(currentPage - 1, 1)}`}
                  aria-label="Previous page"
                  className="p-1.5 sm:p-2 rounded-full text-purple-700 hover:text-purple-900 hover:bg-purple-50/50 transition-colors cursor-pointer flex items-center justify-center shrink-0"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                </Link>

                {/* 2-րդ սլայդի էջերի հղումներ (2 - 7) */}
                {paginationPages.map((num) => {
                  const isCurrent = currentPage === num;
                  return (
                    <Link
                      key={num}
                      to={`/hy/lifestyle/hamar-${num}`}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer text-xs sm:text-base shrink-0 ${
                        isCurrent
                          ? 'bg-purple-700 text-white font-bold shadow-xs scale-105 ring-2 ring-purple-200'
                          : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                      }`}
                    >
                      {num}
                    </Link>
                  );
                })}

                {/* Հաջորդ էջի սլաք */}
                <Link
                  to={`/hy/lifestyle/hamar-${Math.min(currentPage + 1, 7)}`}
                  aria-label="Next page"
                  className="p-1.5 sm:p-2 rounded-full text-purple-700 hover:text-purple-900 hover:bg-purple-50/50 transition-colors cursor-pointer flex items-center justify-center shrink-0"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

             
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}