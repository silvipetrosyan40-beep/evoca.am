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
      const actionRef = push(ref(db, 'news_detail_atm_clicks'));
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
              {t('Ամեն ինչ բանկոմատների մասին')}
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
                {t('Ամեն ինչ բանկոմատների մասին')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Ինչպե՞ս օգտվել բանկոմատից անվտանգ և ապահով:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                31.01.2024
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16679076091685/780x585.jpg"
                  alt={t('Ամեն ինչ բանկոմատների մասին')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Կար ժամանակ, երբ բանկի հետ որևէ գործարք անելու համար պարտադիր էր այցելել բանկ: Սակայն 1960-ականներին հայ գյուտարար Լյութեր Ջորջ Սիմջյանի գյուտը փոխեց աշխարհը՝ թույլ տալով մարդկանց ստանալ գումար և կատարել այլ բանկային գործողություններ՝ առանց բանկ այցելելու կամ բանկային աշխատակցի հետ շփման:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ի՞նչ է բանկոմատը')}
          </h3>
          <p className="break-words">
            <strong className="text-purple-700">{t('Բանկոմատը')}</strong>{' '}
            {t('(ATM - automated teller machine) էլեկտրոնային սարքավորում է, որը հնարավորություն է տալիս քարտով կառավարել բանկային հաշիվներն ու կատարել գործարքներ:')}
          </p>
          <p className="break-words">
            {t('Բանկոմատի միջոցով կարելի է տեսնել Ձեր քարտի մնացորդը և կանխիկացնել գումար: Շատերը բանկոմատից օգտվում են հենց այս նպատակով:')}
          </p>
          <p className="break-words">
            {t('Սակայն ժամանակակից բանկոմատներն ունեն մի շարք հավելյալ հնարավորություններ՝')}
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('մուտք անել կանխիկ գումար Ձեր քարտային հաշվին,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('կատարել տարադրամի փոխանակում,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('կատարել ծառայությունների վճարումներ,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('ստուգել կենսաթոշակային հաշիվը:')}</span>
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Evoca բանկոմատներով կարելի է նաև՝')}
          </h3>

          <ul className="space-y-3.5 sm:space-y-4 pl-1 sm:pl-2">
            <li className="space-y-1">
              <div className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <strong className="text-purple-700 break-words">{t('Ակտիվացնել նոր ստացված քարտը.')}</strong>
              </div>
              <p className="pl-4 sm:pl-5 text-gray-600 text-xs sm:text-sm lg:text-base break-words">
                {t('Քարտի ակտիվացման համար տեղադրեք Ձեր քարտը բանկոմատի մեջ, սեղմեք Քարտի ակտիվացում, մուտքագրեք Ձեր հեռախոսահամարին sms եկած ակտիվացման կոդը և սեղմեք Ուղարկել։ Այսուհետ մուտքագրեք Ձեր նոր PIN կոդը, որից հետո ևս մեկ անգամ կրկնեք այն։ Ձեր քարտն ակտիվ է:')}
              </p>
            </li>
            <li className="space-y-1">
              <div className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <strong className="text-purple-700 break-words">{t('Փոխել քարտի գաղտնաբառը.')}</strong>
              </div>
              <p className="pl-4 sm:pl-5 text-gray-600 text-xs sm:text-sm lg:text-base break-words">
                {t('Քարտի գաղտնաբառը փոխելու համար տեղադրեք Ձեր քարտը բանկոմատի մեջ, սեղմեք Այլ ծառայություններ, ապա PIN-ի փոխություն, և հետևեք հրահանգներին:')}
              </p>
            </li>
            <li className="space-y-1">
              <div className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
                <strong className="text-purple-700 break-words">{t('Կատարել անքարտ կանխիկացում.')}</strong>
              </div>
              <p className="pl-4 sm:pl-5 text-gray-600 text-xs sm:text-sm lg:text-base break-words">
                {t('Անքարտ կանխիկացման համար EvocaTOUCH հավելվածով քարտային կամ այլ հաշիվներից կարող եք կանխիկացնել գումար՝ գեներացնելով 8-անիշ կոդ, ինչպես նաև՝ ակնթարթորեն գումար փոխանցել այլ անձանց՝ անկախ նրանից, թե նրանք որ բանկի հաճախորդ են։ Վերջիններս ստանալով համապատասխան SMS հաղորդագրությունը՝ կարող են մոտենալ ցանկացած Evoca բանկոմատի և Անքարտ կանխիկացում կոճակով վայրկյանական ստանալ ուղարկված գումարը։ Մանրամասները կարող եք տեսնել')}{' '}
                <a
                  href="https://www.evoca.am"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleTrackAction('Evoca.am - Անքարտ կանխիկացում', 'https://www.evoca.am', 'external_link')}
                  className="text-purple-700 underline font-medium hover:text-purple-900"
                >
                  {t('այստեղ')}
                </a>
                {t(':')}
              </p>
            </li>
          </ul>

          <p className="break-words">
            {t('Այլ ծառայություններ բաժնում կարող եք նաև կատարել Քարտից քարտ փոխանցում կամ դիտել Ձեր կենսաթոշակային հաշվի քաղվածքը:')}
          </p>
          <p className="break-words">
            {t('Evoca անհարում NFC բանկոմատներով Դուք կարող եք նույնիսկ գումար կանխիկացնել Ձեր սմարթֆոնով կամ ժամացույցով՝ Apple Pay-ի միջոցով (գաղտնի հուշում՝ շուտով նաև Google Pay-ով)։ Պարզապես մոտեցրեք Ձեր հեռախոսը բանկոմատի այն մասին, որտեղ պատկերված է անհարում վճարման նշանը, այնուհետև մուտքագրեք գաղտնաբառը և կատարեք կանխիկացում:')}
          </p>
          <p className="break-words">
            {t('Evoca բանկոմատների հասցեները կարող եք գտնել')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - Բանկոմատների հասցեներ', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս գումար ստանալ բանկոմատից')}
          </h3>
          <p className="break-words">
            {t('Կախված բանկոմատի մոդելից՝ գումար կանխիկացնելու քայլերը կարող են տարբերվել, սակայն հիմնական տրամաբանությունը նույնն է՝')}
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Տեղադրեք Ձեր քարտը բանկոմատում, իսկ NFC քարտի կամ սմարթֆոնի ու ժամացույցի դեպքում պարզապես մոտեցրեք քարտը բանկոմատի NFC նշանին,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Մուտքագրեք քարտի PIN կոդը,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ընտրեք կանխիկ գումարի չափն առաջարկվող տարբերակներից կամ մուտքագրեք գումարն ինքնուրույն,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Վերցրեք կանխիկ գումարը բանկոմատի դրամարկղից,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Հետևեք բանկոմատի էկրանի ցուցումներին՝ կանխիկացումն ավարտելու համար,')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Չմոռանաք վերցնել քարտը, եթե այն սկզբում տեղադրել էիք բանկոմատում:')}</span>
            </li>
          </ul>

          <p className="break-words">
            {t('Գործարքի վերջում թղթային կտրոն չպահանջելով (եթե վերջինիս անհրաժեշտությունը չկա)՝ Դուք կօգնեք նվազեցնել թղթի կիրառումը և պահպանել բնությունը։ Իսկ գործարքի մասին տեղեկատվությունը կարող եք ստանալ SMS-ով, կամ տեսնել այն Ձեր մոբայլ բանկինգի հավելվածում:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Որքա՞ն գումար կարող եք կանխիկացնել բանկոմատից')}
          </h3>
          <p className="break-words">
            {t('Գումարի կանխիկացման համար սովորաբար սահմանվում է 1 գործարքի, ինչպես նաև՝ օրական բոլոր գործարքների հանրագումարի առավելագույն սահմանաչափեր։ Այս սահմանաչափերը որոշվում են Ձեր քարտը սպասարկող բանկի կողմից։ Այդ գումարները կարելի է փոխխել՝ այցելելով Ձեր բանկ:')}
          </p>
          <p className="break-words">
            {t('Բանկոմատներն նույնպես ունենում են կանխիկացման առավելագույն չափ։ Evoca-ի բանկոմատներից 1 գործարքի ընթացքում կարելի է կանխիկացնել առավելագույնը 400,000 դրամ:')}
          </p>
          <p className="break-words">
            {t('Արտերկիր ճանապարհորդելիս հաշվի առեք նաև, որ բանկոմատներից գումար կանխիկացնելիս Ձեզնից կգանձվի միջնորդավճար։ Միջնորդավճարի չափը սովորաբար սահմանված է լինում Ձեր բանկի կողմից և ունենում է նվազագույն գումար, օրինակ՝ գումարից 1%, սակայն նվազագույնը՝ 1,500 դրամ։ Evoca-ի քարտերի սպասարկման պայմաններին և սակագներին կարող եք ծանոթանալ')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackAction('Evoca.am - Սակագներ և պայմաններ', 'https://www.evoca.am', 'external_link')}
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ի՞նչ անել, երբ քարտը մնում է բանկոմատի մեջ')}
          </h3>
          <p className="break-words">
            {t('Բանկոմատից օգտվելու ընթացքում, եթե Ձեր քարտը պատահմամբ մնում է բանկոմատի մեջ, կարիք չկա անհանգստանալու։ Կարող եք ընդհանրապես ոչինչ չանել։ Քարտը, միևնույն է, կարճ ժամանակահատվածում կհանվի բանկոմատի միջից ու կփոխանցվի Ձեր բանկին։ Ձեր բանկից կապ կհաստատեն Ձեզ հետ, և Դուք կկարողանաք վերցնել Ձեր քարտը՝ անձնագրով կամ նույնականացման քարտով:')}
          </p>
          <p className="break-words">
            {t('Ցանկության դեպքում Դուք կարող եք բանկոմատի վրա նշված հեռախոսահամարով տեղեկացնել բանկոմատի բանկին, որ Ձեր քարտը բանկոմատի մեջ է մնացել, ինչպես նաև՝ զանգահարել Ձեր բանկ ու ժամանակավորապես բլոկավորել քարտը:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Անվտանգության խորհուրդներ բանկոմատից օգտվելիս')}
          </h3>
          <p className="break-words">
            {t('Մենք առանձնացրել ենք մի քանի խորհուրդ բանկոմատից անվտանգ օգտվելու համար, հատկապես՝ երբ ճանապարհորդում եք ու գտնվում Հայաստանից դուրս:')}
          </p>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ուշ ժամերին ընտրեք ավելի լուսավորված, հսկողության տեսախցիկով կահավորված և բաց վայրերում տեղակայված բանկոմատներ։ Բանկի ներսում կամ խանութներում տեղակայված բանկոմատն ավելի ապահով է, քան փոքր փողոցի չլուսավորված անկյունում գտնվողը.')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Մինչև բանկոմատից օգտվելը ուշադրություն դարձրեք՝ արդյոք բանկոմատի մոտակայքում կան կասկածելի անձինք։ Նման մեկին նկատելու դեպքում ավելի լավ է այդ պահին գումար չհանել։ Վերադարձեք ավելի ուշ, կամ օգտվեք այլ բանկոմատից.')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Հայաստանից դուրս կարող եք հանդիպել drive-thru ATM-ների։ Սրանք բանկոմատներ են, որոնցից կարող եք օգտվել անմիջապես մեքենայի միջից։ Այս դեպքում մեքենայի դռները պարզապես պահեք կողպված։ Գումարը հանելու հետո աշխատեք չթողնել այն մեքենայում երևացող հատվածում։ Այն նկատելու դեպքում մեքենայի պատուհանը կարող են կոտրել և հափշտակել գումարը.')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Գաղտնի պահեք Ձեր քարտի PIN կոդը։ Հասարակական վայրում վճարում կատարելիս և PIN կոդը մուտքագրելիս՝ ծածկեք ստեղնաշարը ձեռքով կամ այլ հարմար առարկայով։ Եթե նկատում եք, որ ինչ-որ մեկը չափազանց ուշադիր է նայում ստեղնաշարին, կարող եք խնդրել նրան մի փոքր հեռու կանգնել՝ հարգելով Ձեր ֆինանսական տվյալների գաղտնիությունը.')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Բանկոմատի մոտ կանգնած՝ գումարը մի հաշվեք. այն տեղավորեք դրամապանակի կամ պայուսակի մեջ.')}</span>
            </li>
          </ul>

          <p className="break-words">
            {t('Եվ վերջում՝ քարտի կորուստի դեպքում անհապաղ կապ հաստատեք Ձեր բանկի հետ՝ Evocabank՝ 010605555 կամ 099605555 (Viber, WhatsApp, Telegram) կամ տեղում բլոկավորեք Ձեր քարտը EvocaTOUCH հավելվածում:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('20 փաստ բանկոմատի մասին, որ դեռ չգիտես')}
          </h3>

          <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Միջինում բանկոմատը կիրառվում է ամսական 300 անգամ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Հայաստանում միջինում 100,000 մարդու հաշվարկով տեղադրված է 65 բանկոմատ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Այսօր աշխարհում գործում է ավելի քան 5 միլիոն բանկոմատ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Հայաստանում այսօր գործում է 1,116 բանկոմատ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Ամենաշատ գումարը կանխիկացվում է ուրբաթ օրերին:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Խանութում բանկոմատ տեղադրելուց հետո խանութի վաճառքներն աճում են միջինում 20%-ով:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Առաջին բանկոմատները տրամադրում էին առավելագույնը 14 ԱՄՆ դոլարի գումար:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Բրազիլիայում կան PIN-ի փոխարեն մատնահետքով աշխատող բանկոմատներ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Աշխարհում բանկոմատից կանխիկացման միջին գումարը 60 ԱՄՆ դոլար է:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Պակիստանի Ազգային այգում ծովի մակարդակից 4,879 մետր բարձրության վրա տեղադրված բանկոմատը գրանցվել է աշխարհի ռեկորդների Գինեսի գրքում որպես աշխարհի ամենաբարձր կետում գտնվող բանկոմատ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Միջինում մարդը բանկոմատից օգտվում է ամսական 7.4 անգամ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Աշխարհում օրական տեղադրվում է 280 նոր բանկոմատ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Անվտանգության համար Հայաստանի բանկոմատներում տեղադրված է հատուկ չներկվող ներկ։ Եթե ինչ-որ մեկը ցանկանա վնասել բանկոմատը, թղթադրամները կներկվեն, և այլևս օգտագործման համար պիտանի չլինեն:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Սկզբնական բանկոմատները 6-անիշ PIN-ով էին, սակայն երբ բանկոմատի ժամանակակից մոդելը պատենտավորած Ջոն Շեփարդ Բարոնի կինը՝ Բերնայսը, դժվարացավ հիշել 6-անիշ թիվը, նրա ամուսինը փոխեց սարքն ու այն սարքեց 4-անիշ PIN-ով:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Բանկոմատներից սկզբնական շրջանում օգտվում էին միայն խաղամոլները:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Բանկոմատներ կան անգամ Անտարկտիկայում. Wells Fargo բանկի 2 բանկոմատ տեղադրված են Անտարկտիկայի ՄըքՄուրդո կայանում:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Կանադայում Ուիսթլեր լեռնանցքում, կան ski-thru բանկոմատներ հատուկ դահուկորդների համար։ Դրանք ունեն դահուկներն ու ձեռնոցներն ամրացնելու հատուկ տեղեր, ինչպես նաև՝ ձեռքերը տաքացնող լամպեր:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Բանկոմատների առաջին մոդելները գումարը տրամադրելու հետ քարտը հետ չէին վերադարձնում։ Այն հանվում էր բանկի աշխատակցի կողմից, իսկ քարտատերը վերցնում էր այն բանկից ամեն անգամ օգտվելուց հետո:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0"></span>
              <span className="break-words">{t('Չինաստանում առաջին բանկոմատը տեղադրվել է միայն 1987թ.:')}</span>
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Բանկոմատի ստեղծման մանրամասն պատմությունը')}
          </h3>
          <p className="break-words">
            {t('Բանկոմատը նախագծել է հայ գյուտարար Լյութեր Ջորջ Սիմջյանը 1939թ.-ին ԱՄՆ-ում։ Արտոնագրել է բանկոմատի գյուտն ԱՄՆ-ում 1960թ. նոյեմբերի 15-ին՝ US patent 2960377:')}
          </p>
          <p className="break-words">
            {t('Լյութեր Սիմջյանի կողմից արտոնագրված ավելի քան 200 գյուտերի ցանկում կարելի է գտնել բանկոմատը, ինքնանկարվող տեսախցիկը, ինքնաթիռների թռիչքի արագության ցուցիչը, փոստի անվանակարգման ավտոմատ սարքը, հեռուստահուշարարը և այլն:')}
          </p>
          <p className="break-words">
            {t('Սիմջյանը 15 տարեկանից աշխատել է Յելի բժշկական դպրոցի լուսանկարչական լաբորատորիայում։ 1934թ. Սիմջյանը ստեղծում է ինքնանկարվող լուսանկարչական սարքը, ինչի օգնությամբ նկարվող մարդն ինքն իրեն հեռվում է հատուկ ամրացված հայելում մինչև նկարվելը։ Այսինքն՝ Սիմջյանը նաև առաջին selfie-ի հեղինակն է:')}
          </p>
          <p className="break-words">
            {t('Բանկոմատ ստեղծելու գաղափարն առաջանում է 1939թ։ Բանկերը թերահավատությամբ էին մոտենում հարցին, սակայն Սիմջյանը ստեղծում է սարքը և, կատարելագործելով սարքի հատկությունները, տարիների ընթացքում գրանցում շուրջ 20 արտոնագիր։ Ընդ որում, Սիմջյանն առանձին արտոնագրել է ինչպես թղթադրամի, այնպես էլ մետաղադրամի համար նախատեսված բանկոմատի գյուտերը:')}
          </p>
          <p className="break-words">
            {t('1960թ. Սիմջյանը պայմանագիր է կնքում Citibank-ի հետ՝ իր սարքը 6 ամիս ժամկետով փորձնական շահագործելու մասին։ Սակայն 6 ամիս անց պայմանագիրը չի երկարաձգվում զարմանալորեն ոչ թե տեխնիկական անսարքությունների, այլ պահանջարկի սղության պատճառով։ Մարդիկ պարզապես չէին օգտվում սարքից։ Տարիներ անց, հասարակության աճող պահանջմունքին ընդառաջ գնալով՝ Սիմջյանի նախագծած բանկոմատները կրկին գործի դրվեցին՝ հիմք դնելով ֆինանսների պատմության մի նոր էջի:')}
          </p>
          <p className="pt-4 border-t border-purple-50 break-words">
            {t('Սիմջյանն առևտրային հաջողություններ է գրանցել Երկրորդ համաշխարհային պատերազմի ընթացքում, երբ հայտնաբերել է տարածության օպտիկական չափման մարզման սարքը, որն օգտագործվել է օդաչուների մարզումներում՝ գնահատելու համար ավիատեխնիկայի արագությունն ու միջտարածությունը:')}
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