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

  const leasingItemsList = [
    'Արտադրական սարքավորումներ/հոսքագծեր',
    'Բժշկական սարքավորումներ',
    'Շինարարական տեխնիկա',
    'Արևային կայաններ և ջրտաքացուցիչներ',
    'Ավտոմեքենաներ',
  ];

  const eventScheduleList = [
    'Ապրիլի 12, 13, 14, ժամը՝ 11:00-20:00',
    'Մերիդիան ցուցահանդեսային համալիր (Ոսկերիչների 1)',
  ];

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
                {t('LEASING EXPO 2024 «Բոլոր սարքավորումները մեկ հարթակում»')}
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
                {t('LEASING EXPO 2024 «Բոլոր սարքավորումները մեկ հարթակում»')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Evoca-ն այս տարի ևս միացել է LEASING EXPO 2024-ին, որի ընթացքում կներկայացնի վերջին, ամենաթարմ նորություններն ու հատուկ առաջարկները։'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                28.02.2024
              </div>
            </div>

            <div className="w-full aspect-[4/3] sm:h-96 rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/17091034371146/780x585.jpg"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              {t('Ֆիքսենք այս օրերը՝ ապրիլի 12, 13 և 14:')}
            </p>

            <p className="break-words">
              {t(
                'Ինչո՞ւ: Որովհետև LEASING EXPO-ն նորից վերադառնում է: Այս տարի ևս սպասվում է մասշտաբային ցուցահանդես, որը մեկ հարկի տակ կհավաքի խոշոր կազմակերպությունների, իսկ ֆիզիկական ու իրավաբանական անձանց համար կներկայացվեն վերջին սերնդի լավագույն սարքավորումները ու նորարարությունները:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Evoca-ն նույնպես կմասնակցի LEASING EXPO 2024-ին և կներկայացնի Evoca Լիզինգի առարկաներ, հատուկ առաջարկներ, որոնք կարող են դառնալ նոր համագործակցությունների սկիզբ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Ցուցահանդեսին Evoca-ի տաղավարում Լիզինգի մասնագետները կծանոթացնեն Ձեզ Evoca Լիզինգի առարկաներին, պրոդուկտների պայմաններին, և միասին կգտնեք Ձեզ համար լավագույն տարբերակը: Սպասվում են նաև ինֆորմատիվ քննարկումներ և հատուկ առաջարկներ Evoca-ի կողմից:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Evocabank-ում Լիզինգի տրամադրում իրականացվում է արագ եղանակով և մրցունակ պայմաններով՝ մեկ քայլ ավելի մոտեցնելով նպատակիդ:'
              )}
            </p>

            <p className="font-semibold text-purple-900 break-words">
              {t('Evoca Լիզինգի առարկա են հանդիսանում՝')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-1.5 sm:space-y-2 text-sm sm:text-lg min-w-0">
              {leasingItemsList.map((item, idx) => (
                <li key={idx} className="break-words">
                  {t(item)}
                </li>
              ))}
            </ul>

            <p className="break-words">
              <Link to="/news" className="text-purple-700 underline font-medium">
                {t('Evoca Լիզինգի')}
              </Link>{' '}
              {t('մասին ավելի մանրամասն:')}
            </p>

            <p className="break-words">
              {t(
                'LEASING EXPO 2024-ը կտա հնարավորություն ծանոթանալ տեղական և միջազգային շուկայի տեխնիկական և տեխնոլոգիական նորարարություններին ու առաջարկներին:'
              )}
            </p>

            <p className="break-words">
              {t('Ցուցահանդեսին զուգահեռ ընթանալու են թեմատիկ սեմինարներ և բանախոսություններ:')}
            </p>

            <p className="font-semibold text-gray-900 pt-2 break-words">
              {t('Սիրով կպասենք բոլորին՝')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-1.5 sm:space-y-2 text-sm sm:text-lg min-w-0">
              {eventScheduleList.map((detail, idx) => (
                <li key={idx} className="break-words">
                  {t(detail)}
                </li>
              ))}
            </ul>

            <p className="pt-2 border-t border-purple-50 text-xs sm:text-sm text-gray-500 break-words">
              {t(
                'Ի դեպ, մուտքն անվճար է, իսկ LEASING EXPO 2024-ի այցելուների համար միայն այդ օրերին սպասվում են անակնկալներ:'
              )}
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