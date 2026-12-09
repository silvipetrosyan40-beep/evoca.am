import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();

  // URL-ից ստանում ենք ընթացիկ էջը (եթե չկա, լռելյայն 1-ին էջն է)
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Էջերի ցանկը
  const pages = [1, 2];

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
      title: 'Վճարիր օնլայն` Apple Pay-ով',
      date: '22.07.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17531989779123/510x383.png',
      path: '/news/allpage3/evocabank-vpos',
    },
    {
      id: 2,
      title: 'Ճամփորդիր ուր ուզես, վճարիր որտեղ և երբ ուզես',
      date: '03.07.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17515401570632/510x383.png',
      path: '/news/allpage3/function-of-evocatouch',
    },
    {
      id: 3,
      title: 'Նոր ինտերֆեյս՝ ավելի հարմար առցանց վճարումներ',
      date: '16.06.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17500622728518/510x383.png',
      path: '/news/allpage3/payments-with-vpos',
    },
    {
      id: 4,
      title: 'Էլեկտրոնային ստորագրության e-Sign համակարգ Evocabank-ում',
      date: '26.05.2023',
      image: 'https://www.evoca.am/images-cache/news/1/16854405293433/510x383.png',
      path: '/news/allpage7/e-sign',
    },
    {
      id: 5,
      title: 'Evoca-ն Հայաստանում մեկնարկում է Google Pay վճարումներ',
      date: '15.11.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16684929021333/510x383.png',
      path: '/news/allpage8/visa-google-pay',
    },
    {
      id: 6,
      title: 'Evoca Mobile POS՝ mPOS',
      date: '26.10.2022',
      image: 'https://www.evoca.am/images-cache/news/1/1657533997991/510x383.png',
      path: '/news/allpage8/mpos',
    },
    {
      id: 7,
      title: 'Apple Pay-ը հասանելի է Evocabank-ի հաճախորդների համար',
      date: '02.08.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16594261127317/510x383.png',
      path: '/news/allpage9/apple-pay',
    },
    {
      id: 8,
      title: 'Evoca-ն հաջողությամբ ավարտել է IFC-ի DigiLab Finance ծրագիրը',
      date: '18.05.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16528587352385/510x383.jpg',
      path: '/news/allpage9/DigiLab',
    },
    {
      id: 9,
      title: 'Audio նորություններ Evoca-ում',
      date: '09.02.2022',
      image: 'https://www.evoca.am/images-cache/news/1/16449296989543/510x383.jpg',
      path: '/news/allpage10/audio-news',
    },
    {
      id: 10,
      title: 'Evoca թվային բուկլետներ QR կոդով',
      date: '08.06.2021',
      image: 'https://www.evoca.am/images-cache/news/1/16231559412787/510x383.jpg',
      path: '/news/allpage10/QR-booklet',
    },
    {
      id: 11,
      title: 'Քո բիզնեսի լոգոն, բրենդինգն ու կայքը՝ ապառիկով',
      date: '08.12.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16183847834993/510x383.png',
      path: '/news/allpage11/logo-brand-website',
    },
    {
      id: 12,
      title: 'Evocabank 3.0',
      date: '21.09.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16103863601729/510x383.png',
      path: '/news/allpage11/dron-show-in-armenia',
    },
    {
      id: 13,
      title: 'Անհպում կանխիկացում NFC տեխնոլոգիայով',
      date: '20.09.2020',
      image: 'https://www.evoca.am/images-cache/news/1/161838218561/510x383.png',
      path: '/news/allpage11/cash-withdrawal-using-nfc',
    },
    {
      id: 14,
      title: 'EvocaBot` հայկական առաջին վճարային բանկային բոտն Evocabank-ից',
      date: '18.07.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16106122151393/510x383.png',
      path: '/news/allpage11/payment-bot-in-banking',
    },
    {
      id: 15,
      title: 'Բիոմետրիկ նույնականացում՝ EvocaTOUCH հավելվածում',
      date: '15.07.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16183854252197/510x383.png',
      path: '/news/allpage11/evocatouch-application',
    },
    {
      id: 16,
      title: 'Evocabank Online ապառիկ՝ Crossroad.com օնլայն խանութում',
      date: '07.07.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16100391636205/510x383.png',
      path: '/news/allpage11/loans-at-crossroad',
    },
    {
      id: 17,
      title: 'Ողջույն, Robin!',
      date: '25.01.2020',
      image: 'https://www.evoca.am/images-cache/news/1/16108139410022/510x383.png',
      path: '/news/allpage12/hi-robin',
    },
    {
      id: 18,
      title: 'Evocathon - Fintech Hackathon',
      date: '19.12.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16184013480217/780x585.png',
      path: '/news/allpage13/evocathon-fintech-hackathon',
    },
    {
      id: 19,
      title: 'Կարեն Եղիազարյան. Evocabank-ը թվային տրանսֆորմացիայի ակտիվ փուլում է',
      date: '12.06.2019',
      image: 'https://www.evoca.am/images-cache/news/1/16108760343289/510x383.png',
      path: '/news/allpage13/of-digital-transformation',
    },
    {
      id: 20,
      title: 'SMS-հիշեցումների համակարգ',
      date: '28.04.2016',
      image: 'https://www.evoca.am/images-cache/news/1/16120812636471/510x383.png',
      path: '/news/allpage15/sms-reminder-service',
    },
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Header */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-6 sm:space-y-8 w-full min-w-0">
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
            <div className="flex items-center flex-wrap sm:flex-nowrap gap-1.5 sm:gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-fit self-start lg:self-center min-w-0">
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
                placeholder={t('Սկսած')}
                aria-label={t('Սկսած')}
                onFocus={(e) => {
                  e.target.type = 'date';
                }}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = 'text';
                }}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="flex-1 sm:flex-none w-full sm:w-28 min-w-0 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
              />

              <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

              <input
                type="text"
                placeholder={t('Մինչև')}
                aria-label={t('Մինչև')}
                onFocus={(e) => {
                  e.target.type = 'date';
                }}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = 'text';
                }}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="flex-1 sm:flex-none w-full sm:w-28 min-w-0 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
              />
            </div>
          </div>

          {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-6 sm:gap-10 max-w-7xl mx-auto my-4 sm:my-6 font-sans overflow-hidden min-w-0">
            {/* Ձախ կողմ՝ Տեքստային հատված */}
            <div className="flex-1 space-y-3 sm:space-y-4 w-full min-w-0">
              <Link
                to="/news/innovations"
                className="flex items-center space-x-2 group w-fit no-underline"
              >
                <span className="w-3 h-3 bg-cyan-400 rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Նորարարություններ')}
                </span>
              </Link>

              <h2 className="text-xl sm:text-4xl font-extrabold text-purple-900 leading-tight break-words">
                {t('Վճարիր օնլայն` Apple Pay-ով')}
              </h2>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Այսուհետ Evocabank-ի vPOS-ով հնարավոր է կատարել օնլայն վճարումներ ոչ միայն բանկային քարտի տվյալներով, այլ նաև Apple Pay-ով՝ ընդամենը մեկ հպումով։'
                )}
              </p>

              <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                22.07.2025
              </div>
            </div>

            {/* Աջ կողմ՝ Նկար */}
            <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/17531989779123/780x585.png"
                alt={t('Վճարիր օնլայն` Apple Pay-ով')}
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
                className="flex flex-col bg-white rounded-2xl overflow-hidden group cursor-pointer border border-gray-100 hover:border-purple-100 hover:shadow-lg transition-all duration-300 min-w-0"
              >
                <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={t(item.title)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                  />
                </div>

                <div className="p-3.5 sm:py-4 sm:px-2 flex flex-col flex-grow justify-between space-y-2 sm:space-y-3 min-w-0">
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

          {/* 5. Էջադրում (Pagination)՝ իրական Link հղումներով և կենտրոնացված */}
          <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 mx-auto min-w-0">
            <div className="flex items-center justify-center flex-wrap gap-1.5 sm:space-x-3 text-sm font-semibold max-w-4xl mx-auto">
              {/* Նախորդ էջի սլաք */}
              <Link
                to={`/hy/innovations/nor-${Math.max(currentPage - 1, 1)}`}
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
                    to={`/hy/innovations/nor-${num}`}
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
                to={`/hy/innovations/nor-${currentPage + 1}`}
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
      </div>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}