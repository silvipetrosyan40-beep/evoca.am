import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const location = useLocation();
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();

  const pages = [1, 2, 3, 4, 5, 6];
  const pathMatch = location.pathname.match(/list-(\d+)/i);
  const rawPage = pathMatch
    ? parseInt(pathMatch[1], 10)
    : parseInt(searchParams.get('page') || '1', 10);
  const currentPage = Number.isNaN(rawPage) || rawPage < 1 ? 1 : rawPage;
  const nextPage = Math.min(currentPage + 1, pages.length);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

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

  const newsList = [
    {
      id: 1,
      title: 'V-POS տերմինալ',
      date: '12.06.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16120953971318/510x383.jpg',
      path: '/news/allpage12/vpos-terminal',
    },
    {
      id: 2,
      title: 'Evocabank-ի կապիտալը կհամալրվի 2 մլրդ. 50 մլն. ՀՀ դրամով',
      date: '29.05.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16106932022056/510x383.png',
      path: '/news/allpage12/amd-2-bin-50-min',
    },
    {
      id: 3,
      title: 'Բանկերին պետք չէ վերագրել «ֆիլմի բացասական հերոսի» դերը',
      date: '15.05.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16107181805155/510x383.png',
      path: '/news/allpage12/regarded-as-movie-villains',
    },
    {
      id: 4,
      title: 'Evocabank-ը միացել է ԵՆԲ-ի վարկային ծրագրին',
      date: '07.05.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16107208220542/510x383.png',
      path: '/news/allpage12/bank-loan-program',
    },
    {
      id: 5,
      title: 'Օրենսդրական փոփոխություն ավանդի տոկոսների հաշվարկման կարգում',
      date: '30.04.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16183887871112/510x383.png',
      path: '/news/allpage12/new-deposit-interest-accrual',
    },
    {
      id: 6,
      title: 'Evoca-ն երկարաձգել է SingleTOUCH և ապառիկի մարման ժամկետները',
      date: '14.04.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16184703522597/510x383.png',
      path: '/news/allpage12/point-of-sale-installment-loans',
    },
    {
      id: 7,
      title: 'Տեղեկանք` հիփոթեքի գծով եկամտային հարկի փոխհատուցման համար',
      date: '08.04.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16184011238938/510x383.png',
      path: '/news/allpage12/mortgage-interest',
    },
    {
      id: 8,
      title: 'Վարկերի մարման ժամկետների մասին',
      date: '16.03.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16108088469328/510x383.png',
      path: '/news/allpage12/loan-repayment-schedules',
    },
    {
      id: 9,
      title: '2019թ. ֆինանսական արդյունքների ամփոփում',
      date: '23.01.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16108142158282/510x383.png',
      path: '/news/allpage12/outcomes-of-2019',
    },
    {
      id: 10,
      title: '2019թ․ երրորդ եռամսյակի ֆինանսական արդյունքները',
      date: '15.10.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108654865257/510x383.png',
      path: '/news/allpage13/the-third-quarter-of-2019',
    },
    {
      id: 11,
      title: 'Տարեկան ժողով 2019',
      date: '31.05.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16109032298506/510x383.png',
      path: '/news/allpage13/2019-annual-meeting',
    },
    {
      id: 12,
      title: 'Կորպորատիվ սոցիալական պատասխանատվություն',
      date: '23.04.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16109039688796/510x383.png',
      path: '/news/allpage13/corporate-social-responsibility',
    },
    {
      id: 13,
      title: 'Իմ ֆինանսների ամիս-2018',
      date: '10.11.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16115052068736/510x383.png',
      path: '/news/allpage13/financial-month-2018',
    },
    {
      id: 14,
      title: 'Վերաբացվեց Բանկի «Գյումրի» մասնաճյուղը',
      date: '03.07.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119976718751/510x383.png',
      path: '/news/allpage14/gyumri-branch-re-opened',
    },
    {
      id: 15,
      title: 'Տարեկան ժողով 2018',
      date: '18.06.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119985899372/510x383.png',
      path: '/news/allpage14/annual-meeting',
    },
    {
      id: 16,
      title: '«Պարոնյան» մասնաճյուղի բացում',
      date: '18.12.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120154872134/510x383.png',
      path: '/news/allpage14/garegin-nzhdeh-branch',
    },
  ];

  return (
    <div
      data-page={currentPage}
      className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900"
    >
      {/* Header */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8 w-full min-w-0">
        {/* 1. Breadcrumbs */}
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
          <span className="text-gray-900 font-semibold break-words">{t('Բոլորը')}</span>
        </nav>

        {/* 2. Մեծ Վերնագիր */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
          {t('Բոլորը')}
        </h1>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
          {/* Կոճակների ցանկը */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full lg:max-w-4xl min-w-0">
            {categories.map((cat) => {
              const isAllButton = cat.name === 'Բոլորը';
              const isActive =
                location.pathname === cat.path ||
                (isAllButton &&
                  (location.pathname === '/news/all' ||
                    location.pathname === '/all-news'));

              return (
                <Link
                  key={cat.name}
                  to={cat.path}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs max-w-full break-words ${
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
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-auto self-start lg:self-center min-w-0">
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
              aria-label={t('Սկսած')}
              placeholder={t('Սկսած')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 min-w-0 w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />

            <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

            <input
              type="text"
              aria-label={t('Մինչև')}
              placeholder={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 min-w-0 w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 w-full max-w-7xl mx-auto my-4 sm:my-6 font-sans min-w-0">
          {/* Ձախ կողմ՝ Տեքստային հատված */}
          <div className="flex-1 space-y-3 sm:space-y-4 min-w-0 w-full">
            <Link
              to="/news/banking"
              className="flex items-center space-x-2 group w-fit no-underline"
            >
              <span className="w-3 h-3 bg-purple-700 rounded-sm inline-block shrink-0"></span>
              <span className="text-purple-700 font-bold text-xs sm:text-sm md:text-base group-hover:underline break-words">
                {t('Բանկային')}
              </span>
            </Link>

            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-purple-900 leading-tight break-words">
              {t('Evocabank-ը և IFC-ն մեկնարկում են բնապահպանական առաջին ծրագիրը')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'IFC-ն Evocabank-ին տրամադրել է 10 մլն դոլարի վարկ` Հայաստանում ՄՓՄՁ-ներին աջակցելու, աշխատատեղեր ստեղծելու և բնապահպանական ծրագրեր ֆինանսավորելու համար։'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              26.10.2026
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] max-w-full aspect-[4/3] sm:h-80 lg:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/17930164747919/780x585.png"
              alt={t('Evocabank-ը և IFC-ն մեկնարկում են բնապահպանական առաջին ծրագիրը')}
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

        {/* 5. Էջադրում (Pagination) */}
        <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 mx-auto min-w-0">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 text-xs sm:text-sm font-semibold max-w-4xl mx-auto">
            {/* Նախորդ էջի սլաք */}
            <Link
              to={`/hy/about/partners/list-${Math.max(currentPage - 1, 1)}`}
              aria-label={t('Նախորդ էջ')}
              className={`p-2 rounded-full transition-colors flex items-center justify-center shrink-0 ${
                currentPage === 1
                  ? 'text-gray-300 pointer-events-none'
                  : 'text-purple-700 hover:text-purple-900 hover:bg-purple-50/50'
              }`}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  to={`/hy/about/partners/list-${num}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer text-xs sm:text-base shrink-0 ${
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
              to={`/hy/about/partners/list-${nextPage}`}
              aria-label={t('Հաջորդ էջ')}
              className="p-2 rounded-full text-purple-700 hover:text-purple-900 hover:bg-purple-50/50 transition-colors cursor-pointer flex items-center justify-center shrink-0"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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