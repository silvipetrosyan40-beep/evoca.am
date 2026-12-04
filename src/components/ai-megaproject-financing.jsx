import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();

  // URL-ից ստանում ենք ընթացիկ էջը (եթե չկա, լռելյայն 1-ին էջն է)
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Ամսաթվերի state-եր զտման համար
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Նորությունների տվյալները
  const newsList = [];

  const otherNews = [
    {
      id: 1,
      title: 'Evocabank-ը և IFC-ն մեկնարկում են բնապահպանական…',
      date: '26.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17930164747919/428x321.png',
      alt: 'Evocabank FIM',
      path: '/news/banking/the-europe-region',
    },
    {
      id: 2,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/428x321.png',
      alt: 'Գործարքների արգելափակում',
      path: '/news/block-transactions',
    },
    {
      id: 3,
      title: 'Ba3 վարկանիշ Moody’s-ից Evocabank-ին',
      date: '18.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/428x321.png',
      alt: "Moody's rating",
      path: '/news/moodys-rating',
    },
  ];

  return (
    <div
      data-page={currentPage}
      className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900"
    >
      {/* Header */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8 w-full min-w-0">
        {/* 1. Breadcrumbs (Հացի փշրանքներ) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
        >
          <Link
            to="/"
            aria-label={t('Գլխավոր')}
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
          <span className="text-gray-900 font-semibold shrink-0">{t('Նորարարություններ')}</span>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold shrink-0">{t('Բանկային')}</span>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold break-words min-w-0">
            {t('Evocabank-ը միացել է AI մեգանախագծի 300 մլն ԱՄՆ դոլարի ֆինանսավորմանը')}
          </span>
        </nav>

        {/* 3. Զտման կոճակներ + Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
          {/* Ամսաթվերի ֆիլտրի բլոկ */}
          <div className="flex flex-wrap items-center gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-fit max-w-full min-w-0">
            <div className="p-1.5 text-gray-400 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            <input
              type="text"
              placeholder={t('Սկսած')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 sm:flex-none w-28 sm:w-32 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center min-w-0"
            />

            <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

            <input
              type="text"
              placeholder={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 sm:flex-none w-28 sm:w-32 bg-white border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center min-w-0"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-6 sm:gap-10 max-w-7xl mx-auto my-4 sm:my-6 font-sans min-w-0">
          {/* Ձախ կողմ՝ Տեքստային հատված */}
          <div className="flex-1 space-y-3 sm:space-y-4 w-full min-w-0">
            <Link
              to="/news/banking"
              className="inline-flex items-center space-x-2 group w-fit no-underline"
            >
              <span className="w-3 h-3 bg-purple-700 rounded-sm inline-block shrink-0"></span>
              <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                {t('Բանկային')}
              </span>
            </Link>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-purple-900 leading-tight break-words">
              {t('Evocabank-ը միացել է AI մեգանախագծի 300 մլն ԱՄՆ դոլարի ֆինանսավորմանը')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Evocabank-ը 6 ֆինանսական կառույցների հետ ստորագրել է սինդիկացված վարկային պայմանագիր՝ աջակցելով Հայաստանում AI մեգանախագծի իրականացմանը։'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              27.03.2026
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/17746129517291/780x585.png"
              alt={t('Evocabank-ը միացել է AI մեգանախագծի 300 մլն ԱՄՆ դոլարի ֆինանսավորմանը')}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* 4. Նորությունների Grid */}
        {newsList.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-4 sm:pt-6 min-w-0">
            {newsList.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="flex flex-col bg-white rounded-2xl overflow-hidden group cursor-pointer border border-transparent hover:border-purple-100 hover:shadow-lg transition-all duration-300 min-w-0"
              >
                <div className="w-full aspect-[4/3] bg-gray-100 overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={t(item.title)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                  />
                </div>

                <div className="py-3 sm:py-4 flex flex-col flex-grow justify-between space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-950 text-sm sm:text-base leading-snug group-hover:text-purple-700 transition-colors line-clamp-3 break-words">
                    {t(item.title)}
                  </h3>
                  <div className="text-xs text-gray-400 font-medium">{item.date}</div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Հիմնական հոդված */}
        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0 break-words">
          <p>
            {t(
              'Մարտի 26-ին տեղի է ունեցել ՀՀ բանկային համակարգի պատմության մեջ առաջին սինդիկացված վարկային պայմանագրի ստորագրման հանդիսավոր արարողությունը վեց ֆինանսական կառույցների միջև: Սինդիկատի մասնակիցներն են՝ Արդշինբանկ, Ակբա բանկ,'
            )}{' '}
            <strong>{t('Էվոկաբանկ')}</strong>
            {t(
              ', Տասբանկ, Ջի-Կապիտալ Ամեգա Ասեթ Մենեջմենթ Արմենիա Ֆոնդ, Ամունդի-Ակբա Ասեթ Մենեջմենթ ֆոնդ:'
            )}
          </p>

          <p>
            {t(
              'Ծրագրի առաջին փուլի ներդրումների ընդհանուր ծավալը կազմում է 450 մլն ԱՄՆ դոլար, որի հիմնական մասը ձևավորվել է տվյալ սինդիկացված ֆինանսավորման միջոցով: Արդշինբանկի նախաձեռնությամբ և առաջնորդությամբ իրականացված գործարքը ՀՀ պատմության մեջ առաջին անգամ 6 ֆինանսական կառույց միավորել է մեկ գաղափարի և մեգանախագծի շուրջ՝ 300 մլն ԱՄՆ դոլարի ֆինանսավորում տրամադրելով Ֆայըրբորդ էԼԱՅ ընկերությանը:'
            )}
          </p>

          <p>
            {t(
              'Միջոցառմանը ներկա էին ՀՀ բարձր տեխնոլոգիական արդյունաբերության նախարարի, ՀՀ կենտրոնական բանկի նախագահի, ինչպես նաև ՀՀ-ում ԱՄՆ դեսպանատան գործերի ժամանակավոր հավատարմատարի գլխավորած պատվիրակությունները:'
            )}
          </p>

          <p>
            {t(
              'ՀՀ բարձր տեխնոլոգիական արդյունաբերության նախարար Մխիթար Հայրապետյանը նշեց. «Սա ներդրում է ոչ միայն «Firebird AI» ընկերության, այլև Հայաստանի տեխնոլոգիական ոլորտի, նորարարության, գիտության և տնտեսության զարգացման մեջ: Այս մեգանախագիծը բխում է 2025 թվականին Վաշինգտոնում ստորագրված ռազմավարական փաստաթղթերից, մասնավորապես, արհեստական բանականության և կիսահաղորդչային ոլորտներում երկկողմ փոխըմբռնման հուշագրից, որը կապահովի կոնկրետ կիրառական արդյունքներ մեր պետության համար՝ շնորհիվ ՀՀ և ԱՄՆ կառավարությունների գործուն աջակցության, ընկերության հիմնադիրների գործադրած ջանքերի, ինչպես նաև հայաստանյան ֆինանսաբանկային համայնքի ներդրումների»:'
            )}
          </p>

          <p>
            {t(
              'ՀՀ կենտրոնական բանկի նախագահ Մարտին Գալստյանը նշեց. «Firebird նախագծի հաջող ֆինանսավորումը վկայում է, որ Հայաստանի բանկային և ֆինանսական համակարգը վերջին տարիներին հասել է որակական նոր մակարդակի: Այն արդեն ունի բավարար ներուժ գնահատելու, կառուցելու և ուղղելու նման մասշտաբի և միջազգային նշանակության ներդրումային ծրագրեր: Նախագծի երկրորդ փուլը, որի մասին հայտարարվել էր ԱՄՆ փոխնախագահ Վենսի՝ փետրվարին Երևան կատարած այցի ընթացքում, նախատեսում է լրացուցիչ շուրջ 41,000 NVIDIA պրոցեսորների ներդրում՝ ընդհանուր ներդրումների ծավալը հասցնելով մոտ 4 միլիարդ ԱՄՆ դոլարի: Սա նշանակում է, որ Հայաստանը կդասվի այն երկրների շարքում, որոնք ունեն արհեստական բանականության խոշորագույն և առավել հզոր հաշվարկային ենթակառուցվածքներ»:'
            )}
          </p>

          <p>
            {t(
              'Հայաստանում ԱՄՆ գործերի ժամանակավոր հավատարմատար Դևիդ Ալենն ընդգծեց. «Firebird-ի արհեստական բանականության տվյալների կենտրոնի օրինակը ցույց է տալիս, թե ինչ կարող ենք հասնել մեր երկրների համագործակցությամբ, երբ համադրում ենք մեր կարողությունները տեխնոլոգիական նորարարության ոլորտում: Այս համագործակցությունը նաև ներկայացնում է մեր երկրների ուժեղ կողմերը՝ օգտագործելով ԱՄՆ-ի առաջատար տեխնոլոգիական արտահանման արժեքը՝ ներառյալ NVIDIA-ի գրաֆիկական պրոցեսորները (GPU-ներ) և Dell-ի տեխնոլոգիաները, միաժամանակ հենվելով Հայաստանի զարգացած բարձր տեխնոլոգիական ոլորտի ներուժի և հավակնությունների վրա»:'
            )}
          </p>

          <p>
            {t(
              'Սույն գործարքը սահմանում է այսպիսի լայն սինդիկացված վարկավորման կիրառման գործնական նոր ձևաչափ Հայաստանի ֆինանսական շուկայում: Գործարքը ամենախոշորն է՝ որպես ֆինանսավորում, իսկ նախագիծը՝ որպես ԱՄՆ ներդրում Հայաստանի Հանրապետության տնտեսության մեջ:'
            )}
          </p>

          <p>
            {t(
              'Firebird-ի արհեստական բանականության գործարանը դառնալու է տարածաշրջանի ամենահզոր հաշվարկային և ԱԲ տվյալների մշակման կենտրոնը: Այն հետազոտական հաստատություններին, տեխնոլոգիական ընկերություններին և ձեռնարկություններին հնարավորություն կընձեռի մասշտաբային կերպով ներդրնել նորագույն ԱԲ տեխնոլոգիաներ՝ Հայաստանը դիրքավորելով որպես գլոբալ տեխնոլոգիական լանդշաֆտի զարգացող ուժ և հաջորդ սերնդի նորարարությունների կարևոր հանգույց:'
            )}
          </p>
        </article>

        {/* Այլ նորություններ բաժին */}
        <div className="mt-10 sm:mt-16 pt-8 sm:pt-10 border-t border-gray-200 min-w-0">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
            {t('Այլ նորություններ')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {otherNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-purple-100 flex flex-col justify-between group cursor-pointer hover:shadow-md transition-shadow no-underline min-w-0"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-gray-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={t(item.alt)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-5 min-w-0">
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-2 group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                      {t(item.title)}
                    </h4>
                  </div>
                </div>
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-gray-400 font-medium">
                  {item.date}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}