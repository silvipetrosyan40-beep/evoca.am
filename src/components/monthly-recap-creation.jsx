import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ref, push, set } from 'firebase/database';
import { db } from '../../firebase';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t, i18n } = useTranslation();

  const handleTrackAction = async (label, targetPath, itemType = 'link') => {
    try {
      const actionRef = push(ref(db, 'news_detail_monthly_recap_clicks'));
      await set(actionRef, {
        label,
        itemType,
        targetPath,
        language: i18n.language,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Realtime Database error:', error);
    }
  };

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
            to="/news/all"
            onClick={() => handleTrackAction('Վերադառնալ', '/news/all', 'back_button')}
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
            <Link
              to="/"
              onClick={() => handleTrackAction('Գլխավոր', '/', 'breadcrumb')}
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
            <Link
              to="/hy/blog"
              onClick={() => handleTrackAction('Բլոգ', '/hy/blog', 'breadcrumb')}
              className="hover:text-purple-700 transition-colors shrink-0"
            >
              {t('Բլոգ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link
              to="/hy/blog/lifestyle-blogs"
              onClick={() => handleTrackAction('Կենսակերպ', '/hy/blog/lifestyle-blogs', 'breadcrumb')}
              className="hover:text-purple-700 transition-colors shrink-0"
            >
              {t('Կենսակերպ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs">
              {t('Monthly Recap')}
            </span>
          </nav>
        </div>

        {/* 2. Վերնագրի և մեծ նկարի բլոկ */}
        <div className="relative min-w-0">
          {/* Ձախ կողմի սոցիալական կոճակներ (Desktop-ի համար) */}
          <div className="hidden lg:flex flex-col space-y-2 absolute -left-14 top-0">
            <a
              href="#facebook"
              onClick={() => handleTrackAction('Facebook', '#facebook', 'social_share')}
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">f</span>
            </a>
            <a
              href="#linkedin"
              onClick={() => handleTrackAction('LinkedIn', '#linkedin', 'social_share')}
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">in</span>
            </a>
            <a
              href="#instagram"
              onClick={() => handleTrackAction('Instagram', '#instagram', 'social_share')}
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
                onClick={() =>
                  handleTrackAction('Կատեգորիա՝ Կենսակերպ', '/hy/blog/lifestyle-blogs', 'category_link')
                }
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide group-hover:text-purple-700 transition-colors">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Monthly Recap')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Monthly Recap-ն օգնում է ամփոփել ամիսը, հասկանալ ձեռքբերումները, բաց թողածները և փոքր քայլերով կատարել մեծ ու արդյունավետ փոփոխություներ։')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                05.01.2026
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17683779856926/780x585.png"
                  alt={t('Monthly Recap')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Մենք հաճախ շտապում ենք առաջ՝ նոր նպատակներ, նոր պլաններ, նոր ամիսներ: Բայց արդյո՞ք կանգ ենք առնում և հարցնում ինքներս մեզ.')}{' '}
            <strong className="text-purple-700">{t('«Ի՞նչ տվեց ինձ այս ամիսը»')}</strong>
            {t(':')}
          </p>

          <p className="break-words">
            {t('Այստեղ օգնության է գալիս')}{' '}
            <strong className="text-purple-700">{t('Monthly Recap')}</strong>
            {t('-ը:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ի՞նչ է Monthly Recap-ը')}
          </h3>
          <p className="break-words">
            {t('Monthly Recap-ն ամիսն ամփոփելու պարզ, բայց շատ արդյունավետ մեթոդ է: Այն օգնում է ամփոփել նախորդ ամիսը ոչ թե քննադատությամբ, այլ՝ վերլուծությամբ, հասկանալ՝ ինչն է աշխատել, ինչը՝ ոչ, և ինչ կարելի է անել հաջորդ ամիսն ավելի արդյունավետ դարձնելու համար:')}
          </p>
          <p className="break-words">
            {t('Evoca notebook-ում սա հենց այն հատվածն է, որը սպասում է քեզ յուրաքանչյուր ամսվա վերջում:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս է սա աշխատում')}
          </h3>
          <ul className="space-y-3 pl-0.5 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Ուղեղն ավելի լավ է սովորում փորձից, երբ այն ամփոփվում է:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Ամսական վերլուծությունը բարձրացնում է ինքնագիտակցությունը:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Մարդիկ, ովքեր պարբերաբար ամփոփում են իրենց ամիսը, ավելի արագ են ձևավորում նոր, օգտակար սովորություններ:')}</span>
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս կատարել Monthly Recap (իրական օրինակներ)')}
          </h3>
          <p className="break-words">
            {t('Ամսվա վերջում կարող ես պատասխանել մի քանի պարզ հարցի.')}
          </p>

          <div className="space-y-5 sm:space-y-6 pt-2">
            {/* 1 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h4 className="text-base sm:text-lg font-bold text-purple-700 break-words">
                {t('1. Ի՞նչն էր ինձ մոտիվացնում այս ամիս')}
              </h4>
              <p className="font-semibold text-gray-800">{t('Օրինակներ՝')}</p>
              <ul className="space-y-2 pl-0.5 sm:pl-2">
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Նոր նախագծի մեկնարկը, որտեղ զգացի, որ իմ գաղափարները կարևոր են և լսված:')}</span>
                </li>
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Ձեռք բերեցի նոր սովորություն՝ ամեն օր 20 րոպե քայլել:')}</span>
                </li>
              </ul>
            </section>

            {/* 2 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h4 className="text-base sm:text-lg font-bold text-purple-700 break-words">
                {t('2. Ի՞նչ սովորեցի')}
              </h4>
              <p className="font-semibold text-gray-800">{t('Օրինակներ՝')}</p>
              <ul className="space-y-2 pl-0.5 sm:pl-2">
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Սովորեցի նոր մասնագիտական գործիքներ')}</span>
                </li>
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Սովորեցի արդյունավետ ժամանակի կառավարում')}</span>
                </li>
              </ul>
            </section>

            {/* 3 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h4 className="text-base sm:text-lg font-bold text-purple-700 break-words">
                {t('3. Ի՞նչ դժվարություններ հաղթահարեցի')}
              </h4>
              <p className="font-semibold text-gray-800">{t('Օրինակներ՝')}</p>
              <ul className="space-y-2 pl-0.5 sm:pl-2">
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Կազմեցի ամենաբարդ հաշվետվությունը')}</span>
                </li>
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Վերջապես հանձնեցի մեքենայի գործնական քննությունը')}</span>
                </li>
              </ul>
            </section>

            {/* 4 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h4 className="text-base sm:text-lg font-bold text-purple-700 break-words">
                {t('4. Ինչո՞վ եմ հպարտ')}
              </h4>
              <p className="font-semibold text-gray-800">{t('Օրինակներ՝')}</p>
              <ul className="space-y-2 pl-0.5 sm:pl-2">
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Ավարտեցի նոր նախագիծը՝ առանց վերջնաժամկետը խախտելու')}</span>
                </li>
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Ընդունվեցի Harvard բիզնես դպրոց')}</span>
                </li>
              </ul>
            </section>

            {/* 5 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h4 className="text-base sm:text-lg font-bold text-purple-700 break-words">
                {t('5. Ումի՞ց կամ ինչի՞ց եմ շնորհակալ')}
              </h4>
              <p className="font-semibold text-gray-800">{t('Օրինակներ՝')}</p>
              <ul className="space-y-2 pl-0.5 sm:pl-2">
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Ղեկավարիս և թիմակիցներիս՝ աջակցության համար')}</span>
                </li>
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Կատվիս՝ ինձ ուրախ և դրական լիցքեր փոխանցելու համար')}</span>
                </li>
              </ul>
            </section>

            {/* 6 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h4 className="text-base sm:text-lg font-bold text-purple-700 break-words">
                {t('6. Ինչպե՞ս կարող եմ հաջորդ ամիսն ավելի լավը դարձնել')}
              </h4>
              <p className="font-semibold text-gray-800">{t('Օրինակներ՝')}</p>
              <ul className="space-y-2 pl-0.5 sm:pl-2">
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Ավելի հստակ սահմանել աշխատանքային առաջնահերթությունները և պահպանել աշխատանք-կյանք բալանսը:')}</span>
                </li>
                <li className="flex items-start space-x-2.5 sm:space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                  <span className="break-words">{t('Գնել սպորտ փաթեթ և անցնել առողջ ապրելակերպի:')}</span>
                </li>
              </ul>
            </section>
          </div>

          <div className="pt-4 border-t border-purple-50 space-y-2">
            <p className="break-words">
              {t('Monthly Recap-ը ոչ հաշվետվություն է, ոչ պարտավորություն և ոչ էլ՝ քննություն:')}
            </p>
            <p className="font-medium text-gray-800 break-words">
              {t('Ամսվա վերջում մի քանի րոպե հատկացնելով այս հարցերին՝ դու ոչ միայն ամփոփում ես նախորդ ամիսն, այլ նաև ձևավորում ես հաջորդ ամսվա որակը:')}
            </p>
          </div>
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
              onClick={() =>
                handleTrackAction(
                  'Habit Tracker',
                  '/blog/lifestyle-blogs/monthly-recap-creation',
                  'other_news_card'
                )
              }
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
              onClick={() =>
                handleTrackAction(
                  'Եվրոպայի լավագույն 5 Christmas Market-ները',
                  '/blog/lifestyle-blogs/top-5-christmas-markets-in-europe',
                  'other_news_card'
                )
              }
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
              onClick={() =>
                handleTrackAction(
                  'Սև ուրբաթի իրական գույնը',
                  '/blog/lifestyle-blogs/black-friday-2025-complete-guide-by-evoca',
                  'other_news_card'
                )
              }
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