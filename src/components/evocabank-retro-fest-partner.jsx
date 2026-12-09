import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function Evocabankretrofestpartner() {
  const { t } = useTranslation();

  const legendsList = [
    'Haddaway',
    'President',
    'Alban',
    'Boney M.',
  ];

  const stepsList = [
    {
      num: '1.',
      prefix: 'մուտք գործել ',
      linkText: 'Show4me.com',
      suffix: ',',
    },
    {
      num: '2.',
      text: 'ընտրել քո նախընտրած տոմսը,',
    },
    {
      num: '3.',
      text: 'վճարման պահին մուտքագրել նախապես քո էլ. հասցեին ուղարկված պրոմո կոդը,',
    },
    {
      num: '4.',
      text: 'և վճարել քո Evoca քարտով:',
    },
  ];

  const giveawayRules = [
    'հավանել Բանկի ինստագրամյան էջի հրապարակումը,',
    'հետևել Instagram-ի էջին,',
    'մեկնաբանությունում նշել այն մարդուն, ում հետ գնալու ես համերգին:',
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Հեդրը (Header) */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
          {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 border-b border-gray-100 pb-4 sm:pb-6 min-w-0">
            <Link
              to="/all-news"
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-4 sm:px-5 py-2 sm:py-2.5 rounded-full w-max transition-colors shadow-sm text-xs sm:text-sm shrink-0"
            >
              <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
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
              <span className="hover:text-purple-700 transition-colors shrink-0">
                {t('Կենսակերպ')}
              </span>
              <span className="text-gray-300 shrink-0">›</span>
              <span className="text-gray-900 font-semibold truncate max-w-[180px] sm:max-w-none min-w-0">
                {t('Evocabank-ը՝ Retro Fest-ի ֆինանսական գործընկեր')}
              </span>
            </nav>
          </div>

          {/* Նորության գլխավոր վերնագիր և նկար */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pt-1 sm:pt-2 min-w-0">
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-lime-400 inline-block rounded-sm shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase break-words">
                  {t('Կենսակերպ')}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Evocabank-ը՝ Retro Fest-ի ֆինանսական գործընկեր')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Սեպտեմբերի 20, Retro Fest 2026: 4 լեգենդ մեկ բեմում: Իսկ փառատոնի տոմսը գնիր Evoca քարտով և ստացիր 15% զեղչ:'
                )}
              </p>

              <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1 sm:pt-2">
                03.09.2026
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-purple-900 aspect-[4/3] lg:aspect-auto">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17884237814941/780x585.png"
                  alt={t('Evocabank-ը՝ Retro Fest-ի ֆինանսական գործընկեր')}
                  className="w-full h-full lg:h-auto object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Ստորին մանրամասն բովանդակություն */}
          <div className="max-w-4xl pt-6 sm:pt-8 pb-6 sm:pb-8 space-y-6 sm:space-y-8 border-t border-gray-100 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="text-lg sm:text-2xl font-semibold text-gray-900 break-words">
              {t('Ի՞նչ կլինի, եթե մեկ օրով 90-ականները վերադառնան:')}
            </p>

            <p className="break-words">
              {t('Ոչ թե հիշողության, հին տեսանյութերի կամ playlist-ի միջոցով, այլ ամբողջությամբ live:')}
            </p>

            <p className="break-words">
              {t(
                'Սեպտեմբերի 20-ին այս ամենը կդառնա իրական։ Aura by Adana Complex-ում տեղի կունենա Retro Stars Festival – Disco Legends масштабային փառատոնը, որը մեկ օրով մեզ կտեղափոխի 90-ականների դարաշրջան:'
              )}
            </p>

            <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Չորս լեգենդ՝ մեկ բեմում')}
              </h2>
              <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
                {legendsList.map((legend, index) => (
                  <li key={index} className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <span className="w-2.5 h-2.5 bg-purple-700 rounded-full shrink-0"></span>
                    <span className="font-semibold text-gray-900 break-words">{t(legend)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="pt-1 sm:pt-2 break-words">
              {t(
                'Իսկ միջազգային աստղերի կողքին հանդես կգան նաև 90-ականների հայտնի հայ արտիստներն ու DJ-ները՝ ամբողջացնելով ռետրո երաժշտական տրամադրությունը:'
              )}
            </p>

            <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
              <h3 className="text-lg sm:text-2xl font-bold text-purple-900 break-words">
                {t('Evocabank-ը Retro Stars Festival-ի ֆինանսական գործընկերն է')}
              </h3>
              <p className="break-words">
                {t(
                  'Իսկ եթե Evoca քարտապան ես, ունես հատուկ առավելություն՝ 15% զեղչ փառատոնի տոմսերի համար:'
                )}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4 bg-purple-50 p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-purple-100 min-w-0">
              <h4 className="font-bold text-gray-950 text-base sm:text-lg break-words">
                {t('Պարզապես հարկավոր է`')}
              </h4>
              <ol className="space-y-2.5 sm:space-y-3 text-gray-800 text-sm sm:text-base">
                {stepsList.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                    <span className="font-bold text-purple-900 shrink-0">{step.num}</span>
                    {step.linkText ? (
                      <span className="break-words min-w-0">
                        {t(step.prefix)}
                        <a
                          href="https://Show4me.com"
                          target="_blank"
                          rel="noreferrer"
                          className="text-purple-700 underline font-semibold hover:text-purple-900 break-all"
                        >
                          {step.linkText}
                        </a>
                        {t(step.suffix)}
                      </span>
                    ) : (
                      <span className="break-words min-w-0">{t(step.text)}</span>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <p className="pt-1 sm:pt-2 break-words">
              {t(
                'Դեռ չունե՞ս Evoca քարտ, ձեռք բեր այն հիմա և օգտվիր քարտի մի շարք բենեֆիթներից:'
              )}
            </p>

            <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-gray-100 min-w-0">
              <p className="break-words">
                {t(
                  'Փառատոնի տոմսն էլ չունե՞ս, հնարավոր է այն շահես։ Evocabank-ը խաղարկում է 15 տոմս:'
                )}
              </p>

              <h4 className="font-bold text-gray-950 text-base sm:text-lg break-words">
                {t('Մասնակցելու համար հարկավոր է`')}
              </h4>
              <ul className="space-y-2 pl-1 sm:pl-2">
                {giveawayRules.map((rule, index) => (
                  <li key={index} className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
                    <span className="w-2 h-2 bg-purple-700 rounded-full mt-2 sm:mt-0 shrink-0"></span>
                    <span className="break-words min-w-0">{t(rule)}</span>
                  </li>
                ))}
              </ul>

              <p className="font-bold text-gray-900 pt-1 sm:pt-2 break-words">
                {t('Յուրաքանչյուր հաղթող ստանում է 2 տոմս:')}
              </p>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-100 space-y-2 mt-4 sm:mt-6 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-gray-950 break-words">
                {t('Retro Stars Festival: Disco Legends')}
              </h3>
              <div className="flex items-center gap-2.5 sm:gap-3 text-gray-700 pt-1 text-sm sm:text-base min-w-0">
                <span className="shrink-0">📅</span>
                <span className="font-medium break-words">{t('Սեպտեմբերի 20')}</span>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 text-gray-700 text-sm sm:text-base min-w-0">
                <span className="shrink-0">📍</span>
                <span className="font-medium break-words">{t('Aura by Adana Complex')}</span>
              </div>
            </div>

            <p className="pt-2 sm:pt-4 font-medium text-gray-900 break-words">
              {t(
                'Այնպես որ, պատրաստում ենք 90-ականների look-երը և հանդիպում ենք՝ վերիշելու ու վայելելու լավագույն հիթերը:'
              )}
            </p>
          </div>

          {/* Այլ նորություններ բաժին */}
          <section className="pt-8 sm:pt-12 pb-10 sm:pb-16 border-t border-gray-200 min-w-0">
            <h2 className="text-xl sm:text-3xl font-extrabold text-gray-950 mb-5 sm:mb-8 break-words">
              {t('Այլ նորություններ')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 min-w-0">
              {/* Քարտ 1 */}
              <Link
                to="/life-style/evocabank_as_the_partner_of_fincomm_2026"
                className="flex flex-col space-y-3 sm:space-y-4 group cursor-pointer min-w-0"
              >
                <div className="w-full aspect-[4/3] sm:h-64 rounded-2xl overflow-hidden bg-gray-100 shadow-md">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17915391966329/428x321.png"
                    alt={t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 group-hover:text-purple-800 transition-colors leading-snug break-words">
                  {t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                </h3>
                <span className="text-gray-400 font-medium text-xs sm:text-sm">
                  08.10.2026
                </span>
              </Link>

              {/* Քարտ 2 */}
              <Link
                to="/life-style/evocabank-as-the-general-partner-of-armenia-uk-business-forum"
                className="flex flex-col space-y-3 sm:space-y-4 group cursor-pointer min-w-0"
              >
                <div className="w-full aspect-[4/3] sm:h-64 rounded-2xl overflow-hidden bg-gray-100 shadow-md">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17913736819959/428x321.jpg"
                    alt={t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 group-hover:text-purple-800 transition-colors leading-snug break-words">
                  {t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                </h3>
                <span className="text-gray-400 font-medium text-xs sm:text-sm">
                  06.10.2026
                </span>
              </Link>

              {/* Քարտ 3 */}
              <Link
                to="/life-style/evocabank-as-the-financial-partner-of-trf-2026"
                className="flex flex-col space-y-3 sm:space-y-4 group cursor-pointer min-w-0"
              >
                <div className="w-full aspect-[4/3] sm:h-64 rounded-2xl overflow-hidden bg-gray-100 shadow-md">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17912685600228/428x321.png"
                    alt={t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 group-hover:text-purple-800 transition-colors leading-snug break-words">
                  {t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                </h3>
                <span className="text-gray-400 font-medium text-xs sm:text-sm">
                  06.10.2026
                </span>
              </Link>
            </div>
          </section>
        </main>
      </div>

      {/* Ֆութերը (Footer) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}