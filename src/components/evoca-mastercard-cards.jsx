import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AdidasNews() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Հեդրը (Header) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 sm:px-4 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit shrink-0"
          >
            <svg className="w-4 h-4 rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
          >
            <Link to="/" aria-label={t('Գլխավոր')} className="hover:text-gray-900 transition-colors shrink-0">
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
            <span className="text-gray-900 font-medium shrink-0">{t('Պրոդուկտներ')}</span>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium break-words min-w-0">
              {t('Սև ուրբաթը Evoca-ում')}
            </span>
          </nav>
        </div>

        {/* Վերնագրի և բաների հատված */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <Link
              to="/news/products"
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-4 sm:w-5 h-3.5 sm:h-4 bg-fuchsia-500 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                {t('Պրոդուկտներ')}
              </span>
            </Link>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Սև ուրբաթը Evoca-ում')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t(
                'Ստացիր 20% cashback՝ կատարելով օնլայն և օֆլայն գնումներ քո Evoca Mastercard-ով, իսկ քարտդ պատվիրիր հիմա՝ 50% զեղչով։'
              )}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">19.11.2025</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17636522117371/780x585.png"
                alt={t('Սև ուրբաթը Evoca-ում')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Black Friday-ի զեղչերից օգտվելու իսկական ժամանակն է։')}
          </p>

          <p className="break-words">
            <strong className="font-bold text-gray-900">{t('Նոյեմբերի 20-30-ը')}</strong>
            {t(' կատարիր օնլայն և օֆլայն արտասահմանյան գնումներ քո ')}
            <strong className="text-purple-700 font-bold">
              {t('Evoca Mastercard քարտով')}
            </strong>
            {t(' և ստացիր ')}
            <strong className="font-bold text-gray-900">{t('20% cashback')}</strong>
            {t('։')}
          </p>

          <p className="italic break-words">
            {t('Cashback-ի առավելագույն չափը՝ ')}
            <strong className="font-bold text-gray-900 not-italic">
              {t('20,000 դրամ')}
            </strong>
            {t('։')}
          </p>

          <h3 className="text-base sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('Մի քանի խորհուրդ․ որտե՞ղ օգտվել cashback-ից․')}
          </h3>

          <div className="space-y-2 min-w-0">
            <ul className="list-disc pl-5 sm:pl-6 space-y-2">
              <li className="break-words">
                <strong className="font-bold text-gray-900">
                  {t('Օնլայն գնումներ արտասահմանյան կայքերից ու հավելվածներից')}
                </strong>
              </li>
            </ul>
            <p className="pl-5 sm:pl-6 break-words">
              {t('Օրինակ՝ կարող ես պատվիրել բաճկոն Farfetch-ի կայքից, վճարել քո ')}
              <strong className="text-purple-700 font-bold">{t('Evoca Mastercard')}</strong>
              {t('-ով և ստանալ ')}
              <strong className="font-bold text-gray-900">{t('20% cashback')}</strong>
              {t(', կամ Amazon-ից գնել ականջակալ և կրկին ստանալ ')}
              <strong className="font-bold text-gray-900">{t('20% cashback')}</strong>
              {t('։')}
            </p>
          </div>

          <div className="space-y-2 min-w-0">
            <ul className="list-disc pl-5 sm:pl-6 space-y-2">
              <li className="break-words">
                <strong className="font-bold text-gray-900">
                  {t('Հանգիստ, տուրեր, հյուրանոցներ')}
                </strong>
              </li>
            </ul>
            <p className="pl-5 sm:pl-6 break-words">
              {t('Քո հանգիստը ևս կարող ես պլանավորել ')}
              <strong className="font-bold text-gray-900">{t('20% cashback')}</strong>
              {t('-ով․ Կարող ես, օրինակ, ամրագրել հյուրանոց Փարիզում, կամ WizzAir կայքից գնել քո հաջորդ թռիչքի տոմսերը։')}
            </p>
          </div>

          <div className="space-y-2 min-w-0">
            <ul className="list-disc pl-5 sm:pl-6 space-y-2">
              <li className="break-words">
                <strong className="font-bold text-gray-900">
                  {t('Կինո, թատրոն, թանգարաններ, միջոցառումներ արտասահմանում')}
                </strong>
              </li>
            </ul>
            <p className="pl-5 sm:pl-6 break-words">
              {t('Հաճելի է, չէ՞ օնլայն գնել Louvre-ի տոմսը կամ Coldplay-ի համերգի տոմսը ')}
              <strong className="font-bold text-gray-900">{t('20% cashback')}</strong>
              {t('-ով։')}
            </p>
          </div>

          <div className="space-y-2 min-w-0">
            <ul className="list-disc pl-5 sm:pl-6 space-y-2">
              <li className="break-words">
                <strong className="font-bold text-gray-900">
                  {t('Օնլայն ծառայություններ, բաժանորդագրություններ')}
                </strong>
              </li>
            </ul>
            <p className="pl-5 sm:pl-6 break-words">
              {t('Կարող ես գնել Spotify Premium-ի կամ Netflix-ի բաժանորդագրություն և կրկին ստանալ ')}
              <strong className="font-bold text-gray-900">{t('20% cashback')}</strong>
              {t('։')}
            </p>
          </div>

          <p className="pt-2 break-words">
            {t('Իսկ ')}
            <strong className="font-bold text-gray-900">
              {t('նոյեմբերի 15-ից դեկտեմբերի 31-ը')}
            </strong>
            {t(', պատվիրելով ')}
            <strong className="text-purple-700 font-bold">
              {t('Evoca Mastercard քարտերը')}
            </strong>
            {t(', կստանաս ')}
            <strong className="font-bold text-gray-900">{t('50% զեղչ')}</strong>
            {t('։')}
          </p>

          <p className="italic text-gray-600 break-words">
            {t('Զեղչը կպահպանվի քարտի գործողության ողջ ընթացքում․')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-purple-700 font-bold break-words">
            <li>
              <a href="#" className="underline hover:text-purple-900 transition-colors">
                {t('Evoca Travel Card')}
              </a>
              <span className="text-gray-700 font-normal">
                {t('՝ ')}
                <strong className="font-bold text-gray-900">{t('8,000 դրամ')}</strong>
                {t(' (16,000-ի փոխարեն)')}
              </span>
            </li>
            <li>
              <a href="#" className="underline hover:text-purple-900 transition-colors">
                {t('Mastercard Gold')}
              </a>
              <span className="text-gray-700 font-normal">
                {t('՝ ')}
                <strong className="font-bold text-gray-900">{t('7,500 դրամ')}</strong>
                {t(' (15,000-ի փոխարեն)')}
              </span>
            </li>
            <li>
              <a href="#" className="underline hover:text-purple-900 transition-colors">
                {t('Mastercard Standard')}
              </a>
              <span className="text-gray-700 font-normal">
                {t('՝ ')}
                <strong className="font-bold text-gray-900">{t('2,500 դրամ')}</strong>
                {t(' (5,000-ի փոխարեն)')}
              </span>
            </li>
          </ul>

          <p className="pt-2 break-words">
            {t('Ակցիայի մանրամասները կարող ես տեսնել ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('այստեղ')}
            </a>
            {t('։')}
          </p>

          <p className="italic font-medium pt-2 break-words">
            {t('P.S. Չմոռանաս նաև այս առաջարկի մասին պատմել քո «շոպոհոլիկ» ընկերներին։')}
          </p>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/products/evocabank-introduced-the-arca-unionpay-co-badged-card"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17901528701371/428x321.png"
                  alt={t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">23.09.2026</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17901523859882/428x321.png"
                  alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">21.09.2026</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/news/back-to-school-cashback"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17873217684586/428x321.png"
                  alt={t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">21.08.2026</span>
              </div>
            </Link>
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