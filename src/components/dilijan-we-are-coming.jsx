import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function Dilijanwearecoming() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Վերևի հատված՝ Header */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
          {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 border-b border-gray-100 pb-4 sm:pb-6 min-w-0">
            {/* Վերադառնալ */}
            <Link
              to="/all-news"
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-4 sm:px-5 py-2 sm:py-2.5 rounded-full w-max transition-colors shadow-sm text-xs sm:text-sm shrink-0"
            >
              <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
              <span>{t('Վերադառնալ')}</span>
            </Link>

            {/* Հացի փշրանքներ */}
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
                {t('Դիլիջա՛ն, մենք գալիս ենք')}
              </span>
            </nav>
          </div>

          {/* Նորության գլխավոր վերնագիր և նկար */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pt-1 sm:pt-2 min-w-0">
            {/* Ձախ մաս՝ Տեքստեր */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-lime-400 inline-block rounded-sm shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase break-words">
                  {t('Կենսակերպ')}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Դիլիջա՛ն, մենք գալիս ենք')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Սեպտեմբերի 18-ին Evocabank-ը նշում է իր նոր «Դիլիջան» մասնաճյուղի բացումը մեծ բացօթյա համերգով՝ DJ Jokey-ի և Ռեհինկարնացիայի մասնակցությամբ։'
                )}
              </p>

              <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1 sm:pt-2">
                11.09.2026
              </div>
            </div>

            {/* Աջ մաս՝ Նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-gray-900 aspect-[4/3] lg:aspect-auto">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17891134831451/780x585.png"
                  alt={t('Դիլիջան, մենք գալիս ենք')}
                  className="w-full h-full lg:h-auto object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Ստորին մանրամասն բլոկը */}
          <div className="max-w-4xl pt-6 sm:pt-8 pb-6 sm:pb-8 space-y-6 sm:space-y-8 border-t border-gray-100 min-w-0">
            <h2 className="text-xl sm:text-3xl font-extrabold text-purple-900 text-center tracking-tight break-words">
              {t('Դիլիջա՛ն, պատրաստ ես:')}
            </h2>

            <div className="space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
              <p className="break-words">
                {t(
                  'Սեպտեմբերի 18-ին Դիլիջանի Կենտրոնական հրապարակում միասին նշում ենք Evocabank-ի նոր մասնաճյուղի բացումը մեծ բացօթյա համերգով: Երեկոն սկսելու ենք DJ Jokey-ի հետ, այնուհետև բեմը ձեր բոլորի կողմից սիրված Ռեհինկարնացիայինն է:'
                )}
              </p>

              <p className="break-words">
                {t(
                  'Այս երեկոն մենք կազմակերպել ենք հատուկ ձեզ համար, որպեսզի Evocabank-ի՝ Դիլիջան գալը նշենք ոչ միայն նոր մասնաճյուղի բացումով, այլ լավ երաժշտությամբ ու բարձր տրամադրությամբ:'
                )}
              </p>
            </div>

            {/* Ժամեր և վայր */}
            <div className="space-y-2.5 sm:space-y-3 font-semibold text-gray-900 text-sm sm:text-lg pt-2 sm:pt-4 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="text-gray-950 font-bold shrink-0">17:00</span>
                <span className="text-gray-400 shrink-0">-</span>
                <span className="break-words">{t('DJ Jokey')}</span>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="text-gray-950 font-bold shrink-0">19:00</span>
                <span className="text-gray-400 shrink-0">-</span>
                <span className="break-words">{t('Reincarnation')}</span>
              </div>
            </div>

            {/* Հասցե և Մուտք */}
            <div className="space-y-2.5 sm:space-y-3 pt-2 sm:pt-4 text-gray-800 text-sm sm:text-base min-w-0">
              <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="text-pink-600 text-lg sm:text-xl shrink-0">📍</span>
                <span className="font-medium break-words min-w-0">
                  {t('Դիլիջանի Կենտրոնական հրապարակ')}
                </span>
              </div>
              <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="text-pink-600 text-lg sm:text-xl shrink-0">🎫</span>
                <span className="font-medium break-words min-w-0">
                  {t('Մուտքն ազատ է')}
                </span>
              </div>
            </div>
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

      {/* Ներքևի հատված՝ Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}