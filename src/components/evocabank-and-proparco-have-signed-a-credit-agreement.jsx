import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function Evocapreparun() {
  const { t } = useTranslation();

  const relatedNews = [
    {
      id: 1,
      title: 'Evocabank-ը ներգրավել է $10 մլն ստորադաս փոխառություն FIM-ից',
      date: '05.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17908437653512/428x321.png',
      alt: 'Evocabank FIM',
      path: '/banking/usd-10-million-subordinated-deft-financing-from-finance-in-motion-to-evocabank',
    },
    {
      id: 2,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/428x321.png',
      alt: 'Block transactions',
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
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Հեդրը (Header) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-4 sm:px-5 py-2 sm:py-2.5 rounded-full w-fit transition-colors shadow-sm text-xs sm:text-sm shrink-0"
          >
            <svg
              className="w-4 h-4 rotate-180 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span>{t('Վերադառնալ')}</span>
          </Link>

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
            <Link to="/all-news" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/banking" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Բանկային')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold break-words min-w-0">
              {t('Evocabank-ը և Proparco-AFD-ն ստորագրել են 20 միլիոն եվրոյի վարկային համաձայնագիր')}
            </span>
          </nav>
        </div>

        {/* Նորության գլխավոր վերնագիր և նկար */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pt-1 sm:pt-2 min-w-0">
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
            <Link
              to="/news/banking"
              className="inline-flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-700 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                {t('Բանկային')}
              </span>
            </Link>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
              {t('Evocabank-ը և Proparco-AFD-ն ստորագրել են 20 միլիոն եվրոյի վարկային համաձայնագիր')}
            </h1>

            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Evocabank-ը և Proparco-AFD-ն ստորագրել են 20 մլն եվրոյի վարկային համաձայնագիր՝ ուղղված Հայաստանում կանանց ձեռներեցության և վերականգնվող էներգիայի զարգացմանը։'
              )}
            </p>

            <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1 sm:pt-2">
              06.05.2026
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 w-full">
            <div className="w-full max-w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-purple-900 aspect-[4/3]">
              <img
                src="https://www.evoca.am/images-cache/news/1/17780463751358/780x585.png"
                alt={t('Evocabank-ը և Proparco-AFD-ն ստորագրել են 20 միլիոն եվրոյի վարկային համաձայնագիր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        {/* Ստորին մանրամասն բովանդակություն */}
        <div className="max-w-4xl mx-auto pt-6 sm:pt-8 pb-4 sm:pb-8 space-y-4 sm:space-y-6 border-t border-gray-100 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed text-left sm:text-center min-w-0 break-words">
          <p>
            {t('Նախագահ Էմանուել Մակրոնի՝ Հայաստան կատարած պետական այցը նոր էջ բացեց Ֆրանսիայի և Հայաստանի միջև երկկողմ հարաբերություններում, որի շրջանակում')}{' '}
            <strong className="text-purple-900 font-bold">Evocabank</strong>
            {t('-ը և')} <strong className="text-gray-900 font-bold">Proparco-AFD</strong>
            {t('-ն (Groupe Agence française de développement) ստորագրեցին')}{' '}
            <strong className="text-gray-900 font-bold">
              {t('20 միլիոն եվրոյի վարկային համաձայնագիր')}
            </strong>
            {t('՝ նպաստելու Հայաստանում զարգացման երկու կարևոր խնդրի՝ կանանց տնտեսական հզորացմանն և երկրի էներգետիկ անցման ապահովմանը:')}
          </p>

          <p>
            {t(
              'Հայաստանում կանայք կազմում են գործարար համայնքի ընդամենը 17%-ը: Այս կառուցվածքային բացը սահմանափակում է երկրի տնտեսական ներուժը և սոցիալական միասնությունը:'
            )}
          </p>

          <p>
            {t(
              'Միևնույն ժամանակ, Հայաստանն ակտիվորեն ձգտում է նվազեցնել էներգիայի ներմուծումից կախվածությունը և արագացնել վերականգնվող էներգիայի աղբյուրներին անցումը: Նախագահ Մակրոնի և վարչապետ Փաշինյանի ներկայությամբ ստորագրված համաձայնագիրը նպաստում է այս երկու մարտահրավերների հաղթահարմանը:'
            )}
          </p>

          <p>
            {t(
              'Վարկային գծի կեսը՝ 10 միլիոն եվրոն, կօգտագործվի կանանց կողմից ղեկավարվող բիզնեսների ֆինանսավորման նպատակով՝ ամրապնդելով կանանց համար ֆորմալ ֆինանսավորման աղբյուրների հասանելիությունը և ձեռներեցության զարգացումը: Գործարքը համապատասխանում է այն չափանիշներին, որոնք սահմանել է'
            )}{' '}
            <strong className="text-gray-900 font-bold">2X Challenge</strong>
            {t('-ը՝ զարգացման ֆինանսական հաստատությունների միջազգային նախաձեռնությունը գենդերային առումով զգայուն ներդրումների ոլորտում:')}
          </p>

          <p>
            {t('Մնացած 10 միլիոն եվրոն կուղղվի')}{' '}
            <strong className="text-purple-900 font-bold">Evocabank</strong>
            {t('-ի վերականգնվող էներգետիկայի պորտֆելի զարգացմանը՝ նպաստելով Հայաստանի մաքուր էներգիայի ստեղծման նախագծերի իրագործմանը: Ընդհանուր առմամբ, կապահովվի մոտ')}{' '}
            <strong className="text-gray-900 font-bold">{t('17,000 աշխատատեղ')}</strong>{' '}
            {t('և աջակցություն կստանա ավելի քան')}{' '}
            <strong className="text-gray-900 font-bold">
              {t('300 փոքր, փոքր և միջին ձեռնարկություն')}
            </strong>
            :
          </p>

          <p>
            {t('Այս համաձայնագիրը արտացոլում է երկու գործընկերների համատեղ հանձնառությունը:')}{' '}
            <strong className="text-purple-900 font-bold">Evocabank</strong>
            {t('-ը՝ որպես Հայաստանի ամենաառաջադեմ ֆինանսական հաստատություններից մեկը, և')}{' '}
            <strong className="text-gray-900 font-bold">Proparco-AFD</strong>
            {t('-ն՝ որպես երկրի մասնավոր հատվածի զարգացմանն աջակցող գործընկեր, միավորում են ուժերը՝ նպաստելու կին ձեռներեցների և մաքուր էներգիայի հասանելիություն փնտրող համայնքների ֆինանսավորմանը:')}
          </p>

          {/* Նկար (Կենտրոնացված) */}
          <div className="w-full max-w-[800px] mx-auto rounded-2xl overflow-hidden shadow-md my-4 sm:my-6">
            <img
              src="https://www.evoca.am/file_manager/other/780x585a.png"
              alt={t('Evocabank և Proparco-AFD համաձայնագրի ստորագրում')}
              className="w-full h-auto object-cover block"
            />
          </div>

          <blockquote className="border-l-4 border-purple-600 pl-3.5 sm:pl-4 italic text-gray-800 text-left bg-purple-50/50 p-4 sm:p-5 rounded-r-2xl my-4 break-words">
            <strong className="text-purple-900 not-italic font-bold">Evocabank</strong>
            {t('-ի Վարչության Նախագահ')}{' '}
            <strong className="text-gray-900 not-italic font-bold">
              {t('Կարեն Եղիազարյանը')}
            </strong>{' '}
            {t(
              'նշեց. «Այս համաձայնագիրը նշանակալի նվաճում է Evocabank-ի համար և կարևոր քայլ՝ դեպի Հայաստանի երկարաժամկետ տնտեսական զարգացումը: Proparco-AFD-ի հետ նոր գործընկերությունն արտացոլում է մեր շարունակական հանձնառությունը՝ մեծացնելու Բանկի ազդեցությունը՝ համաշխարհային փորձը համատեղելով տեղի առանձնահատկությունների հետ: Տարիների ընթացքում Evocabank-ը աջակցել է կանանց կողմից ղեկավարվող բիզնեսներին՝ ընդլայնելով ֆինանսավորման հասանելիությունը և խթանելով ձեռներեցությունը, ուստի համաձայնագիրը հանձնառության ամրապնդման ևս մեկ դրսևորում է: Մենք հավատարիմ ենք մեր առաքելությանը՝ ստեղծելու իրական արժեք մեր հաճախախոսների համար՝ առաջարկելով նորարարական ֆինանսական լուծումներ և օգնելով ձևավորել ավելի կայուն ապագա»:'
            )}
          </blockquote>

          {/* Ընկերությունների մասին բլոկ */}
          <div className="pt-6 sm:pt-8 border-t border-gray-200 text-left sm:text-center space-y-6">
            {/* Evocabank-ի մասին */}
            <div className="space-y-3">
              <h3 className="text-base sm:text-xl font-bold text-purple-900 break-words">
                {t('Evocabank-ի մասին')}
              </h3>
              <p>
                {t('Որպես Հայաստանում գրանցված առաջին առևտրային Բանկ՝')}{' '}
                <strong className="text-purple-900 font-bold">Evocabank</strong>
                {t('-ը ոչ միայն մատուցում է արագ, հարմար և նորարարական բանկային ծառայություններ, այլև խթանում է ժամանակակից բանկային մշակույթը:')}
              </p>
              <p>
                {t(
                  'Բանկը հատուկ ուշադրություն է դարձնում բջջային ծառայությունների զարգացմանը՝ ստեղծելով մի միջավայր, որտեղ ցանկացած ֆինանսական գործարք կարող է իրականացվել առանց Բանկ այցելելու՝ անմիջապես'
                )}{' '}
                <strong className="text-purple-900 font-bold">EvocaTOUCH</strong>{' '}
                {t('հավելվածի միջոցով:')}
              </p>
              <p>
                <strong className="text-purple-900 font-bold">Evocabank</strong>
                {t('-ը շարունակում է հավատարիմ մնալ իր տեսլականին. «Լինել ամենանորարար և առաջադեմ բանկային ծառայություններ մատուցող ֆինանսական հաստատությունը Հայաստանում, որի բոլոր ծառայություններից հնարավոր կլինի օգտվել առանց բանկ այցելելու»:')}
              </p>
              <p>
                {t(
                  'Բանկը կարևորում է փոքր և միջին ձեռնարկությունների (ՓՄՁ) դերը Հայաստանում և ֆիզիկական անձանց ու ՓՄՁ-ներին տրամադրում է ժամանակակից թվային գործիքներ, գերարագ և ճկուն ֆինանսական լուծումներ, ինչպես նաև ոլորտի առաջատար մասնագետների կողմից անհատականացված աջակցություն:'
                )}
              </p>
              <p>
                {t(
                  'Դրա մասին են վկայում հեղինակավոր միջազգային ամսագրերի և կազմակերպությունների կողմից ստացած բազմաթիվ մրցանակները, ինչպիսիք են՝ «Լավագույն բանկը Հայաստանում», «Լավագույն թվային բանկը Հայաստանում», «Լավագույն ՓՄՁ բանկը Հայաստանում», «Լավագույն բանկային հավելվածը Հայաստանում» և այլն:'
                )}
              </p>
            </div>

            {/* Proparco-ի մասին */}
            <div className="space-y-3 pt-4">
              <h3 className="text-base sm:text-xl font-bold text-purple-900 break-words">
                {t('Proparco-ի մասին')}
              </h3>
              <p>
                {t(
                  'Proparco-ն, որպես Ֆրանսիական զարգացման գործակալության (AFD) դուստր ձեռնարկություն, գործում է Ֆրանսիայի միջազգային զարգացման և համերաշխության ծրագրի շրջանակում: Այն իր գործունեությունն է ծավալում Աֆրիկայի, Ասիայի, Լատինական Ամերիկայի, Եվրասիայի և Մերձավոր Արևելքի ավելի քան 115 երկրներում:'
                )}
              </p>
              <p>
                {t(
                  'Կենտրոնանալով կայուն զարգացման ոլորտում նորարարությունների աջակցման վրա և համագործակցելով ապագայի մասնավոր հատվածը ձևավորող նորարարների հետ՝ Proparco-ն նպաստում է բազմաթիվ աշխատատեղերի ստեղծմանը, անհրաժեշտ ապրանքների և ծառայությունների մատակարարմանը, ինչպես նաև կլիմայի փոփոխության դեմ պայքարին:'
                )}
              </p>
              <p>
                {t(
                  'Proparco-ն ակտիվորեն մասնակցում է Ֆրանսիայի միջազգային գործընկերությունների ամրապնդմանը և կայուն ներդրումային քաղաքականության իրականացմանը:'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[4/3] w-full bg-gray-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={t(item.alt)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t(item.title)}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">{item.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Ֆութերը (Footer) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}