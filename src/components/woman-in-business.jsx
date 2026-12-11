import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const leaders = [
    {
      name: 'Oprah Winfrey',
      paragraphs: [
        'Օփրա Ուինֆրին ամերիկյան լրատվամիջոցի գործադիր տնօրեն է, ինչպես նաև դերասանուհի, հաղորդավար, պրոդյուսեր և բարերար:',
        'Նա հայտնի է The Oprah Winfrey Show-ի համար, որը պատմության մեջ ամենաբարձր գնահատված հեռուստածրագիրն է:',
        'Նրան անվանում են «Մեդիա թագուհի»: Նա 20-րդ դարի ամենահարուստ աֆրոամերիկացին է և Հյուսիսային Ամերիկայի առաջին սևամորթ բազմամիլիարդատերը, իսկ մինչև 2007թ. համարվում էր աշխարհի ամենաազդեցիկ կինը:',
      ],
    },
    {
      name: 'Kylie Jenner',
      paragraphs: [
        'Քայլի Ջենները 2016թ. հիմնադրեց իր Kylie Cosmetics ընկերությունը՝ 2019թ. դառնալով աշխարհի ամենաերիտասարդ միլիարդատերը՝ համաձայն Forbes ամսագրի: Ընկերությունն այսօր գնահատվում է ավելի քան 1.2 միլիարդ դոլար:',
      ],
    },
    {
      name: 'JK Rowling',
      paragraphs: [
        'Բրիտանացի գրող Ջոան Ռոուլինգն անհամար դժվարությունների և խոչընդոտների միջով անցավ, մինչ նրան հաջողվեց հրատարակել իր առաջին գիրքը՝ Հարրի Փոթերը և փիլիսոփայական քարը:',
        'Հրատարակվելուց հետո գիրքը մեկ գիշերում համաշխարհային հիթ դարձավ՝ վերածվելով ֆիլմերի, ապրանքների և նույնիսկ արկածային զբոսայգիների:',
      ],
    },
    {
      name: 'Cher Wang',
      paragraphs: [
        'Չեռ Վանգը 1 միլիարդ դոլար արժողությամբ տեխնոլոգիական HTC ընկերության հիմնադիրն է, որը կենտրոնացած է նորարար սմարթֆոնների ստեղծման վրա:',
      ],
    },
    {
      name: 'Tory Burch',
      paragraphs: [
        'Աշխատելով աշխարհի լավագույն նորաձևության տներում՝ Տորի Բըրչը 2004թ. որոշեց հիմնադրել իր սեփական բրենդը՝ դարձնելով այն աշխարհի ամենաճանաչված բրենդներից մեկը:',
      ],
    },
    {
      name: 'Gabrielle Chanel',
      paragraphs: [
        'Ֆրանսիացի դիզայներ, Chanel բրենդի հիմնադիր Գաբրիել Շանելը 1920-ականներին թողարկեց իր առաջին պարֆյումը՝ Chanel No. 5-ը, և ներկայացրեց աշխարհին իր առաջին փոքր սև զգեստը՝ հեղափոխելով կանանց հագուստի գաղափարը և դարձնելով այն ավելի հարմարավետ:',
      ],
    },
    {
      name: 'Jessica Alba',
      paragraphs: [
        'Ամերիկյան դերասանուհի Ջեսիկա Ալբան 2012թ. հիմնադրեց The Honest ընկերությունը, որն արտադրում է մանկական և տնային ապրանքներ՝ պատրաստված բնական բաղադրիչներից: Ընկերությունն օգնում է երիտասարդ ընտանիքներին լինել տեղեկացված և կատարել առողջ ընտրություն:',
      ],
    },
    {
      name: 'Vera Wang',
      paragraphs: [
        'Վեռա Վանգը՝ նախագծելով իր սեփական հարսանեկան զգեստը 40 տարեկանում, որոշեց ստեղծել սեփական նորաձևության բրենդը: Բարեբախտաբար, Վանգն, աշխատելով Vogue ամսագրում, ճիշտ կապեր ուներ իր ապրանքանիշը հաջողակ դարձնելու համար: Նա ընդլայնեց իր ընկերությունը և այժմ նախագծում է ամեն ինչ՝ զարդեր, տներ, ինչպես նաև հագուստ, կոշիկ և աքսեսուարներ:',
      ],
    },
    {
      name: 'Sara Blakely',
      paragraphs: [
        'Ունենալով քիչ գումար իր գաղափարի մեջ ներդրումներ կատարելու համար՝ Spanx-ի ապագա հիմնադիր Սառա Բլեյքլին երկար ժամանակ մերժումներ էր ստանում ներդրողներից՝ մինչև այն պահը, երբ հայտնի Օփրա Ուինֆրին հրապարակավ ճանաչեց նրա բիզնես գաղափարը՝ հիմք ստեղծելով բրենդի ճանաչման համար:',
      ],
    },
  ];

  const closingNotes = [
    'Այս կանանցից յուրաքանչյուրի մասին կարելի է հետաքրքիր ինֆորմացիա գտնել ինտերնետում: Բացահայտիր նրանց կյանքի մանրամասները, կարդա ավելին ու ոգեշնչվիր:',
    'Իհարկե, բիզնեսում կանանց համար կրկնակի դժվար է. պետք է պահել բալանս աշխատանքի և ընտանիքի միջև:',
    'Նույնիսկ start-up-երի աշխարհում վենչուրային կապիտալով ֆինանսավորվող ընկերությունների առավելագույնը 5%-ն են կին հիմնադիր ունեցող ընկերությունները:',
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
              {t('Վերջին տասնամյակներում կանանց դերը բիզնես աշխարհում մեծանում է')}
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
                {t('Վերջին տասնամյակներում կանանց դերը բիզնես աշխարհում մեծանում է')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Այսօր եկեք խոսենք բոլոր ժամանակների ամենահայտնի բիզնես կանանց մասին, ովքեր գուցե Ձեզ էլ ոգեշնչեն և օգնեն փոխել աշխարհը:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                26.06.2020
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16335980806802/780x585.png"
                  alt={t('Վերջին տասնամյակներում կանանց դերը բիզնես աշխարհում մեծանում է')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <div className="space-y-6">
            {leaders.map((leader) => (
              <section key={leader.name} className="space-y-2 min-w-0">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                  {t(leader.name)}
                </h3>
                {leader.paragraphs.map((text) => (
                  <p key={text} className="break-words">
                    {t(text)}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="space-y-4 pt-2 min-w-0">
            {closingNotes.map((note) => (
              <p key={note} className="break-words">
                {t(note)}
              </p>
            ))}

            <p className="pt-4 border-t border-purple-50 font-bold text-purple-700 text-center break-words">
              {t('Միշտ հիշիր՝ կարևոր է հավատալ սեփական ուժերին և իրագործել նպատակներն ու երազանքները:')}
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