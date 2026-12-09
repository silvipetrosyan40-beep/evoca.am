import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Header */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* 1. Վերադարձի կոճակ և Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-gray-100 pb-4 sm:pb-6 min-w-0">
          {/* «Վերադառնալ» կոճակ */}
          <Link
            to="/news/all"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
          >
            <Link
              to="/news/other"
              aria-label={t('Այլ')}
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
            <Link to="/news/all" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/other" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Այլ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs min-w-0">
              {t('Հաճախորդների սպասարկման ժամեր')}
            </span>
          </nav>
        </div>

        {/* 2. Վերնագրի և մեծ նկարի բլոկ */}
        <div className="relative min-w-0">
          {/* Ձախ կողմի սոցիալական կոճակներ (Desktop-ի համար) */}
          <div className="hidden lg:flex flex-col space-y-2 absolute -left-14 top-0">
            <a
              href="#facebook"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">f</span>
            </a>
            <a
              href="#linkedin"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">in</span>
            </a>
            <a
              href="#instagram"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">ig</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center min-w-0">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/other"
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 sm:w-5 h-3.5 sm:h-4 bg-gray-500 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide group-hover:text-purple-700 transition-colors">
                  {t('Այլ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Հաճախորդների սպասարկման ժամեր')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Բանկի գրեթե բոլոր մասնաճյուղերը մինչև տարեվերջ կաշխատեն նաև շաբաթ օրերին։'
                )}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">10.12.2020</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16183823394046/780x585.png"
                  alt={t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <div className="text-center space-y-1.5 sm:space-y-2 pb-2">
            <h2 className="text-lg sm:text-2xl font-bold text-purple-700 break-words">
              {t('Հաճախորդների սպասարկման ժամեր')}
            </h2>
            <p className="font-bold text-purple-700 text-sm sm:text-lg break-words">
              {t('Մասնաճյուղերի աշխատանքային գրաֆիկը շաբաթ օրերին')}
            </p>
          </div>

          <p className="break-words">
            {t('Առաջիկա շաբաթ օրերին՝')}{' '}
            <strong className="text-purple-700">{t('դեկտեմբերի 12')}</strong>
            {t('-ին,')}{' '}
            <strong className="text-purple-700">{t('19')}</strong>
            {t('-ին և')}{' '}
            <strong className="text-purple-700">{t('26')}</strong>
            {t(
              '-ին, կաշխատեն Բանկի բոլոր մասնաճյուղերը, բացի Կիևյան և Պարոնյան մասնաճյուղերից։'
            )}
          </p>

          <p className="break-words">
            {t('Մասնաճյուղերը կսպասարկեն այցելուներին՝ երկուշաբթի-ուրբաթ՝')}{' '}
            <strong className="text-purple-700">09:30-17:00</strong>
            {t('՝ իսկ շաբաթ օրերին՝')}{' '}
            <strong className="text-purple-700">10:00-14:00</strong>
            {t('։')}
          </p>

          <p className="break-words">
            {t('Մասնաճյուղերի հասցեները կարող եք գտնել')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors"
            >
              {t('այստեղ')}
            </a>
            {t('։')}
          </p>

          <p className="break-words">
            {t(
              'Եթե չեք հասցնում կատարել բանկային գործարքներն աշխատանքային ժամերին, ապա կարող եք այցելել Բանկի Թումանյան մասնաճյուղ՝ Թումանյան 15 հասցեով։ Մենք ձեզ սիրով կսպասարկենք մինչև ուշ երեկո՝ երկուշաբթի-ուրբաթ՝'
            )}{' '}
            <strong className="text-purple-700">09:30-21:30</strong>
            {t('՝ իսկ շաբաթ օրերին՝')}{' '}
            <strong className="text-purple-700">10:00-17:30</strong>
            {t('։')}
          </p>

          <p className="break-words">
            {t('Հիշեցնենք, որ Ձեր գործարքները կարող եք նաև իրականացնել')}{' '}
            <strong className="text-purple-700">EvocaTOUCH</strong>{' '}
            {t('հավելվածում՝')}{' '}
            <strong className="text-purple-700">{t('24/7 ռեժիմով')}</strong>
            {t('։')}
          </p>

          <div className="space-y-3 pt-4 border-t border-purple-50 min-w-0">
            <p className="break-words">
              {t('Ինչպես նաև մենք պատասխանում ենք Ձեր հարցերին Բանկի բոլոր հարթակներում՝')}
            </p>
            <ul className="space-y-2.5 pl-1 sm:pl-2">
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  {t('Կոնտակտային կենտրոն՝ 010 60 55 55, 098 20 55 55')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  {t('Viber, WhatsApp, Zangi, Telegram՝ 099 60 55 55')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  {t('Բանկի ֆեյսբուքյան և ինստագրամյան էջեր')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">{t('evoca.am կայքում օնլայն չատ')}</span>
              </li>
            </ul>
          </div>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/news/allpage11/double-payments"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16183848935683/428x321.png"
                  alt={t('Armenia-UK Business Forum')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evoca-ն միանում է Զինծառայողների ապահովագրության…')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">22.11.2020</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/news/allpage11/fund-raising-concerts"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16929548288114/510x383.jpg"
                  alt={t('TRF 2026')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Բացօթյա բարեգործական համերգ-դրամահավաք')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">02.11.2020</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/news/allpage11/evocabank-customer-service-hours"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16183878191416/510x383.png"
                  alt={t('AUA 35')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Փոփոխություններ Evocabank-ի հաճախորդների սպասարկման ժամերում')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">16.10.2020</span>
              </div>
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