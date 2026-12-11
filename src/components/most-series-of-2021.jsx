import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const seriesList = [
    {
      title: '1. WandaVision',
      paragraphs: [
        'Marvel-ը 2021-ը սկսում է շատ բուռն՝ գրեթե բոլոր սիրված սուպերհերոսներին սփին-օֆֆերի բաժանելով: Բացումն արդեն եղել է Վանդայի և Վիժնի կյանքի առասպելական ներկայացմամբ: 1960-ականների Ամերիկա, սուպերհերոսների ընտանեկան հանգիստ ու խաղաղ կյանք, և հեռուստադիտողի զարմացած հայացքը մինչ այն պահը, երբ հասկանում ենք, որ նրանց կյանքի սցենարը չի համապատասխանում իրականությանը:',
      ],
    },
    {
      title: '2. Superman & Lois',
      paragraphs: [
        'DC-ն նույնպես իր երկրպագուներին ուրախացնելու առիթ ունի: Երկար դադարից հետո՝ փետրվարի 23-ին, էկրաններին է վերադառնում շատերի սիրելի կարմիր և կապույտ հագուստով սուպերհերոսը: Լուիսն ու Քլարկ Քենտն ամբողջությամբ նվիրվել էին իրենց երկու դեռահասների դաստիարակմանը: Արդյո՞ք նրանք կկարողանան պահպանել հավասարակշռությունն ընտանեկան և սուպերհերոսի կյանքի միջև:',
      ],
    },
    {
      title: '3. Bliss',
      paragraphs: [
        'Amazon-ը ներկայացրեց ֆանտաստիկ մելոդրամայի թրեյլերը, որը հեռուստադիտողին հասանելի կլինի փետրվարի 5-ից: Ամուսնալուծությունից հետո Գրեգը հանդիպում է փողոցում ապրող Իզաբելին, որն ամեն կերպ փորձում է համոզել Գրեգին, որ կյանքը զուտ համակարգչային պատրանք է: Ստեղծողներն այս սյուժեով փորձել են ցույց տալ, թե որքան փխրուն և ենթարկվող է մարդկային ուղեղն աշխարհընկալման ու տարբեր տեսանկյունների ընկալման հարցում:',
      ],
    },
    {
      title: '4. The Falcon and The Winter Soldier',
      paragraphs: [
        'Եվս մեկ պատմություն Marvel-ի սիրված սուպերհերոսների մասին: Գլխավոր հերոսները՝ Սեմ Ուիլսոնը, որը Կապիտան Ամերիկայից ստացավ նրա վահանն ու անունը, և Բակի Բարնսը, որը դեռ չի հարմարվել ժամանակակից կյանքին, պայքարելու են ահաբեկիչների դեմ՝ փրկելով աշխարհը: Պրեմիերան նախատեսվում է մարտի 19-ին:',
      ],
    },
    {
      title: '5. Loki',
      paragraphs: [
        'Marvel-ի ամենահմայիչ, ամենախորամանկ սուպերհերոսն ու աստված Լոկին վերադառնում է մայիսին: Շատ շուտով կտեսնենք, թե ինչպես է նա ճանապարհորդում ժամանակի մեջ՝ օգտագործելով Տեսերակտը, և փորձում փոխել մարդկության պատմությունը: Կարոտե՞լ եք այս չարաճճի կերպարին:',
      ],
    },
    {
      title: "6. Zack Snyder's Justice League",
      paragraphs: [
        'Իսկ հիմա կրկին ուրախանալու առիթ ունեն DC-ի երկրպագուները, քանի որ հենց նրանց բազմաթիվ պահանջների ու արշավների շնորհիվ թողարկվում է Զակ Սնայդերի «Արդարության լիգան»: Դեռ 2020թ. փետրվարին հայտարարվեց, որ այս նախագիծը ներկայացվելու է նոր ձևաչափով, և դերասանական կազմին կմիանա Ջարեդ Լետոն իր Ջոկերի կերպարով: Ըստ տեղեկությունների՝ պրեմիերան կկայանա մարտ ամսին:',
      ],
    },
    {
      title: '7. Hawkeye',
      paragraphs: [
        'Marvel-ի սուպերհերոսները հերթով վերադառնում են: Բազեի աչքը որպես Վրիժառու անցնում է թոշակի, որից հետո ստանձնում է մարզչի դեր: Լեգենդար նետահարը պետք է մարզի իր իրավահաջորդին՝ Քեյթ Բիշոփին, որը մանկուց հետաքրքրված էր նետաձգությամբ: Ի դեպ, Քեյթը միլիոնատիրոջ աղջիկ է, իսկ թե դա է իրական պատճառը նրա իրավահաջորդ դառնալու մեջ՝ կիմանանք տարվա վերջում:',
      ],
    },
    {
      title: '8. Ms. Marvel',
      paragraphs: [
        'Այս նոր սուպերհերոսուհուն Marvel-ը փորձում է որոշ չափով գաղտնի պահել և դեռ շատ քիչ է լուսաբանում: Հայտնի է, որ այս տարվա վերջին էկրաններին կհայտնվի նոր սուպերհերոս, իսկ գլխավոր դերակատարը կլինի կինոաշխարհում իր առաջին քայլն անող Իման Վելանին:',
      ],
    },
    {
      title: '9. Mare of Easttown',
      paragraphs: [
        'Այս տարի HBO-ն մեզ կներկայացնի սերիալ, որի դեպքերը կզարգանան ամերիկյան փոքրիկ քաղաքում: Գլխավոր հերոսուհին՝ Քեյթ Ուինսլեթը, հանդես կգա խուզարկուի դերում, որն իր ողջ ժամանակը տրամադրում է աշխատանքին՝ տեղ չտալով անձնական կյանքին:',
      ],
    },
    {
      title: '10. The Book of Boba Fett',
      paragraphs: [
        'Հիանալի նորություն Star Wars-ի սիրահարների համար: The Mandalorian-ն այնքան սիրվեց, որ անգամ սփին-օֆֆ ստացավ: Բոբա Ֆետտը վերադառնում է, իսկ նրա պատմությունը դեռ նոր է սկսվում: «Աստղային պատերազմների» այս կերպարին էկրաններին կտեսնենք այս տարվա դեկտեմբերին:',
      ],
    },
    {
      title: '11. The Witcher (season 2)',
      paragraphs: [
        'Այո, այո, համաձայն ենք... կինոաշխարհի ամենասպասված նորություններից մեկը «Վհուկի» վերադարձն է: Համաձայն աղբյուրների՝ նոր եթերաշրջանը կթողարկվի այս տարվա վերջին: Սպասում եք, չէ՞:',
      ],
    },
    {
      title: '12. Lupin',
      paragraphs: [
        'Սիրված դերասան Օմար Սին մարմնավորում է Արսեն Լյուպենին՝ ժամանակակից ջենթլմեն գողին: Իր դերի մասին Օմար Սին ասել է, որ եթե ինքը լիներ բրիտանացի, ապա կկոչվեր Ջեյմս Բոնդ, իսկ քանի որ ֆրանսիացի է, ուրեմն՝ Արսեն Լյուպեն: «Նա զվարճալի է, խելացի, զբաղվում է գողությամբ և շրջապատված է կանանցով: Բացի այդ, նա հերոս է: Սա դերասանի համար հիանալի դեր է»: Սերիալի առաջին մասերն արդեն հասանելի են, իսկ հեռուստադիտողներն այն արդեն անվանել են 2021-ի ամենապահանջված սերիալներից մեկը:',
      ],
    },
    {
      title: '13. Vikings (final season)',
      paragraphs: [
        'Օրեր առաջ վերսկսվեց Vikings-ի վերջին՝ 6-րդ եթերաշրջանը: Եվս մի քանի էպիզոդ, և մենք ստիպված կլինենք հրաժեշտ տալ մեր սիրելի հերոսներին: 2013-ին՝ առաջին եթերաշրջանի ցուցադրումից անմիջապես հետո, պարզ դարձավ, որ պատմական դրաման ունի երկրպագուների հսկայական բանակ: «Յուրաքանչյուր եթերաշրջան մեր կյանքին նոր իմաստ էր տալիս», — ասում էին նրանցից ոմանք: Շատերն ապրում էին կերպարների հետ՝ հասնելով մեծ ոգևորության: Գիտե՞ք, վերջին եթերաշրջանը մարդկային ուժեղ կերպարների մասին է, որոնք ապրում էին ամենադժվար դարաշրջաններից մեկում՝ վիկինգների դարաշրջանում:',
      ],
    },
    {
      title: '14. Friends Reunion',
      paragraphs: [
        'Մեր բոլորի «Ընկերների» վերամիավորման մասին դեռ երկար տարիներ խոսում էին, իսկ հիմա արդեն պաշտոնապես կարող ենք հայտարարել դրա մասին: Սա թերևս 2021-ի ամենահուզիչ նորություններից է: Թե ինչ ձևով է ներկայացվելու ընկերների հանդիպումը՝ դեռ ամբողջությամբ չէր բացահայտվում, բայց այն, որ նրանք վերադառնում են, պարզապես հրաշք է:',
      ],
    },
    {
      title: '15. See (season 2)',
      paragraphs: [
        'Ի սկզբանե Apple TV+-ը շատ մեծ շեշտ էր դրել այս սերիալի վրա և անգամ հրավիրել շատ սիրված Ջեյսոն Մոմոային: Սա այն սերիալներից էր, որը և՛ սիրվեց, և՛ քննադատվեց: Այս գարունը կտեսնենք 2-րդ եթերաշրջանը: Առանց ավելորդ սփոյլերների՝ սպասենք և տեսնենք…',
      ],
    },
    {
      title: '16. Emily in Paris (season 2)',
      paragraphs: [
        'Սերիալ նորաձևության, զավեշտալի պատմությունների, ընկերության և սիրային հարաբերությունների մասին՝ հմայիչ դերասանական կազմով: Պաշտոնապես հաստատվել է սերիալի 2-րդ եթերաշրջանի լուրը: Ըստ նախնական տեղեկությունների՝ նկարահանումները կսկսվեն գարնանը, իսկ նոր եթերաշրջանը հասանելի կլինի այս տարվա վերջին:',
      ],
    },
    {
      title: '17. Stranger Things (season 4)',
      paragraphs: [
        'Netflix-ը կրկին ուրախացնելու առիթ ունի: Սերիալի առաջին 3 եթերաշրջաններն այնքան էին սիրվել հեռուստադիտողների կողմից, որ 4-րդն իրեն երկար սպասեցնել չի տա: Սյուժեի հեղինակները նշել են, որ 5-րդը կլինի եզրափակիչ եթերաշրջանը, բայց այս տարի անհամբեր սպասում ենք 4-րդին:',
      ],
    },
    {
      title: '18. The Lord of the Rings',
      paragraphs: [
        'Amazon-ը հաստատել է «Մատանիների տիրակալի» նոր սերիալի մասին տարածված լուրերը: Դեպքերը մեզ կտանեն հին դարերի խորքերը, երբ ծաղկում ու անկում էին ապրում թագավորությունները, երբ հերոսների կյանքը կախված էր թելից, իսկ հզոր չարագործը սպառնում էր կործանել աշխարհը… Նոր Զելանդիայում աշխատանքներ են տարվում միաժամանակ մի քանի եթերաշրջանի ուղղությամբ: Համբերատար սպասում ենք:',
      ],
    },
    {
      title: '19. Sex and the City',
      paragraphs: [
        'Նկարահանումների մեկնարկի կամ ավարտի մասին մանրամասները դեռ սպասված էին, բայց այն, որ չորս գրավիչ, նորաձև և ինքնատիպ կանանց պատմությունը շարունակվում է նոր ձևաչափով՝ հաստատված էր: Հուսանք՝ առանց Սամանտայի էլ պատմությունը կպահպանի իր յուրահատուկ ոգին:',
      ],
    },
    {
      title: '20. Peaky Blinders (season 6)',
      paragraphs: [
        'Ասում են, որ հնարավոր է՝ այս տարվա վերջում նրանք վերադառնան: Գրեթե ամեն ինչ պատրաստ է՝ կոստյումները, նկարահանման վայրերը, ամեն ինչ… Չեն խոստանում, բայց գիտեն, որ հեռուստադիտողներն անհամբեր սպասում են:',
      ],
    },
    {
      title: '21. La Casa de Papel (season 5)',
      paragraphs: [
        'Դե իսկ հայ հեռուստադիտողների կողմից ամենասպասված սերիալներից մեկը կլինի մեր սիրելի Հովիկ Քեուչկերյանի մասնակցությամբ La Casa de Papel-ը: Կարծում ենք՝ սերիալի մասին պատմելու կարիք չկա, քանի որ բոլորդ լավ տեղյակ եք: Բացի նոր պերիպետիաներից ու ֆանտաստիկ հանգուցալուծումներից, մեզ նաև անակնկալներ են սպասվում… Նկարահանումներն արդեն ավարտվել են, և մենք անհամբեր սպասում ենք պրեմիերայի պաշտոնական օրվա հրապարակմանը:',
      ],
    },
    {
      title: 'Bonus. Your Honor',
      paragraphs: [
        'Դե իսկ վերջում բոնուսի կարգով ներկայացնում ենք Your Honor-ը: Սերիալ, որը հանրությանը ներկայացվեց դեռ 2020-ի դեկտեմբերին և շարունակվում է մինչ օրս: Your Honor-ը բաղկացած է ընդամենը 10 էպիզոդից, և գլխավոր դերում է աշխարհի ամենաբարձր վարկանիշ ունեցող սերիալներից մեկի՝ Breaking Bad-ի գլխավոր հերոսը՝ Բրայան Քրենստոնը: Նրա ներկայությունն ապահովում է սերիալի նկատմամբ բարձր հետաքրքրվածություն: Ակնկալվում է, որ այս սերիալը նույնպես կհամալրի լավագույնների շարքը: Շատ շուտով կներկայացնենք 2021-ի ամենասպասված ֆիլմերը:',
        'Բազմոցին տեղ ամրագրի՛ր՝ շուտով միասին կվայելենք հետաքրքիր ֆիլմերով երեկոներ:',
      ],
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
              {t('2021-ի ամենասպասված 21 սերիալները')}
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
                {t('2021-ի ամենասպասված 21 սերիալները')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Ի՞նչ սպասել 21-ի կինոաշխարհից․ սուպերհերոսներ, պատմական, ֆանտաստիկ և միստիկ կերպարներ, ռետրո, նորաձևություն և ավելին')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                18.01.2021
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16329974590876/780x585.png"
                  alt={t('2021-ի ամենասպասված 21 սերիալները')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Ձեզ ենք ներկայացնում 2021-ի #mustwatch սերիալները՝ ըստ պաշտոնական և ոչ պաշտոնական տվյալների, ինչպես նաև տեղեկատվության արտահոսքի:')}
          </p>

          <div className="space-y-6">
            {seriesList.map((series) => (
              <section key={series.title} className="space-y-2 min-w-0">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                  {t(series.title)}
                </h3>
                {series.paragraphs.map((text) => (
                  <p key={text} className="break-words">
                    {t(text)}
                  </p>
                ))}
              </section>
            ))}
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