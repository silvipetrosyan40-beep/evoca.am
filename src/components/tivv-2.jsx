import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // 2-րդ էջի մեջ ենք և 2-րդ սլայդի մեջ
  const currentPage = parseInt(searchParams.get('page') || '2', 10);
  const currentSlide = parseInt(searchParams.get('slide') || '2', 10);

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Էջերի և սլայդների ցանկը
  const pages = [1, 2];
  const slides = [1, 2];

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
      id: 31,
      title: 'Ռուսաստանում Հայաստանի մշակույթի օրեր',
      date: '15.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120315634577/510x383.jpg',
      path: '/news/allpage14/armenian-culture-in-russia',
    },
    {
      id: 33,
      title: 'EvocaLAB',
      date: '09.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120694485726/510x383.png',
      path: '/news/allpage14/evocalab-november-2017',
    },
    {
      id: 35,
      title: 'Վերաբացվեց Բանկի Գարեգին Նժդեհ մասնաճյուղը',
      date: '09.10.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120720079643/510x383.png',
      path: '/news/allpage14/garegin-nzhdeh-branch',
    },
    {
      id: 2,
      title: 'Համատեղ սոցիալական ծրագիր COAF-ի հետ',
      date: '02.05.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16184079052961/510x383.png',
      path: '/news/allpage15/joing-social-program-with-coaf',
    },
    {
      id: 6,
      title: 'Վճարային տերմինալներ` Բանկի բոլոր մասնաճյուղերում',
      date: '26.07.2016',
      image: 'https://www.evoca.am/images-cache/news/1/16120810480612/510x383.png',
      path: '/news/allpage15/branches-of-the-bank',
    },
    {
      id: 9,
      title: 'Evocabank-ը ստացել է ISO27001:2013 միջազգային հավաստագիր',
      date: '03.09.2015',
      image: 'https://www.evoca.am/images-cache/news/1/16120819542661/510x383.png',
      path: '/news/allpage15/international-standard',
    },
    {
      id: 10,
      title: 'Հայաստանի «Լավագույն ենթապահառու բանկ»',
      date: '18.05.2011',
      image: 'https://www.evoca.am/images-cache/news/1/16120822521947/510x383.png',
      path: '/news/allpage15/bank-of-armenia-in-2011',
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
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <span className="text-gray-900 font-semibold truncate min-w-0">{t('Այլ')}</span>
        </nav>

        {/* 2. Մեծ Վերնագիր և էջի/սլայդի ցուցիչ */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 min-w-0">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
            {t('Նորություններ')}
          </h1>
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-800 bg-purple-50 border border-purple-100 px-3 py-1.5 rounded-full w-fit shrink-0">
            <span>{t('Էջ 2')}</span>
            <span className="text-purple-300">•</span>
            <span>{t('Սլայդ 2')}</span>
          </div>
        </div>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-2 min-w-0">
          {/* Կոճակների ցանկը */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-w-4xl min-w-0">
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
          <div className="flex items-center gap-1.5 sm:gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-auto max-w-full lg:self-center shrink-0">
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
              className="flex-1 min-w-0 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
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
              className="flex-1 min-w-0 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ (2-րդ սլայդ) */}
        <div
          data-page={currentPage}
          data-slide={currentSlide}
          className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-6 sm:gap-10 max-w-7xl mx-auto my-4 sm:my-6 font-sans min-w-0"
        >
          {/* Ձախ կողմ՝ Տեքստային հատված */}
          <div className="flex-1 space-y-3 sm:space-y-4 w-full min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/news/other"
                className="flex items-center space-x-2 group w-fit no-underline"
              >
                <span className="w-3 h-3 bg-gray-500 rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Այլ')}
                </span>
              </Link>
              <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full">
                {t('Սլայդ 2')}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-purple-900 leading-tight break-words">
              {t('Evocabank-ը նոր մասնաճյուղ է բացել Երևանում')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t(
                'Մալաթիա-Սեբաստիա համայնքում՝ Անդրանիկի 134/8 հասցեում, բացվեց Evocabank-ի նոր՝ «Մալաթիա» մասնաճյուղը:'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              15.06.2020
            </div>

            {/* Սլայդի փոխարկիչ (2-րդ սլայդն ակտիվ է) */}
            <div className="flex items-center gap-2 pt-2">
              {slides.map((slideNum) => {
                const isActiveSlide = slideNum === 2;
                return (
                  <Link
                    key={slideNum}
                    to={`/hy/other/tivv-2?slide=${slideNum}`}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      isActiveSlide
                        ? 'bg-purple-700 text-white shadow-xs'
                        : 'bg-gray-100 text-gray-600 hover:bg-purple-50 hover:text-purple-700'
                    }`}
                  >
                    {slideNum === 1 ? t('Սլայդ 1') : t('Սլայդ 2')}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] h-52 sm:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/16206393286192/780x585.jpg"
              alt={t('Evocabank և Norakaruyc.am համագործակցություն')}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* 4. Նորությունների Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 pt-4 sm:pt-6 min-w-0">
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

              <div className="py-3.5 sm:py-4 flex flex-col flex-grow justify-between space-y-2.5 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-950 text-sm sm:text-base leading-snug group-hover:text-purple-700 transition-colors line-clamp-3 break-words">
                  {t(item.title)}
                </h3>
                <div className="text-xs text-gray-400 font-medium">{item.date}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* 5. Էջադրում (Pagination)՝ 2-րդ էջում և 2-րդ սլայդում */}
        <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 mx-auto min-w-0">
          <div className="flex flex-col items-center gap-3 max-w-4xl mx-auto">
            <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 text-sm font-semibold">
              {/* Նախորդ էջի սլաք */}
              <Link
                to="/hy/other/tivv-1?slide=2"
                aria-label={t('Նախորդ էջ')}
                className="p-2 rounded-full text-purple-700 hover:text-purple-900 hover:bg-purple-50/50 transition-colors flex items-center justify-center shrink-0"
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

              {/* Էջերի հղումներ (2-րդ էջն ակտիվ է) */}
              {pages.map((num) => {
                const isCurrent = num === 2;
                return (
                  <Link
                    key={num}
                    to={`/hy/other/tivv-${num}?slide=2`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer text-sm sm:text-base shrink-0 ${
                      isCurrent
                        ? 'bg-purple-700 text-white font-bold shadow-xs scale-105'
                        : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                    }`}
                  >
                    {num}
                  </Link>
                );
              })}

              {/* Հաջորդ էջի սլաք */}
              <Link
                to="/hy/other/tivv-3?slide=2"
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