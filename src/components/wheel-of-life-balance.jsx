import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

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
              {t('Wheel of Life Balance')}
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
                {t('Wheel of Life Balance')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Բալանսավորված և չբալանսավորված կյանքի անիվ, 8 ոլորտ, ո՞ր ոլորտում եք հաջողել և ո՞րն ունի ավելի շատ ուշադրության կարիք։ Բացահայտում ենք մեր բլոգում։')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                01.11.2025
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17663897182479/780x585.png"
                  alt={t('Wheel of Life Balance')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Երբևէ ունեցե՞լ եք այն տագնապը, որ ոչինչ չեք հասցնում:')}
          </p>
          <p className="break-words">
            {t('Օրինակ՝ «ամբողջ տարին աշխատում եմ առանց հանգստի», «1 օր մարզվում եմ, 10 օր չէ», «կարոտում եմ ընկերներիս»…')}
          </p>
          <p className="break-words">
            {t('Չհավասարակշռված կյանքը հենց սա է՝ «մեկը հասցնում ես, մյուսը՝ ոչ»:')}
          </p>
          <p className="break-words">
            {t('Կա մի շատ պարզ, բայց օգտակար գործիք, որը կարող է փոխել ձեր առօրյան: Խոսքը')}{' '}
            <strong className="text-purple-700">{t('Կյանքի Անիվի')}</strong>{' '}
            {t('մասին է կամ, ինչպես հաճախ են ասում,')}{' '}
            <strong className="text-purple-700">"Wheel of life balance"</strong>
            {t(':')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչո՞ւ է սա օգտակար')}
          </h3>
          <p className="break-words">
            {t('Կյանքի Անիվը')}{' '}
            <strong className="text-purple-700">{t('քարտեզ')}</strong>{' '}
            {t('է, որը ցույց է տալիս՝ ո՞ր ոլորտում եք հաջողել և որն ունի ավելի շատ ուշադրության կարիք:')}
          </p>
          <p className="break-words">
            {t('Դուք գնահատում եք ձեր կյանքի 8 հիմնական ոլորտները')}{' '}
            <strong className="text-purple-700">{t('1-10 բալային համակարգով')}</strong>
            {t('.')}
          </p>

          <ul className="space-y-2 pl-0.5 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Աշխատանք')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Կրթություն')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Շրջապատ')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Ընտանիք')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Գումար')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Սեր')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Մարմին')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Միտք')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Հոգի')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Հոբբիներ')}</span>
            </li>
          </ul>

          <p className="break-words">
            {t('Եթե ամեն ոլորտ բալանսավորված է, պետք է ստանաք շրջանաձև անիվ: Եթե ոչ, ստացվում է անհավասարակշիռ, «ճկված» պատկեր:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Օրինակներ')}
          </h3>

          {/* Balanced vs Imbalanced Images Side by Side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <div className="space-y-2 text-center">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-purple-100 max-w-xs mx-auto">
                <img
                  src="https://www.evoca.am/file_manager/wlbArtboard%201%20copy.png"
                  alt={t('Նկար 1 – Բալանսավորված Կյանքի Անիվ')}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-gray-600 break-words">
                {t('Նկար 1 – Բալանսավորված Կյանքի Անիվ')}
              </p>
            </div>

            <div className="space-y-2 text-center">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-purple-100 max-w-xs mx-auto">
                <img
                  src="https://www.evoca.am/file_manager/wlbArtboard%201%20copy%202.png"
                  alt={t('Նկար 2 – Չբալանսավորված Կյանքի Անիվ')}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-gray-600 break-words">
                {t('Նկար 2 – Չբալանսավորված Կյանքի Անիվ')}
              </p>
            </div>
          </div>

          <p className="break-words">
            {t('Ինչպես նկատեցիք, այս օրինակում ոլորտների մեծ մասը գնահատված է')}{' '}
            <strong className="text-purple-700">{t('7-8 բալով')}</strong>
            {t(': Անկախ նրանից, որ բոլոր ոլորտները միաժամանակ չեն հասնում 10 միավորի՝ անիվը բալանսավորված է:')}
          </p>
          <p className="break-words">
            {t('Սա ցույց է տալիս, որ կյանքի բոլոր ոլորտները շարժվում են մոտավորապես նույն ռիթմով: Չկան կատարյալ ոլորտներ, բայց կա կայունություն:')}
          </p>
          <p className="break-words">
            {t('Այստեղ որոշ ոլորտներ ունեն օրինակ՝ 9-10 բալ, իսկ մյուսները՝ 2-3: Թեև որոշ մասերում առաջընթացը մեծ է, անիվը անկանոն է ու չբալանսավորված:')}
          </p>
          <p className="break-words">
            {t('Սա հաճախ նշանակում է, որ մարդն իր ամբողջ ուշադրությունը կենտրոնացնում է մեկ ոլորտի վրա՝ անտեսելով մյուսները: Այս չբալանսավորված անիվի պատճառով էլ մարդը կարող է ունենալ օրինակ՝ հոգնածություն, լարվածություն, տագնապներ, դեմոտիվացիա և այլն:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Կարևոր')}
          </h3>
          <p className="break-words">
            {t('Պարտադիր չէ, որ կյանք անիվում բոլոր ոլորտները գնահատված լինեն 10: 6, 7 կամ 8 բալը լիովին նորմալ և առողջ ցուցանիշ է: Կարևորը ոչ թե բարձր միավորներն են, այլ այն, որ ոլորտներն իրար հետ լինեն')}{' '}
            <strong className="text-purple-700">{t('բալանսավորված')}</strong>
            {t(':')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Ինչպե՞ս սկսել')}
          </h3>
          <p className="break-words">
            {t('Ամեն ամիս գնահատում եք ոլորտները և համեմատում նախորդ ամսվա հետ: Համեմատության արդյունքում կնկատե՞ք՝ ո՞ր ոլորտի վրա պետք է աշխատել ու կսկսեք փոքր քայլեր հաջորդ ամիսների ընթացքում այդ ոլորտները բալանսի բերելու համար: Հենց այս փոքր քայլերով էլ կարող եք ստեղծել Ձեր բալանսավորված կյանքի անիվը:')}
          </p>

          <p className="break-words">
            <strong className="text-purple-700">{t('Փոքր քայլերի օրինակներ.')}</strong>{' '}
            {t('օրական 10 րոպե քայլել, 5 րոպե մեդիտացիա, շաբաթական 1 անգամ հանդիպում ընկերների հետ, ամսական 1 նոր դասընթաց, տարվա ընթացքում 1-2 անգամ հանգիստ և այլն:')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Իսկ ինչո՞ւ է սա կարևոր')}
          </h3>
          <ul className="space-y-3 pl-0.5 sm:pl-2">
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Harvard Business Review-ի տվյալներով պարզ է դարձել, որ այն մարդիկ, ովքեր ունեն բալանսավորված կյանքի անիվ, 31%-ով ավելի պրոդուկտիվ են:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Ընտանիքի կամ ընկերների հետ շաբաթական առնվազն 5 ժամ անցկացնողներն իրենց զգում են ավելի երջանիկ:')}</span>
            </li>
            <li className="flex items-start space-x-2.5 sm:space-x-3">
              <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
              <span className="break-words">{t('Հոբբիներ ունեցող մարդիկ 23%-ով ավելի ստեղծագործ են:')}</span>
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Որտեղի՞ց հայտնվեց այս անիվը')}
          </h3>
          <p className="break-words">
            {t('«Կյանքի Անիվը» ստեղծել է')}{' '}
            <strong className="text-purple-700">{t('Փոլ Ջ. Մայերը')}</strong>
            {t(', ինքնազարգացման ոլորտում ամենազդեցիկ մասնագետներից մեկը:')}
          </p>
          <p className="break-words">
            {t('Պատմում են, որ իր առաջին թրեյնինգներից մեկում՝ 1960-ականներին, նա փորձում էր մարդկանց բացատրել, թե ինչու նրանք իրենց կյանքում «ամեն ինչ անում են, բայց ոչինչ չեն հասցնում»:')}
          </p>
          <p className="break-words">
            {t('Մի օր Մայերն իր հին թղթապանակի միջից հանեց մի շրջան, բաժանեց այն 8 մասի և հարցրեց.')}
            <br />
            {t('«Եթե սա հեծանիվ լիներ, առաջ կշարժվե՞ր»:')}
          </p>
          <p className="break-words">
            {t('Բոլորը ծիծաղեցին. շրջանաձև չէր, անհավասար էր:')}
          </p>
          <p className="break-words">
            {t('«Դե մոտավորապես հենց այսպես էլ ապրում եք»,- ասաց նա:')}
          </p>
          <p className="pt-4 border-t border-purple-50 font-bold text-purple-700 text-center break-words">
            {t('Այդ օրն էլ ծնվեց Կյանքի Անիվը:')}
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