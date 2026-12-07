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
            {t('Evocabank-ը կթողարկի պարտատոմսեր')}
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
              {t('Evocabank-ը կթողարկի պարտատոմսեր')}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Evocabank-ը կթողարկի դրամով 11% և դոլարով 5% եկամտաբերությամբ, 30 ամիս ժամկետով պարտատոմսեր՝ 2 մլրդ ՀՀ դրամ և 10 մլն ԱՄՆ դոլար ընդհանուր ծավալով:'
              )}
            </p>

            <div className="text-gray-500 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
              18.09.2023
            </div>
          </div>

          {/* Աջ կողմ՝ Նկար */}
          <div className="w-full lg:w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 shadow-md bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/news/1/16956433417196/780x585.png"
              alt={t('Evocabank-ը կթողարկի պարտատոմսեր')}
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
            {t('-ը 2023թ.')}{' '}
            <strong className="font-bold text-gray-900">{t('սեպտեմբերի 25-ին')}</strong>{' '}
            {t(
              'թողարկել է անվանական, արժեկտրոնային, ոչ փաստաթղթային, առանց հետգնման հնարավորության, ոչ փոխարկելի պարտատոմսեր:'
            )}
          </p>

          <p>
            {t('Բանկը տեղաբաշխելու է')}{' '}
            <strong className="font-bold text-gray-900">{t('200,000 հատ դրամային')}</strong>{' '}
            {t('և')}{' '}
            <strong className="font-bold text-gray-900">{t('100,000 հատ դոլարային')}</strong>{' '}
            {t(
              'պարտատոմս: Արժեկտրոնները վճարվելու են եռամսյա պարբերականությամբ: Մեկ դրամային պարտատոմսի անվանական արժեքը կազմելու է 10,000 ՀՀ դրամ, իսկ դոլարայինինը՝ 100 ԱՄՆ դոլար:'
            )}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 sm:pt-4 break-words">
            {t('ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ')}
          </h3>

          {/* Աղյուսակ */}
          <div className="w-full overflow-x-auto my-4 sm:my-6 rounded-xl border border-purple-100">
            <table className="w-full min-w-[460px] text-left border-collapse text-xs sm:text-sm md:text-base">
              <thead>
                <tr className="bg-purple-50 text-purple-900 font-bold">
                  <th className="p-2.5 sm:p-3 border-b border-r border-purple-100">
                    {t('Դաս')}
                  </th>
                  <th className="p-2.5 sm:p-3 border-b border-purple-100" colSpan="2">
                    {t('Անվանական արժեկտրոնային')}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100 font-medium text-gray-900">
                    {t('Անվանական արժեք')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100">
                    {t('10,000 ՀՀ դրամ')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-purple-100">
                    {t('100 ԱՄՆ դոլար')}
                  </td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100 font-medium text-gray-900">
                    {t('Ընդհանուր ծավալ')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100">
                    {t('2,000,000,000 ՀՀ դրամ')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-purple-100">
                    {t('10,000,000 ԱՄՆ դոլար')}
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100 font-medium text-gray-900">
                    {t('Թողարկվող պարտատոմսերի քանակ')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100">
                    {t('200,000 հատ')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-purple-100">
                    {t('100,000 հատ')}
                  </td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100 font-medium text-gray-900">
                    {t('Շրջանառության ժամկետ')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100">
                    {t('30 ամիս')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-purple-100">
                    {t('30 ամիս')}
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100 font-medium text-gray-900">
                    {t('Արժեկտրոնային տարեկան տոկոսադրույք')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100">11%</td>
                  <td className="p-2.5 sm:p-3 border-b border-purple-100">5%</td>
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100 font-medium text-gray-900">
                    {t('Արժեկտրոնների վճարման պարբերականություն')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-r border-purple-100">
                    {t('եռամսյակային')}
                  </td>
                  <td className="p-2.5 sm:p-3 border-b border-purple-100">
                    {t('եռամսյակային')}
                  </td>
                </tr>
                <tr>
                  <td className="p-2.5 sm:p-3 border-r border-purple-100 font-medium text-gray-900">
                    {t('Տեղաբաշխող')}
                  </td>
                  <td className="p-2.5 sm:p-3" colSpan="2">
                    {t('«Էվոկաբանկ» ՓԲԸ')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            {t(
              'Պարտատոմսերը պահանջված և շահավետ ֆինանսական գործիքներ են: Դրանք ապահով են, բարձր եկամտաբեր և ունեն մի շարք առավելություններ՝'
            )}
          </p>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2">
            <li>
              {t(
                'Անվանական պարտատոմսերով ներգրավված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և ՀՀ օրենսդրությամբ սահմանված չափերով երաշխավորված են Ավանդների հատուցումը երաշխավորող հիմնադրամի կողմից:'
              )}
            </li>
            <li>
              {t(
                'Պարտատոմսերից ստացված եկամուտները ազատված են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից:'
              )}
            </li>
            <li>{t('Արժեկտրոնները վճարվում են եռամսյա պարբերականությամբ:')}</li>
          </ul>

          <p>
            <strong className="text-purple-700 font-bold">Evocabank</strong>
            {t('-ում պարտատոմսերը հնարավոր է գնել օնլայն՝')}{' '}
            <a
              href="#"
              className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors"
            >
              EvocaTOUCH
            </a>{' '}
            {t('հավելվածի միջոցով, կամ այցելելով Բանկի ցանկացած մասնաճյուղ:')}
          </p>

          <p className="text-xs sm:text-sm text-gray-500">
            {t(
              'Պարտատոմսերի տեղաբաշխմանը մասնակցել ցանկացողները պարտատոմսերի ազդագրի էլեկտրոնային տարբերակին (գրանցված ՀՀ ԿԲ նախագահի 07.03.2023թ. թիվ 1/87 Ա որոշմամբ), հիմնական պայմաններին ու այլ մանրամասներին կարող են ծանոթանալ'
            )}{' '}
            <a
              href="#"
              className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors"
            >
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-4 sm:pt-6 break-words">
            {t('ՀԱՃԱԽ ՏՐՎՈՂ ՀԱՐՑԵՐ ՊԱՐՏԱՏՈՄՍԵՐԻ ՄԱՍԻՆ')}
          </h3>

          <div className="space-y-4 pt-2">
            <div>
              <h4 className="font-bold text-gray-900">{t('❓ Ի՞նչ է պարտատոմսը:')}</h4>
              <p>
                {t(
                  'Պարտատոմսը (լատիներեն՝ obligation - պարտավորություն) պարտքային արժեթուղթ է, որը հավաստում է դրա տիրապետողի իրավունքը դրանում նշված ժամկետում պարտատոմսը թողարկած անձից ստանալ պարտատոմսի անվանական արժեքը, ինչպես նաև տոկոս:'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900">
                {t(
                  '❓ Ի՞նչ կլինի, եթե պարտատոմսերում ներդրված գումարն ինձ անհրաժեշտ լինի մինչև մարման ժամկետը:'
                )}
              </h4>
              <p>
                {t(
                  'Evocabank-ի կողմից թողարկված պարտատոմսերը ցուցակվելու են Հայաստանի ֆոնդային բորսայում, և Դուք ցանկացած պահի կարող եք գնել կամ վաճառել դրանք:'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900">
                {t('❓ Ինչո՞ւ պետք է գնեմ պարտատոմսեր՝ ավանդ ներդնելու փոխարեն:')}
              </h4>
              <p>
                {t(
                  'Պարտատոմսեր գնելն էլ ավելի շահավետ է և հարմար: Պարտատոմսերն ունեն մի շարք առավելություններ՝'
                )}
              </p>
              <ul className="list-disc pl-5 sm:pl-6 space-y-1 mt-2">
                <li>
                  {t(
                    'Պարտատոմսերից ստացված եկամուտները ազատված են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից:'
                  )}
                </li>
                <li>
                  {t(
                    'Պարտատոմսերը վաճառելու դեպքում Դուք պահպանում եք մինչև այդ պահը կուտակված տոկոսագումարները:'
                  )}
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900">
                {t(
                  '❓ Իմ ավանդները երաշխավորված են ավանդների հատուցումը երաշխավորող հիմնադրամի կողմից, իսկ պարտատոմսե՞րը:'
                )}
              </h4>
              <p>{t('Պարտատոմսերն ևս երաշխավորված են:')}</p>
              <p className="mt-2">
                {t(
                  '«Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի համաձայն՝ Բանկի կողմից թողարկված անվանական պարտատոմսերով ներգրավված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և երաշխավորված են «Ավանդների հատուցումը երաշխավորող հիմնադրամ»-ի կողմից:'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900">
                {t('❓ Ինչպե՞ս կարող եմ գնել Evocabank-ի պարտատոմսեր:')}
              </h4>
              <p>{t('Պարտատոմսեր գնելու համար անհրաժեշտ է՝')}</p>
              <p className="mt-2">
                {t(
                  'Մոտենալ Բանկի ցանկացած գրասենյակ, լրացնել պարտատոմսերի ձեռքբերման հայտ-հանձնարարականը, մուտքագրել գումարը հատուկ հաշվին կամ online տարբերակով՝ Բանկի EvocaTOUCH հավելվածի միջոցով աշխարհի ցանկացած վայրից, օրվա ցանկացած ժամին:'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900">
                {t('❓ Կարող ե՞մ արդյոք անհրաժեշտության դեպքում պարտատոմսերի գրավով վարկ վերցնել:')}
              </h4>
              <p>{t('Այո, կարող եք:')}</p>
              <p className="mt-2">
                {t(
                  'Ինչպես և ավանդի դեպքում, պարտատոմսերի դեպքում ևս կարելի է պարտատոմսերի գրավով վերցնել կարճաժամկետ վարկ:'
                )}
              </p>
              <p className="mt-2">
                {t(
                  'Վարկը տրամադրվում է առավելագույնը պարտատոմսի մարման ժամկետով՝ պարտատոմսի արժեկտրոնային տոկոսադրույք +2%, այսինքն՝ ՀՀ դրամով 13%, ԱՄՆ դոլարով 7% տարեկան անվանական տոկոսադրույքով:'
                )}
              </p>
            </div>
          </div>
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