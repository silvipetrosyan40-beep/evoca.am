import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // URL-ից կամ 6-րդ էջից ստանում ենք ընթացիկ էջը (այս էջը 6-րդ էջն է)
  const rawPage = searchParams.get('page');
  const currentPage = rawPage ? parseInt(rawPage, 10) : 6;
  const activePage = Number.isNaN(currentPage) ? 6 : currentPage;

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Էջերի ցանկը
  const pages = [1, 2, 3, 4, 5, 6, 7, 8, 14, 15];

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
      title: 'Evoca-ն newmag summer fest 2024-ի գլխավոր հովանավոր',
      date: '17.06.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17186350494303/510x383.png',
      path: 'books-and-art',
    },
    {
      id: 2,
      title: 'Նոր առաջարկ Evoca քարտապանին Mastercard-ի կողմից',
      date: '14.06.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17183620725038/510x383.jpg',
      path: 'glovo-kfc-cashback',
    },
    {
      id: 3,
      title: 'Evocabank-ը ներգրավել է 4 մլն ԱՄՆ դոլար responsAbility-ից',
      date: '13.06.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17182807965555/510x383.png',
      path: 'million-usd-attraction',
    },
    {
      id: 4,
      title: 'Evocabank-ը` Textile Academy Bootcamp 2024-ի հովանավոր',
      date: '24.05.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17170738639937/510x383.png',
      path: 'lab-armenia-sponsorship',
    },
    {
      id: 5,
      title: 'Հայտնի են «Ոզնի» մրցաշարի հաղթող թիմերը',
      date: '22.05.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17163731003684/510x383.jpg',
      path: 'sponsorship-the-winners',
    },
    {
      id: 6,
      title: 'Evocabank-ը Career City Fest 2K24-ին',
      date: '29.04.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17143968030277/510x383.jpg',
      path: 'career-city-2024',
    },
    {
      id: 7,
      title: 'Evocabank-ի մասնակցությունը Leasing Expo 2024-ին',
      date: '18.04.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17134208978084/510x383.png',
      path: 'expo-2024-special-offer',
    },
    {
      id: 8,
      title: 'Evocabank-ը «Ոզնի» մրցաշարի գլխավոր հովանավոր',
      date: '16.04.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17132534344794/510x383.jpg',
      path: 'vozni-new-donation',
    },
    {
      id: 9,
      title: 'Արագ ու մատչելի ուղևորություններ Evoca Visa-ի և gg-ի հետ',
      date: '02.04.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17120655038002/510x383.png',
      path: 'gg-new-offer',
    },
    {
      id: 10,
      title: 'Women in Business of Armenia կոնֆերանս',
      date: '29.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17117130924409/510x383.jpg',
      path: 'is-next-conference',
    },
    {
      id: 11,
      title: 'Evocabank-ը միացել է BACEE-ին',
      date: '21.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17111163408005/510x383.png',
      path: 'bacee-new-cooperation',
    },
    {
      id: 12,
      title: 'МИР քարտերի սպասարկման դադարեցում',
      date: '19.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17108488972254/510x383.png',
      path: 'service-termination',
    },
    {
      id: 13,
      title: 'Evoca-ն՝ տնտեսագիտական օլիմպիադայի գլխավոր գործընկեր',
      date: '06.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17097279853875/510x383.png',
      path: 'economics-olympiad-donation',
    },
    {
      id: 14,
      title: 'Կանանց տոնին ընդառաջ նոր ակցիա Mastercard-ի հետ',
      date: '04.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17095305374369/510x383.png',
      path: 'mastercard-cashback-new-offer',
    },
    {
      id: 15,
      title: 'LEASING EXPO 2024 «Բոլոր սարքավորումները մեկ հարթակում»',
      date: '28.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17091034371146/510x383.jpg',
      path: 'leasing-expo-2024',
    },
    {
      id: 16,
      title: '10-30% զեղչ Evoca քարտապաններին Գեդեոն Ռիխտերի կողմից',
      date: '19.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17083258332896/510x383.png',
      path: 'richter-pharmacy-discounts',
    },
    {
      id: 17,
      title: 'Մատչելի ուղևորություններ Evoca քարտապանների համար',
      date: '13.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17078264819318/510x383.png',
      path: 'visa-gg-discount',
    },
    {
      id: 18,
      title: 'Նախագծերի կառավարում․ գաղափարից մինչև արժեքի ստեղծում',
      date: '05.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17071236665338/510x383.jpg',
      path: 'new-book-partner',
    },
    {
      id: 19,
      title: '2 նոր մրցանակ Global Business and Finance Magazine-ի կողմից',
      date: '01.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17067716894602/510x383.png',
      path: 'business-and-finance',
    },
    {
      id: 20,
      title: 'Նոր միջազգային վարկանիշ Evoca-ին Fitch Ratings-ից',
      date: '18.05.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17255457525076/510x383.png',
      path: 'fitch-ratings',
    },
    {
      id: 21,
      title: 'Evocabank & Blend համագործակցություն',
      date: '29.01.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17065349106759/510x383.png',
      path: 'blend-new-cooperation',
    },
    {
      id: 22,
      title: 'Evoca Infinite քարտապան, դուք ունեք նոր, բաց թողնված առաջարկ',
      date: '26.01.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17062774608105/510x383.png',
      path: 'unlimited-lounge-key',
    },
    {
      id: 23,
      title: 'Եղիր ամենաթրենդայինը՝ Evoca & Visa նոր առաջարկի շնորհիվ',
      date: '23.01.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17060165864075/510x383.jpg',
      path: 'phubber-new-cooperation',
    },
    {
      id: 24,
      title: '3 մլն նվիրաբերություն Սուրբ Ծննդյան համերգի համար',
      date: '14.12.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17011691026688/510x383.png',
      path: 'christmas-concert-donation',
    },
    {
      id: 25,
      title: 'Նոր առաջարկներ Evoca Visa քարտապանների համար տոներին ընդառաջ',
      date: '08.12.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17020264857515/510x383.jpg',
      path: 'hundred-gifts',
    },
    {
      id: 26,
      title: '5 մլն դրամ նվիրաբերություն Family Care հիմնադրամին',
      date: '08.12.2023',
      image: 'https://www.evoca.am/images-cache/news/1/1702014797777/510x383.png',
      path: 'care-new-donation',
    },
    {
      id: 27,
      title: 'Գաղափարի շուրջ համախմբումն ամենահզոր միջոցն է նպատակին հասնելու համար',
      date: '24.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17008349940521/510x383.jpg',
      path: 'yeghiazaryan-new-interview',
    },
    {
      id: 28,
      title: 'Evocabank-ը ներգրավել է 7 մլն ԱՄՆ դոլար responsAbility-ից',
      date: '24.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17008145898933/510x383.png',
      path: 'new-cooperation-msme',
    },
    {
      id: 29,
      title: 'Նոր մրցույթ Mastercard քարտապանների համար',
      date: '22.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17006582017027/510x383.jpg',
      path: 'mastercatd-new-competition',
    },
    {
      id: 30,
      title: '120 մլն դրամ նվիրաբերություն Fab Lab Armenia-ին',
      date: '22.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17006549253885/510x383.jpg',
      path: 'fab-lab-donation',
    },
    {
      id: 31,
      title: 'Gold Friday Evocabank-ում',
      date: '17.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17002279384998/510x383.png',
      path: 'gold-black-friday',
    },
    {
      id: 32,
      title: 'Evoca-ն ներգրավել է 2 մլն ԱՄՆ դոլարին համարժեք դրամ Symbiotics Investments-ից',
      date: '15.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/17000469131451/510x383.jpg',
      path: 'symbiotics-msme-loan',
    },
    {
      id: 33,
      title: 'Նոր առաջարկներ Evoca Visa պրեմիում քարտապաններին',
      date: '02.11.2023',
      image: 'https://www.evoca.am/images-cache/news/1/1699363158978/510x383.png',
      path: 'premium-cardholders',
    },
    {
      id: 34,
      title: 'Concierge ծառայություն Evoca Visa Infinite քարտապանների համար',
      date: '30.10.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16986493091932/510x383.jpg',
      path: 'evoca-premium-cardholders',
    },
    {
      id: 35,
      title: 'SMART ԱՊԱԳԱ․ Evocabank-ը ֆինանսավորել է Farmbot նախագիծը',
      date: '26.10.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16988446521966/510x383.jpg',
      path: 'farmbot-financing',
    },
    {
      id: 36,
      title: 'Անվճար Evoca քարտեր Արցախի մեր հայրենակիցներին',
      date: '04.10.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16964027775467/780x585.png',
      path: 'Artsakh-people',
    },
  ];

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
          <Link to="/news/all" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Բոլորը')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          
        </nav>

        {/* 2. Մեծ Վերնագիր և 6-րդ էջի ցուցիչ */}
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
            {t('Բոլորը')}
          </h1>
         
        </div>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
          {/* Կոճակների ցանկը */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-w-4xl min-w-0">
            {categories.map((cat) => {
              const isAllButton = cat.name === 'Բոլորը';
              const isActive =
                location.pathname === cat.path ||
                (isAllButton &&
                  (location.pathname === '/news/all' ||
                    location.pathname.startsWith('/news/allpage')));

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
          <div className="flex flex-wrap items-center gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-fit max-w-full self-start lg:self-center min-w-0">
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
              className="flex-1 sm:flex-none w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center min-w-0"
            />

            <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

            <input
              type="text"
              placeholder={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center min-w-0"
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

        {/* 5. Էջադրում (Pagination)՝ իրական Link հղումներով */}
        <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 min-w-0">
          <div className="flex flex-col items-center gap-3 max-w-4xl mx-auto">
            <div className="text-xs font-semibold text-purple-700">
              {t('6-րդ էջ')}
            </div>

            <div className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-3 text-sm font-semibold">
              {/* Նախորդ էջի սլաք */}
              <Link
                to={`/news/allpage${Math.max(activePage - 1, 1)}`}
                aria-label={t('Նախորդ էջ')}
                className={`p-2 rounded-full transition-colors flex items-center justify-center shrink-0 ${
                  activePage === 1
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
              {pages.map((page) => {
                const isCurrent = activePage === page;
                return (
                  <Link
                    key={page}
                    to={`/news/allpage${page}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer text-xs sm:text-base shrink-0 ${
                      isCurrent
                        ? 'bg-purple-700 text-white font-bold shadow-xs scale-105'
                        : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                    }`}
                  >
                    {page}
                  </Link>
                );
              })}

              {/* Հաջորդ էջի սլաք */}
              <Link
                to={`/news/allpage${activePage + 1}`}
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
        </div>
      </main>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}