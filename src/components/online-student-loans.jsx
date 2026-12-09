import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Home, ArrowLeft } from 'lucide-react';

export default function EvocaDigitalCardsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Հեդեր */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 min-w-0">
          {/* Վերադարձ և Հացի փշրանքներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit shrink-0 cursor-pointer font-medium text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t('Վերադառնալ')}</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
            >
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                aria-label={t('Գլխավոր')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0 p-0"
              >
                <Home className="w-4 h-4" />
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Նորություններ')}
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news/products')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Պրոդուկտներ')}
              </button>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium break-words min-w-0">
                {t('Online ուսանողական վարկ')}
              </span>
            </nav>
          </div>

          {/* Վերնագրային բլոկ (Hero Section) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <Link to="/news/products" className="flex items-center space-x-2 group w-fit no-underline">
                <span className="w-3 h-3 bg-pink-500 rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Պրոդուկտներ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Online ուսանողական վարկ')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Առաջին անգամ Հայաստանում Evocabank-ը ներկայացնում է ուսանողական վարկի դիմելու online տարբերակ՝ EvocaTOUCH հավելվածի միջոցով։'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                19.05.2020
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16184703769269/780x585.png"
                alt={t('Online ուսանողական վարկ')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <div className="space-y-3 sm:space-y-4 min-w-0">
              <p className="font-semibold text-gray-900 break-words">
                {t('Վարկին դիմելու համար պարզապես անհրաժեշտ է՝')}
              </p>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>
                  {t('Ներբեռնել ')}{' '}
                  <strong className="text-purple-800">EvocaTOUCH</strong>{' '}
                  {t('հավելվածը')}
                </li>
                <li>
                  {t('Հավելվածից սեղմել ')}{' '}
                  <strong className="text-purple-800 font-medium">
                    {t('Ստանալ վարկ')}
                  </strong>
                </li>
                <li>
                  {t('Ընտրել ')}{' '}
                  <strong className="text-purple-800">
                    {t('Ուսանողական վարկ')}
                  </strong>
                </li>
                <li>
                  {t('Լրացնել մի քանի տվյալ ու ')}{' '}
                  <strong className="text-purple-800 font-bold">{t('վերջ')}</strong>
                </li>
              </ul>
            </div>

            <p className="break-words">
              {t('Վարկի դիմումի պատասխանը ստացվում է ')}{' '}
              <strong className="text-purple-800 font-bold">{t('տեղում')}</strong>
              {t('՝ արդյոք դու համապատասխանում ես ուսանողական վարկի պահանջներին:')}
            </p>

            <p className="break-words">
              {t(
                'Դիմումի պատասխանը ստանալուց հետո վարկը վերջնական հաստատվում և ձևակերպվում է մինչև 3 աշխատանքային օրում:'
              )}
            </p>

            <p className="break-words">
              {t('Ուսանողական վարկը տրամադրվում է մինչև ')}{' '}
              <strong className="text-purple-800">{t('10 տարի')}</strong>{' '}
              {t('մարման ժամկետով, առավելագույնը ')}{' '}
              <strong className="text-purple-800 font-bold">
                {t('2,800,000 ՀՀ դրամի')}
              </strong>{' '}
              {t(
                'չափով՝ ուսման ամբողջ ընթացքի համար՝ առավելագույնը 4 տարի, իսկ յուրաքանչյուր մասի գումարը չի կարող գերազանցել 700,000 ՀՀ դրամը կամ մեկ ուսումնական տարվա վարձի չափը:'
              )}
            </p>

            <div className="space-y-3 pt-4 border-t border-purple-50 min-w-0">
              <p className="break-words">
                {t('Վարկի անվանական տոկոսադրույքը ')}{' '}
                <strong className="text-purple-800 font-bold">9%**</strong>
                {t(' է, որից պետությունը սուբսիդավորում է՝')}
              </p>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>
                  <strong className="text-purple-800">2%-ը</strong>
                  {t('՝ բոլոր ուսանողների համար')}
                </li>
                <li>
                  <strong className="text-purple-800">3%-ը</strong>
                  {t('՝ առավել ')}{' '}
                  <strong className="text-purple-800 font-bold">
                    {t('բարձր առաջադիմություն')}
                  </strong>{' '}
                  {t('ցուցաբերած ուսանողների համար')}
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-purple-50 min-w-0">
              <p className="font-semibold text-purple-900 break-words">
                {t(
                  '2020թ. մայիսի 1-ից մինչև 2020թ. դեկտեմբերի 31-ը վարկառու ուսանողների կողմից վճարման ենթակա տարեկան տոկոսադրույքը կկազմի՝'
                )}
              </p>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>
                  <strong className="text-purple-800">0%</strong>
                  {t('՝ 80% և ավելի ՄՈԳ ունեցող ուսանողների համար, ***')}
                </li>
                <li>
                  <strong className="text-purple-800">4%</strong>
                  {t('՝ 80%-ից ցածր ՄՈԳ ունեցող ուսանողների համար: ***')}
                </li>
              </ul>
            </div>

            <p className="break-words">
              {t('Այլ լրացուցիչ վճարներ և միջնորդավճարներ չկան:')}
            </p>

            <p className="break-words">
              {t(
                'Ուսման ընթացքում մարվում են միայն վարկի տոկոսները, իսկ ուսման ավարտից հետո կատարվում են վարկի մայր գումարի և տոկոսագումարների հավասարաչափ մարումներ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Վարկը տրամադրվում է անկանխիկ՝ փոխանցվելով ԲՈՒՀ-ի բանկային հաշվին՝ ԲՈՒՀ-ի կողմից տրված հաշիվ-ապրանքագրի հիման վրա:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Վարկի համար կարող են դիմել ՀՀ քաղաքացի հանդիսացող պետական և պետական հավատարմագրում ունեցող ԲՈՒՀ-երի բակալավրիատի, մագիստրատուրայի և կլինիկական օրդինատուրայի ուսանողները:'
              )}
            </p>

            <p className="font-semibold text-purple-900 pt-2 border-t border-purple-50 text-center break-words">
              {t('Մաղթում ենք հաջողություն ուսման մեջ:')}
            </p>

            <p className="text-xs sm:text-sm text-gray-500 pt-2 border-t border-purple-100 break-words">
              {t('Ուսանողական վարկի մասին այլ մանրամասներ կարելի է իմանալ ')}{' '}
              <a href="#" className="text-purple-700 underline font-medium">
                {t('այստեղ')}
              </a>
              {t(':')}
            </p>

            <div className="text-xs text-gray-400 space-y-1 pt-2 break-words">
              <p>
                {t(
                  '* Ուսումնառության ընդհատում չի համարվում ՀՀ ՊՆ ԶՈՒ պարտադիր զինվորական ծառայության զորակոչվելու տարիները:'
                )}
              </p>
              <p>{t('** Տարեկան փաստացի տոկոսադրույքը՝ 9.38%:')}</p>
              <p>
                {t(
                  '*** Փաստացի տոկոսադրույքից տարբերությունը կսուբսիդավորվի պետության կողմից: 0%-4% անվանական տոկոսադրույքի դեպքում տարեկան փաստացի տոկոսադրույքը կկազմի 0%-4.08%:'
                )}
              </p>
            </div>
          </article>

          {/* 4. Այլ նորություններ (Other News Grid) */}
          <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
            <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
              {t('Այլ նորություններ')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
              {/* Քարտ 1 */}
              <Link
                to="/products/evocabank-introduced-the-arca-unionpay-co-badged-card"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901528701371/428x321.png"
                    alt={t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">23.09.2026</span>
                </div>
              </Link>

              {/* Քարտ 2 */}
              <Link
                to="/products/evocabank-participates-in-autoshow-2026"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17902383376936/428x321.png"
                    alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">22.09.2026</span>
                </div>
              </Link>

              {/* Քարտ 3 */}
              <Link
                to="/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901523859882/428x321.png"
                    alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">21.09.2026</span>
                </div>
              </Link>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութեր */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}