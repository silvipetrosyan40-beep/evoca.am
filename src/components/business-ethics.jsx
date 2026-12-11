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
      const actionRef = push(ref(db, 'news_detail_business_ethics_clicks'));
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
            to="/hy/blog"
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
              to="/blog/businessss"
              onClick={() => handleTrackAction('Բիզնես', '/blog/businessss', 'breadcrumb')}
              className="hover:text-purple-700 transition-colors shrink-0"
            >
              {t('Բիզնես')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs">
              {t('Բիզնես էթիկա')}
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
                to="/blog/businessss"
                onClick={() => handleTrackAction('Կատեգորիա՝ Բիզնես', '/blog/businessss', 'category_link')}
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide group-hover:text-purple-700 transition-colors">
                  {t('Բիզնես')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Բիզնես էթիկա')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Բիզնեսի էթիկան շատ կարևոր է մեծ փոփոխությունների և սթրեսային իրավիճակներում, ինչպես վերջին օրերին։')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                16.06.2020
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16339589553963/780x585.png"
                  alt={t('Բիզնես էթիկա')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Ի՞նչ է էթիկան: Էթիկա բառը հունարեն ἠθικός՝ էթոս բառից է, որը նշանակում է բնավորություն, սովորություն:')}
            <br />
            {t('Էթիկան բարոյական սկզբունքների ամբողջություն է, որոնցով առաջնորդվում է մարդը այս կամ այն իրավիճակում: Էթիկան սկսվում է այնտեղ, որտեղ օրենքն ավարտվում է:')}
          </p>

          <p className="break-words">
            {t('Բիզնես կամ կորպորատիվ էթիկան էթիկայի տարատեսակ է, որը վերլուծում է բարոյական սկզբունքներն ու խնդիրները, որոնք ծագում են գործարար միջավայրում:')}
          </p>

          <p className="break-words">
            {t('Բիզնես էթիկան ուղղված է սպառողների և ընկերությունների միջև վստահության ապահովմանը: Այն ներառում է գործատու-աշխատող հարաբերությունները, խտրականությունը, անկողմնակալությունը, ազնիվ և անկաշառ գործնական հարաբերությունները, ինչպես նաև բնապահպանական խնդիրներն ու սոցիալական պատասխանատվությունը:')}
          </p>

          <p className="break-words">
            {t('Բիզնես էթիկայի զարգացումը սկսվեց 1960-ականներին, երբ սպառողի դերը հասարակության մեջ աճում էր: Բիզնես դպրոցները սկսեցին դասավանդել «Սոցիալական պատասխանատվություն», ինչի արդյունքում բիզնես էթիկան դարձավ բիզնեսի անբաժանելի մասը:')}
          </p>

          <p className="break-words">
            {t('Դասական տնտեսագետ Ադամ Սմիթը կարծում էր, որ բիզնեսի միակ նպատակը շահույթի մաքսիմալացումն է, և բիզնես էթիկան ավելորդ է:')}
          </p>

          <p className="break-words">
            {t('Բարեբախտաբար, այսօր բիզնեսները գիտակցում են, որ իրենք իրականում պատասխանատու են ոչ միայն շահույթի, այլև հասարակության սոցիալական բարեկեցության համար, քանի որ ապրում և գործում են դրա շրջանակներում:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Բիզնես էթիկայի հիմնական ուղղություններն են՝')}
          </h3>

          <ol className="space-y-4 pl-0.5 sm:pl-2">
            <li className="space-y-1">
              <div className="font-bold text-purple-700 text-base sm:text-lg break-words">
                {t('1. Պատասխանատվություն')}
              </div>
              <p className="text-gray-700 break-words">
                {t('Պատասխանատու լինել մեր կայացրած կամ չկայացրած որոշումների, ինչպես նաև կատարած կամ չկատարած գործողությունների և դրանց հետևանքների համար:')}
              </p>
            </li>
            <li className="space-y-1">
              <div className="font-bold text-purple-700 text-base sm:text-lg break-words">
                {t('2. Հարգանք')}
              </div>
              <p className="text-gray-700 break-words">
                {t('Բարձր հարգանք ցուցաբերել ինքներս մեզ, մյուսներին և մեզ վստահված ռեսուրսներին՝ մարդիկ, փող, հեղինակություն, ուրիշների անվտանգություն և բնության կամ շրջակա միջավայրի ռեսուրսները: Այստեղ կարևոր է նաև տարբեր տեսակետների նկատմամբ հարգանքը:')}
              </p>
            </li>
            <li className="space-y-1">
              <div className="font-bold text-purple-700 text-base sm:text-lg break-words">
                {t('3. Արդարություն')}
              </div>
              <p className="text-gray-700 break-words">
                {t('Կայացնել որոշումներ և գործել անկողմնակալ և օբյեկտիվ:')}
              </p>
            </li>
            <li className="space-y-1">
              <div className="font-bold text-purple-700 text-base sm:text-lg break-words">
                {t('4. Ազնվություն')}
              </div>
              <p className="text-gray-700 break-words">
                {t('Հասկանալ ճշմարտությունը և գործել ճշմարիտ ինչպես մեր հաղորդակցության, այնպես էլ մեր գործողությունների մեջ:')}
              </p>
            </li>
          </ol>

          <p className="break-words">
            {t('Անձնական ու բիզնես էթիկան փոխկապակցված են: Անձերն են ստեղծում բիզնես էթիկան, իսկ բիզնեսներն իրենց քայլերով հետագայում օրինակ են ծառայում անձերի վարքագծի համար:')}
          </p>

          <p className="break-words">
            {t('Ներկայումս բոլոր ընկերություններն ունեն էթիկայի կանոններ, որոնք հստակ սահմանում են աշխատակիցների, ղեկավարության և ընկերության վարքագծի կանոնները, օրինակ՝')}{' '}
            <strong className="text-purple-700 font-medium">
              {t('ազնվություն, ամբողջականություն, թափանցիկություն, հարգանք, հավատարմություն, հուսալիություն և այլն...')}
            </strong>
          </p>

          <p className="break-words">
            {t('Սակայն, կարևոր է ոչ միայն այդ կանոնները հստակ գրված ունենալը, այլ դրանցով իսկապես առաջնորդվելը՝ միշտ, ցանկացած իրավիճակում:')}
          </p>

          <p className="break-words">
            {t('Մարդիկ զգում և տեսնում են բարձր էթիկա ունեցող ընկերություններին, ինչն էլ ուժեղացնում է տվյալ բրենդի հեղինակությունը, մոտիվացնում է աշխատակիցներին, բարձրացնում հաճախորդների լոյալությունը, արդյունքում՝ շահույթը:')}
            <br />
            {t('Ընդ որում, ինչքան մեծ է բիզնեսը, այնքան մեծ է հասարակության հետաքրքրությունը դրա նկատմամբ, արդյունքում՝ նաև էթիկայի սահմաններում գործելու անհրաժեշտությունը:')}
          </p>

          <p className="break-words">
            {t('Բիզնես էթիկայի կանոններին չհետևելը կարող է չափազանց թանկ արժենալ ընկերությունների համար՝ աշխատակիցների վստահության կորուստ, գործընկերների հետ փոխհարաբերություններ վատթարացում, հեղինակության անկում՝ և այս ամենն ուղեկցված ֆինանսական մեծ կորուստներով:')}
          </p>

          <p className="break-words">
            {t('Ոչ էթիկական վարքագիծը վաղ թե ուշ հայտնի է դառնում՝ վերածվելով բիզնես սկանդալների, ինչն էլ միանգամից անդրադառնում է ընկերության վրա՝ կտրուկ նվազեցնելով դրա բաժնետոմսերի արժեքը:')}
          </p>

          <p className="break-words">
            {t('1911թ. Հենրի Ֆորդը՝ ցանկանալով կրճատել արտադրվող մեքենայի արժեքը 11$-ով, սկսեց թողարկել առանց անվտանգության ապահովման մեքենաներ: Արդյունքում նա կրեց ավելի քան 250 մլն. դոլարի կորուստ՝ ընդամենը խախտելով բիզնես էթիկայի կանոնները՝ հանուն թվացյալ կարճատև շահույթի:')}
          </p>

          <p className="break-words">
            {t('Մի քանի ժամանակակից պատմության օրինակ կարելի է գտնել')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleTrackAction(
                  'Evoca.am - Բիզնես էթիկայի օրինակներ',
                  'https://www.evoca.am',
                  'external_link'
                )
              }
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>

          <p className="pt-4 border-t border-purple-50 break-words">
            {t('Առանց սոցիալական պատասխանատվության ոչ մի բիզնես չի կարող գոյատևել և զարգանալ: Բիզնես էթիկան երկարատև ժամանակում նվազեցնում է ծախսերը, աշխատակիցները և ղեկավարները կարևորում են իրենց՝ տվյալ ընկերության մաս կազմելը, ինչն իր հերթին բարձրացնում է աշխատանքի պրոդուկտիվությունը: Այս ամենը մրցակցային առավելություն է տալիս շուկայում: Այսինքն՝ բիզնես էթիկայից շահում են և՛ ընկերության ֆինանսական ցուցանիշները, և՛ հեղինակությունը, և՛ հասարակությունը:')}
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
              to="/blog/business/how-to-start-a-business"
              onClick={() =>
                handleTrackAction(
                  'Ինչպե՞ս սկսել բիզնես։ Guide from A to Z',
                  '/blog/business/how-to-start-a-business',
                  'other_news_card'
                )
              }
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16691870758279/428x321.jpg"
                  alt={t('Ինչպե՞ս սկսել բիզնես։ Guide from A to Z')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Ինչպե՞ս սկսել բիզնես։ Guide from A to Z')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">05.01.2024</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/blog/business/financial-crises"
              onClick={() =>
                handleTrackAction('Ֆինանսական ճգնաժամեր', '/blog/business/financial-crises', 'other_news_card')
              }
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16329967423394/510x383.png"
                  alt={t('Ֆինանսական ճգնաժամեր')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Ֆինանսական ճգնաժամեր')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">06.07.2020</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/blog/business/successful-negotiations"
              onClick={() =>
                handleTrackAction(
                  'Հաջողակ բանակցությունների 10 պատվիրանները',
                  '/blog/business/successful-negotiations',
                  'other_news_card'
                )
              }
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16336139236001/510x383.png"
                  alt={t('Հաջողակ բանակցությունների 10 պատվիրանները')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Հաջողակ բանակցությունների 10 պատվիրանները')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">18.06.2020</span>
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