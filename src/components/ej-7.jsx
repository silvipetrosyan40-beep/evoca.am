import React, { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Ստուգում ենք URL-ը (ej-7, page-7, allpage7 կամ ?page=7), իսկ եթե չկա՝ լռելյայն 7-րդ էջն է
  const getPageFromUrl = () => {
    const pathMatch = location.pathname.match(/(?:ej-|page-|allpage)(\d+)/i);
    const queryPage = parseInt(searchParams.get('page') || '', 10);
    return pathMatch ? parseInt(pathMatch[1], 10) : queryPage || 7;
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
      title: 'Լավ նորություն Visa քարտապանների համար',
      date: '30.04.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16107249354288/510x383.png',
      path: '/news/allpage12/for-visa-cardholders',
    },
    {
      id: 2,
      title: 'Անվճար առաքում',
      date: '22.04.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16107736885036/510x383.png',
      path: '/news/allpage12/free-delivery',
    },
    {
      id: 3,
      title: 'Վարկավորում՝ Կառավարության կողմից հաստատված ծրագրերով',
      date: '01.04.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16107793587393/510x383.png',
      path: '/news/allpage12/sponsored-programs',
    },
    {
      id: 4,
      title: 'Evoca-ն առաջարկում է Էներգաարդյունավետ վարկեր ՓՄՁ-ների համար',
      date: '04.03.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16108103981411/510x383.png',
      path: '/news/allpage12/efficient-loans-for-sme',
    },
    {
      id: 5,
      title: 'Evocabank-ը կրկնապատկում է քո ավանդի տոկոսադրույքը',
      date: '03.03.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16183885519209/510x383.png',
      path: '/news/allpage12/doubling-your-interest-rate',
    },
    {
      id: 6,
      title: 'Ավանդի ավելի լավ պայմաններ Evocabank-ում',
      date: '20.02.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16108124660559/510x383.png',
      path: '/news/allpage12/deposit-terms',
    },
    {
      id: 7,
      title: 'Վճարային քարտեր աշխատակիցների համար',
      date: '18.02.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16108128753862/510x383.png',
      path: '/news/allpage12/cards-for-employees',
    },
    {
      id: 8,
      title: 'Evocabank-ը նվազեցրել է հիփոթեքային վարկերի տոկոսադրույքները',
      date: '05.12.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108176342917/510x383.png',
      path: '/news/allpage13/rates-on-mortgage-loans',
    },
    {
      id: 9,
      title: 'Successful Launch of Visa Infinite',
      date: '30.11.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108181972897/510x383.png',
      path: '/news/allpage13/launch-of-visa-infinite',
    },
    {
      id: 10,
      title: 'SingleTOUCH օնլայն վարկ՝ արդեն 5,000,000 դրամի չափո',
      date: '23.11.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16184014028892/510x383.png',
      path: '/news/allpage13/up-to-amd-5.000.000',
    },
    {
      id: 11,
      title: 'Առաջին անգամ Հայաստանում` «Online Ապառիկ» Evocabank-ից',
      date: '09.08.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108724627548/510x383.png',
      path: '/news/allpage13/shopping-with-evocabank',
    },
    {
      id: 12,
      title: 'Visa Infinite՝ ինֆլուենսերներին',
      date: '17.07.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108732314551/510x383.png',
      path: '/news/allpage13/visa-infinite-for-influencers',
    },
    {
      id: 13,
      title: '2019թ․ առաջին կիսամյակի ֆինանսական արդյունքները',
      date: '16.07.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108733730534/510x383.png',
      path: '/news/allpage13/the-first-half-of-2019',
    },
    {
      id: 14,
      title: 'Dinebook հավելվածը EvocaTOUCH հավելվածում',
      date: '12.07.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16184023327713/510x383.png',
      path: '/news/allpage13/dinebook-in-evocatouch',
    },
    {
      id: 15,
      title: 'Evocabank-ը ներկայացրեց Visa Infinite քարտը',
      date: '26.06.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108758455903/510x383.png',
      path: '/news/allpage13/visa-infinite-cardd',
    },
    {
      id: 16,
      title: 'Ավանդ բարձր տոկոսադրույքով և նվերներ',
      date: '01.05.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16109035000048/510x383.png',
      path: '/news/allpage13/high-interest-rate-plus-gifts',
    },
    {
      id: 17,
      title: 'Հիփոթեք 7.5% կանխավճարով և առանց լրացուցիչ գույքի գրավադրման',
      date: '10.04.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16109738526683/510x383.png',
      path: '/news/allpage13/additional-property-pledging',
    },
    {
      id: 18,
      title: 'Նոր online վարկ Retail Group Armenia-ի հետ',
      date: '18.12.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16114717910167/510x383.png',
      path: '/news/allpage13/retail-group-armenia',
    },
    {
      id: 19,
      title: 'Հատուկ առաջարկ Visa քարտապաններին',
      date: '12.12.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16114719431159/510x383.png',
      path: '/news/allpage13/visa-cardholders',
    },
    {
      id: 20,
      title: 'ՓՄՁ վարկեր՝ online հայտով',
      date: '15.11.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16114721453873/510x383.png',
      path: '/news/allpage13/online-for-sme-loans',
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

        {/* 5. Էջադրում (Pagination)՝ 7-րդ էջը ակտիվ */}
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

            {/* Հաջորդ էջի սլաք (գնում է 8-րդ էջ) */}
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