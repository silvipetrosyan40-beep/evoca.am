import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, FileText, Download } from 'lucide-react';

export default function UnallocatedMetalAccountsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const documents = [
    t('Տեղեկատվական ամփոփագիր (Բանկային հաշիվներ) 08.06.26'),
    t('Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'),
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto">
              <div className="flex space-x-5 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/accounts')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Evoca խնայողական հաշիվ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/account-opening-service')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Հաշիվների բացում և սպասարկում')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation('/hy/unallocated-metal-accounts')
                  }
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
                >
                  {t('Առարկայազուրկ մետաղական Հաշիվներ')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation(
                      '/hy/remote-service-for-non-resident-clients'
                    )
                  }
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում')}
                </button>
              </div>
             
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
          
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-6">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/loans')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Անհատ')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/loans')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Հաշիվներ')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Առարկայազուրկ մետաղական հաշիվներ')}
            </span>
          </div>

          {/* Top Hero Section with Image */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-2 sm:py-6 px-1 sm:px-4 min-w-0">
              
              <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-5 leading-tight break-normal">
                {t('Առարկայազուրկ մետաղական հաշիվներ')}
              </h1>
              <p className="w-full text-gray-700 text-sm sm:text-base leading-relaxed break-normal">
                {t(
                  'Առաջարկում ենք բացել առարկայազուրկ մետաղական հաշիվներ, որոնք նախատեսված են անկանխիկ ոսկու հաշվառման համար: Այս պահանջ հաշիվները հնարավորություն են ընձեռում խնայողություններ կատարել անկանխիկ ոսկով, ինչպես նաև ավելացնել դրանք՝ միջազգային շուկայում ոսկու գնի բարձրացման շնորհիվ:'
                )}
              </p>
            </div>
            <div className="w-full h-48 sm:h-72 lg:h-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 flex items-center justify-center min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17092121924185/780x585.png"
                alt={t('Առարկայազուրկ մետաղական հաշիվներ')}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Հիմնական պայմաններ */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 shadow-sm border border-gray-100 mb-8 sm:mb-12 space-y-5 sm:space-y-6 min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900">
              {t('Հիմնական պայմաններ')}
            </h2>

            <ul className="list-disc list-inside space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-base leading-relaxed break-normal">
              <li>
                {t(
                  'Հաշիվներ ենք բացում ռեզիդենտ և ոչ ռեզիդենտ հաճախորդների համար, միայն '
                )}
                <span className="text-purple-800 font-semibold">
                  {t('999.9 հարգի ոսկով')}
                </span>
                {t(', առանց նվազագույն մնացորդի պահանջի: Մեզ մոտ կարելի է գնել անկանխիկ ոսկի՝ սկսած ')}
                <span className="text-purple-800 font-semibold">
                  {t('31 գրամից')}
                </span>
                {t(
                  ' (ոսկու գնանշումը կատարվում է դրամով): Մեր կայքում հրապարակվում են ոսկու գնանշման օրական տվյալները, որոնք փոփոխվում են՝ կախված միջազգային շուկաներում ոսկու գնից:'
                )}
              </li>
              <li>
                {t(
                  'Հաշիվներում անկանխիկ ոսկին հաշվառում ենք դրամով՝ ՀՀ Կենտրոնական բանկի հայտարարած հաշվարկային գնով և կշռային (դրամային) արտահայտությամբ՝ 0.01 գրամ ճշգրտությամբ կամ տրոյական ուղիաներով 0.001 տրոյական ուղիա ճշգրտությամբ (մեկ տրոյական ուղիան հավասար է 31.1034 գրամի):'
                )}
              </li>
              <li>
                {t(
                  'Մետաղական հաշիվ/ներ բացելիս ղեկավարվում ենք ՀՀ օրենսդրությամբ, ՀՀ Կենտրոնական բանկի նորմատիվ ակտերով, որոշումներով, մեր ներքին իրավական ակտերով:'
                )}
              </li>
              <li>
                {t('Այս հաշիվներով կարող ենք իրականացնել հետևյալ գործառնությունները՝')}
                <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1.5 mt-1.5">
                  <li>
                    {t(
                      'հաշվի համալրում՝ բանկից անկանխիկ ոսկի գնելու և այն հաշվին մուտքագրելու, ինչպես նաև ձեր կամ այլ անձի՝ նույն բանկում կամ այլ բանկում առկա մետաղական հաշվից անկանխիկ ոսկի փոխանցելու միջոցով:'
                    )}
                  </li>
                  <li>
                    {t(
                      'հաշվի ելքագրում՝ հաշվին առկա անկանխիկ ոսկին բանկին վաճառելու, ինչպես նաև ձեր կամ այլ անձի՝ նույն բանկում կամ այլ բանկում առկա մետաղական հաշվին անկանխիկ ոսկի փոխանցելու միջոցով:'
                    )}
                  </li>
                </ul>
              </li>
              <li>{t('Մետաղական հաշիվները կարող են գրավադրվել:')}</li>
              <li>
                {t('Հաշիվ բացելու համար անհրաժեշտ փաստաթղթերը՝')}
                <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1.5 mt-1.5">
                  <li>{t('Դիմում՝ մեր ձևանմուշի համաձայն:')}</li>
                  <li>
                    {t(
                      'Անձնագիր և սոցիալական քարտ կամ այն չունենալու մասին տեղեկանք, կամ միայն նույնականացման քարտ:'
                    )}
                  </li>
                  <li>{t('Մեր պահանջով այլ փաստաթղթեր:')}</li>
                </ul>
              </li>
              <li>
                {t(
                  'Հաշիվներ բացելու համար կարող եք դիմել մեր Գլխամասային գրասենյակ և ցանկացած մասնաճյուղ: Մետաղական հաշիվների սպասարկման, գործառնությունների կատարման սակագներին ու պայմաններին կարող եք ծանոթանալ '
                )}
                <a
                  href="#tariffs"
                  className="text-purple-700 underline font-medium"
                >
                  {t('այստեղ')}
                </a>
                {t(':')}
              </li>
            </ul>

            <p className="text-gray-700 text-xs sm:text-base leading-relaxed pt-2 break-normal">
              {t('Evocabank-ում նաև կարող եք ձեռք բերել ոսկու գրավով վարկեր՝ ամենահարմար պայմաններով: ')}
              <a
                href="#gold-loans"
                className="text-purple-700 underline font-medium"
              >
                {t('Ոսկու գրավով վարկը')}
              </a>
              {t(
                ' տրամադրվում է նրբաճաշակ իրերի գրավադրմամբ անձնական, ընտանեկան, տնային կամ այլ օգտագործման համար նախատեսված, ձեռնարկատիրական գործունեության հետ չկապված, ապրանքների (աշխատանքների, ծառայությունների) պատվիրման կամ ձեռքբերման նպատակով:'
              )}
            </p>

            <p className="font-semibold text-gray-900 text-xs sm:text-base pt-2 break-normal">
              {t(
                'Ուշադրություն. Ավանդների հատուցումը երաշխավորող հիմնադրամը չի հատուցում մետաղական հաշիվները:'
              )}
            </p>
          </div>

          {/* Փաստաթղթեր */}
          <div className="min-w-0">
            <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-6">
              {t('Փաստաթղթեր')}
            </h2>
            <div className="space-y-3">
              {documents.map((doc, index) => (
                <a
                  key={index}
                  href="#download"
                  className="flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-purple-50/40 border border-purple-100 rounded-xl hover:bg-purple-50 transition-colors group no-underline"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 break-normal group-hover:text-purple-900">
                      {doc}
                    </span>
                  </div>
                  <Download className="w-4 h-4 text-purple-600 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}