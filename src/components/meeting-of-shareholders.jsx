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
            {t('Evocabank-ն ամփոփել է 2023թ. տարեկան արդյունքները')}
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
              {t('Evocabank-ն ամփոփել է 2023թ. տարեկան արդյունքները')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t('Կայացավ Evocabank-ի բաժնետերերի տարեկան ընդհանուր ժողովը։')}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              01.07.2024
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/17198345573851/780x585.png"
              alt={t('Evocabank-ն ամփոփել է 2023թ. տարեկան արդյունքները')}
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
            {t('Հունիսի 28-ին կայացավ')}{' '}
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t(
              '-ի բաժնետերերի տարեկան ընդհանուր ժողովը, որին մասնակցեցին Բանկի բաժնետերերը, Բանկի խորհուրդը և հրավիրված անձինք:'
            )}
          </p>

          <p>
            {t('Բանկի Վարչության նախագահ Կարեն Եղիազարյանը նշեց, որ')}{' '}
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t(
              '-ը 2023-ին հետամուտ է եղել իր ռազմավարական խնդիրների իրագործմանը և տարին ամփոփել է բարձր ֆինանսական ցուցանիշներով:'
            )}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('2023թ.-ի արդյունքներով՝')}
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2">
            <li>
              {t('Բանկի')}{' '}
              <strong className="font-bold text-gray-900">{t('ընդհանուր ակտիվները')}</strong>{' '}
              {t('կազմել են 446 մլրդ ՀՀ դրամ՝ նախորդ տարվա համեմատ աճելով 28%-ով, ինչը')}{' '}
              <strong className="font-bold text-gray-900">{t('3 անգամ')}</strong>{' '}
              {t('բարձր է բանկային համակարգի աճի տեմպից:')}
            </li>
            <li>
              <strong className="font-bold text-gray-900">
                {t('Ընդհանուր պարտավորությունները')}
              </strong>{' '}
              {t('կազմել են 376 մլրդ ՀՀ դրամ՝ տարեսկզբի համեմատ աճելով 31%-ով, ինչը')}{' '}
              <strong className="font-bold text-gray-900">{t('5 անգամ')}</strong>{' '}
              {t('բարձր է համակարգի աճի տեմպից:')}
            </li>
            <li>
              {t('Բանկի')}{' '}
              <strong className="font-bold text-gray-900">
                {t('հաճախորդներից ներգրավված միջոցները')}
              </strong>{' '}
              {t('կազմել են 302 մլրդ ՀՀ դրամ՝ աճելով 26%-ով, ինչը')}{' '}
              <strong className="font-bold text-gray-900">{t('7 անգամ')}</strong>{' '}
              {t('բարձր է համակարգի աճի տեմպից:')}
            </li>
            <li>
              <strong className="font-bold text-gray-900">{t('Վարկային պորտֆելը')}</strong>{' '}
              {t('կազմել է 212 մլրդ ՀՀ դրամ՝ նախորդ տարվա համեմատ աճելով 31%-ով, ինչը')}{' '}
              <strong className="font-bold text-gray-900">{t('5 անգամ')}</strong>{' '}
              {t('բարձր է համակարգի աճի տեմպից:')}
            </li>
            <li>
              {t('2023թ. ընթացքում 14%-ով աճել է նաև Բանկի')}{' '}
              <strong className="font-bold text-gray-900">{t('ընդհանուր կապիտալը')}</strong>
              {t('՝ կազմելով 69 մլրդ ՀՀ դրամ:')}
            </li>
            <li>
              {t('2023թ. արդյունքներով')}{' '}
              <strong className="text-purple-700 font-bold">Evocabank</strong>
              {t('-ն ապահովել է 11 մլրդ ՀՀ դրամի')}{' '}
              <strong className="font-bold text-gray-900">{t('զուտ շահույթ')}</strong>:
            </li>
          </ul>

          <p>
            {t(
              'Ընդհանուր ակտիվների և ընդհանուր պարտավորությունների մեծությամբ Բանկը 2 կետով բարելավել է իր մրցակցային դիրքերը համակարգում, իսկ Վարկային պորտֆելի և հաճախորդներից ներգրավված միջոցների մեծությամբ՝ 1 դիրքով:'
            )}
          </p>

          <p>
            {t('2023թ. արդյունքներով')}{' '}
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t(
              '-ը հանդիսացել է ընդհանուր ակտիվների, ընդհանուր պարտավորությունների, վարկային պորտֆելի և զուտ շահույթի մեծությամբ 8-րդ բանկը Հայաստանում, իսկ հաճախորդներից ներգրավված միջոցների և ընդհանուր կապիտալի մեծությամբ՝ 7-րդը:'
            )}
          </p>

          <p>
            {t(
              '2023թ. ընթացքում Բանկն արձանագրել է բազմաթիվ հաջողություններ՝ ներդրել է նոր պրոդուկտներ, ձեռք է բերել նոր միջազգային հեղինակավոր գործընկերներ և նոր ռազմավարական համագործակցություններ, այդ թվում՝'
            )}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2">
            <li>
              {t(
                'Բանկը ներգրավել է ևս 7 մլն ԱՄՆ դոլար շվեյցարական responsAbility-ից՝ ՄՓՄՁ-ների զարգացման համար:'
              )}
            </li>
            <li>
              {t(
                'Բանկը ներգրավել է 2 մլն ԱՄՆ դոլարին համարժեք դրամ շվեյցարական Symbiotics Investments-ից՝ միկրո, փոքր և միջին բիզնեսների ֆինանսավորմանն աջակցելու համար:'
              )}
            </li>
            <li>
              {t(
                'Բանկը թողարկել և տեղաբաշխել է 2 մլրդ ՀՀ դրամ և 10 մլն ԱՄՆ դոլար արժեքով պարտատոմսեր:'
              )}
            </li>
            <li>
              {t(
                'Բանկը ներկայացրել է իր նոր EvocaTOUCH հավելվածը: Այն այժմանման սոցիալական ցանցերի feed-ի՝ ամենակարևոր և հաճախ օգտագործվող ֆունկցիաներն անմիջապես առաջին էջում՝ քարտեր, հաշիվներ, վարկեր, ավանդներ, կարելի է իրականացնել մի շարք բանկային գործընթացներ ընդամենը մեկ ակնթարթում:'
              )}
            </li>
            <li>
              {t(
                'Բանկը ներկայացրել է իր նոր թվային քարտերի պրոդուկտը՝ Evoca Digital քարտերը կարելի է ձեռք բերել EvocaTOUCH հավելվածում՝ հաճախորդի նախընտրած դիզայնով: Թվային քարտը կարելի է կցել նաև Apple Pay-ին և Google Pay-ին:'
              )}
            </li>
            <li>
              {t(
                'Բանկը գործարկել է իր նոր թվային պրոդուկտը՝ EvocaINVEST ներդրումային հավելվածը App Store-ում ու Google Play-ում, որի միջոցով հաճախորդները հնարավորություն ունեն գնել և վաճառել բաժնետոմսեր, պարտատոմսեր, ETF-ներ և այլ արժեթղթեր ավելի քան 20 երկրների ֆինանսական շուկաներում՝ առանց Բանկ այցելելու:'
              )}
            </li>
            <li>
              {t(
                'Բանկը կատարել է ևս մեկ կարևոր քայլ թվայնացման ոլորտում՝ ներդնելով նոր e-Sign համակարգ ու անցում կատարելով հիմնական թղթային փաստաթղթաշրջանառությունից էլեկտրոնայինի:'
              )}
            </li>
          </ul>

          <p>
            {t('2023-ի ընթացքում')}{' '}
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t(
              '-ն իրականացրել է հասարակության համար կարևոր նշանակություն ունեցող տասնյակ նախագծեր, այդ թվում՝'
            )}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2">
            <li>
              {t(
                'Բանկը նվիրաբերել է 120 մլն դրամ Fab Lab Armenia-ին: Այն ԱՄՆ-ի Մասաչուսեթսի տեխնոլոգիական ինստիտուտի՝ MIT-ի կողմից ստեղծված «խելացի» արհեստանոց-լաբորատորիա է՝ հագեցած հատուկ սարքավորումներով և նյութերով:'
              )}
            </li>
            <li>
              {t(
                'Evoca-ն Երևան համայնքին փոխանցել է 254 մլն ՀՀ դրամ մենամարտային մարզաձևերի բարձրագույն վարպետության մարզադպրոցի վերանորոգման համար:'
              )}
            </li>
          </ul>

          <p>{t('Տարվա ընթացքում Բանկն արժանացել է մի շարք հեղինակավոր մրցանակների, որոնցից՝')}</p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2">
            <li>
              {t(
                'Global Finance միջազգային հեղինակավոր ամսագիրը Բանկին շնորհել է միանգամից 4 մրցանակ՝'
              )}
              <ul className="list-disc pl-5 sm:pl-6 mt-2 space-y-1">
                <li>{t('Լավագույն սպառողական թվային բանկը Հայաստանում 2023')}</li>
                <li>{t('Լավագույն սպառողական մբայլ բանկային հավելվածը Հայաստանում 2023')}</li>
                <li>{t('Լավագույն կորպորատիվ թվային բանկը Հայաստանում 2023')}</li>
                <li>{t('Լավագույն ՄՓՄՁ բանկը Հայաստանում 2023')}</li>
              </ul>
            </li>
            <li>
              {t('Global Business & Finance Magazine ամսագիրը Evocabank-ին ճանաչել է 2023թ.-ի')}{' '}
              <strong className="font-bold text-gray-900">
                {t('Ամենանորարար թվային բանկը Հայաստանում')}
              </strong>
              :
            </li>
          </ul>

          <p>
            {t(
              '2024 թվականին Բանկը շարունակում է հավատարիմ մնալ իր ռազմավարությանը և ընդհանուր բիզնես մոդելին՝ նորագույն տեխնոլոգիաների ակտիվ կիրառմամբ մատուցելով ֆինանսական ծառայություններ արագ, պարզ և հարմարավետ եղանակով՝ գործելով mobile-first ձևաչափով և դարձնելով մարդկանց կյանքն ավելի հարմարավետ:'
            )}
          </p>

          <p>
            {t('Բաժնետերերի ժողովի որոշման համաձայն՝ Բանկի')}{' '}
            <a
              href="#"
              className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors"
            >
              {t('խորհրդի կազմը')}
            </a>{' '}
            {t('մնաց անփոփոխ:')}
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