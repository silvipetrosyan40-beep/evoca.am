import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-12">
        {/* 1. Վերադարձի կոճակ և Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5 sm:pb-6 min-w-0">
          {/* «Վերադառնալ» կոճակ */}
          <Link
            to="/hy/blog"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base leading-none">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-gray-500 font-medium overflow-x-auto max-w-full pb-1 sm:pb-0"
          >
            <Link to="/" className="hover:text-purple-700 transition-colors flex items-center shrink-0">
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
            <Link to="/hy/blog" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Բլոգ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/hy/blog/lifestyle-blogs" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Կենսակերպ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs">
              {t('Ինչպե՞ս չդառնալ խարդախության զոհ')}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/hy/blog/lifestyle-blogs"
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide group-hover:text-purple-700 transition-colors">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Ինչպե՞ս չդառնալ խարդախության զոհ')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Մի՛ տրամադրիր քարտային տվյալներդ և խուսափիր խարդախությունից։')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                26.01.2024
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/1684499196192/780x585.png"
                  alt={t('Ինչպե՞ս չդառնալ խարդախության զոհ')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Ամեն ինչ սկսվում է մի պարզ ու բարի «Բարև Ձեզ»-ից:')}
          </p>
          <p className="break-words">
            {t('Դրանից հետո դու մոռանում ես, որ՝')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('Չի կարելի փոխանցել քարտային տվյալները՝')}
          </h3>
          <ul className="space-y-2.5 pl-0.5 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                {t('մեկանգամյա օգտագործման գաղտնաբառ՝')}{' '}
                <strong className="text-purple-700">3D secure</strong> {t('կամ')}{' '}
                <strong className="text-purple-700">VBV</strong>
                {t(',')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                {t('քարտի')} <strong className="text-purple-700">{t('համարը')}</strong>
                {t(',')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('PIN կոդը')}</strong>
                {t(',')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                {t('բանկային')} <strong className="text-purple-700">{t('գաղտնաբառը')}</strong>
                {t(',')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">CVV/CVC</strong>{' '}
                {t('թվեր (Ձեր վճարային քարտի դիմերեսին կամ հակառակ երեսին կան նաև եռանիշ կամ քառանիշ')}{' '}
                <strong className="text-purple-700">CVV/CVC</strong> {t('թվեր),')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                {t('քարտի')}{' '}
                <strong className="text-purple-700">{t('վավերականության ժամկետը')}</strong>
                {t(':')}
              </span>
            </li>
          </ul>

          <p className="break-words">
            {t('Չի կարելի քարտային տվյալներն ուղարկել SMS-ի, էլեկտրոնային նամակի կամ այլ ցանկացած եղանակով:')}
          </p>
          <p className="break-words">
            {t('Չի կարելի սոցցանցերում և մեսենջերներում տեղադրել կամ ուղարկել քարտի նկարը կամ այլ քարտային տվյալ:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Հիշի՛ր. քո քարտի անվտանգությունը կախված է քեզնից:')}
          </h3>
          <p className="break-words">
            {t('Բանկային գործարքներ կատարելիս՝ կարևոր է')}{' '}
            <strong className="text-purple-700">{t('PIN կոդի')}</strong>{' '}
            {t('և բանկային գաղտնաբառի գաղտնիությունը:')}
          </p>

          <ul className="space-y-3 pl-0.5 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('PIN կոդն')}</strong>{' '}
                {t('օգտագործվում է բանկոմատից գումար կանխիկացնելիս, POS տերմինալով վճարումներ կատարելիս:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">Evocabank</strong>
                {t('-ում դու անձամբ գեներացնում ես քո իսկ նախընտրած')}{' '}
                <strong className="text-purple-700">{t('PIN կոդը')}</strong>{' '}
                {t('ժամանակակից և ապահով տարբերակով՝ քարտը բանկոմատում ակտիվացնելու ժամանակ:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                {t('Քո')} <strong className="text-purple-700">{t('PIN կոդը')}</strong>{' '}
                {t('չգիտեն նույնիսկ բանկի աշխատակիցները: Իսկ բանկային գաղտնաբառը սովորաբար օգտագործվում է բանկային աշխատակցի կողմից՝ քեզ հեռահար նույնականացնելու նպատակով:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('PIN կոդը')}</strong>{' '}
                {t('մուտքագրելիս եղի՛ր ուշադիր, որպեսզի ոչ ոք չտեսնի քո կոդը և հետագայում օգտագործի այն՝ քո քարտը հափշտակելով: Կոդը մուտքագրելիս կարող ես ծածկել ստեղնաշարը ձեռքով:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                {t('Խուսափիր նաև')} <strong className="text-purple-700">{t('PIN կոդը')}</strong>{' '}
                {t('քարտի վրա գրելուց, մի գրանցիր այն հեռախոսի կամ համակարգչի մեջ և երրորդ անձանց համար հասանելի այլ վայրերում:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                {t('Այսօր շատ քարտեր ունեն նաև PayWave կամ PayPass տեխնոլոգիա, որը թույլ է տալիս քարտը պարզապես մոտեցնել POS տերմինալին և անհրաժեշտ է առանց')}{' '}
                <strong className="text-purple-700">{t('PIN կոդի')}</strong>{' '}
                {t('մուտքագրման կատարել վճարում՝ մինչև 20,000 ՀՀ դրամի կամ դրան համարժեք արտարժույթի սահմանաչափով:')}
              </span>
            </li>
          </ul>

          <p className="break-words">
            {t('Եղի՛ր զգոն և այս տեսակի քարտերը մի՛ թող առանց հսկողության:')}
          </p>
          <p className="break-words">
            {t('Ինչպես նաև խորհուրդ է տրվում գումարը պահել ոչ քարտային հաշիվների վրա: Անհրաժեշտության դեպքում բանկային հավելվածի՝')}{' '}
            <strong className="text-purple-700">EvocaTOUCH</strong>
            {t('-ի միջոցով հաշված րոպեներում կարող ես գումարը փոխանցել քո քարտին և օգտագործել:')}
          </p>

          <p className="pt-4 border-t border-purple-50 font-bold text-purple-700 text-center break-words">
            {t('Evocabank-ի քարտերով իրականացվող գործարքները պաշտպանված են 3D secure և VBV համակարգերով:')}
          </p>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Քարտ 1 */}
            <Link
              to="/blog/lifestyle-blogs/monthly-recap-creation"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17683792444137/428x321.png"
                  alt={t('Habit Tracker')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Habit Tracker')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">05.01.2026</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/blog/lifestyle-blogs/top-5-christmas-markets-in-europe"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17658933558475/510x383.png"
                  alt={t('Եվրոպայի լավագույն 5 Christmas Market-ները')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Եվրոպայի լավագույն 5 Christmas Market-ները')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">16.12.2025</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/blog/lifestyle-blogs/black-friday-2025-complete-guide-by-evoca"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17639790235101/510x383.png"
                  alt={t('Սև ուրբաթի իրական գույնը')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Սև ուրբաթի իրական գույնը')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">24.11.2025</span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}