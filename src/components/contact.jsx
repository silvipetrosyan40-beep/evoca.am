import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function ShortNumberNews() {
  const { t } = useTranslation();

  const otherNews = [
    {
      to: '/news/block-transactions',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/428x321.png',
      alt: 'Block transactions',
      title: t('Գործարքների արգելափակում 1 կոճակով'),
      date: '01.06.2026',
    },
    {
      to: '/news/moodys-rating',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/428x321.png',
      alt: "Moody's rating",
      title: t('Ba3 վարկանիշ Moody’s-ից Evocabank-ին'),
      date: '18.08.2026',
    },
    {
      to: '/news/firebird-ai',
      image: 'https://www.evoca.am/images-cache/news/1/17864472573391/428x321.png',
      alt: 'Firebird AI',
      title: t('Հայաստանում գործարկվեց Firebird AI-ի «ԱԲ գործարանը»'),
      date: '11.08.2026',
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white flex flex-col justify-between font-sans">
      {/* Հեդրը (Header) */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit no-underline shrink-0"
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

          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0">
            <Link
              to="/"
              className="hover:text-gray-900 transition-colors shrink-0"
            >
              <svg
                className="w-4 h-4 inline"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span>/</span>
            <Link
              to="/all-news"
              className="hover:text-gray-900 transition-colors no-underline text-gray-500 shrink-0"
            >
              {t('Նորություններ')}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium shrink-0">
              {t('Բանկային')}
            </span>
            <span>/</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md truncate max-w-[180px] sm:max-w-xs">
              {t('Կարճ հեռախոսահամար՝ 8444')}
            </span>
          </nav>
        </div>

        {/* Վերնագրի և բանների հատված */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              {t('Բանկային')}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Կարճ հեռախոսահամար՝ 8444')}
            </h1>
            <p className="text-gray-600 text-xs sm:text-lg leading-relaxed break-words">
              {t(
                'Evocabank-ի հետ արդեն կարող եք կապ հաստատել նոր, կարճ հեռախոսահամարով՝ ընդամենը հավաքելով 8444:'
              )}
            </p>
            <div className="text-xs sm:text-sm font-semibold text-gray-400">
              22.10.2025
            </div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="w-full flex justify-center min-w-0">
            <div className="w-full h-48 sm:h-80 bg-purple-100 rounded-xl sm:rounded-2xl overflow-hidden shadow-xs">
              <img
                src="https://www.evoca.am/images-cache/news/1/17611221350351/780x585.jpg"
                alt={t('Կարճ հեռախոսահամար՝ 8444')}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Հիմնական տեքստային բովանդակություն */}
        <div className="w-full max-w-4xl space-y-6 sm:space-y-8 text-gray-700 leading-relaxed text-xs sm:text-lg break-words min-w-0">
          {/* Առանձնացված մեջբերման կամ կարգախոսի բլոկ */}
          <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 sm:p-8 text-center space-y-2.5 sm:space-y-3">
            <div className="text-xl sm:text-3xl font-black text-purple-700 tracking-wider">
              8444
            </div>
            <p className="italic text-gray-800 font-medium text-xs sm:text-base">
              {t('Բարի գալուստ, Evocabank')}
            </p>
            <p className="italic text-gray-600 text-xs sm:text-base">
              {t('Մենք սպասում էինք Ձեր զանգին...')}
            </p>
          </div>

          <p>
            <span>{t('Այսուհետ')} </span>
            <strong className="text-gray-900">Evocabank</strong>
            <span>
              {t(
                '-ի հաճախորդներն ավելի հեշտ ու արագ կարող են կապ հաստատել Բանկի հետ՝ պարզապես հավաքելով'
              )}{' '}
            </span>
            <strong className="text-purple-700 font-bold">8444</strong>{' '}
            {t('քաղաքային կամ բջջային հեռախոսներից:')}
          </p>

          <p className="text-xs sm:text-base text-gray-600 pt-4 border-t border-gray-100">
            <span>{t('Հիշեցնենք նաև, որ')} </span>
            <strong className="text-gray-900">Evocabank</strong>
            <span>
              {t('-ի հետ կարող եք նաև կապ հաստատել')}{' '}
            </span>
            <strong className="text-gray-900">+37410605555</strong>{' '}
            <span>
              {t('հեռախոսահամարով: Իսկ արտասահմանից զանգահարելիս՝ գործում է միայն')}
            </span>{' '}
            <strong className="text-gray-900">+37410605555</strong>{' '}
            <span>{t('հեռախոսահամարը:')}</span>
          </p>
        </div>

        {/* Այլ նորություններ բաժին */}
        <div className="w-full space-y-5 sm:space-y-6 pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-900">
            {t('Այլ նորություններ')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {otherNews.map((item, index) => (
              <Link
                key={index}
                to={item.to}
                className="w-full min-w-0 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between group no-underline"
              >
                <div>
                  <div className="aspect-[428/321] w-full bg-gray-200 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                    <h3 className="font-bold text-gray-900 text-sm sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                  {item.date}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Ֆութերը (Footer) */}
      <Footer />
    </div>
  );
}