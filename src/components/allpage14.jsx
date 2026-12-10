import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL-ից կամ 14-րդ էջից ստանում ենք ընթացիկ էջը (այս էջը 14-րդ էջն է)
  const rawPage = searchParams.get('page');
  const currentPage = rawPage ? parseInt(rawPage, 10) : 14;
  const activePage = Number.isNaN(currentPage) ? 14 : currentPage;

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
      title: 'Հաճախորդների սպասարկում շաբաթ օրերին',
      date: '19.10.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119831112076/510x383.png',
      path: 'service-on-saturdays',
    },
    {
      id: 2,
      title: 'Վերաբացվեց Բանկի «Կոտայք» մասնաճյուղը',
      date: '18.10.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119832563891/510x383.png',
      path: 'reopened-kotayq-branch',
    },
    {
      id: 3,
      title: 'Մեքենայի տուգանքների վճարում EvocaTOUCH հավելվածով',
      date: '15.10.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119842032661/510x383.png',
      path: 'through-evocatouch-app',
    },
    {
      id: 4,
      title: 'Ավելի քան 200 տեսակի վճարում EvocaTOUCH հավելվածով',
      date: '15.10.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119837581013/510x383.png',
      path: 'through-evocatouch-app',
    },
    {
      id: 5,
      title: 'Ակցիա «Գյումրի» մասնաճյուղում',
      date: '10.10.2018',
      image: 'https://www.evoca.am/images-cache/news/1/1611994926027/510x383.png',
      path: 'in-gyumri-branch',
    },
    {
      id: 6,
      title: 'Իվետա Մուկուչյանի մենահամերգը',
      date: '17.09.2018',
      image: 'https://www.evoca.am/images-cache/news/1/1611987211088/510x383.png',
      path: 'iveta-mukuchyan-solo-concert',
    },
    {
      id: 7,
      title: 'Տոնական բացօթյա համերգ',
      date: '11.09.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16184040636341/510x383.png',
      path: 'festive-open-air-concert',
    },
    {
      id: 8,
      title: 'SingleTOUCH և Shopping Card վարկերի հաստատման մեղմ չափանիշներ',
      date: '27.08.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119954366213/510x383.png',
      path: 'shopping-card-loans',
    },
    {
      id: 9,
      title: 'Լավագույն սպառողական թվային բանկ',
      date: '13.08.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119958005931/510x383.png',
      path: 'trek-yerevan-2019',
    },
    {
      id: 10,
      title: 'Հիփոթեքային վարկերի տոկոսադրույքների ու կանխավճարների իջեցում',
      date: '31.07.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119961222375/510x383.png',
      path: 'payments-on-mortgages',
    },
    {
      id: 11,
      title: 'Վերաբացվեց Բանկի «Գյումրի» մասնաճյուղը',
      date: '03.07.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119976718751/510x383.png',
      path: 'gyumri-branch-re-opened',
    },
    {
      id: 12,
      title: 'Տարեկան ժողով 2018',
      date: '18.06.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119985899372/510x383.png',
      path: 'annual-meeting',
    },
    {
      id: 13,
      title: 'Ավանդային ակցիայի վիճակահանություն',
      date: '18.06.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16119978726491/510x383.png',
      path: 'prize-draw-june-2018',
    },
    {
      id: 14,
      title: 'Shopping Card',
      date: '13.06.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16120072965711/510x383.png',
      path: 'shopping-card-june-2018',
    },
    {
      id: 15,
      title: 'Մենք Zangi, Viber, WhatsApp և Telegram հավելվածներում ենք',
      date: '07.06.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16120076116338/510x383.png',
      path: 'whatsapp-telegram',
    },
    {
      id: 16,
      title: 'Dalma Gift Card-երն արդեն Evocabank-ից',
      date: '05.06.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16184030850532/510x383.png',
      path: 'already-from-evocabank',
    },
    {
      id: 17,
      title: 'Evocabank-ը երկարաձգում է գարնանային ավանդային ակցիան',
      date: '30.05.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16120083522195/510x383.png',
      path: 'spring-deposit-campaign',
    },
    {
      id: 18,
      title: 'Նվիրիր ԵՐԱԶանք՝ ԵՐԱԶ Gift Card',
      date: '16.05.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16184045989897/510x383.png',
      path: 'through-yeraz-gift-card',
    },
    {
      id: 19,
      title: 'singleTOUCH նոր պայմաններով',
      date: '14.05.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16184051239742/510x383.png',
      path: 'terms-for-singletouch',
    },
    {
      id: 20,
      title: 'Տոնական բացօթյա համերգ',
      date: '10.05.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16120138355181/510x383.png',
      path: 'air-concert-festive',
    },
    {
      id: 21,
      title: 'Evocabank-ը ներկայացնում է գարնանային ավանդային ակցիա',
      date: '09.04.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16184065816086/510x383.png',
      path: 'spring-deposit-campaign',
    },
    {
      id: 22,
      title: 'Բանկային վճարումների ընդունում ՄոբիԴրամ տերմինալներով',
      date: '19.03.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16120140867018/510x383.png',
      path: 'mobidram-terminals',
    },
    {
      id: 23,
      title: 'Համագործակցության նոր համաձայնագիր',
      date: '31.01.2018',
      image: 'https://www.evoca.am/images-cache/news/1/16120143492752/510x383.png',
      path: 'cooperation-agreement',
    },
    {
      id: 24,
      title: 'Ամանորյա օրիգինալ ակցիա',
      date: '26.12.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16184063457322/510x383.png',
      path: 'new-year-campaign',
    },
    {
      id: 25,
      title: '«Պարոնյան» մասնաճյուղի բացում',
      date: '18.12.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120154872134/510x383.png',
      path: 'paronyan-branch-opening',
    },
    {
      id: 26,
      title: 'SingleTouch օնլայն վարկ',
      date: '05.12.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16184053764495/510x383.png',
      path: 'singletouch-online-loans',
    },
    {
      id: 27,
      title: 'Լավագույն սպառողական թվային բանկ',
      date: '05.12.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16184041910255/510x383.png',
      path: 'bank-december-2017',
    },
    {
      id: 28,
      title: 'Հիփոթեքային վարկերի նոր առաջարկ',
      date: '23.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120296581506/510x383.png',
      path: 'new-mortgage-loan-offer',
    },
    {
      id: 29,
      title: 'Հեքիաթային տուրը',
      date: '16.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/161203042466/510x383.png',
      path: 'fabulous-tour',
    },
    {
      id: 30,
      title: 'Online վարկեր 5 րոպեում',
      date: '15.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120340919328/510x383.png',
      path: 'loands-in-5-minutes',
    },
    {
      id: 31,
      title: 'Ռուսաստանում Հայաստանի մշակույթի օրեր',
      date: '15.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120315634577/510x383.jpg',
      path: 'armenian-culture-in-russia',
    },
    {
      id: 32,
      title: 'Տարվա միջոցառում 2017',
      date: '14.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120354624635/510x383.png',
      path: 'event-of-the-year-2017',
    },
    {
      id: 33,
      title: 'EvocaLAB',
      date: '09.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120694485726/510x383.png',
      path: 'evocalab-november-2017',
    },
    {
      id: 34,
      title: 'Վիճակահանության շահողները',
      date: '02.11.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120697439682/510x383.png',
      path: 'winners-of-the-draw',
    },
    {
      id: 35,
      title: 'Վերաբացվեց Բանկի Գարեգին Նժդեհ մասնաճյուղը',
      date: '09.10.2017',
      image: 'https://www.evoca.am/images-cache/news/1/16120720079643/510x383.png',
      path: 'garegin-nzhdeh-branch',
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

        {/* 2. Մեծ Վերնագիր և 14-րդ էջի ցուցիչ */}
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
              {t('14-րդ էջ')}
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