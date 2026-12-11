import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const movies = [
    {
      title: '1. Batman',
      paragraphs: [
        'Բոլորիս կողմից սիրված Բեթմենը վերադառնում է՝ այս անգամ արդեն նոր գլխավոր դերակատարով: «Դաժան, մութ & վախեցնող» այսպես են նկարագրել Մեթ Ռիվզի «Բեթմենը» Ռոբերտ Պատինսոնի գլխավոր դերակատարմամբ: Դատելով թրեյլերներից՝ ֆիլմն իրոք բավականին մութ է լինելու: Պատինսոնը հայտնի սուպերհերոսի կերպարով նույնպես բավականին տպավորիչ տեսք ունի:',
        'Պատմության մեջ երիտասարդ Բրյուս Ուեյնը կբախվի Փոլ Դանոյի դերակատար Ռիդլերին: Էկրանին կհայտնվեն նաև Զոե Կրավիցը (Կատուն), Քոլին Ֆարելը (Պինգվին), Էնդի Սերկիսը (Ալֆրեդ Փեննիվորթ) և Ջեֆրի Ռայթը (Հանձնակատար Գորդոն): Ինչպես նկատեցիք՝ դերասանական կազմն արդեն իսկ ապահովում է ֆիլմի ամենասպասված լինելը:',
      ],
    },
    {
      title: '2. Fantastic Beasts: The Secrets of Dumbledore',
      paragraphs: [
        'Երրորդ սփին-օֆֆը Հարրի Փոթերի տիեզերքում, որտեղ չարագործ Գրինդելվալդին մարմնավորում է Մադս Միքելսենը Ջոնի Դեփի փոխարեն: Ֆիլմի ռեժիսորն է Դևիդ Հեյթսը, իսկ հերոսներին մարմնավորել են Էդի Ռեդմեյնը, Ջուդ Լոուն, Դեն Ֆոգլերը, Էզրա Միլերը և այլ հայտնի դերասաններ: Ըստ սյուժեի՝ լավ տղաներից կազմված թիմը կբախվի Գրինդելվալդի հետ, իսկ ֆիլմը տեղի կունենա Երկրորդ համաշխարհային պատերազմի ժամանակ: Անհամբեր սպասում ենք, թե ինչպես կավարտվի այս պատմությունը:',
      ],
    },
    {
      title: '3. Operation Fortune: Ruse de Guerre',
      paragraphs: [
        'Գայ Ռիչին կրկին էկրան բարձրացրեց Ջեյսոն Սթեթհեմին՝ ոչ սովորական մարտաֆիլմի համար:',
        'Հատուկ գործակալ Օրսոն Ֆորչունը և նրա օպերատիվ թիմն աշխատանքների մեջ են ներգրավում Հոլիվուդի ամենամեծ կինոաստղերից մի քանիսին, որպեսզի օգնեն իրենց գաղտնի առաքելության մեջ, երբ մահացու զենքի վաճառքը սպառնում է վերացնել աշխարհում տիրող կարգը:',
      ],
    },
    {
      title: '4. Death on the Nile',
      paragraphs: [
        'Այս ֆիլմը Ագաթա Քրիստիի հերթական դետեկտիվի թարմացված ադապտացիան է, որի պրեմիերան արդեն մեկ անգամ չէ, որ հետաձգվել է: Ֆիլմը վերջապես կհայտնվի կինոթատրոններում փետրվարի առաջին կեսին: Այս անգամ դետեկտիվ Էրկյուլ Պուարոն Եգիպտոսում գնում է գետով նավարկության և ներգրավվում սպանության հետաքննության մեջ: Գլխավոր դերերում են Գալ Գադոտը, Լետիշիա Ռայթը և Արմի Համմերը:',
      ],
    },
    {
      title: '5. Ambulance',
      paragraphs: [
        'Մայքլ Բեյի մարտաֆիլմը՝ Ջեյք Ջիլենհոլի մասնակցությամբ: Ըստ սյուժեի՝ վետերան Ուիլ Շարփը գումարի խիստ կարիք ունի իր մահացու հիվանդ կնոջը փրկելու համար: Նա դիմում է իր հանցագործ եղբորը՝ Դեննիին, օգնության համար և համոզում նրան բանկ թալանել: Սակայն ամեն ինչ ըստ պլանի չի ընթանում, և եղբայրները ստիպված են գողանալ շտապօգնության մեքենա երկու պատանդների՝ բժշկի և վիրավոր ոստիկանի հետ միասին:',
      ],
    },
    {
      title: '6. Doctor Strange in the Multiverse of Madness',
      paragraphs: [
        'Marvel-ը գարնանը կշարունակի բարձր տեմպը Doctor Strange 2 ֆիլմով: Բժիշկ Սթրենջը, որին մարմնավորում է անկրկնելի Բենեդիկտ Քամբերբեթչը, վերադառնում է մայիսին: Ֆիլմը տեղի կունենա WandaVision-ի, Loki-ի առաջին սեզոնի և Spider-Man: No Way Home-ի իրադարձություններից հետո: Էլիզաբեթ Օլսենին և Ռեյչել ՄաքԱդամսին նույնպես կտեսնենք ֆիլմում:',
      ],
    },
    {
      title: '7. Moonfall',
      paragraphs: [
        'Ռոլանդ Էմերիխի գիտաֆանտաստիկ ֆիլմն այն մասին, թե ինչպես է Լուսինը դուրս գալիս ուղեծրից՝ սպառնալով բախվել Երկրին: Կա՞ որևէ ելք այս անմխիթար վիճակում: Միգուցե: Դերերը կատարել են Հոլի Բերին, Պատրիկ Ուիլսոնը, Ջոն Բրեդլին, Մայքլ Պենյան և Դոնալդ Սաթերլենդը:',
      ],
    },
    {
      title: '8. Uncharted',
      paragraphs: [
        'Ամենահայտնի վիդեոխաղերից մեկի էկրանավորումը: Ֆիլմի սյուժեն կպտտվի երիտասարդ արկածախնդիր Նաթան Դրեյքի և նրա դաստիարակ Վիկտոր «Սալի» Սալիվանի շուրջ: Գլխավոր դերերում են Թոմ Հոլանդը, Մարկ Ուոլբերգը և Անտոնիո Բանդերասը:',
      ],
    },
    {
      title: '9. Marry me',
      paragraphs: [
        'Փոփ-դիվա Բեթ Վալդեզը և նրա փեսացուն՝ Բաստիանը, տարվա ամենաքննարկվող զույգն են, որոնց յուրաքանչյուր քայլին ուղիղ եթերում հետևում են միլիոնավոր մարդիկ: Համերգի ժամանակ՝ երկրպագուների ամբոխի առաջ, Բեթը պարզում է, որ սիրելին խաբել է նրան: Բեթը հենց այդ պահին որոշում է ամուսնանալ ամբոխի մեջ կանգնած մի անծանոթի հետ, ով իր հերթին պատահաբար էր հայտնվել դահլիճում: Գլխավոր դերերում են Ջենիֆեր Լոպեսը, Օուեն Ուիլսոնը և Մալուման:',
      ],
    },
    {
      title: '10. Sonic the Hedgehog 2',
      paragraphs: [
        'Հաստատվելով Գրին Հիլզում՝ Sonic-ը փորձում է ապացուցել, որ ունի իրական հերոսի բոլոր հնարավորությունները: Իսկ հերոսական փորձությունը չի ուշանում. չարագործ բժիշկ Ռոբոտնիկը նորից դավադրություն է անում՝ այս անգամ իր նոր զուգընկերոջ՝ Նաքլզի հետ: Նրանք միասին փնտրում են անգին զմրուխտ, որը պարունակում է քաղաքակրթություններ կործանելու ուժ: Sonic-ը միավորվում է Թեյլզ աղվեսի հետ՝ ճանապարհորդելու աշխարհով մեկ և գտնելու զմրուխտը նախքան այն կհայտնվի սխալ ձեռքում:',
      ],
    },
    {
      title: '11. Black Adam',
      paragraphs: [
        'Ֆիլմը կպատմի չարագործ Բլեք Ադամի ծագման պատմությունը, որն առաջին անգամ հայտնվեց DC Comics-ում 1945 թվականին: Բնօրինակում նա Հին Եգիպտոսի արքայազնն էր, որին որպես իր իրավահաջորդ ընտրեց հզոր կախարդ Շազամը: Այնուամենայնիվ, աշակերտն ապստամբեց, և հիասթափված ուսուցիչը, չկարողանալով խլել գերբնական ուժերի շնորհը, չարագործին աքսորեց հեռավոր աստղային համակարգ: Սև Ադամին հինգ հազար տարի պահանջվեց վերադառնալու համար: Գլխավոր դերում հանդես կգա բոլորիս կողմից սիրված Դուեյն Ջոնսոնը:',
      ],
    },
    {
      title: '12. The Flash',
      paragraphs: [
        'Անհատական ֆիլմ արագընթաց վազորդի՝ Ֆլեշի (Էզրա Միլեր) մասին: Սյուժեի համաձայն՝ պատմության հերոսը մորը փրկելու համար փորձում է վերադառնալ անցյալ, բայց պատահաբար այլընտրանքային տիեզերք է ստեղծում: Գալ Գադոտը նույնպես կներկայանա ֆիլմում՝ Հրաշք կնոջ դերում: Եվ այո, լինելու է միանգամից երկու Բեթմեն՝ երիտասարդ Բեն Աֆլեքի և փորձառու Մայքլ Քիթոնի կատարմամբ:',
      ],
    },
    {
      title: '13. The Northman',
      paragraphs: [
        'Ռոբերտ Էգերսը մեզ հայտնի է որպես մթնոլորտային թրիլերների ռեժիսոր: The Northman-ը Էգերսի նոր ստեղծագործությունն է: Ֆիլմում գործողությունները տեղի են ունենում 10-րդ դարի սկզբին՝ Իսլանդիայում: Պատմությունը կպտտվի վիկինգների արքայազնի շուրջ, ով վրեժխնդիր է լինում իր սպանված հոր համար: Ֆիլմը հիանալի դերասանական կազմ ունի՝ Ալեքսանդր Սկարսգարդ, Նիկոլ Քիդման, Անյա Թեյլոր-Ջոյ, Իթան Հոկ և Ուիլեմ Դեֆո:',
      ],
    },
    {
      title: '14. Jurassic World: Dominion',
      paragraphs: [
        'Jurassic World 2-ի շարունակությունը կպատմի այն մասին, թե ինչպես են հնագույն մողեսներն ու մարդիկ փորձում գոյատևել միմյանց հետ նույն աշխարհում: Ֆիլմի ռեժիսորն է Քոլին Թրևորոն, իսկ գլխավոր դերասաններն են Քրիս Պրատը, Բրայս Դալաս Հովարդը և Լորա Դեռնը: Տեսնենք՝ նախորդ երկու ֆիլմերի վերաբերյալ արձագանքներից հետո այս անգամ ինչ են պատրաստել մեզ համար:',
      ],
    },
    {
      title: '15. Cyrano',
      paragraphs: [
        'Ջո Ռայթի մյուզիքլը՝ Փիթեր Դինքլեջի (Game of Thrones) և Հեյլի Բենեթի (The Girl on the Train, The Magnificent Seven) մասնակցությամբ: Սա Էդմոն Ռոստանի «Սիրանո դե Բերժերակ» դրամայի ադապտացիան է: Սյուժեի կենտրոնում փարիզցի բանաստեղծ Սիրանոն է: Նա շատ դրական կողմեր ունի, բայց անհանգստանում է իր արտաքինից և չի համարձակվում խոստովանել իր զգացմունքներն այն աղջկան, ում շատ է հավանում:',
      ],
    },
    {
      title: '16. The Unbearable Weight of Massive Talent',
      paragraphs: [
        'Ռեժիսոր Թոմ Գորմիքանի ֆիլմը, որտեղ Նիկոլաս Քեյջը մարմնավորում է ինքն իրեն: Սյուժեն այսպիսին է. դերասան Նիկոլաս Քեյջը հայտնվել է պարտքերի մեջ և նրան փող է անհրաժեշտ: Մի օր նա հրավիրվում է ծննդյան խնջույքի Խավիի (Պեդրո Պասկալ) կողմից՝ հարուստ մարդու և իր մեծ երկրպագուի: Միլիարդատերը խոստանում է առատաձեռնորեն վճարել հանդիպման համար, և գլխավոր հերոսը համաձայնում է, մինչդեռ Քեյջը հավաքագրվում է ԿՀՎ-ի կողմից և ստանում լրտեսի պատասխանատու ու վտանգավոր առաջադրանք: Իսկ թե ինչպես կավարտվի այս ամբողջ պատմությունը, կիմանանք ապրիլին:',
      ],
    },
    {
      title: '17. Lightyear',
      paragraphs: [
        'Pixar-ի նոր աշխատանքը և Toy Story-ի պրիքվելը Բազ Լայթյարի կերպարի ծագման մասին է, որին հնչյունավորել է Քրիս Էվանսը: Չի բացառվում, որ մի օր տեսնենք նաև Toy Story-ի մյուս սիրելի կերպարներին նվիրված առանձին պատմություններ:',
      ],
    },
    {
      title: '18. Thor: Love and Thunder',
      paragraphs: [
        'Թորի մասին արդեն չորրորդ սոլո ֆիլմը, որի ռեժիսորը դարձյալ Թայկա Վայտիտին է (նա աշխատել է Thor: Ragnarok-ի վրա): Քրիս Հեմսվորթը, իհարկե, կվերադառնա իր դերին: Նրա հետ միասին էկրաններին կհայտնվեն նաև Թեսա Թոմփսոնը, Քրիստիան Բեյլը (Գորի դերում), Քրիս Պրատը և այլ ծանոթ դեմքեր: Ի դեպ, ֆիլմում կրկին կտեսնենք Նատալի Պորտմանին, որը շատ կարևոր դերակատարում է ունենալու:',
      ],
    },
    {
      title: '19. Black panther: Wakanda forever',
      paragraphs: [
        'Ռայան Կուգլերի հռչակավոր կինոկոմիքսի շարունակությունը (Fruitvale Station, Creed), որտեղ Տ’Չալլայի քույր Շուրին դարձավ «Սև հովազ», ինչը ողբերգականորեն համընկավ գլխավոր դերակատար Չեդվիկ Բոուզմանի մահվան հետ. նա մահացավ քաղցկեղից 2020 թվականի ամռանը, որից հետո սցենարն ամբողջությամբ վերաշարադրվեց:',
      ],
    },
    {
      title: '20. Avatar 2',
      paragraphs: [
        'Հանդիսատեսին 10 տարուց ավելի սպասեցնելուց հետո հենց տարեվերջին Ջեյմս Քեմերոնը կուրախացնի Ավատարի շարունակության պրեմիերայով: Գործողությունները տեղի կունենան Պանդորայի վրա, այդ թվում՝ ջրի տակ: Գլխավոր հերոսներին կրկին մարմնավորում են Սեմ Ուորթինգթոնը և Զոի Սալդանան:',
      ],
    },
    {
      title: '21. Aquaman and the Lost Kingdom',
      paragraphs: [
        'Ջեյմս Վանը (Saw, Insidious և The Conjuring) վերադարձել է ստորջրյա DC սուպերհերոսի մասին շարունակությունը նկարահանելու համար, որին մարմնավորում է Ջեյսոն Մոմոան: Այժմ Արթուր Քարին ստիպված կլինի պաշտպանել Ատլանտիդան՝ օգնություն խնդրելով իր եղբայր Օրմից (Պատրիկ Ուիլսոն): Շարունակության մեջ կտեսնենք նաև Յահյա Աբդուլ-Մաթին II-ին՝ չար Սև Մանտայի դերում, և Մերային, որին մարմնավորում է Էմբեր Հերդը:',
      ],
    },
    {
      title: '22. The lost city',
      paragraphs: [
        'Լորետա Սեյջը գրում է սիրային-արկածային վեպեր: Դրանցում իրադարձությունները զարգանում են էկզոտիկ վայրերում, իսկ գլխավոր հերոսը Ալանն է՝ գրքի շապիկի մոդելը, ով կյանքում մարմնավորում է հերոսին: Նոր բեսթսելերը ներկայացնելու շրջագայության ժամանակ Լորետային առևանգում է էքսցենտրիկ միլիարդատերը, որը վստահ է, որ նա կարող է տանել դեպի հին կորած քաղաքի գանձերը իր վերջին գրքից: Ալանը որոշում է ապացուցել, որ կարող է հերոս լինել իրական կյանքում, և գնում է Լորետային փրկելու:',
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
              {t('2022-ի ամենասպասված 22 ֆիլմերը')}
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
                {t('2022-ի ամենասպասված 22 ֆիլմերը')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Այս տարի կինոմանները հաստատ չեն ձանձրանա')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                25.01.2022
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16430963363528/780x585.png"
                  alt={t('2022-ի ամենասպասված 22 ֆիլմերը')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <div className="space-y-6">
            {movies.map((movie) => (
              <section key={movie.title} className="space-y-2 min-w-0">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                  {t(movie.title)}
                </h3>
                {movie.paragraphs.map((text) => (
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