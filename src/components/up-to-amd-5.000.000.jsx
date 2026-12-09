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
                {t('SingleTOUCH օնլայն վարկ՝ արդեն 5,000,000 դրամի չափով')}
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
                {t('SingleTOUCH օնլայն վարկ՝ արդեն 5,000,000 դրամի չափով')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  "Ստացի'ր օնլայն վարկ EvocaTOUCH հավելվածի միջոցով մինչև 5,000,000 ՀՀ դրամի կամ 10,000 ԱՄՆ դոլարի չափով և մարիր այն 5 տարում:"
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                23.11.2019
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16184014028892/780x585.png"
                alt={t('SingleTOUCH օնլայն վարկ՝ արդեն 5,000,000 դրամի չափով')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-950 break-words">
              <strong className="text-purple-800">EvocaTOUCH</strong>{' '}
              {t('հավելվածի միջոցով արդեն կարելի է ստանալ ')}{' '}
              <a href="#" className="text-purple-700 underline">
                {t('օնլայն վարկ')}
              </a>{' '}
              {t(
                'մինչև 5,000,000 դրամի կամ 10,000 ԱՄՆ դոլարի չափով և մարել այն ավելի երկար ժամկետում՝ 5 տարում: Վարկը տրամադրվում է 8% տարեկան անվանական տոկոսադրույքով ԱՄՆ դոլարի դեպքում և 12%-ով ՀՀ դրամի դեպքում:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Վարկին դիմելու համար անհրաժեշտ է պարզապես ներբեռնել EvocaTOUCH հավելվածը, հավելվածի հենց առաջին էջից սեղմել '
              )}
              <strong className="text-purple-800 font-medium">
                {t('Դիմել վարկի')}
              </strong>{' '}
              {t('կոճակը, ընտրել ')}{' '}
              <strong className="text-purple-800">SingleTOUCH</strong>{' '}
              {t(
                'վարկատեսակը և լրացնել ընդամենը մի քանի տվյալ: Վարկը տրամադրվում է առանց հավելյալ փաստաթղթեր ներկայացնելու, առանց բանկ այցելելու և հերթերում ժամանակ կորցնելու: Անհրաժեշտ է միայն ունենալ նույնականացման քարտ կամ անձնագիր և ՀԾՀ: Վարկի օնլայն հայտը կարելի է լրացնել մի քանի վայրկյանում:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Օնլայն հայտը լրացնելուց հետո այն հաստատվում է օրվա և գիշերվա ցանկացած ժամի՝ վայրկյանների ընթացքում: Վարկի հաստատման գործընթացն իրականացվում է առանց մարդու միջամտության՝ ավտոմատացված համակարգի միջոցով: Հաստատումից հետո վարկի գումարը կմուտքագրվի Ձեր Evocabank-ի քարտին, իսկ եթե դեռ Evocabank-ի գործընկեր չեք, ապա Ձեր նոր ոճային քարտը վարկի գումարով անվճար կառաքվի Ձեզ Ձեր նշած հասցեով՝ Ձեր տուն, գրասենյակ կամ այլ ցանկացած վայր՝ խնայելով Ձեր ժամանակը:'
              )}
            </p>

            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-md border border-purple-100 bg-neutral-900">
              <iframe
                className="w-full h-full block"
                src="https://www.youtube.com/embed/RG0U39WuawQ"
                title={t('SingleTOUCH օնլայն վարկ՝ արդեն 5,000,000 դրամի չափով')}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <p className="break-words">
              {t(
                'Վարկի ստացման գործընթացը հեշտ է, պարզ և արագ: Ի դեպ, 55,000 մարդ արդեն ստացել է SingleTOUCH օնլայն վարկ՝ ավելի արագ, քան կպատրաստվի 1 բաժակ սուրճը:'
              )}
            </p>

            <div className="text-xs text-gray-400 pt-4 border-t border-purple-100 break-words">
              <p>
                {t(
                  '* Տարեկան փաստացի տոկոսադրույքը 19.35% է ԱՄՆ դոլարի դեպքում և 23.77%՝ ՀՀ դրամի դեպքում:'
                )}
              </p>
            </div>

            <div className="pt-2 text-center">
              <a
                href="https://youtu.be/RG0U39WuawQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-purple-700 hover:text-purple-900 font-semibold underline break-words"
              >
                <span>{t('Դիտել տեսանյութը YouTube-ում')}</span>
              </a>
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