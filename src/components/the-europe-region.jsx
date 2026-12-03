import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AllNewsPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();

  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const newsList = [];

  const relatedNews = [
    {
      id: 1,
      title: 'Evocabank-ը ներգրավել է $10 մլն ստորադաս փոխառություն FIM-ից',
      date: '05.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17908437653512/428x321.png',
      path: '/banking/usd-10-million-subordinated-deft-financing-from-finance-in-motion-to-evocabank',
      bgClass: 'bg-gray-100',
    },
    {
      id: 2,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/428x321.png',
      path: '/news/block-transactions',
      bgClass: 'bg-purple-900 flex items-center justify-center',
    },
    {
      id: 3,
      title: 'Ba3 վարկանիշ Moody’s-ից Evocabank-ին',
      date: '18.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/428x321.png',
      path: '/news/moodys-rating',
      bgClass: 'bg-gray-100',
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
        {/* 1. Breadcrumbs */}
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
          <Link to="/news" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Նորություններ')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <Link to="/news" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Բոլորը')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold break-words min-w-0">
            {t('Evocabank-ը և IFC-ն մեկնարկում են բնապահպանական առաջին ծրագիրը')}
          </span>
        </nav>

        {/* 3. Ամսաթվերի Ֆիլտր */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 pt-1 sm:pt-2 min-w-0">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-200/80 w-full sm:w-auto self-start lg:self-center min-w-0">
            <div className="p-1.5 text-gray-400 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            <input
              type="text"
              aria-label={t('Սկսած')}
              placeholder={t('Սկսած')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 min-w-0 w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />

            <span className="text-gray-400 font-medium text-xs shrink-0">-</span>

            <input
              type="text"
              aria-label={t('Մինչև')}
              placeholder={t('Մինչև')}
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => !e.target.value && (e.target.type = 'text')}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 min-w-0 w-24 sm:w-28 bg-white border border-gray-200 rounded-xl px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-purple-500 text-center"
            />
          </div>
        </div>

        {/* ՆՈՐՈՒԹՅԱՆ ԲԼՈԿ */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 w-full max-w-7xl mx-auto my-4 sm:my-6 font-sans min-w-0">
          {/* Ձախ կողմ՝ Տեքստային հատված */}
          <div className="flex-1 space-y-3 sm:space-y-4 min-w-0 w-full">
            <Link
              to="/news/banking"
              className="flex items-center space-x-2 group w-fit no-underline"
            >
              <span className="w-3 h-3 bg-purple-700 rounded-sm inline-block shrink-0"></span>
              <span className="text-purple-700 font-bold text-xs sm:text-sm md:text-base group-hover:underline break-words">
                {t('Բանկային')}
              </span>
            </Link>

            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-purple-900 leading-tight break-words">
              {t('Evocabank-ը և IFC-ն մեկնարկում են բնապահպանական առաջին ծրագիրը')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'IFC-ն Evocabank-ին տրամադրել է 10 մլն դոլարի վարկ` Հայաստանում ՄՓՄՁ-ներին աջակցելու, աշխատատեղեր ստեղծելու և բնապահպանական ծրագրեր ֆինանսավորելու համար։'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              26.10.2026
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] max-w-full aspect-[4/3] sm:h-80 lg:h-96 rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/17930164747919/780x585.png"
              alt={t('Evocabank-ը և IFC-ն մեկնարկում են բնապահպանական առաջին ծրագիրը')}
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

        {/* Հոդվածի մանրամասն տեքստ */}
        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0 break-words">
          <p>
            {t(
              'Evocabank-ը 10 միլիոն ԱՄՆ դոլարի ֆինանսավորում է ներգրավել Համաշխարհային բանկի խմբի անդամ Միջազգային ֆինանսական կորպորացիայից (IFC)՝ միկրո, փոքր և միջին ձեռնարկությունների (ՄՓՄՁ) վարկավորումն ընդլայնելու նպատակով, ինչը կարևոր իրադարձություն է Հայաստանում կայուն ֆինանսավորման զարգացման համար: Ֆինանսավորման մի մասն ուղղվելու է բնապահպանական ուղղվածություն ունեցող, սահմանված չափանիշներին համապատասխանող ծրագրերին: IFC-ն նաև խորհրդատվական աջակցություն է տրամադրում Evocabank-ին՝ օգնելով բացահայտել և ֆինանսավորել այն ձեռնարկություններն ու նախագծերը, որոնք նպաստում են բնության պահպանությանը և բնական ռեսուրսների կայուն օգտագործմանը:'
            )}
          </p>

          <p>
            {t(
              'Սա Եվրոպայի տարածաշրջանում IFC-ի՝ բնապահպանական ուղղվածություն ունեցող առաջին նպատակային ֆինանսավորումն է, որը նոր հնարավորություններ է ստեղծում բնության պահպանությանն ու բնական ռեսուրսների կայուն օգտագործմանը նպաստող բիզնեսներին աջակցելու համար: Այս գործարքն ընդլայնում է կայուն ֆինանսավորման շրջանակը՝ բնապահպանական գործոններն առավել անմիջականորեն ինտեգրելով վարկավորման գործընթացում և խրախուսելով այնպիսի ներդրումներ, որոնք տնտեսական արժեք ստեղծելու հետ մեկտեղ ապահովում են դրական արդյունքներ շրջակա միջավայրի համար:'
            )}
          </p>

          <p>
            {t(
              'Ի տարբերություն «կանաչ» ֆինանսավորման, որը հաճախ կենտրոնանում է վերականգնվող էներգետիկայի և էներգաարդյունավետության վրա, բնապահպանական ֆինանսավորումը կապիտալն ուղղում է բնության պահպանությանն ու բնական ռեսուրսների կայուն օգտագործմանը նպաստող գործունեությանը: Կայուն ֆինանսավորման այս զարգացող ուղղությունը նոր հնարավորություններ է ընձեռում բիզնեսներին՝ բնության պահպանության սկզբունքները ներառելու իրենց ներդրումային որոշումներում:'
            )}
          </p>

          <blockquote className="border-l-4 border-purple-700 pl-3.5 sm:pl-5 my-4 sm:my-6 italic text-gray-800 bg-purple-50 p-3.5 sm:p-5 rounded-r-xl break-words">
            {t(
              '«Evocabank-ում մենք հավատացած ենք, որ ժամանակակից ֆինանսական կազմակերպությունների դերը չի սահմանափակվում միայն ֆինանսավորում տրամադրելով: Այն ենթադրում է նաև կապիտալի ուղղորդում դեպի այնպիսի նախաձեռնություններ, որոնք երկարաժամկետ արժեք են ստեղծում տնտեսության և շրջակա միջավայրի համար: IFC-ի հետ մեր գործընկերությունը կարևոր քայլ է այս ճանապարհին, քանի որ սա Եվրոպայի տարածաշրջանում բնապահպանական նպատակային ֆինանսավորման առաջին գործարքն է: Այս համագործակցության նպատակն է աջակցել այն բիզնեսներին, որոնք նպաստում են բնության պահպանությանն ու բնական ռեսուրսների կայուն օգտագործմանը: Մենք սա դիտարկում ենք որպես Հայաստանում կայուն ֆինանսավորման սահմաններն ընդլայնելու հնարավորություն և ապացուցում ենք, որ տնտեսական զարգացումն ու բնության պահպանությունը կարող են ընթանալ ձեռք ձեռքի տված»,- նշել է Evocabank-ի Վարչության նախագահ Կարեն Եղիազարյանը:'
            )}
          </blockquote>

          <p>
            {t(
              'IFC-ի Արևմտյան Բալկանների և Հարավային Կովկասի տարածաշրջանային տնօրեն Wiebke Schloemer-ը նշել է. «Փոքր բիզնեսները խթանում են Հայաստանի տնտեսական աճը, նորարարությունը և զբաղվածությունը, սակայն դրանցից շատերը բախվում են անհրաժեշտ ֆինանսավորում ստանալու դժվարությունների: Evocabank-ում մեր ներդրումը, որը ներառում է նաև բնապահպանական բաղադրիչ, նպատակ ունի հեշտացնել փոքր բիզնեսների ֆինանսավորման հասանելիությունը, այդ թվում՝ այն ձեռնարկությունների համար, որոնք ներդրումներ են կատարում բնության համար բարենպաստ նախագծերում: Սա կօգնի նրանց զարգանալ և ստեղծել նոր աշխատատեղեր՝ միաժամանակ պահպանելով այն բնական ռեսուրսները, որոնցից կախված են գյուղատնտեսության արտադրողականությունը, մարդկանց կենսամիջոցներն ու համայնքները»:'
            )}
          </p>

          <p>
            {t(
              'Evocabank-ը Հայաստանի առաջատար առևտրային բանկերից մեկն է, որը մատուցում է բանկային պրոդուկտների և ֆինանսական ծառայությունների լայն շրջանակ ֆիզիկական անձանց, ձեռնարկատերերին և կազմակերպություններին: Բանկը մեծ ուշադրություն է դարձնում միկրո, փոքր և միջին ձեռնարկությունների (ՄՓՄՁ) աջակցմանը՝ խթանելով բիզնեսի կայուն աճը և ապահովելով ֆինանսական ռեսուրսների հասանելիությունը: Միջազգային կազմակերպությունների և զարգացման ֆինանսական հիմնադրամների հետ գործընկերության շնորհիվ Բանկը շարունակում է ընդլայնել իր կարողությունները՝ տրամադրելու ֆինանսավորում, որը նպաստում է Հայաստանի մասնավոր հատվածի և տնտեսության զարգացմանը:'
            )}
          </p>

          <p className="text-xs sm:text-sm text-gray-500 break-all sm:break-words">
            {t('IFC-ի մասին լրացուցիչ տեղեկությունների համար այցելեք՝')}{' '}
            <a
              href="https://www.ifc.org"
              target="_blank"
              rel="noreferrer"
              className="text-purple-700 underline"
            >
              www.ifc.org
            </a>
          </p>
        </article>

        {/* Այլ նորություններ բաժին */}
        <div className="mt-10 sm:mt-16 pt-8 sm:pt-10 border-t border-gray-200 min-w-0">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
            {t('Այլ նորություններ')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-purple-100 flex flex-col justify-between group cursor-pointer hover:shadow-md transition-shadow no-underline min-w-0"
              >
                <div className="min-w-0">
                  <div className={`w-full aspect-[4/3] overflow-hidden ${item.bgClass}`}>
                    <img
                      src={item.image}
                      alt={t(item.title)}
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