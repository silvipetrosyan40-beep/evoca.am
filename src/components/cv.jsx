import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const introParagraphs = [
    'Այն անընդհատ համալրվում է նոր՝ պահանջված մասնագիտություններով և ժամանակակից պահանջներին համապատասխանող մասնագետներով: Այդ իսկ պատճառով աշխատանքի ընդունվելու համար կարևոր պայման է զինված լինել համապատասխան գիտելիքներով, իսկ որոշ դեպքերում՝ նաև փորձով:',
    'Սակայն, պակաս կարևոր չէ նաև դրանց ճիշտ ներկայացումը, քանի որ հենց առաջին տպավորությունից է կախված՝ արդյո՞ք գործատուն կհրավիրի քեզ հարցազրույցի, թե քո նամակը կկորչի բազում այլ մեյլերի մեջ: Պետք չէ մոռանալ, որ գործատուներն ամենաշատը 30 վայրկյան են տրամադրում այն աչքի անցկացնելու համար, որպեսզի որոշեն՝ դու համապատասխանում ես նրանց պահանջներին, թե ոչ:',
    'Որպեսզի ապագա գործատուն հարյուրավոր դիմողներից հետաքրքրվի հենց քո թեկնածությամբ, հարկավոր է ներկայացնել հնարավորինս տպավորիչ cv: Սակայն տպավորություն գործելու համար պետք չէ չափազանցնել, դա հեշտությամբ բացահայտվում է:',
    'CV-ն գրագետ ու տպավորիչ դարձնելու համար պետք է հետևել հստակ կանոնների.',
  ];

  const experienceSteps = [
    'Կազմիր աշխատանքային փորձի ցանկ, ներառյալ կամավորական աշխատանքները:',
    'Ցանկալի է յուրաքանչյուր միտք սկսել գործողություն ցույց տվող բառից՝ կիրառված հմտությունները նկարագրելու համար:',
    'Ընտրիր հինգ-վեց բառ, որոնք առավել լավ են նկարագրում քո պարտականությունները:',
    'Յուրաքանչյուր փորձի համար տուր կատարված աշխատանքի նկարագիրը, ձեռքբերումները, կիրառած հմտությունները և կարողությունները:',
    'Օգտագործիր մասնագիտական լեզու:',
    'Աշխատանքային փորձը դասավորիր հակառակ հերթականությամբ՝ նորից հին: Այսինքն՝ առաջին հերթին գրվում է այն աշխատանքը, որով հիմա ես զբաղվում, այնուհետև նախկին աշխատանքները:',
  ];

  const coverLetterPoints = [
    'ողջույնի խոսքն ուղղիր հստակ հասցեատիրոջը:',
    'նշիր, թե ինչու ես հետաքրքրված տվյալ աշխատանքով, ինչ գիտես այդ պաշտոնի պարտականությունների մասին:',
    'մի օգտագործիր տարածված արտահայտություններ՝ նպատակասլաց, աշխատասեր, պատասխանատու, քանի որ անմիջապես աչքի է ընկնում այն, որ դուք ինչ-որ տեղից եք դա վերցրել: Նկարագրիր քո յուրահատկությունները և ձեռքբերումները: Փորձի բացակայության դեպքում շեշտը դիր գիտելիքներիդ նկարագրության և կամավորական աշխատանքների վրա: Այսպիսով մոտիվացիոն նամակում կարևորվում է ոչ այնքան փորձն ու հմտությունները, այլ մոտիվացիան:',
  ];

  const finalChecks = [
    {
      label: 'ուղղագրությանը.',
      text: 'cv-ն քո դեմքն է, քո կերպարը: Եթե ուղղագրական սխալ ես թույլ տվել անգամ 2 էջանոց cv-ում, ապա որքան սխալներ կգործես աշխատանքի մեջ...',
    },
    {
      label: 'տառաչափերին.',
      text: 'բոլոր վերնագրերը պետք է գրված լինեն միևնույն տառաչափով, իսկ ընդհանուր տեքստը՝ ավելի փոքր տառաչափով:',
    },
    {
      label: 'տառատեսակներին.',
      text: 'cv-ում կիրառված տարբեր տառատեսակները cv-ին անփույթ տեսք են տալիս և միանգամից վանում գործատուին:',
    },
    {
      label: 'հեշտ և արագ ընթեռնելի խոսքին.',
      text: 'պետք է գրել կարճ, կոնկրետ, լակոնիկ՝ միևնույն ժամանակ փոխանցելով անհրաժեշտ տեղեկատվությունը:',
    },
    {
      label: 'ֆորմատին.',
      text: 'cv պետք է ուղարկել միայն .pdf ֆորմատով: Երբեք չես իմանա՝ արդյոք գործատուի համակարգչում կա այս կամ այն տառատեսակը, և ինչ տեսքով կբացվի քո ուղարկած .doc ֆայլը:',
    },
    {
      label: 'ձևանմուշներին.',
      text: 'ինտերնետում կարող ես գտնել cv-ի բազմաթիվ ձևանմուշներ, որոնք հաճախ գեղեցիկ են ու հարմար, սակայն գործատուն հստակ տեսնում է, որ դու կիրառել ես ինտերնետից ներբեռնած ֆայլ՝ առանց սեփական ներդրման, ու հաճախ անտեսում է օրինակ europass cv-ները: Եթե անգամ կիրառում ես ձևանմուշ, փոքր-ինչ ձևափոխիր այն:',
    },
  ];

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
              {t('Աշխատա՞նք ես փնտրում, սկսիր cv-ից')}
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
                {t('Աշխատա՞նք ես փնտրում, սկսիր cv-ից')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Այսօր աշխատանքային շուկան բավականին մրցակցային է:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                18.06.2020
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16336124216033/780x585.png"
                  alt={t('Աշխատա՞նք ես փնտրում, սկսիր cv-ից')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          {introParagraphs.map((text) => (
            <p key={text} className="break-words">
              {t(text)}
            </p>
          ))}

          <div className="space-y-6">
            <section className="space-y-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t('1. CV-ն պետք է լինի հակիրճ ու հստակ, չպարունակի ավելորդ տեղեկություն')}
              </h3>
              <p className="break-words">
                {t('Լավագույն դեպքում պետք է սահմանափակվել 1 կամ 2 էջով և չգրել այնպիսի մանրամասներ, որոնք ձանձրալի կլինեն գործատուի համար: Նմանօրինակ տարածված սխալներից են, օրինակ՝ ամուսնական կարգավիճակ, ազգություն, քաղաքացիություն, ծննդյան տարեթիվ կամ վայր նշելը: Հավատա, եթե դու իրոք համապատասխանում ես, այդ փաստերը դժվար թե հետաքրքրեն գործատուին: Ճիշտ չէ նաև ռեզյումեի առաջին տողում cv կամ resume վերնագիր դնելը. այդտեղ պետք է գրվի միայն անուն-ազգանունը:')}
              </p>
            </section>

            <section className="space-y-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t('2. Կոնտակտային տվյալներ')}
              </h3>
              <p className="break-words">
                {t('CV-ին լուսանկար կցելու կետը դեռևս խնդրահարույց է. ոմանք կարծում են, որ եթե աշխատանքի հայտարարության մեջ նշված չէ լուսանկարի առկայության մասին, ապա պետք չէ կցել, բայց շատերն էլ կարծում են, որ արտաքին տեսքը շատ բան է պատմում մարդու մասին: Հետևաբար, հաջողված լուսանկարը միգուցե և քո օգտին աշխատի, բայց ոչ այնպիսի լուսանկար, որն ավելի շատ համապատասխանում է սոց. ցանցերի չափանիշներին: CV-ում պետք է անպայման նշել կոնտակտային տվյալներ՝ հեռախոսահամար, մեյլ, հասցե:')}
              </p>
            </section>

            <section className="space-y-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t('3. Աշխատանքային փորձի նկարագրություն')}
              </h3>
              <p className="break-words">
                {t('Հաճախ cv գրելու ամենադժվար փուլը փորձառությունը տպավորիչ ներկայացնելն է՝ անկախ նրանից, թե ինչպիսին է քո ունեցած փորձը: Հետևիր այս պարզ քայլերին՝ պոտենցիալ գործատուին քո փորձառությունն ավելի լավ ներկայացնելու համար՝')}
              </p>
              <ul className="space-y-2.5 pl-1 sm:pl-2 pt-1">
                {experienceSteps.map((step) => (
                  <li key={step} className="flex items-start space-x-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                    <span className="break-words">{t(step)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t('4. Կրթություն')}
              </h3>
              <p className="break-words">
                {t('Կրթությունը նույնպես նշվում է հակառակ հերթականությամբ: Եթե ունես բարձրագույն կրթություն, ապա դպրոցի մասին տեղեկությունը կարելի է բաց թողնել: Նշում ենք համալսարան ընդունվելու և ավարտելու տարեթվերը, կրթական հաստատության անվանումը, ֆակուլտետը և բաժինը: Եթե մասնակցել եք որոշ դասընթացների, թրեյնինգների, ապա անպայման նշեք դրանք: Պետք չէ cv-ում ներառել այնպիսի դասընթացներ, որոնք տվյալ ոլորտին չեն առնչվում և քեզ՝ որպես տվյալ պաշտոնի թեկնածու, արժեք չեն ավելացնում. օրինակ՝ եթե դիմում ես ֆինանսական վերլուծաբանի պաշտոնի համար, ապա քո երաժշտական դպրոցի, նկարչական դասընթացների դիպլոմները պետք չէ ներառել cv-ում:')}
              </p>
            </section>

            <section className="space-y-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t('5. Մասնագիտական հմտություններ և լեզուների իմացություն')}
              </h3>
              <p className="break-words">
                {t('Սա հենց այն կետն է, երբ գործատուն իմանում է քո առանձնահատուկ հմտությունների մասին: Եթե տիրապետում ես տարբեր լեզուների, համակարգչային և մասնագիտական այլ հմտությունների, անպայման գրիր այդ մասին: Մյուս կողմից էլ կարիք չկա նշելու այն հմտությունները, որոնք կապ չունեն գործի բնույթի հետ, օրինակ. բանկ դիմելիս իմաստ չունի նշել, որ հմուտ խոհարար ես:')}
              </p>
            </section>

            <section className="space-y-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t('6. Մոտիվացիոն կամ ուղեկցող նամակ')}
              </h3>
              <p className="break-words">
                {t('Որքան էլ քո cv-ն տպավորիչ լինի, շատ քիչ գործատուներ քո թեկնածությունը կդիտարկեն առանց ուղեկցող նամակի առկայության: Այդ պատճառով նպատակահարմար է թափուր աշխատատեղին դիմելիս ուղեկցող նամակ կցել, նույնիսկ եթե այդպիսի պահանջ ներկայացված չէ, որովհետև լավ գրված մոտիվացիոն նամակը կարդացողին ծանոթացնում է քո կենսագրությանը և սևեռում ուշադրությունը կարևոր հատկանիշների վրա: Ի՞նչ հիմնական և կարևոր կետերի վրա պետք է կենտրոնանալ մոտիվացիոն նամակ կազմելիս.')}
              </p>
              <ul className="space-y-2.5 pl-1 sm:pl-2 pt-1">
                {coverLetterPoints.map((point) => (
                  <li key={point} className="flex items-start space-x-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                    <span className="break-words">{t(point)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t('7. Երբ արդեն պատրաստ է cv-ն ու մոտիվացիոն նամակը, ուշադրություն դարձրու.')}
              </h3>
              <ul className="space-y-2.5 pl-1 sm:pl-2 pt-1">
                {finalChecks.map((check) => (
                  <li key={check.label} className="flex items-start space-x-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                    <span className="break-words">
                      <strong className="text-purple-700">{t(check.label)}</strong> {t(check.text)}
                    </span>
                  </li>
                ))}
              </ul>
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