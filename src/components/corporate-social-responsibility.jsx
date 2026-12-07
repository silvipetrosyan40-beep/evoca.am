import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();

  // URL-ից ստանում ենք ընթացիկ էջը (եթե չկա, լռելյայն 1-ին էջն է)
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Նորությունների տվյալները
  const newsList = [];

  const priorityAreas = [
    { id: 1, text: 'Նորագույն տեխնոլոգիաների զարգացում, նորարար նախաձեռնություններ, startup-եր,' },
    { id: 2, text: 'Երիտասարդության կրթական, գիտական և մշակութային նախաձեռնություններ,' },
    { id: 3, text: 'Հասարակական կարևոր նշանակություն ունեցող նախաձեռնություններ,' },
    {
      id: 4,
      text: 'Հասարակության առավել խոցելի խմբեր, մասնավորապես՝ ծնողազուրկ կամ հատուկ խնամքի տակ գտնվող երեխաներ:',
    },
  ];

  const csrInitiatives = [
    {
      id: 1,
      text: 'Ֆինանսական աջակցություն է ցուցաբերել Փարիզի Աստվածամոր տաճարի վերակառուցմանը՝ 5,000 եվրո,',
    },
    { id: 2, text: 'Աջակցել է Յուրի Սահակյանի «Պոետներ» գրքի հրապարակմանը՝ 500,000 ՀՀ դրամ,' },
    { id: 3, text: 'Աջակցել է Գյումրիի «Երեխաների տուն» մանկատանը՝ 3,400,000 ՀՀ դրամ,' },
    { id: 4, text: 'Աջակցել է «SOS Գյումրի» նախաձեռնությանը՝ 200,000 ՀՀ դրամ,' },
    {
      id: 5,
      text: 'Կազմակերպել է մրցույթ հայկական արծաթագործությունը խթանելու նպատակով և տրամադրել դրամական մրցանակներ՝ 500,000 ՀՀ դրամ,',
    },
    {
      id: 6,
      text: 'Կազմակերպել է մրցույթ Հայոց այբուբենի թեմայով և տրամադրել դրամական մրցանակներ՝ 500,000 ՀՀ դրամ,',
    },
    {
      id: 7,
      text: 'Ֆինանսավորել է Քանաքեռի Սուրբ Աստվածածին եկեղեցու Մկրտության Ավազանի կառուցման աշխատանքները՝ 600,000 ՀՀ դրամ,',
    },
    {
      id: 8,
      text: 'Աջակցել է «Հայաստանի մանուկներ հիմնադրամ»-ին (COAF) Սավուշի մարզի Կոփի համայնքի բժշկական ամբուլատորիայի 2 հիվանդասենյակների վերանորոգման աշխատանքներ իրականացման նպատակով՝ 540,000 ՀՀ դրամ,',
    },
    {
      id: 9,
      text: "Իրականացրել է ծառատունկ՝ Կոտայքի մարզի Ալինք գյուղի Պողոտս-Պետրոս եկեղեցու հարակից տարածքում' Armenian Tree Project-ի հետ համատեղ՝ 500,000 ՀՀ դրամ,",
    },
    {
      id: 10,
      text: 'Աջակցել է «Հայաստանի մանուկներ հիմնադրամ»-ին (COAF) Սավուշի Արճիս և Շիրակի Սառնաղբյուր համայնքների դպրոցների տարածքում բացօթյա մարզահրապարակներ հիմնելու նպատակով՝ 510,000 ՀՀ դրամ,',
    },
    {
      id: 11,
      text: 'Կազմակերպել է մրցույթ Կիլիկիա առագաստանավի պահպանության համար և մրցույթի 12 հաղթողներին էքսկուրսիա տարել Կիլիկիա առագաստանավով՝ 435,000 ՀՀ դրամ,',
    },
    {
      id: 12,
      text: 'Ֆինանսավորել է Մատենադարանին՝ «Մատյան գիտության և հավատոյ Դավիթ քահանայի» թղթյա ձեռագրի վերականգնման աշխատանքների իրականացման համար՝ 600,000 ՀՀ դրամ,',
    },
    { id: 13, text: 'Աջակցել է «Զարգացման ծրագրերի հայկական կենտրոն»-ին՝ 200,000 ՀՀ դրամ,' },
    { id: 14, text: 'Աջակցել է Արցախի երեխաներին՝ 800,000 ՀՀ դրամ,' },
    { id: 15, text: 'Աջակցել է Հայ առաքելական եկեղեցուն՝ 500,000 ՀՀ դրամ,' },
    { id: 16, text: 'Նվիրաբերել է «Սիթի Օֆ Սմայլ» բարեգործական հիմնադրամին՝ 1,500,000 ՀՀ դրամ,' },
    {
      id: 17,
      text: 'Աջակցել է Հայաստանի բանկերի և ֆինանսավարկային կազմակերպությունների ճյուղային արհմիությանը՝ 30,000 ՀՀ դրամ,',
    },
    { id: 18, text: 'Աջակցել է ԼՂՀ-ին՝ 584,000 ՀՀ դրամ,' },
    { id: 19, text: 'Աջակցել է Բանկերի ճյուղային արհմիությանը՝ 30,000 ՀՀ դրամ,' },
    { id: 20, text: 'Աջակցել է «Փյունիկ» համահայկական հիմնադրամին՝ 5,500,000 ՀՀ դրամ,' },
    { id: 21, text: 'Ֆինանսավորել է «Ոսկե ծիրան» Երևանի միջազգային կինոփառատոնին՝ 1,000,000 ՀՀ դրամ,' },
    { id: 22, text: 'Աջակցել է Օլիմպիականներին՝ 370,000 ՀՀ դրամ,' },
    { id: 23, text: 'Օգնել է մանկատան երեխաներին՝ 200,000 ՀՀ դրամ,' },
    { id: 24, text: 'Օգնել է սիրիահայ երեխաներին՝ 875,000 ՀՀ դրամ,' },
    { id: 25, text: 'Ֆինանսավորել է «ՀՀ գյուղի և գյուղատնտեսության աջակցության հիմնադրամ»-ին՝ 200,000 ՀՀ դրամ,' },
    { id: 26, text: 'Աջակցել է Երևան քաղաքի բարեկարգման աշխատանքների նպատակով «Երևան» հիմնադրամին՝ 4,000,000 ՀՀ դրամ,' },
    { id: 27, text: 'Նվիրաբերել է «Այբ» կրթական հիմնադրամին՝ 5,530,000 ՀՀ դրամ,' },
    { id: 28, text: 'Ֆինանսավորել է «Համահայկական խաղերի համաշխարհային հիմնադրամ»-ին՝ 370,000 ՀՀ դրամ,' },
    { id: 29, text: 'Աջակցել է «Էրեբունի-Երևան» հիմնադրամին՝ 2,250,000 ՀՀ դրամ,' },
    { id: 30, text: 'Աջակցել է «Հայաստան» համահայկական հիմնադրամին՝ 350,000 ՀՀ դրամ,' },
    { id: 31, text: 'Օգնել է «Կանաչաչեն» բարեգործական հիմնադրամին՝ 250,000 ՀՀ դրամ,' },
    { id: 32, text: 'Աջակցել է մանուկներին՝ երեխաների պաշտպանության օրվա կապակցությամբ՝ 300,000 ՀՀ դրամ,' },
    { id: 33, text: 'Նվիրաբերել է «Այբ» կրթական հիմնադրամին՝ 2,445,480 ՀՀ դրամ,' },
    { id: 34, text: 'Աջակցել է «Հայաստան» համահայկական հիմնադրամին՝ 900,000 ՀՀ դրամ,' },
    { id: 35, text: 'Աջակցել է «Տիգրան Մեծ» հրատարակչությանը՝ 370,000 ՀՀ դրամ,' },
    { id: 36, text: 'Ֆինանսավորել է «Արմավիր-Դար 21» բարեգործական հիմնադրամին՝ 1,900,000 ՀՀ դրամ,' },
    { id: 37, text: 'Օգնել է «Վահան» բարեգործական հիմնադրամին՝ 100,000 ՀՀ դրամ:' },
  ];

  const otherNews = [
    {
      id: 1,
      title: 'Evocabank-ը ներգրավել է $10 մլն ստորադաս փոխառություն FIM-ից',
      date: '05.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17908437653512/428x321.png',
      alt: 'Evocabank FIM',
      path: '/banking/usd-10-million-subordinated-deft-financing-from-finance-in-motion-to-evocabank',
    },
    {
      id: 2,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/428x321.png',
      alt: 'Գործարքների արգելափակում',
      path: '/news/block-transactions',
    },
    {
      id: 3,
      title: 'Ba3 վարկանիշ Moody’s-ից Evocabank-ին',
      date: '18.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/428x321.png',
      alt: "Moody's rating",
      path: '/news/moodys-rating',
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
          <Link to="/news/banking" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Բանկային')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold break-words min-w-0">
            {t('Կորպորատիվ սոցիալական պատասխանատվություն')}
          </span>
        </nav>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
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
              to="/news/banking"
              className="inline-flex items-center space-x-2 group w-fit no-underline"
            >
              <span className="w-3 h-3 bg-purple-700 rounded-sm inline-block shrink-0"></span>
              <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                {t('Բանկային')}
              </span>
            </Link>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-purple-900 leading-tight break-words">
              {t('Կորպորատիվ սոցիալական պատասխանատվություն')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Յուրաքանչյուր ընկերություն իր գործունեության ընթացքում ազդեցությունն է թողնում հասարակության և շրջակա միջավայրի վրա:'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              23.04.2019
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/16109039688796/780x585.png"
              alt={t('Կորպորատիվ սոցիալական պատասխանատվություն')}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* 4. Նորությունների Grid */}
        {newsList.length > 0 && (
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
        )}

        {/* Հիմնական հոդված */}
        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0 break-words">
          <p>
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t(
              '-ը շարունակաբար աջակցություն է ցուցաբերում հանրության տարբեր խմբերին և հասարակական նախաձեռնություններին հետևյալ ոլորտներում՝'
            )}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2">
            {priorityAreas.map((area) => (
              <li key={area.id}>{t(area.text)}</li>
            ))}
          </ul>

          <p className="pt-2">
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t('-ն իր կորպորատիվ սոցիալական պատասխանատվության շրջանակներում՝')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-3">
            {csrInitiatives.map((initiative) => (
              <li key={initiative.id}>{t(initiative.text)}</li>
            ))}
          </ul>
        </article>

        {/* Այլ նորություններ բաժին */}
        <div className="mt-10 sm:mt-16 pt-8 sm:pt-10 border-t border-gray-200 min-w-0">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
            {t('Այլ նորություններ')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {otherNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-purple-100 flex flex-col justify-between group cursor-pointer hover:shadow-md transition-shadow no-underline min-w-0"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-gray-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={t(item.alt)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-5 min-w-0">
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-2 group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                      {t(item.title)}
                    </h4>
                  </div>
                </div>
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-gray-400 font-medium">
                  {item.date}
                </div>
              </Link>
            ))}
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