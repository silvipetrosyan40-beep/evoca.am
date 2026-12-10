import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // URL-ից ստանում ենք ընթացիկ էջը (եթե չկա, լռելյայն 1-ին էջն է)
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Էջերի ցանկը
  const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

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
      title: 'Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր',
      date: '08.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17915391966329/510x383.png',
      path: '/life-style/evocabank_as_the_partner_of_fincomm_2026',
    },
    {
      id: 2,
      title: 'Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր',
      date: '06.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17913736819959/510x383.jpg',
      path: '/life-style/evocabank-as-the-general-partner-of-armenia-uk-business-forum',
    },
    {
      id: 3,
      title: 'Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր',
      date: '06.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17912685600228/510x383.png',
      path: '/life-style/evocabank-as-the-financial-partner-of-trf-2026',
    },
    {
      id: 4,
      title: 'Evocabank-ը ներգրավել է $10 մլն ստորադաս փոխառություն FIM-ից',
      date: '05.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17908437653512/510x383.png',
      path: '/banking/usd-10-million-subordinated-deft-financing-from-finance-in-motion-to-evocabank',
    },
    {
      id: 5,
      title: 'Evocabank. Ամենանորարար թվային բանկը Հայաստանում 2026',
      date: '02.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17909253326841/510x383.png',
      path: '/prizes/the-most-innovative-digital-bank-2026-by-global-business-and-finance-magazine',
    },
    {
      id: 6,
      title: 'Evocabank-ը՝ AUA-ի 35-ամյակի միջոցառման հովանավոր',
      date: '28.09.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17906855928227/510x383.png',
      path: '/life-style/evocabank-as-a-legacy-partner-of-aua-35th-anniversary-event',
    },
    {
      id: 7,
      title: 'Evocabank-ը ներկայացրեց ArCa-UnionPay համատեղ քարտը',
      date: '27.09.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17901528701371/510x383.png',
      path: '/products/evocabank-introduced-the-arca-unionpay-co-badged-card',
    },
    {
      id: 8,
      title: 'Evoca-ն մասնակցում է Armenian Auto Show 2026-ին',
      date: '22.09.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17902383376936/510x383.png',
      path: '/products/evocabank-participates-in-autoshow-2026',
    },
    {
      id: 9,
      title: 'Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից',
      date: '21.09.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17901523859882/510x383.png',
      path: '/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback',
    },
    {
      id: 10,
      title: 'Դիլիջա՜ն, մենք գալիս ենք',
      date: '11.09.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17891134831451/510x383.png',
      path: '/dilijan-we-are-coming',
    },
    {
      id: 11,
      title: 'Evocabank-ը՝ Retro Fest-ի ֆինանսական գործընկեր',
      date: '03.09.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17884237814941/510x383.png',
      path: '/news/evocabank-retro-fest-partner',
    },
    {
      id: 12,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/510x383.png',
      path: '/news/block-transactions',
    },
    {
      id: 13,
      title: 'Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով',
      date: '21.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17873217684586/510x383.png',
      path: '/news/back-to-school-cashback',
    },
    {
      id: 14,
      title: 'Ba3 վարկանիշ Moody’s-ից Evocabank-ին',
      date: '18.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/510x383.png',
      path: '/news/moodys-rating',
    },
    {
      id: 15,
      title: 'Հայաստանում գործարկվեց Firebird AI-ի «ԱԲ գործարանը»',
      date: '11.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17864472573391/510x383.png',
      path: '/news/firebird-ai',
    },
    {
      id: 16,
      title: 'Evocabank-ը և Green Rock-ը մեկնարկեցին Բանկի նոր գլխամասի նախագիծը',
      date: '30.07.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17854167235525/510x383.png',
      path: '/news/green-rock-headquarters',
    },
    {
      id: 17,
      title: 'Evocabank՝ Լավագույն Բանկը Հայաստանում 2026',
      date: '30.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17847187625556/510x383.png',
      path: '/prizes/best-bank-in-armenia-2026-by-international-investor-magazine',
    },
    {
      id: 18,
      title: 'Կարեն Եղիազարյանի նոր հարցազրույցը Banks.am-ին',
      date: '22.07.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17845396816254/510x383.png',
      path: '/interviews/evocabank-ai-interview-banks-am-Karen-Yeghiazaryan',
    },
    {
      id: 19,
      title: 'Evoca-ի ղեկավարները հաջողությամբ ավարտեցին Generative AI դասընթացը',
      date: '17.07.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17842875742396/510x383.png',
      path: '/banking/the-executives-have-completed-mit-course',
    },
    {
      id: 20,
      title: 'Evoca-ն՝ EuroBasket Մ16 մրցաշարի պաշտոնական հովանավոր',
      date: '09.07.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17835973514805/510x383.png',
      path: '/evocabank-is-the-official-sponsor-of-the-fiba-eurobasket',
    },
    {
      id: 21,
      title: 'Evocabank-ը՝ PREPA Run 2026-ի գլխավոր հովանավոր',
      date: '25.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17823731739564/510x383.png',
      path: '/evocabank-is-the-main-sponsor-of-the-prepa-run',
    },
    {
      id: 22,
      title: 'Evocabank-ը՝ Newmag Summerfest 2026-ի գլխավոր հովանավոր',
      date: '24.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17823755903426/510x383.png',
      path: '/life-style/evocabank-is-the-main-partner-of-the-newmag-summerfast-2026',
    },
    {
      id: 23,
      title: 'Evocabank-ը և Norakaruyc.am-ը համագործակցության հուշագիր են ստորագրել',
      date: '22.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/1782137837549/510x383.jpg',
      path: '/main/evoca-norakaruyc-signing',
    },
    {
      id: 24,
      title: 'Evocabank-ը՝ AMX AWARDS 2026-ի մրցանակակիր',
      date: '16.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17815943976247/510x383.png',
      path: '/news/amx-awards',
    },
    {
      id: 25,
      title: 'Evocabank-ն ու Wilco-ն ներկայացնում են բացառիկ համատեղ քարտ',
      date: '15.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17815163976713/510x383.png',
      path: '/news/wilco-card',
    },
    {
      id: 26,
      title: 'Evocabank-ը նոր գույներ է տալիս մեր քաղաքին',
      date: '12.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17812556342544/510x383.png',
      path: '/life-style/memorandum-of-cooperation-street-arts-by-evoca',
    },
    {
      id: 27,
      title: 'ՊԱՐԶԱԲԱՆՈՒՄ',
      date: '05.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17806626445767/510x383.jpg',
      path: '/banking/clarification-about-evocabank-on-hetq-am',
    },
    {
      id: 28,
      title: 'Վճարիր Evoca Mastercard-ով Adidas Armenia-ում և ստացիր 10% զեղչ',
      date: '03.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17804748057663/780x585.png',
      path: '/news/adidas-discount',
    },
    {
      id: 29,
      title: 'Վազգեն Գևորկյանն արժանացել է Անանիա Շիրակացու մեդալի',
      date: '29.05.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17800482277397/510x383.png',
      path: '/banking/vazgen-gevorkyan-awarded-anania-shirakatsi-medal',
    },
    {
      id: 30,
      title: 'Վճարիր Evoca Visa քարտով և ստացիր առավելություններ Globbing-ում',
      date: '14.05.2026',
      image: 'https://www.evoca.am/images-cache/news/1/1778751542792/510x383.png',
      path: '/news/globbing-advantages',
    },
    {
      id: 31,
      title: '«Գյումրի» մասնաճյուղն արդեն գործում է նոր հասցեով',
      date: '12.05.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17785839458922/510x383.png',
      path: '/banking/gyumri-branch-now-operating-at-a-new-address',
    },
    {
      id: 32,
      title: 'Evocabank. Lավագույն ՓՄՁ բանկը Հայաստանում՝ երկրորդ տարին անընդմեջ',
      date: '08.05.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17784860353078/510x383.png',
      path: '/prizes/new-award-best-sme-bank-by-digital-banker-2026',
    },
    {
      id: 33,
      title: 'Evocabank-ը և Proparco-AFD-ն ստորագրել են 20 միլիոն եվրոյի վարկային համաձայնագիր',
      date: '06.05.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17780463751358/510x383.png',
      path: '/banking/evocabank-and-proparco-have-signed-a-credit-agreement',
    },
    {
      id: 34,
      title: 'Վճարիր Evoca Mastercard-ով Glovo-ում և ստացիր 10,000 դրամ',
      date: '30.04.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17791803423671/510x383.png',
      path: '/products/new-offer-pay-with-evoca-mastercard-on-glovo-get-amd-10000',
    },
    {
      id: 35,
      title: 'Evocabank-ը մասնակցում է CCF 2026-ին',
      date: '17.04.2026',
      image: 'https://www.evoca.am/images-cache/news/1/1776423301974/510x383.png',
      path: '/life-style/evocabank-participates-in-career-city-fest-2026',
    },
    {
      id: 36,
      title: 'Կարեն Եղիազարյանը` IMF և WBG Spring Meetings 2026-ին',
      date: '13.04.2026',
      image: 'https://www.evoca.am/images-cache/news/1/1776162446379/510x383.png',
      path: '/banking/Karen-Yeghiazaryan-participates-in-the-Spring-Meetings-2026',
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
          <span className="text-gray-900 font-semibold break-words min-w-0">
            {t('Բոլորը')}
          </span>
        </nav>

        {/* 2. Մեծ Վերնագիր */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words">
          {t('Բոլորը')}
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

        {/* 5. Էջադրում (Pagination)՝ իրական Link հղումներով և կենտրոնացված */}
        <div className="w-full pt-8 sm:pt-10 pb-4 border-t border-gray-100 mt-8 sm:mt-12 mx-auto min-w-0">
          <div className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-3 text-sm font-semibold max-w-4xl mx-auto">
            {/* Նախորդ էջի սլաք */}
            <Link
              to={`/news/allpage${Math.max(currentPage - 1, 1)}`}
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
            {pages.map((page) => {
              const isCurrent = currentPage === page;
              return (
                <Link
                  key={page}
                  to={`/news/allpage${page}`}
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
              to={`/news/allpage${currentPage + 1}`}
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