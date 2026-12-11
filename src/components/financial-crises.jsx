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
      const actionRef = push(ref(db, 'news_detail_financial_crises_clicks'));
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
              {t('Ֆինանսական ճգնաժամեր')}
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
                {t('Ֆինանսական ճգնաժամեր')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('ֆինանսատնտեսական ճգնաժամերը հանգեցնում են շահույթի ծավալների կրճատման, ֆոնդային ու ֆինանսական շուկաների անկայունության:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                06.07.2020
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16329967423394/780x585.png"
                  alt={t('Ֆինանսական ճգնաժամեր')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Սակայն ճգնաժամերը նաև բացահայտում են տնտեսական համակարգում առկա թերությունները և օգնում շտկել դրանք:')}
          </p>
          <p className="break-words">
            {t('Իսկ ճգնաժամ վերապրած պետություններն արդյունքում դառնում են առավել կենսունակ և արագ հարմարվում արտաքին միջավայրում տեղի ունեցող փոփոխություններին:')}
          </p>
          <p className="font-medium text-gray-800 break-words">
            {t('Վերհիշենք համաշխարհային մի քանի խոշոր ճգնաժամեր:')}
          </p>

          <div className="space-y-6 sm:space-y-8 pt-2">
            {/* 1857 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('1857թ. ճգնաժամ')}</span>
              </h3>
              <p className="break-words">
                {t('Առաջին համաշխարհային տնտեսական ճգնաժամը, որը մեծ հարված հասցրեց ԱՄՆ-ի, Անգլիայի, Գերմանիայի և Ֆրանսիայի տնտեսություններին ու հասարակական կյանքին, տեղի է ունեցել 1857թ.:')}
              </p>
              <p className="break-words">
                {t('Ճգնաժամը սկսվեց ԱՄՆ-ից. պատճառը երկաթուղային ընկերությունների զանգվածային սնանկացումն ու արժեթղթերի շուկայի փլուզումն էր, որին էլ հետևեց բանկային համակարգի ճգնաժամը: ԱՄՆ-ից ճգնաժամը փոխանցվեց Անգլիա, իսկ հետո նաև մայրցամաքային Եվրոպա: Բորսային տատանումները հասան անգամ Հարավային Ամերիկայի երկրներ: Ճգնաժամի ժամանակահատվածում ԱՄՆ-ում պողպատի արտադրությունը կրճատվեց 20%-ով, բամբակի օգտագործումը՝ 27%-ով: Անգլիայում ամենաշատը տուժեց նավաշինական արդյունաբերությունը, որի անկումը կազմեց 26%: Գերմանիայում պողպատի օգտագործումը կրճատվեց 25%-ով, Ֆրանսիայում պողպատի ձուլումը և բամբակի օգտագործումը՝ 13%-ով:')}
              </p>
            </section>

            {/* 1873 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('1873թ. ճգնաժամ')}</span>
              </h3>
              <p className="break-words">
                {t('Հերթական համաշխարհային տնտեսական ճգնաժամը սկսվեց 1873թ. Ավստրիայում և Գերմանիայում:')}
              </p>
              <p className="break-words">
                {t('Ճգնաժամը սկսվեց Լատինական Ամերիկայի երկրներից, ապա Գերմանիայում ու Ավստրիայում անշարժ գույքի չհիմնավորված թանկացում եղավ, որտեղ գների վերելքն ավարտվեց 1873թ. մայիսին, ապա Վիեննայի ֆոնդային բորսան փլուզվեց:')}
              </p>
              <p className="break-words">
                {t('Վիեննային հետևեցին Ցյուրիխի և Ամստերդամի ֆոնդային բորսաները: ԱՄՆ-ում բանկային խուճապը սկսվեց Նյու Յորքի բորսայում արժեթղթերի կտրուկ անկմամբ:')}
              </p>
              <p className="break-words">
                {t('Այս տնտեսական ճգնաժամը ամենաերկարն էր կապիտալիզմի պատմության մեջ. այն ավարտվեց միայն 1878թ.:')}
              </p>
            </section>

            {/* 1929-1939 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('1929-1939թթ. Մեծ դեպրեսիա (Սև հինգշաբթի) կամ Ուոլ Սթրիթ')}</span>
              </h3>
              <p className="break-words">
                {t('Սա 20-րդ դարի ամենախոշոր ֆինանսական և տնտեսական աղետն էր: Շատերը կարծում են, որ Մեծ դեպրեսիայի պատճառը 1929թ. Wall Street-ի բանկիրների ու ներդրումային ընկերությունների՝ փողի նկատմամբ ագահությունն էր, ինչը հետագայում էլ ավելի սրվեց ԱՄՆ կառավարության թերի որոշումների պատճառով:')}
              </p>
              <p className="break-words">
                {t('Մեծ Դեպրեսիան տևեց գրեթե 10 տարի և հանգեցրեց եկամտի զանգվածային կորստի և գործազրկության բարձր մակարդակի: 1933թ. ճգնաժամի գագաթնակետին ԱՄՆ-ում գործազրկության մակարդակը հասավ գրեթե 25%: Նյու Յորքի բորսայում բաժնետոմսերի կտրուկ անկում տեղի ունեցավ 60-70%-ով:')}
              </p>
              <p className="break-words">
                {t('Ամեն ինչ փլուզվեց մի գիշերում: Այս ճգնաժամի ընթացքում արդյունաբերական արտադրությունն ԱՄՆ-ում նվազեց 46%-ով, Մեծ Բրիտանիայում՝ 24%-ով, Գերմանիայում՝ 41%-ով, Ֆրանսիայում՝ 32%-ով: Պաշտոնական տվյալներով 1933թ. 32 զարգացած երկրներում գրանցված էր 30 մլն գործազուրկ, ԱՄՆ-ում՝ 14 մլն:')}
              </p>
            </section>

            {/* 1958 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('1958թ. Սուեզի ճգնաժամ')}</span>
              </h3>
              <p className="break-words">
                {t('Եգիպտոսի կառավարությունը 1956թ. հուլիսի 26-ին ազգայնացրեց Սուեզի ջրանցքը: Իրենց խախտված դիրքերը Եգիպտոսում վերականգնելու և արաբական աշխարհում ազգային-ազատագրական շարժումներին հարված հասցնելու նպատակով Անգլիան և Ֆրանսիան, օգտագործելով Իսրայելին, ռազմական ագրեսիա ձեռնարկեցին Եգիպտոսի դեմ:')}
              </p>
              <p className="break-words">
                {t('Սուեզի ջրանցքը փակվեց 6 ամսով, որի արդյունքում կրճատվեցին առևտրի ծավալները, բարձրացան ծախսերը և հետաձգվեցին առաքումները՝ ազդելով երկրի տնտեսության վրա:')}
              </p>
            </section>

            {/* 1973 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('1973թ. ճգնաժամ')}</span>
              </h3>
              <p className="break-words">
                {t('ԱՄՆ-ում սկիզբ առած տնտեսական ճգնաժամն իր ընդգրկմամբ, տևողությամբ, խորությամբ և կործանարար ուժով զգալիորեն գերազանցեց 1957-58թթ. համաշխարհային տնտեսական ճգնաժամը և իր որոշ բնութագրերով ավելի մոտ էր 1929-33թթ. ճգնաժամին:')}
              </p>
              <p className="break-words">
                {t('1973թ. տեղի ունեցավ նաև առաջին էներգետիկ ճգնաժամը, քանի որ նավթ արտահանող երկրների՝ ՕՊԷԿ-ի անդամները նավթի գները բարձրացնելու նպատակով նվազեցրին նավթի արդյունահանումը: 1973թ. հոկտեմբերի 16-ին նավթի մեկ բարելը թանկացավ 67%-ով՝ 3-ից հասնելով 5 դոլարի: 1974թ. նավթի մեկ բարելն արդեն արժեր 12 դոլար:')}
              </p>
            </section>

            {/* 1997-1998 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('1997-1998թթ. Ասիական ճգնաժամ')}</span>
              </h3>
              <p className="break-words">
                {t('Հարավարևելյան Ասիայի ֆինանսատնտեսական ճգնաժամն ուժգնացավ 1997թ. հուլիսին և 1990-ականների վերջերին լուրջ ցնցում ստեղծեց համաշխարհային շուկայում: Ճգնաժամի իրական պատճառը «ասիական վագրերի»՝ Հարավային Կորեայի, Սինգապուրի, Հոնկոնգի և Թայվանի, աննախադեպ տնտեսական աճն էր, որը նպաստել էր դեպի այդ երկրներ կապիտալի զանգվածային ներհոսքին, պետական և կորպորատիվ պարտքի աճին, անշարժ գույքի շուկայում ցնցումներին:')}
              </p>
              <p className="break-words">
                {t('1997թ. մայիսին թաիլանդական բահտը (արժույթ) միջազգային սպեկուլյանտների կողմից ենթարկվեց զանգվածային հարձակումների: Հունիսին այն ընկավ կիսով չափ, իսկ Թաիլանդի արժեթղթերի շուկան՝ երեք քառորդով:')}
              </p>
              <p className="break-words">
                {t('Հաջորդ ամսվա ընթացքում ճգնաժամը տարածվեց Ինդոնեզիայի, Մալայզիայի և Հարավային Կորեայի տնտեսության վրա: Քիչ չափով ճգնաժամն անդրադարձավ նաև Ճապոնիայի, Հոնկոնգի, Լաոսի, Ֆիլիպինների, Չինաստանի, Հնդկաստանի և Վիետնամի տնտեսությունների վրա:')}
              </p>
            </section>

            {/* 2007-2009 */}
            <section className="space-y-2.5 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('2007-2009թթ. ճգնաժամ')}</span>
              </h3>
              <p className="break-words">
                {t('1930թ. հետո ամենամեծ ֆինանսական ճգնաժամը սկիզբ է առել 2007թ. ամռանը, երբ մի շարք ֆինանսական հաստատություններ հայտարարեցին, որ մտադիր են դադարեցնել իրենց կարճաժամկետ վարկավորումները:')}
              </p>
              <p className="break-words">
                {t('Այն սկսվեց ԱՄՆ-ի անշարժ գույքի շուկայում, այնուհետև դոմինոյի էֆեկտով տարածվեց տնտեսության այլ ոլորտներ ու երկրներ:')}
              </p>
              <p className="break-words">
                {t('Հիփոթեքային ճգնաժամի հիմնական պատճառը թերևս ԱՄՆ-ի անշարժ գույքի շուկայում տնտեսական փուչիկի պայթյունն էր:')}
              </p>
              <p className="break-words">
                {t('2007թ. ընթացքում նվազագույնը 100 ընկերություններ կամ կասեցրին հիփոթեքներով գործունեությունը, կամ լրիվ դադարեցրին իրենց գործունեությունը, կամ վաճառվեցին: Շատ ներդրողներ նախընտրեցին վաճառել իրենց ռիսկային հիփոթեքային պարտատոմսերը և ոչ կայուն արժեթղթերը՝ փոխարենը փողը ներդնելով ապրանքների մեջ, որը կապիտալի պահպանման միջոց էր:')}
              </p>
            </section>

            {/* 2020 */}
            <section className="space-y-2.5 sm:space-y-3 pt-2 border-t border-purple-50">
              <h3 className="text-lg sm:text-xl font-bold text-purple-700 flex items-center space-x-2 break-words">
                <span className="w-3 h-0.5 bg-purple-700 inline-block shrink-0"></span>
                <span>{t('2020թ. Մեծ Անկում՝ մեր օրեր')}</span>
              </h3>
              <p className="break-words">
                {t('Covid-19 համավարակի սպասվելիք հետևանքների կանխատեսումները խոսում են տնտեսական անկման և աշխատատեղերի կորստի մասին:')}
              </p>
              <p className="break-words">
                {t('Այս անգամ հետևանքները կարող են ավելի վատը լինել, քան 12 տարի առաջ համաշխարհային ֆինանսական ճգնաժամի դեպքում:')}
              </p>
              <p className="break-words">
                {t('Այս ճգնաժամն անորոշ է և նման չէ որևէ այլ ճգնաժամի: Հետևանքները կախված են վիրուսի կանխարգելման միջոցների արդյունավետությունից:')}
              </p>
              <p className="break-words">
                {t('Բացի այդ, շատ երկրներ այսօր առերեսվում են առողջապահական և ֆինանսական խնդիրների, հումքային ապրանքների գների անկման: Մարդկության պատմության ընթացքում եղել են բազմաթիվ թե՛ ճգնաժամեր և թե՛ համավարակներ, սակայն մարդը դիմակայել ու հաղթանակով է դուրս եկել բոլոր փուլերից:')}
              </p>
            </section>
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