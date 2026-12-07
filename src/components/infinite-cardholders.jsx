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
              {t('Հատուկ առաջարկներ Evoca Visa պրեմիում քարտապանների համար')}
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
              {t('Հատուկ առաջարկներ Evoca Visa պրեմիում քարտապանների համար')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t('Evoca Visa պրեմիում քարտապա՜ն, այս բացառիկ առաջարկները հատուկ քեզ համար են, բաց չթողնես։')}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">12.09.2025</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17576778780897/780x585.png"
                alt={t('Հատուկ առաջարկներ Evoca Visa պրեմիում քարտապանների համար')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Ռեստորան և սրճարան, նորաձևություն, գեղեցկություն և խնամք, հյուրանոց և ժամանց…')}
          </p>

          <p className="break-words">
            {t('Առաջարկները շատ-շատ են. իսկ օգտվելու համար հարկավոր է միայն մեկ բան՝ ')}
            <strong className="text-purple-700 font-bold">{t('Evoca Visa Infinite քարտ')}</strong>
            {t('։ Ունե՞ս, ուրեմն շտապիր ծանոթանալ մեր առաջարկներին։ Իսկ եթե չունես, ձեռք բերելու ժամանակն է։ Շարունակիր կարդալ, ու մենք կասենք, թե ինչպես։')}
          </p>

          <h3 className="text-lg sm:text-2xl font-bold text-purple-700 pt-2 break-words">
            {t('Ռեստորաններ և սրճարաններ')}
          </h3>

          <p className="break-words">
            {t('Մինչև դեկտեմբերի 31-ը վճարիր ')}
            <strong className="text-purple-700 font-bold">{t('Evoca Visa Infinite')}</strong>
            {t(' քարտով և ստացիր՝')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              <strong className="text-purple-700 font-bold">{t('Square One')}</strong>
              {t(' – 15% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Cinnabon Armenia')}</strong>
              {t(' – 15% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Segafredo Armenia')}</strong>
              {t(' – 15% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Paul')}</strong>
              {t(' – 10% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('The Lodge')}</strong>
              {t(' – 10% զեղչ')}
            </li>
          </ul>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Hamadam')}</strong>
            {t(' - 10% զեղչ՝ սեղանը Visa Concierge չատբոտի միջոցով ամրագրելու դեպքում։ 15% զեղչ՝ խմբային և հատուկ միջոցառումների ամրագրման դեպքում (առաջարկը գործում է մինչև դեկտեմբերի 30-ը)։')}
          </p>

          <p className="break-words">
            {t('Առաջարկից օգտվելու համար անհրաժեշտ է ակտիվացնել չատբոտը ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('հետևյալ հղումով')}
            </a>
            {t('՝ այնուհետև գլխավոր մենյուում սեղմել Concierge կոճակը և առցանց օգնականի միջոցով կատարել սեղանի ամրագրում՝ տրամադրելով հավելյալ տեղեկություն օրվա և ժամի մասին։')}
          </p>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Dolmana')}</strong>
            {t(' – 5% զեղչ')}
          </p>

          <p className="break-words">
            {t('Առաջարկից օգտվելու համար հարկավոր է ամրագրել սեղան Visa Concierge չատբոտի միջոցով և վճարել Evoca Visa Infinite քարտով (առաջարկը գործում է մինչև նոյեմբերի 22-ը)։')}
          </p>

          <h3 className="text-lg sm:text-2xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Նորաձևություն')}
          </h3>

          <p className="break-words">
            {t('Մինչև դեկտեմբերի 31-ը վճարիր ')}
            <strong className="text-purple-700 font-bold">{t('Evoca Visa Infinite')}</strong>
            {t(' քարտով և ստացիր՝')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              <strong className="text-purple-700 font-bold">{t('Diana')}</strong>
              {t(' – 20% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Cole Haan')}</strong>
              {t(' – 16% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Jack & Jones')}</strong>
              {t(' – 16% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t("Levi’s")}</strong>
              {t(' – 16% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('New Balance')}</strong>
              {t(' – 16% զեղչ')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('Puma')}</strong>
              {t(' – 16% զեղչ')}
            </li>
          </ul>

          <h3 className="text-lg sm:text-2xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Գեղեցկություն և խնամք')}
          </h3>

          <p className="break-words">
            {t('Մինչև դեկտեմբերի 31-ը վճարիր ')}
            <strong className="text-purple-700 font-bold">{t('Evoca Visa Infinite')}</strong>
            {t(' քարտով և ստացիր՝')}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              <strong className="text-purple-700 font-bold">{t('AKG More Than A Pharmacy')}</strong>
              {t(' - 10% զեղչ, ստանալու համար հարկավոր է տրամադրել WOPAKG պրոմոկոդը')}
            </li>
            <li>
              <strong className="text-purple-700 font-bold">{t('The Body Shop')}</strong>
              {t(' - 10% զեղչ, ստանալու համար հարկավոր է տրամադրել WOPTBS պրոմոկոդը')}
            </li>
          </ul>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Sirun Ankyun')}</strong>
            {t(' – վաուչեր քո հաջորդ գնումների համար')}
          </p>
          <p className="break-words">
            {t('Վաուչերի գումարը կախված է քո կատարած գնումների չափից՝')}
          </p>
          <ol className="list-decimal pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
            <li>{t('50,000 դրամ գնումների դեպքում տրամադրվում է վաուչեր՝ 5,000 դրամի չափով')}</li>
            <li>{t('70,000 դրամ գնումների դեպքում տրամադրվում է վաուչեր՝ 7,000 դրամի չափով')}</li>
          </ol>

          <h3 className="text-lg sm:text-2xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Հյուրանոց և ժամանց')}
          </h3>

          <p className="break-words">
            {t('Մինչև դեկտեմբերի 31-ը վճարիր ')}
            <strong className="text-purple-700 font-bold">{t('Evoca Visa Infinite')}</strong>
            {t(' քարտով և ստացիր՝')}
          </p>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Dilijazz')}</strong>
            {t(' – արտոնություններ')}
          </p>
          <ol className="list-decimal pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
            <li>{t('Վաղաժամ check-in, մինչև 4 ժամ՝ հասանելիության դեպքում')}</li>
            <li>{t('Ուշ check-out, մինչև 4 ժամ՝ հասանելիության դեպքում')}</li>
            <li>{t('Անվճար սենյակի դասի բարձրացում հյուրանոցում՝ հասանելիության դեպքում')}</li>
          </ol>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Apricot')}</strong>
            {t(' – արտոնություններ')}
          </p>
          <ol className="list-decimal pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
            <li>{t('Վաղաժամ check-in, մինչև 4 ժամ՝ հասանելիության դեպքում')}</li>
            <li>{t('Ուշ check-out, մինչև 4 ժամ՝ հասանելիության դեպքում')}</li>
            <li>{t('Անվճար սենյակի դասի բարձրացում հյուրանոցում՝ հասանելիության դեպքում')}</li>
          </ol>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Apaga Resort')}</strong>
            {t(' – արտոնություններ')}
          </p>
          <p className="break-words">
            {t('Սենյակ ամրագրելու դեպքում՝ նվեր Darman ապրանքանիշի բուսական թեյերի հավաքածու և ձեռագործ շոկոլադ։')}
          </p>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Concept Hotel by COAF')}</strong>
            {t(' - 5% զեղչ՝ սենյակ ամրագրելու դեպքում և այլ արտոնություններ՝')}
          </p>
          <ol className="list-decimal pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
            <li>{t('Վաղաժամ check-in՝ հասանելիության դեպքում')}</li>
            <li>{t('Ուշ check-out՝ հասանելիության դեպքում')}</li>
            <li>{t('Անվճար սենյակի դասի բարձրացում հյուրանոցում՝ հասանելիության դեպքում')}</li>
          </ol>

          <p className="text-xs text-gray-500 italic break-words">
            {t('Առաջարկը գործում է մինչև սեպտեմբերի 16-ը։')}
          </p>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('ImToon')}</strong>
            {t(' - 5% զեղչ')}
          </p>
          <p className="break-words">
            {t('Առաջարկից օգտվելու համար հարկավոր է ամրագրել սեղան Visa Concierge չատբոտի միջոցով և վճարել Evoca Visa Infinite քարտով։ Չատբոտը հնարավոր է ակտիվացնել ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('հետևյալ հղումով')}
            </a>
            {t(' (առաջարկը գործում է մինչև նոյեմբերի 22-ը)։')}
          </p>

          <p className="break-words">
            <strong className="text-purple-700 font-bold">{t('Yell Extreme Park')}</strong>
            {t(' – արտոնություններ')}
          </p>
          <p className="break-words">
            {t('«Zip Line» տոմսը «Special Adventure Pass» տոմսով թարմացնելու հնարավորություն։')}
          </p>
          <p className="break-words">
            {t('«Special Adventure Pass»-ը ներառում է՝')}
          </p>
          <ol className="list-decimal pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
            <li>{t('Թռիչք զիփլայնով')}</li>
            <li>{t('Ropeway պարկ')}</li>
            <li>{t('Ֆերաստա')}</li>
            <li>{t('10 րոպե ձիավարություն արծնայում')}</li>
          </ol>

          <p className="italic font-medium text-gray-900 pt-2 break-words">
            {t('Ուշադրություն. զեղչերը չեն տարածվում հատուկ առաջարկների կամ զեղչերի վրա։')}
          </p>

          <p className="break-words">
            {t('Լրացուցիչ տեղեկությունների համար կարող ես այցելել ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('cis.visa.com')}
            </a>
            {t('։')}
          </p>

          <p className="break-words">
            {t('Իսկ եթե դեռ չունես ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('Evoca Visa Infinite քարտ')}
            </a>
            {t('՝ շտապիր ծանոթանալ և պատվիրել այն հենց հիմա։')}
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