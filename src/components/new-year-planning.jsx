import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const videoLinks = [
    'How To Get The Most Out Of Your Year',
    '5 Brilliant New Habits You Can Start in 2022',
    "How I'm Planning To Crush My Goals in 2022",
  ];

  const bookRecommendations = [
    {
      title: 'Getting Things Done',
      author: 'by David Allen',
    },
    {
      title: 'Good to Great: Why Some Companies Make the Leap and Others Don\'t',
      author: 'by Jim Collins',
    },
    {
      title: '168 Hours: You Have More Time Than You Think',
      author: 'by Laura Vanderkam',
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
              {t('Տարին սկսենք պլանավորելով')}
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
                {t('Տարին սկսենք պլանավորելով')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Նոր տարի, նոր սկիզբ և հնարավորություն դառնալու ավելի լավը:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                01.01.2022
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/164138504886/780x585.png"
                  alt={t('Տարին սկսենք պլանավորելով')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Ողջույն! Տարին լավ սկսեցինք: Պատրաստ ե՞ս միասին սովորենք ճիշտ պլանավորել և դարձնենք հենց քո հաջողությունների ու ձեռքբերումների տարին:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('1. Այսպիսով, ինչպե՞ս սկսել')}
          </h3>
          <p className="break-words">
            {t('Նախաառաջ համբերատար եղիր և մի քայլ հետ գնա: Մտածելու և քո կյանքի ճանապարհորդությունը գծելու համար պետք է տեղ ազատել մտքում: Գտիր վայր, որտեղ կարող ես կենտրոնանալ առանց խանգարող հանգամանքների, և հասկանալ, թե ինչ ես վերջապես ցանկանում:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('2. Ամեն ինչ գրի առ')}
          </h3>
          <p className="break-words">
            {t('Վերցրու գրիչ ու նրբատետր և կազմիր քո նպատակների ցանկը: Լավ կլինի դրանք բաժանես ավելի փոքր գործողությունների և պարտադիր սահմանես իրատեսական deadline-ներ:')}
          </p>
          <p className="break-words">
            {t('Չմոռանաս ժամանակ առ ժամանակ վերանայել քո կազմած նպատակները և անհրաժեշտության դեպքում չվախենալ փոխել դրանք կամ առհասարակ հանել ցանկից, քանի որ մեր նպատակները և երազանքները, ինչպես և մենք բոլորս, կյանքի ընթացքում սովորություն ունեն փոխվելու և զարգանալու:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('3. Մտքում միշտ պահիր քո վերջնակետը')}
          </h3>
          <p className="break-words">
            {t('Այն պետք է լինի հստակ և շոշափելի: Փակիր աչքերդ և փորձիր վիզուալիզացնել այն: Փորձիր պատկերացնել կամ զգալ, թե ինչ կլինի, երբ հասնես դրան: Ամեն անգամ, երբ պատրաստ ես հանձնվել կամ հրաժարվել երազանքից, կրկնիր այս վարժությունը. դա քո ճանապարհը կհեշտացնի:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('4. Ունեցիր Plan B')}
          </h3>
          <p className="break-words">
            {t('Անհաջողություններ և խոչընդոտներ միշտ պատահում են: Որպեսզի խուսափես լրացուցիչ անհանգստությունից ու լարվածությունից, նախօրոք պատկերացրու, թե որն է ամենավատ սցենարը, որ կարող է պատահել, և պատրաստ եղիր դրան: Պատրաստ եղիր ցանկացած արդյունքի:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('5. Վայելիր ոչ միայն արդյունքը, այլ նաև ընթացքը')}
          </h3>
          <p className="break-words">
            {t('Հիշիր, որ դեպի նպատակ ճանապարհից կարող ես ստանալ ոչ պակաս էմոցիաներ: Նույնիսկ կարող ես փոքր հաղթանակների դեպքում ինքդ քեզ պարգևատրել:')}
          </p>

          <div className="rounded-2xl overflow-hidden max-w-md sm:max-w-lg mx-auto shadow-sm border border-purple-100 my-4">
            <img
              src="https://www.evoca.am/file_manager/Marketing/10.png"
              alt="A goal without a plan is just a wish"
              className="w-full h-auto object-cover"
            />
          </div>

          <p className="break-words">
            {t('Եթե դեռ մոտիվացիայի պակաս ունես, նայիր այս հոլովակները և ոգեշնչվիր՝')}
          </p>

          <ul className="space-y-2 pl-0.5 sm:pl-2">
            {videoLinks.map((video) => (
              <li key={video} className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <a
                  href="https://www.evoca.am"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-700 underline font-medium hover:text-purple-900 break-words"
                >
                  {video}
                </a>
              </li>
            ))}
          </ul>

          <p className="pt-2 break-words">
            {t('Իսկ եթե ուզում ես զարգացնել քո պլանավորման և time management skill-երը, կարդա այս գրքերը՝')}
          </p>

          <ul className="space-y-3 pl-0.5 sm:pl-2">
            {bookRecommendations.map((book) => (
              <li key={book.title} className="flex items-start space-x-2.5 sm:space-x-3">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">
                  <strong className="text-purple-700">{book.title}</strong> {t(book.author)}
                </span>
              </li>
            ))}
          </ul>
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