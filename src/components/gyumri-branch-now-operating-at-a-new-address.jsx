import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function Evocapreparun() {
  const { t } = useTranslation();

  const relatedNews = [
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
      alt: 'Block transactions',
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
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-4 sm:px-5 py-2 sm:py-2.5 rounded-full w-fit transition-colors shadow-sm text-xs sm:text-sm shrink-0"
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
            <Link to="/all-news" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/banking" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Բանկային')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold break-words min-w-0">
              {t('«Գյումրի» մասնաճյուղն արդեն գործում է նոր հասցեով')}
            </span>
          </nav>
        </div>

        {/* Նորության գլխավոր վերնագիր և նկար */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pt-1 sm:pt-2 min-w-0">
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
            <Link
              to="/news/banking"
              className="inline-flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-700 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                {t('Բանկային')}
              </span>
            </Link>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
              {t('«Գյումրի» մասնաճյուղն արդեն գործում է նոր հասցեով')}
            </h1>

            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Մայիսի 11-ին բացվեց Evocabank-ի` նոր, ընդարձակ և ժամանակակից լուծումներով «Գյումրի» մասնաճյուղը Մաքսիմ Գորկու 58 հասցեում։'
              )}
            </p>

            <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1 sm:pt-2">
              12.05.2026
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 w-full">
            <div className="w-full max-w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-purple-900 aspect-[4/3]">
              <img
                src="https://www.evoca.am/images-cache/news/1/17785839458922/780x585.png"
                alt={t('«Գյումրի» մասնաճյուղն արդեն գործում է նոր հասցեով')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        {/* Ստորին մանրամասն բովանդակություն */}
        <div className="max-w-4xl mx-auto pt-6 sm:pt-8 pb-4 sm:pb-8 space-y-4 sm:space-y-6 border-t border-gray-100 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed text-left sm:text-center min-w-0 break-words">
          <p>
            <strong className="text-purple-900 font-bold">Evocabank</strong>
            {t('-ի «Գյումրի» մասնաճյուղն այսուհետ կգործի')}{' '}
            <strong className="text-gray-900 font-bold">{t('Մաքսիմ Գորկու 58')}</strong>{' '}
            {t('հասցեում՝ նախկին')}{' '}
            <span className="text-gray-800 font-semibold">{t('Ռուսթավելի 63/1')}</span>{' '}
            {t('հասցեի փոխարեն:')}
          </p>

          <p>
            {t('Մեր հաճախորդներն այսուհետ կսպասարկվեն ավելի ընդարձակ ու հարմարավետ սրահում:')}
          </p>

          <p>
            {t('Մեր աշխատակիցները հաճախորդներին կմատուցեն բանկային բոլոր ծառայությունները՝')}{' '}
            <span className="text-purple-900 font-medium">
              {t(
                'Evoca քարտերի բացում և տրամադրում, բանկային փոխանցումների իրականացում, վարկերի տրամադրում'
              )}
            </span>{' '}
            {t('և այլն:')}
          </p>

          <p className="font-semibold text-gray-900 pt-2">
            {t('Ձեր ժամանակը խնայելու համար՝ մասնաճյուղում տեղադրված են նաև՝')}
          </p>

          <ul className="space-y-2.5 text-left max-w-md mx-auto bg-purple-50/50 p-4 sm:p-6 rounded-2xl border border-purple-100">
            <li className="flex items-center space-x-3">
              <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0"></span>
              <span>{t('Բանկոմատ')}</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0"></span>
              <span>{t('Վճարային տերմինալ')}</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0"></span>
              <span>{t('Արտարժույթի փոխանակման տերմինալ')}</span>
            </li>
          </ul>

          <p className="font-bold text-purple-900 pt-2">
            {t('«Գյումրի» մասնաճյուղի աշխատանքային ժամերն են՝')}
          </p>

          <p className="font-medium text-gray-900">
            {t('Երկուշաբթիից ուրբաթ՝ 09:30-17:00')}
          </p>

          <p className="italic text-purple-800 font-medium pt-2">
            {t('Սիրով կսպասենք ձեզ մեր նոր հասցեում:')}
          </p>
        </div>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[4/3] w-full bg-gray-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={t(item.alt)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t(item.title)}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">{item.date}</span>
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