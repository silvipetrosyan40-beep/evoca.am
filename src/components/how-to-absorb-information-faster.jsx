import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const priorities = [
    'Ինչի՞ համար եք այն սովորում:',
    'Ինչքանով եք հետաքրքրված արդյունքով:',
    'Ճիշտ գնահատեք ձեր ունակություններն ու պատրաստակամությունը:',
    'Բարձրացրեք սովորելու հանդեպ ձգտման մակարդակը:',
    'Հաղթահարեք նորը սովորելու վախը:',
  ];

  const tips = [
    {
      title: '1. Սովորեցրեք նոր ձեռք բերած ձեր գիտելիքը մեկ ուրիշին',
      text: 'Երբ խնդիր է դրվում դիմացինին ինչ-որ բան բացատրելու, դուք, նախքան բացատրական փուլը, սկսում եք ավելի խորն ուսումնասիրել այն, ինչ թվում էր, թե արդեն լավ գիտեք: Այստեղ մեծ է նաև հոգեբանական գործոնը. սովորեցնողի պատասխանատվությունը մեծ է, և դուք հակված եք արագ ու էֆեկտիվ միջոցներով և մեկ անգամ ևս յուրացնել գիտելիքը, որը պետք է փոխանցեք ձեզնից մեծ ակնկալիքներ ունեցողին: Այստեղ ձեր հիմնական խաղաքարտը մոտիվացիան է:',
    },
    {
      title: '2. Սովորեք կարճ ժամանակահատվածներով',
      text: 'Մասնագետներն առաջարկում են 30–50 րոպե հատկացնել նոր նյութեր սովորելուն: 30 րոպեից քիչ ժամանակը բավարար չէ նյութը յուրացնելու համար, բայց 50 րոպեից ավելի ժամանակահատվածն արդեն չափազանց շատ է, որպեսզի ուղեղը կարողանա միանգամից ընկալել այն:',
    },
    {
      title: '3. Թղթի վրա կատարեք գրառումներ',
      text: 'Իհարկե, հիմա գոյություն ունեն գրառում կատարելու բազմաթիվ նորարար միջոցներ, այնուամենայնիվ, բազմիցս ապացուցված է, որ գրիչ և թուղթ օգտագործելն ավելի լավ է օգնում սովորել և ընկալել նոր ինֆորմացիան:',
    },
    {
      title: '4. Օգտագործեք կրկնության ուժը',
      text: 'Ի՞նչ եք կարծում, ավելի արդյունավետ է շաբաթը մեկ անգամ 90 րոպե շարունակ ջրել ծաղիկները, թե՞ շաբաթը երեք անգամ 30 րոպե: Լավ կլինի մշակել գիտելիքի յուրացման արդյունավետ պարբերականություն: Ընդհատումներով կրկնելով ուղեղ մուտք գործող ինֆորմացիան՝ այն ամրապնդվում և գիտելիքի է վերածվում: Ուղեղն այդպես հասկանում է, որ տվյալ ինֆորմացիան շատ կարևոր է և ընկալում է որպես հիմնարար գիտելիք:',
    },
    {
      title: '5. Փոխեք սովորելու ձևը',
      text: 'Եթե նոր գիտելիքը ոչ մի կերպ չի մնում ձեր հիշողության մեջ կամ դուք այն չեք ընկալում, ապա փոխեք մոտեցումը: Փորձարկեք սովորելու նոր մեթոդ. պետք չէ ուղեղը տանջել անընդհատ նույն բանը նույն կերպ կրկնելով: Կարող եք փորձել, օրինակ, հանդես գալ երկու դիրքից՝ հարց տվողի և պատասխանողի:',
    },
    {
      title: '6. Թույլ մի տվեք, որ ձեր միտքը սովորի ստանդարտ մտածելակերպին ու լուծումներին',
      text: 'Քանի որ սովորությունը կարող է սահմանափակել ձեր մասնագիտական ներուժը: Մարդկային ուղեղը հակված է փորձարկումների, սխալների և հաղթանակների: Գիտե՞ք, թե ինչու են երեխաներն ամեն ինչ արագ սովորում. նրանք չեն վախենում, անգամ երբ սխալվում են, կանգ չեն առնում ու նորից շարունակում են:',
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
              {t('Ինչպե՞ս արագ յուրացնել ինֆորմացիան')}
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
                {t('Ինչպե՞ս արագ յուրացնել ինֆորմացիան')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Եթե դուք կարծում եք, որ դժվար է նոր ինֆորմացիան արագ յուրացնել, ապա դուք միանգամայն սխալվում եք:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                26.06.2020
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/16330009199522/780x585.png"
                  alt={t('Ինչպե՞ս արագ յուրացնել ինֆորմացիան')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Նախքան նոր ինֆորմացիա յուրացնելը պարզապես շատ կարևոր է հստակեցնել ձեր առջև դրված առաջնայնությունները.')}
          </p>

          <ul className="space-y-2.5 pl-1 sm:pl-2">
            {priorities.map((item) => (
              <li key={item} className="flex items-start space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">{t(item)}</span>
              </li>
            ))}
          </ul>

          <p className="break-words">
            {t('Եկեք դիտարկենք նոր ինֆորմացիան արագ յուրացնելու և հիշողության մեջ ամրագրելու մի քանի գործիք.')}
          </p>

          <ol className="space-y-4 pl-1 sm:pl-2">
            {tips.map((tip) => (
              <li key={tip.title} className="space-y-1 min-w-0">
                <div className="font-bold text-purple-700 text-base sm:text-lg break-words">
                  {t(tip.title)}
                </div>
                <p className="break-words">{t(tip.text)}</p>
              </li>
            ))}
          </ol>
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