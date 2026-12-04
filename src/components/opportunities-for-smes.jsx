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
          <Link to="/news" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Նորություններ')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <Link to="/news/banking" className="hover:text-purple-700 transition-colors shrink-0">
            {t('Բանկային')}
          </Link>
          <span className="text-gray-300 shrink-0">›</span>
          <span className="text-gray-900 font-semibold break-words min-w-0">
            {t('Evocabank-ը կներգրավի 10 մլն ԱՄՆ դոլար BSTDB-ից')}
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
              {t('Evocabank-ը կներգրավի 10 մլն ԱՄՆ դոլար BSTDB-ից')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Ֆինանսական միջոցները կուղղվեն Հայաստանում ՓՄՁ-ներին՝ զարգացման, ընդլայնման, մրցակցության ամրապնդման և առևտրային հնարավորությունների խթանման համար։'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              31.10.2024
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/17304388351704/780x585.png"
              alt={t('Evocabank-ը կներգրավի 10 մլն ԱՄՆ դոլար BSTDB-ից')}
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
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t('-ը սկսել է նոր համագործակցություն')}{' '}
            <strong className="font-bold text-gray-900">
              The Black Sea Trade and Development Bank (BSTDB)
            </strong>
            {t('-ի հետ, ըստ որի՝ Բանկը կներգրավի')}{' '}
            <strong className="font-bold text-gray-900">
              {t('10 մլն ԱՄՆ դոլար վարկային միջոցներ')}
            </strong>
            {t(
              ', որից 9 մլն ԱՄՆ դոլարը կուղղվի փոքր և միջին ձեռնարկությունների (ՄՓՄՁ) ֆինանսավորմանը, իսկ 1 մլն ԱՄՆ դոլարը՝ առևտրային գործունեությունների ֆինանսավորմանը:'
            )}
          </p>

          <p>
            {t('Ներգրավված վարկային միջոցներով')}{' '}
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t(
              '-ը կաջակցի տեղական ՄՓՄՁ-ներին՝ ստեղծելով հնարավորություններ՝ իրականացնելու իրենց ներդրումային ծրագրերը, ընդլայնվելու դեպի նոր շուկաներ, ամրապնդելու մրցունակությունը և հաստատելու տարածաշրջանում ավելի ամուր տնտեսական կապեր:'
            )}
          </p>

          <p>
            <strong className="font-bold text-gray-900">
              {t('Evocabank-ի Վարչության նախագահ Կարեն Եղիազարյանը')}
            </strong>{' '}
            {t(
              'նշեց. «Ուրախ ենք հայտարարել BSTDB-ի հետ մեր նոր համագործակցության մասին, որի նպատակն է խթանել Հայաստանում փոքր և միջին ձեռնարկատիրության զարգացումը: 10 մլն ԱՄՆ դոլար տրամադրելով Evocabank-ին՝ BSTDB-ն այս համագործակցությունը դարձնում է կարևոր նշաձող: Դրանից 9 միլիոն ԱՄՆ դոլարը հատկացվելու է ՄՓՄՁ-ների զարգացմանը, իսկ 1 միլիոն ԱՄՆ դոլարը՝ առևտրային գործունեությունների ֆինանսավորմանը: Այս նախաձեռնությունը նպատակաուղղված է լուծելու Հայաստանում ՄՓՄՁ-ների առջև դրված մարտահրավերները՝ ապահովելով նրանց աճի ու նորարարության համար անհրաժեշտ կապիտալով: Աջակցելով Սևծովյան տարածաշրջանում առևտրով զբաղվող ձեռնարկություններին՝ մենք ոչ միայն մեծացնում ենք նրանց գործառնական կարողությունները, այլ նաև ստեղծում ավելի ամուր և մրցունակ բիզնես միջավայր: Evocabank-ում մենք պարտավորվում ենք օգտագործել այս միջոցները՝ օգնելու տեղական ՄՓՄՁ-ներին իրականացնել իրենց ներդրումային նպատակները, ընդլայնվել դեպի նոր շուկաներ և ուժեղացնել իրենց մրցունակությունն ու արտահանման ներուժը»:'
            )}
          </p>

          <p>
            <strong className="font-bold text-gray-900">
              {t('BSTDB-ի նախագահ դոկտոր Սերհատ Քյոքսալը')}
            </strong>{' '}
            {t(
              'նշեց. «ՄՓՄՁ ոլորտի զարգացմանն աջակցելը BSTDB հիմնական ռազմավարական առաջնահերթություն է ոչ միայն Հայաստանում, այլև մեր բոլոր անդամ երկրներում: Փոքր և միջին ձեռնարկությունները ցանկացած տնտեսության ողնաշարն են, և Հայաստանում նրանք վճռորոշ դեր են խաղում աճի, նորարարության և զբաղվածության խթանման գործում: Մեր տրամադրած միջոցները կօգնեն այս բիզնեսներին բարելավելու իրենց գործունեությունը և դառնալու ավելի ճկուն՝ վերջո նպաստելով երկրի տնտեսության ընդհանուր զարգացմանն ու կայուն աճին»:'
            )}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4">
            {t('Evocabank-ի մասին')}
          </h3>
          <p>
            {t(
              '1990 թվականին հիմնադրված Evocabank-ը Հայաստանում առաջին գրանցված առևտրային բանկն է, որը բանկային շուկայում ունի ավելի քան 34 տարվա փորձ: Գլխամասային գրասենյակը գտնվում է Երևանում: Evocabank-ն իր ցանցի միջոցով Երևանում և մարզերում մատուցում է ներառական բանկային ծառայություններ ֆիզիկական անձանց, ՄՓՄՁ-ներին և ավելի խոշոր բիզնեսներին: Բանկի նպատակն է մատուցել ֆինանսական ծառայություններ նորագույն տեխնոլոգիաների լայնածավալ կիրառմամբ արագ, պարզ և հարմար եղանակով գործելով mobile-first ձևաչափով: Կենտրոնացած լինելով թվային նորարար մոտեցման վրա՝ Evocabank-ը Հայաստանի ամենաարագ զարգացող բանկերից է: Բանկը արժանացել է մի շարք միջազգային մրցանակների, այդ թվում՝ «Հայաստանի լավագույն ՄՓՄՁ բանկ» և «Հայաստանի լավագույն թվային բանկ» մրցանակներին Global Finance հեղինակավոր ամսագրի կողմից:'
            )}
          </p>
          <p>
            {t('Կայք՝')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors"
            >
              www.evoca.am
            </a>
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4">
            {t('BSTDB-ի մասին')}
          </h3>
          <p>
            {t(
              'BSTDB-ն միջազգային ֆինանսական կազմակերպություն է՝ հիմնադրված Ալբանիայի, Հայաստանի, Բուլղարիայի, Վրաստանի, Հունաստանի, Ռուսաստանի և այլ երկրների կողմից: BSTDB-ի գլխամասային գրասենյակը գտնվում է Հունաստանի Սալոնիկ քաղաքում: BSTDB-ն աջակցում է տնտեսական զարգացմանը և տարածաշրջանային համագործակցությանը՝ տրամադրելով վարկեր, վարկային գծեր, սեփական կապիտալ և երաշխիքներ իր անդամ երկրների պետական և մասնավոր հատվածներում՝ բիզնես նախագծերի և առևտրի ֆինանսավորման համար: Բանկի կանոնադրական կապիտալը կազմում է 3.45 մլրդ եվրո:'
            )}
          </p>
          <p>
            {t('Կայք՝')}{' '}
            <a
              href="https://www.bstdb.org"
              target="_blank"
              rel="noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors"
            >
              www.bstdb.org
            </a>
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