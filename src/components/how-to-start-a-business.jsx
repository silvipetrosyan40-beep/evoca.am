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
      const actionRef = push(ref(db, 'news_detail_business_guide_clicks'));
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
              to="/blog/businessss"
              onClick={() => handleTrackAction('Բիզնես', '/blog/businessss', 'breadcrumb')}
              className="hover:text-purple-700 transition-colors shrink-0"
            >
              {t('Բիզնես')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs">
              {t('Ինչպե՞ս սկսել բիզնես։ Guide from A to Z')}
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
                {t('Ինչպե՞ս սկսել բիզնես։ Guide from A to Z')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Եթե ուզում եք ունենալ այն, ինչը երբեք չեք ունեցել, սկսեք անել այն, ինչը երբեք չեք արել:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                05.01.2024
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16691870758279/780x585.jpg"
                  alt={t('Ինչպե՞ս սկսել բիզնես։ Guide from A to Z')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Բիզնես ունենալը բոլորի համար էլ գրավիչ է ու ցանկալի, սակայն հարց է ծագում՝ որտեղից սկսել բիզնես:')}
          </p>
          <p className="break-words">
            {t('Ոչ բոլորն են պատկերացնում, թե ինչ պետք է անել կամ ուր դիմել:')}
          </p>
          <p className="break-words">
            <strong className="text-purple-700">{t('Evoca')}</strong>
            {t('-ն պատրաստել է բիզնես սկսելու guide from A to Z՝ իրական, աշխատող խորհուրդներով և քայլերի հերթականությամբ։ Այն կօգնի քեզ քո բիզնես գաղափարը դարձնել իրականություն:')}
          </p>
          <p className="break-words">
            {t('Այստեղ կգտնես անգամ բիզնեսի գրանցման փաստաթղթային և հարկային մանրամասները՝ հղումներով:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Եվ այսպես. որտեղի՞ց սկսել բիզնես')}
          </h3>
          <p className="break-words">
            {t('Նախավառաջ, պետք է ունենալ հստակ')}{' '}
            <strong className="text-purple-700">{t('բիզնես գաղափար')}</strong>
            {t('՝ այսինքն՝ ինչ եք դուք ցանկանում և ինչու։ Միշտ սկսեք Ձեր բիզնես գաղափարը ԻՆՉՈՒ-ից:')}
          </p>
          <p className="break-words">
            {t('Պատասխանեք այս հարցերին՝')}
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ինչո՞ւ եք ուզում սկսել բիզնես, որն է Ձեր նպատակը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ի՞նչ խնդիր է լուծելու Ձեր պրոդուկտը կամ ծառայությունը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ի՞նչով եք Դուք տարբերվելու մրցակիցներից,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ո՞վ է Ձեր թիրախը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ո՞րն է եկամուտ ստանալու Ձեր բանաձևը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ինչպե՞ս եք խթանելու ու զարգացնելու բիզնեսը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ի՞նչ է ձեզ պետք առաջին քայլերն անելու համար:')}</span>
            </li>
          </ul>

          <p className="break-words">
            {t('Կատարեք հետազոտություններ ու վերլուծություններ՝ թե՛ ընդհանուր շուկայում, թե՛ կոնկրետ մրցակիցների շարքում։ Նախքան շուկա մտնելը մշակեք Ձեր բրենդը և հավաքեք հետևորդներ, ովքեր պատրաստ են վճարել Ձեր պրոդուկտի համար:')}
          </p>
          <p className="break-words">
            {t('Բիզնես սկսելու և հաջողելու կարևոր քայլը')}{' '}
            <strong className="text-purple-700">{t('բիզնես պլանի')}</strong>{' '}
            {t('մշակումն է։ Գրագետ գրված բիզնես պլանը կօգնի Ձեզ պատրաստ լինել Ձեր բիզնեսի հետագա մարտահրավերներին:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս ստանալ բիզնեսի պետական գրանցում')}
          </h3>
          <p className="break-words">
            {t('Բիզնես սկսելու մյուս կարևոր մասը թղթաբանությունն է, որը ժամանակատար է, երբեմն՝ անհասկանալի, և կարող է հետ պահել Ձեզ բիզնեսը սկսելուց։ Եթե որոշել եք սկսել սեփական բիզնես Հայաստանում, նախավառաջ պետք է ընտրեք բիզնեսի կազմակերպաիրավական ձևը, ինչը կարող է ազդել ամեն ինչի վրա՝ սկսած հարկերից մինչև պարտավորություններ։ Եթե դժվարանում եք որոշում կայացնել, խորհրդակցեք բիզնես խորհրդատուի, իրավաբանի կամ հաշվապահի հետ:')}
          </p>
          <p className="break-words">
            {t('Որոշեք՝ գրանցվո՞ւմ եք')}{' '}
            <strong className="text-purple-700">{t('անհատ ձեռնարկատեր (ԱՁ)')}</strong>
            {t('՝ թե՞')}{' '}
            <strong className="text-purple-700">{t('իրավաբանական անձ (ԻԱ)')}</strong>
            {t(':')}
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">
                {t('ԱՁ-ն իրավաբանական անձ')}{' '}
                <strong className="text-purple-700">{t('չի')}</strong>{' '}
                {t('համարվում։ Ֆիզիկական անձը հաշվառվում է և ձեռք է բերում ձեռնարկատիրական գործունեություն ծավալելու իրավունք:')}
              </span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">
                {t('ԻԱ է համարվում այն կազմակերպությունը, որը որպես սեփականություն ունի առանձնացված գույք և իր պարտավորությունների համար պատասխանատու է այդ գույքով։ ԻԱ կարող է լինել մի քանի տեսակի՝ ՍՊԸ, ՓԲԸ, ԲԲԸ, ԼՊԸ, ՎԿԸ:')}
              </span>
            </li>
          </ul>

          <p className="break-words">
            {t('Կազմակերպաիրավական ձևն ընտրելուց հետո պետք է կատարել բիզնեսի պետական գրանցում կամ հաշվառում:')}
          </p>
          <p className="break-words">
            <strong className="text-purple-700">{t('Հարկ վճարողի հաշվառման համարը (ՀՎՀՀ)')}</strong>{' '}
            {t('հանդիսանում է բիզնեսի նույնականացման կոդը։ Այն միակն է և ենթակա չէ փոփոխման։ Յուրաքանչյուր կազմակերպություն ունի իր ՀՎՀՀ-ն։ Այն անհրաժեշտ է հարկեր վճարելու, բանկային հաշիվներ բացելու և բիզնեսի այլ կարևոր գործառույթների համար:')}
          </p>
          <p className="break-words">
            {t('ԻԱ և ԱՁ պետական գրանցումն իրականացնելու համար անհրաժեշտ է մոտենալ իրավաբանական անձանց պետական ռեգիստրի գործակալություն՝')}{' '}
            <a
              href="https://www.e-register.am/am/docs/213"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleTrackAction('e-register.am', 'https://www.e-register.am/am/docs/213', 'external_link')
              }
              className="text-purple-700 underline font-medium hover:text-purple-900 break-all"
            >
              www.e-register.am
            </a>
          </p>
          <p className="break-words">
            {t('ԱՁ-ի')}{' '}
            <strong className="text-purple-700">{t('պետական հաշվառման')}</strong>{' '}
            {t('համար անհրաժեշտ է պետական ռեգիստրի գործակալություն ներկայացնել անձնագիր և սոցիալական քարտ կամ նույնականացման (ID) քարտ։ Դուք տեղում լրացնում եք ԱՁ-ի գրանցման դիմում և վճարում պետական տուրք՝ 3,000 դրամ, լիազորված անձի կողմից դիմում ներկայացվելու դեպքում՝ նաև լիազորագիր (նոտարական վավերացում չի պահանջվում)։ Նշված փաստաթղթերի ներկայացումից հետո ԱՁ-ն հաշվառվում է և ստանում է ՀՎՀՀ:')}
          </p>
          <p className="break-words">
            {t('ԻԱ')}{' '}
            <strong className="text-purple-700">{t('գրանցման')}</strong>{' '}
            {t('համար իրավունք ունեն դիմել հիմնադիրները, գործադիր մարմնի ղեկավարը, լիազորված անձը։ Դիմողը իրավաբանական անձի պետական գրանցման համար գործակալություն է ներկայացնում՝')}
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('դիմում (լրացվում է տեղում),')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('իրավաբանական անձ հիմնադրելու մասին հիմնադիրների որոշումը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('իրավաբանական անձի կանոնադրությունը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('պետական տուրքի վճարումը հավաստող փաստաթուղթ (պետական տուրքի դրույքաչափը կախված է կազմակերպաիրավական տեսակից),')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('իրավաբանական անձի գործադիր մարմնի ղեկավարի անձնագրային տվյալները և սոցիալական քարտի համարը կամ նշում անձի՝ սոցիալական քարտից հրաժարվելու մասին, և համապատասխան տեղեկանքի համարը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('էլեկտրոնային փոստի հասցե:')}</span>
            </li>
          </ul>

          <p className="break-words">
            {t('Բիզնեսի գրանցման ժամանակ կարևոր է իմանալ, թե ինչ տեսակի գործունեություն եք իրականացնելու։')}{' '}
            <strong className="text-purple-700">{t('Գործունեության տեսակները')}</strong>{' '}
            {t('համապատասխան կոդերով կարող եք գտնել')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - Գործունեության տեսակներ', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
          </p>
          <p className="break-words">
            {t('Գործունեության որոշ տեսակների համար անհրաժեշտ է ունենալ լիցենզիա:')}
          </p>
          <p className="break-words">
            {t('ԻԱ և ԱՁ պետական գրանցումը կարող է իրականացվել նաև օնլայն՝')}{' '}
            <a
              href="https://www.e-register.am/am/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleTrackAction('e-register.am online', 'https://www.e-register.am/am/', 'external_link')
              }
              className="text-purple-700 underline font-medium hover:text-purple-900 break-all"
            >
              www.e-register.am
            </a>{' '}
            {t('(Ուղեցույց բաժնում ներկայացված են անհրաժեշտ փաստաթղթերը):')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս ստանալ բիզնեսի հարկային հաշվառում')}
          </h3>
          <p className="break-words">
            {t('ՀՎՀՀ ստանալը նշանակում է, որ Դուք արդեն ունեք հարկային գրանցում:')}
          </p>
          <p className="break-words">
            {t('ՀՀ-ում հարկային հաշվետվությունները ներկայացվում են առցանց։ Պետական գրանցում և ՀՎՀՀ ստանալուց հետո անհրաժեշտ է գրանցվել հարկային մարմնի էլեկտրոնային համակարգում՝')}{' '}
            <a
              href="https://file-online.taxservice.am/pages/loginPage.jsf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleTrackAction(
                  'file-online.taxservice.am',
                  'https://file-online.taxservice.am/pages/loginPage.jsf',
                  'external_link'
                )
              }
              className="text-purple-700 underline font-medium hover:text-purple-900 break-all"
            >
              file-online.taxservice.am
            </a>
          </p>
          <p className="break-words">
            {t('ԱՁ-ն կամ ԻԱ-ն ՀՎՀՀ ստանալուց հետո 20 օրացուցային օրվա ընթացքում պետք է հարկային մարմին ներկայացնի օնլայն հայտ՝ հարկման ռեժիմ ընտրելու մասին։ Հարկման ռեժիմի ընտրությունը բիզնես գործունեության կարևորագույն փուլերից է։')}{' '}
            <strong className="text-purple-700">{t('Հարկման 3 ռեժիմներն են՝')}</strong>
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Միկրոձեռնարկատիրության (մինչև 24 մլն. դրամ իրացման շրջանառություն ունեցող բիզնեսները ազատվում են միկրոձեռնարկատիրության մասով առաջացող հարկերից),')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Շրջանառության հարկի (հարկը հաշվարկվում է շրջանառությունից ֆիքսված տոկոսադրույքով՝ կախված գործունեության տեսակից),')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ընդհանուր հարկման (20% ԱԱՀ + 18% շահութահարկ):')}</span>
            </li>
          </ul>

          <p className="break-words">
            {t('Գործունեության տեսակից կախված՝ կարող է սահմանվել նաև ակցիզային հարկ, բնապահպանական հարկ կամ այլ հարցեր։ Հարկման ռեժիմի ընտրության ժամանակ անհրաժեշտ է հաշվի առնել ՀՀ հարկային օրենսգրքով սահմանված գործունեության տեսակների սահմանափակումները:')}
          </p>
          <p className="break-words">
            {t('Ձեր բիզնեսի ֆինանսական և հարկային հաշվետվությունները կազմելու համար կարող եք ունենալ հաշվապահ, որը կօգնի կատարել հաշվարկները, ձևակերպել և վճարել Ձեր գործունեության հետ կապված բոլոր հարկերը:')}
          </p>
          <p className="break-words">
            {t('Հիշեք կատարել Ձեր')}{' '}
            <strong className="text-purple-700">{t('հարկային պարտավորությունները')}</strong>
            {t('։ Իսկ կախված բիզնեսի տեսակից՝ հաճախ կարևոր է նաև ապահովագրել բիզնեսը և անձնական ակտիվները:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս բացել բանկային հաշիվ')}
          </h3>
          <p className="break-words">
            {t('Բիզնեսի գրանցումից անմիջապես հետո անհրաժեշտ է բացել')}{' '}
            <strong className="text-purple-700">{t('բանկային հաշիվ')}</strong>{' '}
            {t('բիզնեսի համար։ Կարևոր է ընտրել Ձեր բիզնես կարիքներին համապատասխան բանկ։ Այս առանձին բանկային հաշիվը կօգնի կառավարել Ձեր բիզնես միջոցները՝ առանձնացնելով դրանք անձնական միջոցներից։ Կազմակերպության համար բանկային հաշիվ բացելու համար անհրաժեշտ է պետական գրանցման վկայականի բնօրինակը, ինչպես նաև՝')}
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('ԱՁ դեպքում՝ հաշվառված անձի անձնագիրը և սոցիալական քարտը կամ նույնականացման քարտը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('ԻԱ դեպքում՝ կանոնադրության բնօրինակը, տնօրենի անձնագիրը և սոցիալական քարտը կամ նույնականացման քարտը, հիմնադիրների անձնագրի և սոցիալական քարտի պատճենները կամ նույնականացման քարտի պատճենները:')}</span>
            </li>
          </ul>

          <p className="break-words">
            {t('Հիշեցնենք, որ ԱՁ-ի համար առանձին բանկային հաշիվ բացելը պարտադիր չէ՝ ի տարբերություն ԻԱ-ի։ Իմացեք ավելին՝')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleTrackAction('Evoca.am - Բիզնես բանկային հաշիվ բացելու մասին', 'https://www.evoca.am', 'external_link')
              }
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('բիզնես բանկային հաշիվ բացելու մասին')}
            </a>
          </p>
          <p className="break-words">
            {t('Բանկային հաշիվ բացելուց հետո Ձեզ անհրաժեշտ է')}{' '}
            <strong className="text-purple-700">{t('բանկային բիզնես քարտ')}</strong>
            {t('՝ որի միջոցով կկատարեք բիզնեսի համար վճարումներ և գնումներ։ Ի դեպ, միջազգային բիզնես քարտերի համար հաճախ գործում են լրացուցիչ առաջարկներ ՀՀ տարածքում և դրանից դուրս։ Բիզնես քարտի մանրամասներին կարող եք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - Բիզնես քարտ', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
          </p>
          <p className="break-words">
            {t('Հաջորդ կարևոր քայլը՝ որոշել, թե ինչպես է Ձեր բիզնեսը')}{' '}
            <strong className="text-purple-700">{t('ստանալու վճարումներ')}</strong>
            {t('։ Բանկային քարտերով կամ ժամանակակից այլ տարբերակներով (Apple Pay, Google Pay) վճարումներ ընդունելու համար պետք է ունենաք POS տերմինալ, կամ mPOS՝ mobile POS ծառայություն։ POS-ի ֆունկցիոնալին կարող եք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - POS', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t('՝ mPOS-ի մանրամասներին և տեղադրման ընթացակարգին ծանոթացեք')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - mPOS', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
          </p>
          <p className="break-words">
            {t('Եթե Ձեր բիզնեսը ենթադրում է ապրանքների և ծառայությունների')}{' '}
            <strong className="text-purple-700">{t('օնլայն վաճառք՝ կայքի կամ հավելվածի միջոցով')}</strong>
            {t('՝ Ձեզ անհրաժեշտ է ներդնել նաև V-POS՝ վիրտուալ վճարային համակարգ՝ հարմարավետ, անվտանգ և արագ վճարումներ ընդունելու համար։ Մանրամասները ներկայացված են')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - V-POS', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
          </p>
          <p className="break-words">
            {t('Ձեր բիզնեսին անհրաժեշտ կլինի նաև ՀԴՄ սարք, որը յուրաքանչյուր գնման ժամանակ պետք է տրամադրի ՀԴՄ կտրոն։ Ի դեպ, կարող եք վաճառքի կետում տեղադրել 1 ընդհանուր սարք, որը կկատարի և՛ ՀԴՄ սարքի, և՛ POS տերմինալի ֆունկցիոնալը:')}
          </p>
          <p className="break-words">
            {t('POS, V-POS կամ ՀԴՄ POS տեղադրելու համար կարող եք դիմել Ձեր բանկ կամ պարզապես օնլայն հայտ ներկայացնել')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - POS հայտ', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
          </p>
          <p className="break-words">
            {t('Ձեզ անհրաժեշտ կլինի նաև')}{' '}
            <strong className="text-purple-700">{t('ֆինանսական software ծրագրեր')}</strong>{' '}
            {t('Ձեր բիզնեսի ֆինանսական մասը վարելու համար։ Ֆինանսական ծրագրերին կարող եք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleTrackAction('Evoca.am - Ֆինանսական ծրագրեր', 'https://www.evoca.am', 'external_link')
              }
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
          </p>
          <p className="break-words">
            {t('Մեր օրերում բիզնեսի համար առանցքային նշանակություն ունի վերջինիս')}{' '}
            <strong className="text-purple-700">{t('օնլայն ներկայացվածությունը')}</strong>
            {t('։ Կախված բիզնեսի տեսակից ու ոլորտից՝ Ձեզ անհրաժեշտ կլինի բիզնես կայք, սոցկայքեր և օնլայն այլ հարթակներ։ Բիզնես կայքի ստեղծման համար անհրաժեշտ է նաև կատարել domain-ի (դոմենի) գրանցում։ Դոմենի անունն ընտրելիս՝ ցանկալի է, որ այն լինի հեշտ հիշվող և պարունակի Ձեր բիզնեսի անունը, այնուհետև պետք է կատարել օնլայն ստուգում արդյոք այն ազատ է, ապա կատարում ենք մոտ 8,000 դրամ վճարում 1 տարվա համար։ Դոմենի կարելի է գտնել ու գնել')}{' '}
            <a
              href="https://www.domain.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('domain.com', 'https://www.domain.com/', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900 break-all"
            >
              www.domain.com
            </a>{' '}
            {t('կամ')}{' '}
            <a
              href="https://www.godaddy.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Godaddy', 'https://www.godaddy.com', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900 break-all"
            >
              Godaddy
            </a>{' '}
            {t('կայքերից:')}
          </p>
          <p className="break-words">
            {t('Կախված Ձեր ոլորտից և ծառայություններից՝ օգտագործեք Facebook, Instagram, LinkedIn, Viber, WhatsApp և այլ հարթակներ ու հավելվածներ:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս ներգրավել ֆինանսական միջոցներ')}
          </h3>
          <p className="break-words">
            {t('Հաճախ բիզնես գործունեության ընթացքում առաջանում են պարտադիր, չնախատեսված ծախսեր, որոնց կարգավորման համար անհրաժեշտ է ֆինանսական միջոցների ներգրավում։ Ձեր բիզնեսի համար ֆինանսավորում ձեռք բերելու լավագույն միջոցներն են՝ ներդրողները, դրամահավաքը, և բիզնես վարկը:')}
          </p>
          <p className="break-words">
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t('-ն առաջարկում է')}{' '}
            <strong className="text-purple-700">{t('փոքր և միջին բիզնես վարկեր')}</strong>
            {t('։ Կարող եք լրացնել օնլայն հայտ մեր կայքում')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - Բիզնես վարկեր', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t('՝ և մեր անհատական բիզնես խորհրդատուն կապ կհաստատի Ձեզ հետ 1 աշխատանքային օրվա ընթացքում՝ պատասխանելով Ձեր բոլոր հարցերին:')}
          </p>
          <p className="break-words">
            {t('Evoca բիզնես բոլոր վարկատեսակներին կարող եք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                handleTrackAction('Evoca.am - Բոլոր վարկատեսակները', 'https://www.evoca.am', 'external_link')
              }
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>{' '}
            {t('կամ զանգահարել')}{' '}
            <strong className="text-purple-700">010605555</strong>{' '}
            {t('կամ գրել մեզ')}{' '}
            <strong className="text-purple-700">099605555</strong>{' '}
            {t('համարով՝ Viber, WhatsApp, Telegram:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս զարգացնել բիզնեսը')}
          </h3>
          <p className="break-words">
            {t('Եթե ուզում եք ավելի խորը գիտելիքներ ստանալ բիզնեսի մասին, կարող եք այցելել օնլայն և օֆլայն բիզնես դասընթացների:')}
          </p>
          <p className="break-words">
            {t('Եվ հիշեք՝ բիզնես սկսելուց որքան էլ մանրակրկիտ նախապատրաստվեք, կլինեն իրավիճակներ, որոնք չէիք կանխատեսել։ Այդ պատճառով բիզնեսում հաջողելու համար պետք է սովորել լինել ճկուն և արագ արձագանքել փոփոխվող իրավիճակներին:')}
          </p>
          <p className="break-words">
            {t('Հավատացեք Ձեր ուժերին, հավատացեք Ձեր գաղափարին, մի վախեցեք փորձեր կատարել, մի վախեցեք ձախողել, փորձեք նոր լուծումներ, նոր ճանապարհներ՝ Ձեր նպատակին հասնելու համար։ Մի լսեք շրջապատի սուբյեկտիվ մեկնաբանությունները, օրինակդ վերցրեք հաջողակ մարդկանցից, ովքեր ունեն փորձ։ Մի վախեցեք խորհուրդ հարցնել կամ օգնություն խնդրել ոլորտի առաջատարներից։ Կենտրոնացեք նպատակի վրա, հավաքեք ուժերն ու պարզապես սկսեք:')}
          </p>
          <p className="pt-4 border-t border-purple-50 break-words">
            {t('Ու հիշեք՝ ապագան կանխատեսելու լավագույն ձևն այն կերտելն է:')}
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