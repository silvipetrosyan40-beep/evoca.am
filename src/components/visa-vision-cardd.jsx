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
                {t('Visa Vision Card')}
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
                {t('Visa Vision Card')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Կյանքին նայիր մանուշակագույն ակնոցով ու տես Visa Vision քարտի բազմաթիվ առավելությունները:'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                18.04.2022
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16517315453365/780x585.jpg"
                alt={t('Visa Vision Card')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ը ներկայացնում է իր նոր՝ ')}{' '}
              <strong className="text-purple-800">Visa Vision</strong>{' '}
              {t('քարտը, որի հետ դու կստանաս՝')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>{t('0% կանխիկացում Evoca-ի բոլոր բանկոմատներից')}</li>
              <li>{t('Cashback բոլոր անկանխիկ վճարումներից')}</li>
              <li>{t('Դրական մնացորդի վրա գումարի կուտակում')}</li>
              <li>{t('Վարկային սահմանաչափ՝ քո ցանկությամբ')}</li>
            </ul>

            <p className="italic text-purple-900 font-medium break-words">
              {t('Ի դեպ, քո քարտի դիզայնը դու ես ընտրում՝ մինիմալիստիկ սպիտակ, թե ոճային սև:')}
            </p>

            <div className="flex justify-center my-4 sm:my-6">
              <img
                src="https://www.evoca.am/file_manager/Marketing/site.png"
                alt={t('Visa Vision Cards')}
                className="w-full max-w-xs sm:max-w-sm rounded-2xl shadow-md border border-purple-100 object-contain block"
              />
            </div>

            <p className="font-semibold text-gray-900 pt-2 border-t border-purple-50 break-words">
              {t('Այո՛, այս ամենն իրական է!')}
            </p>

            <p className="break-words">
              {t('Vision քարտը ')}{' '}
              <strong className="text-purple-800 font-bold">Visa Rewards</strong>{' '}
              {t('տեսակի քարտ է: Անկախ մնացորդի չափից՝ դրամական քարտի վրա դու կուտակում ես տարեկան ')}{' '}
              <strong className="text-purple-800 font-bold">4%</strong>{' '}
              {t('գումար, դոլարային քարտերի դեպքում՝ ')}{' '}
              <strong className="text-purple-800 font-bold">1%</strong>
              {t(', իսկ եվրոյով՝ ')}{' '}
              <strong className="text-purple-800 font-bold">0.5%</strong>
              {t(':')}
            </p>

            <p className="font-medium text-purple-900 break-words">
              {t('Բայց այսքանով քարտի առավելությունները չեն ավարտվում:')}
            </p>

            <p className="break-words">
              {t('Կատարիր անկանխիկ գնումներ ու վճարումներ քո ')}{' '}
              <strong className="text-purple-800">Visa Vision</strong>{' '}
              {t('քարտով և ստացիր ')}{' '}
              <strong className="text-purple-800 font-bold">0.25% cashback</strong>{' '}
              {t('տեղական գործարքների համար, և ')}{' '}
              <strong className="text-purple-800 font-bold">0.5% cashback</strong>{' '}
              {t('արտասահմանյան գործարքների համար:')}
            </p>

            <p className="break-words">
              <strong className="text-purple-800">Visa Vision</strong>{' '}
              {t('քարտը գործում է ամենուր, որտեղ կարելի է վճարել Visa տեսակի քարտերով՝ ')}{' '}
              <strong className="text-purple-800 font-bold">
                {t('թե՛ Հայաստանում, թե՛ Հայաստանից դուրս՝ 200-ից ավել երկրներում')}
              </strong>
              {t(':')}
            </p>

            <div className="space-y-3 pt-2 min-w-0">
              <p className="font-semibold text-purple-900 break-words">
                <strong className="text-purple-800">Visa Vision</strong>{' '}
                {t('քարտով կարելի է կատարել՝')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center my-4 min-w-0">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1.5 sm:space-y-2 min-w-0">
                  <p className="font-bold text-purple-800 text-sm sm:text-base break-words">
                    {t('Օնլայն գնումներ')}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 break-words">
                    {t('պարզ, անվտանգ և արագ վճարման միջոց')}
                  </p>
                </div>
                <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1.5 sm:space-y-2 min-w-0">
                  <p className="font-bold text-purple-800 text-sm sm:text-base break-words">
                    {t('Բանկոմատով կանխիկացում')}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 break-words">
                    {t('0% կանխիկացում Evoca բանկոմատներով')}
                  </p>
                </div>
                <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1.5 sm:space-y-2 min-w-0">
                  <p className="font-bold text-purple-800 text-sm sm:text-base break-words">
                    {t('Գնումներ և cashback')}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 break-words">
                    {t('մինչև 0.5% cashback բոլոր անկանխիկ գնումներից')}
                  </p>
                </div>
              </div>
            </div>

            <p className="pt-2 border-t border-purple-50 break-words">
              <strong className="text-purple-800">Visa Vision</strong>{' '}
              {t('քարտով կարելի է նաև ստանալ ')}{' '}
              <a href="#" className="text-purple-700 underline font-medium">
                {t('օվերդրաֆտ')}
              </a>
              {t(':')}
            </p>

            <div className="space-y-3 pt-4 border-t border-purple-100 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Ինչպե՞ս պատվիրել քարտը')}
              </h3>

              <p className="break-words">
                <strong className="text-purple-800">Visa Vision</strong>{' '}
                {t('քարտը կարող ես պատվիրել՝')}
              </p>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>{t('Evocabank-ի կամայական մասնաճյուղում')}</li>
                <li>{t('EvocaTOUCH հավելվածի միջոցով')}</li>
                <li>{t('evoca.am կայքում:')}</li>
              </ul>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 break-words">
              {t('Քարտը ստանալու համար անհրաժեշտ է անձնագիր ու սոց. քարտ կամ նույնականացման քարտ:')}
            </p>

            <div className="space-y-3 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Որտե՞ղ կարելի է օգտագործել քարտը')}
              </h3>

              <p className="break-words">
                <strong className="text-purple-800">Visa Vision</strong>{' '}
                {t(
                  'քարտով կարող ես վճարել խանութներում, սրճարաններում, զվարճանքի կենտրոններում, սուպերմարկետներում ինչպես ՀՀ տարածքում, այնպես էլ՝ ՀՀ տարածքից դուրս: Այս քարտով կարելի է նաև կատարել օնլայն գնումներ՝ աշխարհի ցանկացած կետից:'
                )}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Որքա՞ն է քարտի սպասարկման վճարը')}
              </h3>

              <p className="break-words">
                {t('Քարտի ամսական սպասարկման վճարը կազմում է ')}{' '}
                <strong className="text-purple-800 font-bold">{t('300 ՀՀ դրամ')}</strong>
                {t(':')}
              </p>
            </div>

            <p className="pt-2 border-t border-purple-100 break-words">
              {t('Քարտի պատվիրման և օգտագործման մանրամասներին կարող ես ծանոթանալ ')}{' '}
              <a href="#" className="text-purple-700 underline font-medium">
                {t('այստեղ')}
              </a>
              {t(':')}
            </p>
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