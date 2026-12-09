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
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
          {/* Վերադարձ և Հացի փխուրներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit cursor-pointer font-medium text-xs sm:text-sm shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t('Վերադառնալ')}</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 pb-1 sm:pb-0 min-w-0"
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
                onClick={() => handleNavigation('/news/lifestyle')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Կենսակերպ')}
              </button>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium truncate max-w-[175px] sm:max-w-none min-w-0">
                {t('Մեկնարկեցին Evoca Partners Club-ն ու Evoca Benefits նախագիծը')}
              </span>
            </nav>
          </div>

          {/* Վերնագրային բլոկ (Hero Section) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/lifestyle"
                className="flex items-center gap-2 group w-fit no-underline"
              >
                <span className="w-4 h-2.5 bg-[#84cc16] rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Մեկնարկեցին Evoca Partners Club-ն ու Evoca Benefits նախագիծը')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Այսուհետ Evocabank-ի քարտապանները կարող են օգտվել բենեֆիթներից՝ Evoca Partners Club-ի ավելի քան 100 գործընկեր բիզնեսներից։'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                21.07.2025
              </div>
            </div>

            <div className="w-full aspect-[4/3] sm:h-96 rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/17530865995552/780x585.png"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              {t(
                'Հուլիսի 18-ին N7 Beach Club-ում տեղի ունեցավ Evoca Partners Club-ի և Evoca Benefits նախագծի մեկնարկի միջոցառումը: Միջոցառմանը ներկա էին 100-ից ավել խոշոր բիզնեսների ներկայացուցիչներ, ինվեստորներ և այլ հյուրեր: Միջոցառման ընթացքում ներկայացվեց Evoca Partners Club-ը և դրա շրջանակում իրականացվող առաջին նախագիծը՝ Evoca Benefits-ը:'
              )}
            </p>

            <div className="my-4 sm:my-6">
              <div className="flex justify-center">
                <img
                  src="https://www.evoca.am/file_manager/Benefits/7M4A9434.jpg"
                  alt={t('Evoca Partners Club and Evoca Benefits launch event - 1')}
                  className="max-w-md w-full h-auto object-contain rounded-2xl shadow-md border border-purple-100 block"
                />
              </div>
            </div>

            <p className="break-words">
              {t(
                'Evoca Partners Club-ը բիզնես գործընկերների փակ ակումբ է, որի անդամները կտրամադրեն բենեֆիթներ Evoca-ի հաճախորդներին, ինչպես նաև ակումբի անդամ այլ բիզնեսներին: Partners Club-ը շարունակաբար ընդլայնվելու է՝ իրականացնելով նոր նախագծեր և միջոցառումներ:'
              )}
            </p>

            <div className="my-4 sm:my-6">
              <div className="flex justify-center">
                <img
                  src="https://www.evoca.am/file_manager/Benefits/177.JPG"
                  alt={t('Evoca Partners Club partner awards and trophies')}
                  className="max-w-md w-full h-auto object-contain rounded-2xl shadow-md border border-purple-100 block"
                />
              </div>
            </div>

            <p className="break-words">
              {t(
                'Evoca Benefits նախագծի շրջանակում այսուհետ Evoca քարտապանները ստանալու են բացառիկ բենեֆիթներ՝ զեղչեր, քեշբեք և այլ առաջարկներ Evoca Partners Club-ի ավելի քան 100 առաջատար բիզնեսներից:'
              )}
            </p>

            <blockquote className="border-l-4 border-purple-500 pl-3.5 sm:pl-4 py-2 italic text-gray-600 bg-purple-50/40 rounded-r-2xl text-sm sm:text-base break-words">
              {t(
                '«Evoca Partners Club-ի շրջանակում ներառել ենք լավագույն բիզնեսներին տարբեր ոլորտներից՝ horeca, նորաձևություն, առողջապահություն, կրթություն, սպորտ, գեղեցկություն և այլն: Համոզված եմ, որ այս գործընկերությունը շատ կսիրվի Բանկի և Evoca Partners Club-ի բիզնեսների հաճախախորդների կողմից, քանի որ կստանանք սիներգիք էֆեկտ՝ հավելյալ արժեք ստեղծելով մեր հաճախորդների համար»,- նշեց Evocabank-ի Վարչության նախագահի տեղակալ Տաթևիկ Խաչատրյանն իր խոսքում:'
              )}
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 min-w-0">
              <div className="flex justify-center min-w-0">
                <img
                  src="https://www.evoca.am/file_manager/Benefits/179.JPG"
                  alt={t('Tatev Khachatryan speaking at the event')}
                  className="max-w-xs w-full h-auto object-contain rounded-2xl shadow-md border border-purple-100 block"
                />
              </div>
              <div className="flex justify-center min-w-0">
                <img
                  src="https://www.evoca.am/file_manager/Benefits/178.JPG"
                  alt={t('Evoca Partners Club stage setup')}
                  className="max-w-xs w-full h-auto object-contain rounded-2xl shadow-md border border-purple-100 block"
                />
              </div>
            </div>

            <p className="break-words">
              {t(
                'Evoca Benefits նախագծի շրջանակում այսուհետ Evoca քարտապանները կստանան հարյուրավոր բենեֆիթներ՝ զեղչերի, քեշբեքի և նվեր քարտերի տեսքով 100-ից ավելի գործընկեր կազմակերպությունների կողմից: Նախագծի մանրամասներին և գործընկերների ցանկին կարող եք ծանոթանալ '
              )}
              <a href="#" className="text-purple-700 underline font-medium">
                {t('այստեղ')}
              </a>
              {t(':')}
            </p>

            <p className="pt-2 border-t border-purple-50 text-xs sm:text-sm font-medium text-purple-900 break-words">
              <a href="#" className="text-purple-700 underline font-medium">
                {t('Evoca քարտերին')}
              </a>
              {t(' կարող եք ծանոթանալ ')}
              <a href="#" className="text-purple-700 underline font-medium">
                {t('այստեղ')}
              </a>
              {t(' և պատվիրել Ձեր քարտն օնլայն՝ վայրկյանների ընթացքում:')}
            </p>
          </article>

          {/* 4. Այլ նորություններ (Other News Grid) */}
          <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
            <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
              {t('Այլ նորություններ')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 min-w-0">
              {/* Քարտ 1 */}
              <Link
                to="/life-style/evocabank_as_the_partner_of_fincomm_2026"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17915391966329/428x321.png"
                    alt={t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">08.10.2026</span>
                </div>
              </Link>

              {/* Քարտ 2 */}
              <Link
                to="/life-style/evocabank-as-the-general-partner-of-armenia-uk-business-forum"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17913736819959/428x321.jpg"
                    alt={t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">06.10.2026</span>
                </div>
              </Link>

              {/* Քարտ 3 */}
              <Link
                to="/life-style/evocabank-as-the-financial-partner-of-trf-2026"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17912685600228/428x321.png"
                    alt={t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">06.10.2026</span>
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