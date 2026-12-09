import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function Evocapreparun() {
  const { t } = useTranslation();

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
              <Link to="/news/lifestyle" className="hover:text-purple-700 transition-colors shrink-0">
                {t('Կենսակերպ')}
              </Link>
              <span className="text-gray-300 shrink-0">›</span>
              <span className="text-gray-900 font-semibold truncate max-w-[180px] sm:max-w-none min-w-0">
                {t('Evocabank-ը՝ PREPA Run 2026-ի գլխավոր հովանավոր')}
              </span>
            </nav>
          </div>

          {/* Նորության գլխավոր վերնագիր և նկար */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pt-1 sm:pt-2 min-w-0">
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-lime-400 inline-block rounded-sm shrink-0"></span>
                <Link
                  to="/news/lifestyle"
                  className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase hover:text-purple-700 transition-colors break-words"
                >
                  {t('Կենսակերպ')}
                </Link>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Evocabank-ը՝ PREPA Run 2026-ի գլխավոր հովանավոր')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Հունիսի 28-ին միացիր PREPA Run-ին, որը կմեկնարկի Evocabank-ի Գլխամասից: Մասնակիցներին սպասում են հատուկ անակնկալներ և նվերներ Evoca-ի կողմից:'
                )}
              </p>

              <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1 sm:pt-2">
                25.06.2026
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-purple-900 aspect-[4/3] lg:aspect-auto">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17823731739564/780x585.png"
                  alt={t('Evocabank-ը՝ PREPA Run 2026-ի գլխավոր հովանավոր')}
                  className="w-full h-full lg:h-auto object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Ստորին մանրամասն բովանդակություն */}
          <div className="max-w-4xl pt-6 sm:pt-8 pb-6 sm:pb-8 space-y-6 sm:space-y-8 border-t border-gray-100 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <h2 className="text-xl sm:text-3xl font-extrabold text-purple-900 tracking-tight break-words">
              {t('Run For Fun')}
            </h2>

            <p className="break-words">
              {t(
                'Հունիսի 28-ին, ժամը 08:00-ին, Evocabank-ի Գլխամասից կմեկնարկի PREPA Run 10 կմ վազքը:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Սա այն առավոտն է, երբ կարևոր չէ, թե որքան արագ եես վազում: Կարևոր է, որ շարժվում ես, ժպտում ես և դառնում ես մեծ ու ոգեշնչող համայնքի մի մասը:'
              )}
            </p>

            <p className="break-words">
              {t(
                'PREPA Run-ը ստեղծվել է նրանց համար, ովքեր ցանկանում են առօրյայից մի փոքր դադար վերցնել, վերալիցքավորվել և օրը սկսել շարժումով, նոր ծանոթություններով ու լավ տրամադրությամբ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'PREPA Run-ը նաև բարեգործական նախաձեռնություն է. գրանցումներից հավաքագրված ամբողջ գումարը կուղղվի բարեգործական նպատակների իրականացմանը:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Որպես միջոցառման գլխավոր հովանավոր՝ Evocabank-ը մասնակիցների համար պատրաստել է բազմաթիվ անակնկալներ: Միջոցառման տարածքում կգործեն Evoca-ի ֆոտոզոնք, հանգստի և շփման հատուկ գոտիներ, իսկ մրցավազքի հաղթողները կստանան հատուկ նվերներ Evoca-ի կողմից:'
              )}
            </p>

            <p className="font-semibold text-gray-950 pt-1 sm:pt-2 break-words">
              {t('Միացիր վազքին և վայելիր ամառային առավոտը:')}
            </p>

            {/* Միջոցառման տվյալների բլոկ */}
            <div className="bg-purple-50 p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-purple-100 space-y-2.5 sm:space-y-3 text-sm sm:text-base min-w-0">
              <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 text-gray-800 min-w-0">
                <span className="text-lg sm:text-xl shrink-0">📍</span>
                <span className="break-words min-w-0">
                  {t('Մեկնարկի վայր՝ Evocabank, Հանրապետության փողոց 44/2')}
                </span>
              </div>
              <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 text-gray-800 min-w-0">
                <span className="text-lg sm:text-xl shrink-0">🕒</span>
                <span className="break-words min-w-0">
                  {t('Ամսաթիվ և ժամ՝ հունիսի 28, 08:00')}
                </span>
              </div>
              <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 text-gray-800 min-w-0">
                <span className="text-lg sm:text-xl shrink-0">🏃‍♂️</span>
                <span className="break-words min-w-0">
                  {t('Հեռավորություն՝ 10 կմ')}
                </span>
              </div>
            </div>

            <p className="pt-1 sm:pt-2 break-words">
              {t('Գրանցվիր հիմա՝ անցնելով ')}
              <a
                href="#register"
                className="text-purple-700 underline font-semibold hover:text-purple-900"
              >
                {t('հետևյալ հղումով')}
              </a>
              {t(':')}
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