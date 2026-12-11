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
              {t('Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր կան')}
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
                {t('Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր կան')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Այս տարի լինենք ավելի eco-friendly, օգտագործենք քիչ պլաստիկ և չվնասենք բնությանը:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                09.02.2022
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16443271105456/780x585.png"
                  alt={t('Նայիր շուրջդ և տես, թե որքան ավելորդ իրեր կան')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Մեր շուրջն ամեն ինչ կազմված է էներգիայից: Իսկ ավելորդ իրերը խլում են լրացուցիչ էներգիա:')}
          </p>
          <p className="break-words">
            {t('Մենք կյանքի ընթացքում մեծ քանակությամբ աղբ ենք կուտակում՝ սննդային, արդյունաբերական, պլաստիկ, հին հագուստ ու կահույք, էլեկտրական սարքեր (այս ցանկը կարելի է անվերջ շարունակել), որոնց մեծ մասը հետագայում ենթակա չէ վերամշակման: Մեր կողմից կուտակված աղբն ուղիղ համեմատական է մեր սպառման և արտադրության ծավալներին, ինչը տարեցտարի աճում է:')}
          </p>
          <p className="break-words">
            {t('Մի քանի խորհուրդ, թե ինչպես նվազագույնի հասցնել ավելորդ աղբի կուտակումը՝ ըստ Zero Waste Home գրքի հեղինակ Bea Johnson-ի.')}
          </p>

          <ul className="space-y-3 pl-0.5 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('Հրաժարվիր')}</strong>{' '}
                {t('այն ամենից, ինչ քեզ պետք չէ:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('Նվազեցրու')}</strong>{' '}
                {t('այն, ինչ քեզ հարկավոր է և ինչից չես կարող հրաժարվել:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('Կրկին օգտագործիր')}</strong>{' '}
                {t('այն, ինչ օգտագործում ես և ինչից չես կարող հրաժարվել կամ նվազեցնել:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('Վերամշակիր')}</strong>{' '}
                {t('այն, ինչից չես կարող հրաժարվել, կրճատել կամ նորից օգտագործել:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">
                <strong className="text-purple-700">{t('Այն, ինչ մնաց')}</strong>
                {t(', արդեն ավելորդ է:')}
              </span>
            </li>
          </ul>

          <p className="break-words">
            {t('Ձեզ սկզբում կարող է բարդ թվալ «Զրո թափոն» ապրելակերպը, սակայն վստահ եղեք՝ շատ արագ կսովորեք: Աղբի քիչ կուտակումը ոչ միայն լավ է շրջակա միջավայրի համար, այլ նաև բարելավում է առողջությունը և խնայում ժամանակ ու գումար:')}
          </p>
          <p className="break-words">
            {t('Հաճախակի ազատվեք այն իրերից, որոնք չեք օգտագործում՝ նվիրելով այն մարդկանց, ովքեր դրա կարիքն ունեն: Ունեցեք shopping list՝ ցուցակ, թե ինչի կարիք իրոք ունեք: Այս դեպքում խանութներով շրջելիս երբեք ավելորդ գնումներ չեք անի՝ այսպես պայքարելով հետագա իրերի կուտակման դեմ: Գնեք բազմակի օգտագործման իրեր, հատկապես երբ դրանք պլաստիկից չեն՝ ափսեներ, բաժակներ, շշեր, կտորից անձեռոցիկներ՝ թղթի փոխարեն: Գնումներից մնացած տոպրակները մի նետեք և հաջորդ անգամ ձեզ հետ խանութ տարեք:')}
          </p>
          <p className="break-words">
            {t('Տարբերակեք ձեր աղբը՝ թուղթ, ապակի, պլաստիկ, ապա իմացեք, թե որոնք են ձեր քաղաքում վերամշակման կետերը, որտեղ կարող եք հանձնել ձեր տարբերակված աղբը:')}
          </p>
          <p className="break-words">
            {t('Վերջերս կատարված ուսումնասիրությունը ցույց է տվել, որ արտադրված 6,3 միլիարդ տոննա պլաստիկ թափոններից միայն 9%-ն է վերամշակվում:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս են թափոններն ազդում մոլորակի և շրջակա միջավայրի վրա')}
          </h3>
          <p className="break-words">
            {t('Թափոնները մեծ ազդեցություն են ունենում մթնոլորտի և շրջակա միջավայրի վրա: Աղբամաններում թափվող աղբն արտազատում է մեթան գազ: Իսկ աշխարհի տարբեր մասերում աղբի մեծ, բաց կույտերի այրումից առաջանում է ածխածնի երկօքսիդ՝ վտանգավոր ծավալով ջերմոցային գազ, որը տաքացնում է մեր մոլորակը:')}
          </p>
          <p className="break-words">
            {t('Էլեկտրական և էլեկտրոնային սարքավորումների թափոնները կարող են նույնպես շատ վնասակար լինել շրջակա միջավայրի համար: Այս թափոններն անվանում են նաև e-waste, որոնք հանգեցնում են օդի աղտոտման: Բացի դրանից՝ էլեկտրական և էլեկտրոնային սարքավորումներից գոյացած թափոնները վտանգավոր են նաև մարդու առողջության համար:')}
          </p>
          <p className="break-words">
            {t('Այսպիսով, ինչ կարելի է անել այս ամենի դեմ պայքարելու համար: Ձեր թափոնների՝ շրջակա միջավայրի վրա ազդեցությունը նվազեցնելու ճանապարհներից մեկը դրանք պատասխանատու կերպով հեռացնելն է, ինչի համար կան հատուկ մասնագիտացված ընկերություններ:')}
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