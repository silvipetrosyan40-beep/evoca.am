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
              {t('Evocabank-ը նոր մասնաճյուղ է բացել Երևանում')}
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
                {t('Evocabank-ը նոր մասնաճյուղ է բացել Երևանում')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Մալաթիա-Սեբաստիա համայնքում՝ Անդրանիկի 134/8 հասցեում, բացվեց Evocabank-ի նոր՝ «Մալաթիա» մասնաճյուղը:'
                )}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">15.06.2020</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16206393286192/780x585.jpg"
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
              {t('Նորաբաց «Մալաթիա» մասնաճյուղ')}
            </h2>
            <p className="font-bold text-purple-700 text-sm sm:text-lg break-words">
              {t('Արտոնյալ պայմաններ նոր հաճախորդների համար')}
            </p>
          </div>

          <p className="break-words">
            <strong className="text-purple-700">Evocabank</strong>
            {t(
              '-ը, թվային ծառայությունների զարգացմանը զուգահեռ, ընդլայնում է նաև իր offline ծառայությունների տրամադրման աշխարհագրությունը։'
            )}
          </p>

          <p className="break-words">
            {t('«')}
            <strong className="text-purple-700">{t('Մալաթիա')}</strong>
            {t(
              '» մասնաճյուղը Երևանում Բանկի արդեն 9-րդ մասնաճյուղն է և 12-րդը՝ Հայաստանում։ Այն իր հաճախորդներին սպասարկելու է երկուշաբթիից ուրբաթ՝ 09:30-17:00։ Մասնաճյուղի հաճախորդները կսպասարկվեն նորագույն տեխնիկայով հագեցած, ժամանակակից և հարմարավետ սրահում։ Այստեղ կա հերթի կառավարման համակարգ, վճարային տերմինալ, ինչպես նաև՝ արտարժույթի փոխանակման տերմինալ, ինչը հնարավորություն կտա խնայել ժամանակը՝ կատարելով մի շարք բանկային գործարքներ առանց Բանկի աշխատակցին մոտենալու։'
            )}
          </p>

          <p className="break-words">
            <strong className="text-purple-700">Evocabank</strong>
            {t(
              '-ի Վարչության նախագահ Կարեն Եղիազարյանի խոսքերով՝ նոր մասնաճյուղի բացումը Բանկի բիզնեսի ընդլայնման քաղաքականության իրագործման հերթական քայլերից է։ Նոր մասնաճյուղի բացման հիմնական նպատակն է՝ առավել հասանելի դարձնել'
            )}{' '}
            <strong className="text-purple-700">Evocabank</strong>
            {t('-ի թվային և offline ծառայությունները Մալաթիա-Սեբաստիա համայնքի բնակիչների համար։')}
          </p>

          <blockquote className="border-l-4 border-purple-700 pl-3.5 sm:pl-4 italic text-gray-800 my-4 break-words">
            {t(
              '«Բանկի մասնաճյուղերի ցանցի ընդլայնումն արտակարգ դրության պայմաններում նշանակալի իրադարձություն է։ Բանկի նոր մասնաճյուղի բացումով դրական ազդակ կհաղորդենք հանրությանը և կնպաստենք հասարակության շրջանում լավատեսական սպասումների ձևավորմանը։ Ավելին՝ շուտով պլանավորում ենք ևս մի նոր մասնաճյուղ բացել Երևանում՝ Նոր Նորք համայնքում։ Հակահամաճարակային կանոնների խստիվ պահպանման նպատակով «Մալաթիա» մասնաճյուղի բացման հանդիսավոր արարողություն չենք կազմակերպել: Մուտքի ժապավենը կտրելուց հետո մասնաճյուղի անձնակազմն անմիջապես անցել է աշխատանքի», - նշել է'
            )}{' '}
            <strong className="text-purple-700 not-italic">Evocabank</strong>
            {t('-ի Վարչության նախագահ')}{' '}
            <strong className="text-gray-900 not-italic">{t('Կարեն Եղիազարյանը')}</strong>
            {t('։')}
          </blockquote>

          <div className="space-y-4 pt-4 border-t border-purple-50 min-w-0">
            <p className="break-words">
              {t('«Մալաթիա» մասնաճյուղն')}{' '}
              <strong className="text-purple-700">{t('արտոնյալ պայմաններով')}</strong>{' '}
              {t(
                'ծառայություններ կառաջարկի բոլոր ֆիզիկական և իրավաբանական անձանց, որոնք կդառնան մասնաճյուղի հաճախորդ առաջիկա մեկ ամսվա ընթացքում՝ մասնավորապես՝'
              )}
            </p>

            <ul className="space-y-3 pl-1 sm:pl-2">
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  <strong className="text-purple-700">{t('Դասական ավանդներ՝')}</strong>{' '}
                  {t('0.25%-ով ավելի բարձր տարեկան տոկոսադրույքներով,')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  <strong className="text-purple-700">{t('ՀՀ դրամով փոխանցումներ՝')}</strong>{' '}
                  {t('անվճար,')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <div className="space-y-2 min-w-0">
                  <span className="break-words">
                    {t('Անշարժ գույքի գրավով ապահովված')}{' '}
                    <strong className="text-purple-700">
                      {t('ԱՄՆ դոլարով անհատական վարկեր՝')}
                    </strong>{' '}
                    {t('տարեկան անվանական տոկոսադրույքը՝ -1%-ով, այսինքն՝')}
                  </span>
                  <ul className="space-y-1.5 pl-3 sm:pl-4 text-gray-600">
                    <li className="break-words">
                      {t('— 11%՝ 12%-ի փոխարեն՝ առանց եկամտի հավաստման վարկերի դեպքում,')}
                    </li>
                    <li className="break-words">
                      {t('— 9%՝ 10%-ի փոխարեն՝ եկամտի հավաստմամբ վարկերի դեպքում,')}
                    </li>
                  </ul>
                </div>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  {t('Երաշխավորությամբ')}{' '}
                  <strong className="text-purple-700">{t('անհատական վարկեր ԱՄՆ դոլարով՝')}</strong>{' '}
                  {t('տարեկան անվանական տոկոսադրույքը՝ -1%-ով, այսինքն՝ 12%՝ 13%-ի փոխարեն,')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  <strong className="text-purple-700">{t('SWIFT փոխանցումներ՝')}</strong>{' '}
                  {t('ստանդարտ միջնորդավճարից -25% զեղչով,')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <span className="break-words">
                  {t('Նոր ֆիզիկական և իրավաբանական անձ հաճախորդների համար՝')}{' '}
                  <strong className="text-purple-700">
                    {t('գործառնությունների կատարում EvocaToken հավելվածով՝')}
                  </strong>{' '}
                  {t('1 տարի անվճար,')}
                </span>
              </li>
              <li className="flex items-start space-x-2.5 sm:space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <div className="space-y-2 min-w-0">
                  <span className="break-words">
                    <strong className="text-purple-700">
                      {t('Քարտերի տարեկան սպասարկման վճար՝')}
                    </strong>{' '}
                    {t('քարտի ամբողջ ժամկետի համար (3 տարի) -30% զեղչով, այսինքն՝')}
                  </span>
                  <ul className="space-y-1.5 pl-3 sm:pl-4 text-gray-600">
                    <li className="break-words">
                      {t('— Visa Classic, MasterCard Standard քարտեր՝ 3,500 դրամ՝ 5,000 դրամի փոխարեն')}
                    </li>
                    <li className="break-words">
                      {t('— Visa Gold, MasterCard Gold քարտեր՝ 10,500 դրամ՝ 15,000 դրամի փոխարեն')}
                    </li>
                    <li className="break-words">
                      {t('— Պրեմիում դասի Visa Infinite քարտ՝ 70,000 դրամ՝ 100,000-ի փոխարեն:')}
                    </li>
                  </ul>
                </div>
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