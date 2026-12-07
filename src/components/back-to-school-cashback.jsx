import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function BackToSchool() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Հեդրը (Header) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 sm:px-4 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit shrink-0"
          >
            <svg className="w-4 h-4 rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
          >
            <Link to="/" aria-label={t('Գլխավոր')} className="hover:text-gray-900 transition-colors shrink-0">
              <svg className="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="shrink-0">/</span>
            <Link to="/all-news" className="hover:text-gray-900 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium shrink-0">{t('Պրոդուկտներ')}</span>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium break-words min-w-0">
              {t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
            </span>
          </nav>
        </div>

        {/* Վերնագրի և բաների հատված */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <Link
              to="/news/products"
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-4 sm:w-5 h-3.5 sm:h-4 bg-fuchsia-500 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                {t('Պրոդուկտներ')}
              </span>
            </Link>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t(
                'Մինչև սեպտեմբերի 15-ը վճարիր Evoca Mastercard-ով ակցիայի մասնակից խանութներում ու գրախանութներում ու ստացիր մինչև 23% cashback:'
              )}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">21.08.2026</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17873217684586/780x585.png"
                alt={t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        {/* Հիմնական տեքստային բովանդակություն */}
        <div className="max-w-4xl space-y-6 sm:space-y-8 text-gray-700 leading-relaxed text-sm sm:text-lg min-w-0">
          <p className="font-medium text-gray-800 break-words">
            {t(
              'Նոր տետրերի հոտը, դեռ չգրված առաջին էջերը, գունավոր գրիչների ընտրությունը, այն նոր պայուսակը, որի մեջ գեղեցիկ դասավորում են նոր գնված իրերը:'
            )}
          </p>

          <p className="text-gray-900 font-semibold text-base sm:text-xl break-words">
            {t(
              'Մինչև սեպտեմբերի 15-ը կատարիր գնումներ ակցիայի մասնակից խանութներում և գրախանութներում, պարզապես վճարիր Evoca Mastercard-ով և գումարի մի մասը կվերադառնա քեզ՝ մինչև 23% cashback-ի տեսքով:'
            )}
          </p>

          <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">
              {t('Ակցիային մասնակցում են՝')}
            </h2>
            <ul className="space-y-2.5 sm:space-y-3 bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm">
              <li className="flex items-start sm:items-center space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-2 sm:mt-0"></span>
                <span className="min-w-0">
                  <strong>{t('Miniso')}</strong>
                  {t('` 20% cashback + 3% cashback EvocaBENEFITS')}
                </span>
              </li>
              <li className="flex items-start sm:items-center space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-2 sm:mt-0"></span>
                <span className="min-w-0">
                  <strong>{t('Epigraph')}</strong>
                  {t('` 20% cashback')}
                </span>
              </li>
              <li className="flex items-start sm:items-center space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-2 sm:mt-0"></span>
                <span className="min-w-0">
                  <strong>{t('Bookinist')}</strong>
                  {t('` 20% cashback')}
                </span>
              </li>
              <li className="flex items-start sm:items-center space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-2 sm:mt-0"></span>
                <span className="min-w-0">
                  <strong>{t('Amrak')}</strong>
                  {t('` 20% cashback')}
                </span>
              </li>
              <li className="flex items-start sm:items-center space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-2 sm:mt-0"></span>
                <span className="min-w-0">
                  <strong>{t('Penbox')}</strong>
                  {t('` 20% cashback')}
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">
              {t('Մի քանի կարևոր փաստ՝')}
            </h2>
            <ul className="space-y-2.5 sm:space-y-3 bg-gray-50 border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm">
              <li className="flex items-start space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 shrink-0"></span>
                <span className="min-w-0">
                  {t('Վճարումը հնարավոր է կատարել ցանկացած Evoca Mastercard քարտով։')}
                </span>
              </li>
              <li className="flex items-start space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 shrink-0"></span>
                <span className="min-w-0">
                  {t(
                    'Cashback-ը տրամադրվում է մեկ հաճախորդի հաշվով (կարող ես գնումներ կատարել քո բոլոր Evoca Mastercard-երով, սակայն cashback-ի ընդհանուր սահմանաչափը չի փոխվում):'
                  )}
                </span>
              </li>
              <li className="flex items-start space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 shrink-0"></span>
                <span className="min-w-0">{t('Cashback-ի առավելագույն չափը՝ 20,000 դրամ։')}</span>
              </li>
              <li className="flex items-start space-x-3 break-words">
                <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 shrink-0"></span>
                <span className="min-w-0">
                  {t(
                    'Cashback-ը կտրամադրվի ակցիայի ավարտից հետո՝ առավելագույնը 20 աշխատանքային օրվա ընթացքում։'
                  )}
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 sm:p-8 text-center space-y-3 sm:space-y-4 min-w-0">
            <p className="text-base sm:text-lg font-medium text-gray-900 break-words">
              {t('Ցուցակդ պատրաստ է, իսկ Evoca Mastercard-ը: Դեռ չունե՞ս:')}
            </p>
            <p className="text-sm sm:text-base text-gray-600 break-words">
              {t('Շտապիր պատվիրել ')}
              <Link
                to="/card"
                className="text-purple-700 font-bold underline hover:text-purple-900"
              >
                {t('քարտը')}
              </Link>
              {t(' հիմա և օգտվել մինչև 23% cashback-ից:')}
            </p>
          </div>
        </div>

        {/* Այլ նորություններ բաժին */}
        <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 break-words">
            {t('Այլ նորություններ')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {/* Նորություն 1 */}
            <Link
              to="/products/evocabank-introduced-the-arca-unionpay-co-badged-card"
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
            >
              <div>
                <div className="aspect-[439/320] w-full bg-gray-200 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901528701371/428x321.png"
                    alt={t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                    {t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                  </h3>
                </div>
              </div>
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                23.09.2026
              </div>
            </Link>

            {/* Նորություն 2 */}
            <Link
              to="/products/evocabank-participates-in-autoshow-2026"
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
            >
              <div>
                <div className="aspect-[439/320] w-full bg-gray-200 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17902383376936/428x321.png"
                    alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                    {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                  </h3>
                </div>
              </div>
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                22.09.2026
              </div>
            </Link>

            {/* Նորություն 3 */}
            <Link
              to="/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback"
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
            >
              <div>
                <div className="aspect-[439/320] w-full bg-gray-200 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901523859882/428x321.png"
                    alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                    {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  </h3>
                </div>
              </div>
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                21.09.2026
              </div>
            </Link>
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