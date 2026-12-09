import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Ընթացիկ էջը (լռելյայն 2-րդ էջը՝ քանի որ 2-րդ էջի մեջ ես, նաև հասկանում է URL-ից ?page= կամ /hamar-2)
  const pathPageMatch = location.pathname.match(/hamar-(\d+)/);
  const currentPage = parseInt(
    searchParams.get('page') || (pathPageMatch ? pathPageMatch[1] : '2'),
    10
  );

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Էջերի ցանկը
  const pages = [1, 2, 3, 4, 5, 6, 7];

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
      title: 'Այո՛ւն, Jennifer Lopez-ը գալիս է Հայաստան',
      date: '28.04.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17458487928291/510x383.png',
      path: '/news/allpage3/jennifer-lopez-live-in-armenia',
    },
    {
      id: 2,
      title: 'Evocabank-ը Career City Fest 2K25-ին',
      date: '28.04.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17458431584755/510x383.png',
      path: '/news/allpage3/evocabank-career-city-fest-2k25',
    },
    {
      id: 3,
      title: 'Evocabank-ը կմասնակցի Career City Fest 2K25-ին',
      date: '21.04.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17452406787041/510x383.png',
      path: '/news/allpage3/participate-in-career-city-fest-2k25',
    },
    {
      id: 4,
      title: 'Evoca-ն՝ Project Management Awards 2024-ի գլխավոր գործընկեր',
      date: '29.10.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17302076777661/510x383.png',
      path: '/news/allpage5/evoca-general-partner',
    },
    {
      id: 5,
      title: 'Evoca-ն` զբոսաշրջության տարածաշրջանային ֆորումի գլխավոր գործընկեր',
      date: '22.10.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17296009856437/510x383.png',
      path: '/news/allpage5/tourism-regional-forum',
    },
    {
      id: 6,
      title: 'Evocabank-ը՝ DigiTec24-ում',
      date: '07.10.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17278731436243/510x383.png',
      path: '/news/allpage5/mastercard-digital-card',
    },
    {
      id: 7,
      title: 'Evoca-ն՝ The Science of Leadership կոնֆերանսի գործընկեր',
      date: '26.09.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17273335340884/510x383.png',
      path: '/news/allpage5/leadership-conference',
    },
    {
      id: 8,
      title: 'Evoca-ն միացել է TOON EXPO 2024-ին',
      date: '04.09.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17254564165798/510x383.png',
      path: '/news/allpage5/meridian-expo-centre',
    },
    {
      id: 9,
      title: 'Evoca-ն Coca-Cola Music Fest-ի գլխավոր ֆինանսական հովանավոր',
      date: '20.08.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17244237758727/510x383.png',
      path: '/news/allpage5/main-financial-sponsor',
    },
    {
      id: 10,
      title: 'Evoca-ն՝ Armenian Auto Show Expo-ի հովանավոր',
      date: '20.06.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17188908167256/510x383.png',
      path: '/news/allpage5/show-expo-sponsorship',
    },
    {
      id: 11,
      title: 'Evoca-ն newmag summer fest 2024-ի գլխավոր հովանավոր',
      date: '17.06.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17186350494303/510x383.png',
      path: '/news/allpage6/books-and-art',
    },
    {
      id: 12,
      title: 'Evocabank-ը` Textile Academy Bootcamp 2024-ի հովանավոր',
      date: '24.05.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17170738639937/510x383.png',
      path: '/news/allpage6/lab-armenia-sponsorship',
    },
    {
      id: 13,
      title: 'Հայտնի են «Ոզնի» մրցաշարի հաղթող թիմերը',
      date: '22.05.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17163731003684/510x383.jpg',
      path: '/news/allpage6/sponsorship-the-winners',
    },
    {
      id: 14,
      title: 'Evocabank-ը Career City Fest 2K24-ին',
      date: '29.04.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17143968030277/510x383.jpg',
      path: '/news/allpage6/career-city-2024',
    },
    {
      id: 15,
      title: 'Evocabank-ի մասնակցությունը Leasing Expo 2024-ին',
      date: '18.04.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17134208978084/510x383.png',
      path: '/news/allpage6/expo-2024-special-offer',
    },
    {
      id: 16,
      title: 'Women in Business of Armenia կոնֆերանս',
      date: '29.03.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17117130924409/510x383.jpg',
      path: '/news/allpage6/is-next-conference',
    },
    {
      id: 17,
      title: 'LEASING EXPO 2024 «Բոլոր սարքավորումները մեկ հարթակում»',
      date: '28.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17091034371146/510x383.jpg',
      path: '/news/allpage6/leasing-expo-2024',
    },
    {
      id: 18,
      title: 'Նախագծերի կառավարում․ գաղափարից մինչև արժեքի ստեղծում',
      date: '05.02.2024',
      image: 'https://www.evoca.am/images-cache/news/1/17071236665338/510x383.jpg',
      path: '/news/allpage6/new-book-partner',
    },
    {
      id: 19,
      title: 'SMART ԱՊԱԳԱ․ Evocabank-ը ֆինանսավորել է Farmbot նախագիծը',
      date: '26.10.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16988446521966/510x383.jpg',
      path: '/news/allpage6/farmbot-financing',
    },
    {
      id: 20,
      title: 'Evocabank-ը Եվրո 2024 ընտրական փուլի ցուցադրման հովանավոր',
      date: '06.09.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16939999833466/510x383.png',
      path: '/news/allpage7/football-sponsorship',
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

          {/* 5. Էջադրում (Pagination) — ընթացիկ էջը 2-րդ սլայդի մեջ */}
          <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 mx-auto min-w-0">
            <div className="flex items-center justify-center flex-wrap gap-1 sm:gap-2.5 text-sm font-semibold max-w-4xl mx-auto">
              {/* Նախորդ էջի սլաք */}
              <Link
                to={`/hy/lifestyle/hamar-${Math.max(currentPage - 1, 1)}`}
                aria-label="Previous page"
                className={`p-1.5 sm:p-2 rounded-full transition-colors flex items-center justify-center shrink-0 ${
                  currentPage <= 1
                    ? 'text-gray-300 pointer-events-none'
                    : 'text-purple-700 hover:text-purple-900 hover:bg-purple-50/50'
                }`}
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
              </Link>

              {/* Էջերի հղումներ */}
              {pages.map((num) => {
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
                to={`/hy/lifestyle/hamar-${Math.min(currentPage + 1, pages.length)}`}
                aria-label="Next page"
                className="p-1.5 sm:p-2 rounded-full text-purple-700 hover:text-purple-900 hover:bg-purple-50/50 transition-colors cursor-pointer flex items-center justify-center shrink-0"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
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