import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function BlockTransactionsNews() {
  const { t } = useTranslation();

  const blockedServices = [
    'Փոխանցումներ և Վճարումներ',
    'Կանխիկացման հայտ',
    'Փոխանցում քարտից',
    'Վարկի բացման հայտ',
    'Վարկային գծի տրամադրման հայտ',
    'Հաշվի բացման հայտ',
    'Քարտի բացման հայտ',
  ];

  const relatedNews = [
    {
      id: 1,
      title: 'Ba3 վարկանիշ Moody’s-ից Evocabank-ին',
      date: '18.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/428x321.png',
      path: '/news/moodys-rating',
    },
    {
      id: 2,
      title: 'Հայաստանում գործարկվեց Firebird AI-ի «ԱԲ գործարանը»',
      date: '11.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17864472573391/428x321.png',
      path: '/news/firebird-ai',
    },
    {
      id: 3,
      title: 'Evocabank-ը և Green Rock-ը մեկնարկեցին Բանկի նոր գլխամասի նախագիծը',
      date: '30.07.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17854167235525/428x321.png',
      path: '/news/green-rock-headquarters',
    },
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Հեդրը (Header) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit shrink-0"
          >
            <svg
              className="w-4 h-4 rotate-180 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
          >
            <Link
              to="/"
              aria-label={t('Գլխավոր')}
              className="hover:text-gray-900 transition-colors flex items-center shrink-0"
            >
              <svg className="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="shrink-0">/</span>
            <Link to="/all-news" className="hover:text-gray-900 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium shrink-0">{t('Բանկային')}</span>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium break-words min-w-0">
              {t('Գործարքների արգելափակում 1 կոճակով')}
            </span>
          </nav>
        </div>

        {/* Վերնագրի և բաների հատված */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider w-fit">
              {t('Բանկային')}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Գործարքների արգելափակում 1 կոճակով')}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Հուլիսի 1-ից EvocaTOUCH հավելվածում ու EvocaONLINE համակարգում հասանելի կլինի նոր՝ «Գործարքների արգելափակում» ֆունկցիոնալը:'
              )}
            </p>
            <div className="text-xs sm:text-sm font-semibold text-gray-400">
              01.06.2026
            </div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full max-w-full aspect-[4/3] sm:h-80 bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17852444643548/780x585.png"
                alt={t('Գործարքների արգելափակում 1 կոճակով')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        {/* Հիմնական տեքստային բովանդակություն */}
        <div className="max-w-4xl space-y-5 sm:space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg min-w-0 break-words">
          <p>
            {t('Այսօր թվային աշխարհում խարդախության փորձերը գնալով ավելի բազմազան են դառնում: Այդ պատճառով')}{' '}
            <strong className="text-purple-700 font-semibold">EvocaTOUCH</strong>{' '}
            {t('հավելվածում ու')}{' '}
            <strong className="text-purple-700 font-semibold">EvocaONLINE</strong>{' '}
            {t('համակարգում հասանելի կլինի նոր՝')}{' '}
            <em className="text-purple-700">
              {t('«Գործարքների արգելափակում» գործիքը')}
            </em>
            {t(', որը կօգնի մեր օգտատերերին վերահսկել ու պաշտպանել իրենց հաշիվները:')}
          </p>

          <p>
            {t('Այն հնարավորություն է տալիս ընդամենը')}{' '}
            <em className="text-purple-700 font-semibold">{t('մեկ կոճակով')}</em>{' '}
            {t('ժամանակավորապես արգելափակել առանձին կամ բոլոր օնլայն բանկային ծառայությունները:')}
          </p>

          <p>
            {t(
              'Եթե կասկածում եք, որ Ձեր տվյալները հայտնվել են երրորդ անձանց մոտ, կարող եք ինքնուրույն, ընդամենը մի քանի վայրկյանում ակտիվացնել արգելափակումը՝ առանց սպասելու կամ զանգահարելու Բանկ:'
            )}
          </p>

          {/* Արգելափակվող ծառայությունների ցանկ */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-4 sm:space-y-6 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 leading-snug break-words">
              {t(
                '«Գործարքների արգելափակում» գործիքի միջոցով հնարավոր է արգելափակել հետևյալ բանկային ծառայությունները՝'
              )}
            </h2>
            <ul className="space-y-2.5 sm:space-y-3">
              {blockedServices.map((service) => (
                <li
                  key={service}
                  className="flex items-start sm:items-center gap-3 text-gray-800 font-medium break-words"
                >
                  <span className="w-2.5 h-2.5 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0"></span>
                  <span className="min-w-0">{t(service)}</span>
                </li>
              ))}
            </ul>
          </div>

          <p>
            {t(
              'Արգելափակման ընթացքում ընտրված ծառայություններն անհասանելի կլինեն բոլորի համար, այդ թվում՝ Ձեզ:'
            )}
          </p>

          <p>
            {t('Ծառայությունների ապաարգելափակման համար անհրաժեշտ կլինի այցելել')}{' '}
            <strong className="text-purple-700">{t('Evoca-ի ցանկացած մասնաճյուղ')}</strong>{' '}
            {t('և անցնել նույնականացման գործընթաց:')}
          </p>

          {/* Կարևոր է բլոկ */}
          <div className="bg-purple-50 border border-purple-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-3 sm:space-y-4 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-purple-800 flex items-center gap-2">
              <span className="w-3 h-3 bg-purple-600 rounded-full inline-block shrink-0"></span>
              <span>{t('Կարևոր է')}</span>
            </h3>
            <p className="text-gray-700 break-words">
              <em className="text-purple-700 font-semibold">
                {t('«Գործարքների արգելափակում» գործիքը')}
              </em>{' '}
              {t(
                'ստեղծվել է բացառապես Ձեր միջոցների և անձնական տվյալների անվտանգությունն ապահովելու համար: Խորհուրդ ենք տալիս այն չօգտագործել փորձարկման նպատակով, քանի որ արգելափակումից հետո ընտրված ծառայությունները կդառնան անհասանելի մինչև Բանկի մասնաճյուղում դրանց ապաարգելափակումը:'
              )}
            </p>
          </div>

          <p className="font-semibold text-gray-900 pt-2 sm:pt-4">
            {t(
              'Ձեր ֆինանսական և անձնական տվյալների անվտանգությունը մեր առաջնահերթություններից է:'
            )}
          </p>
        </div>

        {/* Այլ նորություններ բաժին */}
        <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 break-words">
            {t('Այլ նորություններ')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
              >
                <div className="min-w-0">
                  <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                    <img
                      src={item.image}
                      alt={t(item.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                      {t(item.title)}
                    </h3>
                  </div>
                </div>
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                  {item.date}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Ֆութերը (Footer) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}