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
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 w-full min-w-0">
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
            <Link to="/news/all" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/lifestyle" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Պրոդուկտներ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold break-words min-w-0">
              {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
            </span>
          </nav>
        </div>

        {/* 2. Վերնագրի և մեծ նկարի բլոկ */}
        <div className="relative min-w-0">
          {/* Ձախ կողմի սոցիալական կոճակներ (Desktop-ի համար) */}
          <div className="hidden lg:flex flex-col space-y-2 absolute -left-14 top-0">
            <a
              href="#facebook"
              aria-label="Facebook"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">f</span>
            </a>
            <a
              href="#linkedin"
              aria-label="LinkedIn"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">in</span>
            </a>
            <a
              href="#instagram"
              aria-label="Instagram"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">ig</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center min-w-0">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-700 inline-block rounded-sm shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase break-words">
                  {t('Պրոդուկտներ')}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t(
                  'Սեպտեմբերի 21-ից հոկտեմբերի 21-ը վճարիր Rien-a-Porter-ում քո Evoca քարտերով և ստացիր մինչև 15% cashback։'
                )}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">21.09.2026</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3] sm:aspect-[3/2]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17901523859882/780x585.png"
                  alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի մանրամասն տեքստեր */}
        <div className="max-w-4xl space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed pt-2 sm:pt-4 min-w-0">
          <p className="italic text-gray-800 font-medium break-words">
            {t('Նոր սեզոն: Նոր հագուստ: Նոր պատճառ՝ Rien-a-Porter-ից կրկին գնումներ կատարելու համար:')}
          </p>

          <p className="break-words">
            {t(
              'Սեզոնի փոփոխությունը լավ առիթ է վերանայելու զգեստապահարանը, թարմացնելու սիրելի լուքերը և ձեռք բերելու նոր, թրենդային հագուստ:'
            )}
          </p>

          <p className="break-words">{t('Քո աշուն-ձմեռ հավաքածուն թարմացնելու համար՝ ունենք հատուկ առաջարկ:')}</p>

          <p className="break-words">
            {t(
              'Սեպտեմբերի 21-ից հոկտեմբերի 21-ը Rien-a-Porter խանութ-սրահում կամ rien-a-porter.com կայքում Evoca քարտերով վճարելիս ստացիր՝'
            )}
          </p>

          {/* Cashback-երի ցանկ */}
          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2 py-1">
            <li className="flex items-start sm:items-center gap-3 font-semibold text-gray-900 break-words">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-700 inline-block shrink-0 mt-1.5 sm:mt-0"></span>
              <span className="min-w-0">
                <strong className="text-purple-900">{t('10% cashback')}</strong>
                {t('` Evoca բոլոր քարտերով')}
              </span>
            </li>
            <li className="flex items-start sm:items-center gap-3 font-semibold text-gray-900 break-words">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-700 inline-block shrink-0 mt-1.5 sm:mt-0"></span>
              <span className="min-w-0">
                <strong className="text-purple-900">{t('15% cashback')}</strong>
                {t('` Evoca Visa Infinite քարտով')}
              </span>
            </li>
          </ul>

          <p className="break-words">
            {t('Cashback-ի առավելագույն չափը յուրաքանչյուր քարտի համար՝ ')}
            <strong className="text-purple-900">{t('20,000 դրամ')}</strong>
            {t(':')}
          </p>

          <p className="break-words">
            {t('Ընտրիր նոր սեզոնի քո նախընտրած լուքը Rien-a-Porter-ից, իսկ cashback-ը ստացիր Evoca-ից:')}
          </p>

          <p className="pt-2 break-words">
            {t('Առաջարկի մանրամասներն ')}
            <a href="#details" className="text-purple-700 hover:underline font-bold">
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>
        </div>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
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
              to="/products/evocabank-participates-in-autoshow-2026"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17902383376936/428x321.png"
                  alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">22.09.2026</span>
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

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}