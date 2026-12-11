import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const swotElements = [
    { letter: 'S – Strengths', label: 'ուժեղ կողմեր' },
    { letter: 'W – Weaknesses', label: 'թույլ կողմեր' },
    { letter: 'O – Opportunities', label: 'հնարավորություններ' },
    { letter: 'T – Threats', label: 'սպառնալիքներ' },
  ];

  const prepSteps = [
    'Առանձնացեք շրջապատից, կենտրոնացեք ինքներդ Ձեր և Ձեր մտքերի վրա:',
    'Անպայման վերցրեք թուղթ և գրիչ:',
    'Անջատեք բջջայինը՝ արտաքին գործոններից մեկուսացվելու համար:',
    'Գրի առեք SWOT-ի բոլոր դաշտերը:',
    'Եղեք հնարավորինս անկեղծ և մի վախեցեք արդյունքից. սա թույլ կտա իրականությունը ճիշտ գնահատել:',
  ];

  const swotSections = [
    {
      title: '(S) Իմ ուժեղ կողմերի օրինակներ',
      questions: [
        'Ի՞նչն է թույլ տալիս ինձ առաջ շարժվել՝ հասնել նրան, ինչին ուզում եմ:',
        'Ի՞նչն եմ ես կարողանում անել լավ: Ի՞նչն է ինձ հաջողվում ավելի լավ, քան մյուսներին:',
        'Ո՞ր հատկանիշներն են ինձ թույլ տալիս տարբերվել ուրիշներից:',
        'Որոնք են իմ բնավորության և իմ արտաքին տեսքի ուժեղ կողմերը:',
        'Ի՞նչ կա իմ մեջ, որին ես կարող եմ ապավինել դժվարին իրավիճակում:',
        'Ի՞նչն է իմ մեջ գրավում կամ կարող է գրավել այլ մարդկանց:',
      ],
    },
    {
      title: '(W) Իմ թույլ կողմերի օրինակներ',
      questions: [
        'Ի՞նչն է խանգարում ինձ հասնել նպատակին և ստանալ այն, ինչ ուզում եմ:',
        'Իմ անձի ո՞ր կողմերի վրա պետք է աշխատել, որպեսզի դրանք փոխվեն դեպի լավը:',
        'Ի՞նչն է ինձ մեջ խանգարում ինքնակրթության համար:',
        'Ի՞նչն է ինձ խոչընդոտում մարդկանց հետ շփվել առանց կոնֆլիկտների:',
        'Ի՞նչն է ինձ առավել դժվար տրվում: Ինչպե՞ս է դա ինձ խանգարում կյանքում:',
        'Ո՞րն է իմ սխալների պատճառը:',
        'Որոնք են, ըստ մյուսների, իմ բացասական կողմերը:',
        'Ինչո՞ւ եմ ես ժամանակ առ ժամանակ դժգոհ և անինքնավստահ:',
      ],
    },
    {
      title: '(O) Իմ արտաքին բարենպաստ հնարավորությունների օրինակներ',
      questions: [
        'Ի՞նչն է իմ միջավայրում նպաստում իմ զարգացմանը և բարեկեցությանը:',
        'Ի՞նչ ռեսուրսներ կան իմ տրամադրության տակ հաջողության հասնելու համար:',
        'Ի՞նչ կարող եմ սովորել ես իմ ընկերներից և մրցակիցներից:',
        'Ի՞նչ կարող եմ սովորել կյանքում ինձ հանդիպած խնդիրներից:',
        'Անհրաժեշտության դեպքում ո՞ւմ կարող եմ վստահել: Ի՞նչ կարող են նրանք ինձ տալ:',
        'Կա՞ն իմ շրջապատում ռեսուրսներ և հնարավորություններ, որոնց մասին ես դեռ չգիտեմ:',
        'Որտե՞ղ և ինչպե՞ս կարող եմ գտնել դրանք: Ինչպե՞ս սովորել ճիշտ օգտագործել դրանք:',
        'Ի՞նչն է ինձ օգնում կամ կարող է օգնել ազատվել (W) դաշտում թույլ կողմերի բաժնում նշված բացթողումներից:',
        'Ի՞նչ կարող եմ սովորել ինքս ինձնից: Ինչպե՞ս է օգնում ինձ իմ կյանքի փորձը:',
      ],
    },
    {
      title: '(T) Արտաքին սպառնալիքներ և ռիսկերի օրինակներ',
      questions: [
        'Ի՞նչ կամ ով է շրջապատում խանգարում իմ զարգացմանը և բարեկեցությանը:',
        'Ի՞նչ խոչընդոտներ են կանգնած իմ մասնագիտական աճի ճանապարհին:',
        'Ի՞նչը ես դեռ ի վիճակի չեմ կարող փոխել իմ միջավայրում:',
        'Ի՞նչն է իմ միջավայրում խանգարում ինձ լինել այն մարդը, ով ես ուզում եմ լինել:',
        'Ովքե՞ր են իմ մրցակիցները: Ինչպե՞ս են նրանք ազդում ինձ վրա:',
        'Ի՞նչն է առաջացնում մտահոգություն և անհանգստություն իմ միջավայրում:',
        'Ո՞րն է իմ բարեկեցության ուղղակի կամ անուղղակի սպառնալիքը:',
        'Շրջակա միջավայրի ի՞նչ փոփոխություններ կարող են առաջացնել ճգնաժամային իրավիճակ:',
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
              {t('SWOT: Վերլուծիր ինքդ քեզ')}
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
                {t('SWOT: Վերլուծիր ինքդ քեզ')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Հաճախ ինքներս մեզ հարցնում ենք. ո՞վ եմ ես, որո՞նք են իմ ուժեղ ու թույլ կողմերը, ինչպիսի հնարավորություններ ունեմ իմ նպատակներին հասնելու համար և ինչը կարող է ինձ խանգարել:')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                26.06.2020
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/1632999785005/780x585.png"
                  alt={t('SWOT: Վերլուծիր ինքդ քեզ')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Մեզից յուրաքանչյուրն էլ ունենում է անինքնավստահության և մոլորության զգացում ու հաճախ չի կողմնորոշվում՝ ինչպես դուրս գալ այդ սթրեսային իրավիճակից: Առկա խնդիրները խանգարում են հստակ ընկալել, թե ինչ է իրականում տեղի ունենում կյանքի այդ փուլում, և բացասական էմոցիաները շեղում են ու թույլ չտալիս ընկալել ամեն ինչ հստակ ու օբյեկտիվ:')}
          </p>

          <p className="break-words">
            {t('Գուցե զարմանաք, բայց այստեղ մեզ կարող է օգնել SWOT վերլուծությունը, քանի որ այն իրենից ենթադրում է ոչ միայն բիզնեսի, այլև անձի վերլուծություն: SWOT-ի տարրերն են՝')}
          </p>

          <ul className="space-y-2.5 pl-1 sm:pl-2">
            {swotElements.map((item) => (
              <li key={item.letter} className="flex items-start space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">
                  <strong className="text-purple-700">{item.letter}</strong> ({t(item.label)})
                </span>
              </li>
            ))}
          </ul>

          <p className="break-words">
            {t('SWOT վերլուծությունը կօգնի մեզ ճանաչել սեփական «ԵՍ»-ը չորս կողմից, կբացահայտի մեր ուժեղ կողմերն ու թույլ կտա բացահայտել մեր անձնային աճի բոլոր հնարավորությունները: Իսկ ահա թույլ կողմերի բացահայտումը կօգնի մեզ «ուժեղացնել» դրանք՝ ներդնելով մեր ողջ ներուժը ու թույլ չտալով, որ դրանք խոչընդոտեն ինչպես կարիերայի, այնպես էլ կյանքի այլ ոլորտների զարգացմանը: Հետևաբար, անձնական SWOT վերլուծությունը թույլ է տալիս կառավարել էմոցիաները, նորովի նայել իրավիճակին և որոշել հետագա առաջընթացի ճանապարհները՝ ցանկալի նպատակին հասնելու համար:')}
          </p>

          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('Սկսե՞նք')}
          </h3>

          <ul className="space-y-2.5 pl-1 sm:pl-2">
            {prepSteps.map((step) => (
              <li key={step} className="flex items-start space-x-3 min-w-0">
                <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                <span className="break-words">{t(step)}</span>
              </li>
            ))}
          </ul>

          <p className="break-words">
            {t('Ահա Ձեր SWOT վերլուծությունն արդյունավետ իրականացնելու համար ուղղորդող մի քանի հարց՝')}
          </p>

          {swotSections.map((section) => (
            <section key={section.title} className="space-y-2.5 pt-2 min-w-0">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
                {t(section.title)}
              </h3>
              <ul className="space-y-2.5 pl-1 sm:pl-2">
                {section.questions.map((question) => (
                  <li key={question} className="flex items-start space-x-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 sm:mt-2.5 shrink-0"></span>
                    <span className="break-words">{t(question)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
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