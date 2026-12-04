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

  const otherNews = [
    {
      id: 1,
      title: '2024 թվականը Evocabank-ի համար նորարարությունների, համագործակցությունների և ֆինանսական աճի տարի էր։',
      date: '17.01.2025',
      image: 'https://www.evoca.am/images-cache/news/1/17908437653512/428x321.png',
      alt: 'Evocabank FIM',
      path: '/banking/usd-10-million-subordinated-deft-financing-from-finance-in-motion-to-evocabank',
    },
    {
      id: 2,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17371104329802/780x585.jpg',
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
          <span className="text-gray-900 font-semibold shrink-0">{t('Բանկային')}</span>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold break-words min-w-0">
            {t('Evocabank. 2024 թվականի ամփոփում')}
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
              {t('Evocabank. 2024 թվականի ամփոփում')}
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
          <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/17371104329802/780x585.jpg"
              alt={t('Evocabank. 2024 թվականի ամփոփում')}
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
            {t('-ը 2024-ին արձանագրեց ֆինանսական ցուցանիշների աճ՝ ավելի ամրապնդելով իր դիրքերը և ներկայանալով թվային ու նորարարական լուծումներով:')}
          </p>

          <p>
            {t('Բանկի ակտիվները 2023 թվականի համեմատ աճեցին')}{' '}
            <strong className="font-bold text-gray-900">{t('24%-ով')}</strong>
            {t('՝ հասնելով')}{' '}
            <strong className="font-bold text-gray-900">{t('552 մլրդ ՀՀ դրամի')}</strong>
            {t(': Վարկային պորտֆելն գրանցեց')}{' '}
            <strong className="font-bold text-gray-900">{t('31% աճ')}</strong>
            {t('՝ կազմելով')}{' '}
            <strong className="font-bold text-gray-900">{t('277 մլրդ դրամ')}</strong>
            {t(': Ընդհանուր պարտավորություններն աճեցին')}{' '}
            <strong className="font-bold text-gray-900">{t('24%-ով')}</strong>
            {t('՝ կազմելով')}{' '}
            <strong className="font-bold text-gray-900">{t('468 մլրդ դրամ')}</strong>
            {t(': Հաճախորդներից ներգրավված միջոցներն աճեցին')}{' '}
            <strong className="font-bold text-gray-900">{t('20%-ով')}</strong>
            {t('՝ հասնելով')}{' '}
            <strong className="font-bold text-gray-900">{t('362 մլրդ դրամի')}</strong>
            {t(', իսկ ընդհանուր կապիտալն աճեց')}{' '}
            <strong className="font-bold text-gray-900">{t('21%-ով')}</strong>
            {t('՝ կազմելով')}{' '}
            <strong className="font-bold text-gray-900">{t('84 մլրդ դրամ')}</strong>
            {t(': Բանկի զուտ շահույթը կազմեց')}{' '}
            <strong className="font-bold text-gray-900">{t('14.6 մլրդ դրամ')}</strong>
            {t('՝ նախորդ տարվա համեմատ')}{' '}
            <strong className="font-bold text-gray-900">{t('32%-ով')}</strong>{' '}
            {t('ավելի:')}
          </p>

          <p>
            {t('Տարվա ընթացքում Բանկը ներկայացրեց մի շարք նորարարական նախաձեռնություններ, ներառյալ՝')}{' '}
            <strong className="font-bold text-gray-900">{t('Mastercard Digital քարտերը')}</strong>
            {t(', ')}{' '}
            <strong className="font-bold text-gray-900">UnionPay Gold</strong>{' '}
            {t('և')}{' '}
            <strong className="font-bold text-gray-900">{t('UnionPay Business քարտերը')}</strong>
            {t(', ')}{' '}
            <strong className="font-bold text-gray-900">Idram Open QR</strong>
            {t(', ')}{' '}
            <strong className="font-bold text-gray-900">{t('UBPay-ը')}</strong>{' '}
            {t('և այլն:')}
          </p>

          <p>
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t('-ն ամրապնդեց իր միջազգային համագործակցությունները՝ ներգրավելով')}{' '}
            <strong className="font-bold text-gray-900">{t('10 մլն ԱՄՆ դոլար')}</strong>{' '}
            {t('IFC-ից,')}{' '}
            <strong className="font-bold text-gray-900">{t('12 մլն եվրո')}</strong>{' '}
            {t('EIB Global-ից,')}{' '}
            <strong className="font-bold text-gray-900">{t('10 մլն ԱՄՆ դոլար')}</strong>{' '}
            {t('OFID-ից,')}{' '}
            <strong className="font-bold text-gray-900">
              {t('10.35 մլն ԱՄՆ դոլարին համարժեք դրամ')}
            </strong>{' '}
            {t('Symbiotics Investments-ից,')}{' '}
            <strong className="font-bold text-gray-900">{t('10 մլն ԱՄՆ դոլար')}</strong>{' '}
            {t('The Black Sea Trade and Development Bank (BSTDB)-ից, և այլ գործընկերներից: Բանկը նաև կնքեց նոր համագործակցության պայմանագրեր')}{' '}
            <strong className="font-bold text-gray-900">Al Fardan Exchange</strong>
            {t('-ի,')}{' '}
            <strong className="font-bold text-gray-900">BACEE</strong>
            {t('-ի և այլ միջազգային ընկերությունների հետ:')}
          </p>

          <p>
            {t('Բանկը նաև համալրեց իր մրցանակների թիվը՝ ստանալով նորերը միջազգային հեղինակավոր ամսագրերի կողմից և ոչ միայն:')}
          </p>

          <p>
            <strong className="font-bold text-gray-900">
              {t('Global Finance հեղինակավոր ամսագիրը')}
            </strong>{' '}
            {t('8-րդ տարին անընդմեջ Evocabank-ին ճանաչել է որպես')}{' '}
            <strong className="font-bold text-gray-900">
              {t('Լավագույն թվային սպառողական բանկը Հայաստանում')}
            </strong>
            {t(': Իսկ')}{' '}
            <strong className="font-bold text-gray-900">
              {t('Global Banking & Finance Review ամսագիրը')}
            </strong>{' '}
            {t('Բանկին արդեն 4 տարի համարում է')}{' '}
            <strong className="font-bold text-gray-900">
              {t('Հայաստանի լավագույն թվային բանկ')}
            </strong>
            {t(': Evoca-ն 4 տարի անընդմեջ համարվում է')}{' '}
            <strong className="font-bold text-gray-900">
              {t('Հայաստանի լավագույն ՄՓՄՁ բանկ')}
            </strong>{' '}
            {t('ըստ Global Finance-ի:')}
          </p>

          <p>
            <strong className="font-bold text-gray-900">Global Business and Finance Magazine</strong>
            {t('-ը 2 մրցանակ է շնորհել 2024-ին՝')}{' '}
            <strong className="font-bold text-gray-900">
              {t('Հայաստանի ամենաարագ աճող և ամենանորարար թվային բանկ')}
            </strong>
            {t(':')}
          </p>

          <p>
            {t('2024-ին Բանկը ստացել է նաև')}{' '}
            <strong className="font-bold text-gray-900">{t('«Լավագույն վեբ դիզայն»')}</strong>{' '}
            {t('և')}{' '}
            <strong className="font-bold text-gray-900">
              {t('«Լավագույն բջջային նորարարական բանկային հավելված»')}
            </strong>{' '}
            {t('մրցանակները')}{' '}
            <strong className="font-bold text-gray-900">Armenia Digital Awards 2024</strong>
            {t('-ի կողմից:')}
          </p>

          <p>{t('Եվ այս ամենը Բանկի հաջողությունները փաստող մրցանակների միայն մի մասն է:')}</p>

          <p className="pt-2">
            {t('2024 թվականի ամփոփումը մանրամասն կարող եք դիտել այս')}{' '}
            <a
              href="#summary-2024"
              className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors"
            >
              {t('հղումով')}
            </a>
            {t(':')}
          </p>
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