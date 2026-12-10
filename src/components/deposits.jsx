import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, Compass } from 'lucide-react';

export default function LoansPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const navTabs = [
    { path: '/deposits', label: t('Ավանդներ') },
    { path: '/hy/deposits-important-information', label: t('Կարևոր տեղեկատվություն') },
  ];

  const rawPath = location.pathname.replace(/\/+$/, '') || '/';
  const normalizedPath = rawPath.replace(/^\/(hy|en|ru)(?=\/|$)/, '') || '/';
  const currentPageLabel =
    normalizedPath === '/hy/deposits-important-information' ||
    normalizedPath === '/deposits-important-information'
      ? t('Կարևոր տեղեկատվություն')
      : t('Ավանդներ');

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        {/* Հեդերի միացումը */}
        <div className="w-full max-w-full overflow-x-clip min-w-0">
          <Header />
        </div>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
            <nav className="flex items-center gap-4 sm:gap-8 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto scrollbar-none">
              {navTabs.map((tab) => {
                const isTabActive = rawPath === tab.path;
                return (
                  <button
                    key={tab.path}
                    type="button"
                    onClick={() => handleNavigation(tab.path)}
                    className={`py-3 bg-transparent cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      isTabActive
                        ? 'text-white border-b-2 border-white border-t-0 border-x-0 font-semibold'
                        : 'text-purple-200 hover:text-white border-none'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-6 mb-10 sm:mb-16 min-w-0 overflow-x-clip">
          {/* Breadcrumbs + Ընթացիկ էջի ցուցիչ */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5 sm:mb-6 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:space-x-2 text-xs sm:text-sm text-gray-500 min-w-0">
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0 p-0"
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
                onClick={() => handleNavigation('/deposits')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
              >
                {t('Ավանդներ')}
              </button>
              <span>›</span>
              <span className="text-gray-800 font-medium">{currentPageLabel}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{currentPageLabel}</span>
              <span className="text-purple-600 truncate">
                {location.pathname || '/deposits'}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 break-words">
            {currentPageLabel}
          </h1>

          {/* ՔԱՐՏԵՐԻ ԸՆԴՀԱՆՈՒՐ ԲԼՈԿ՝ ՏԱՐԱԾՈՒԹՅԱՄԲ (space-y-6) */}
          <div className="space-y-4 sm:space-y-6 min-w-0">
            {/* ԴԱՍԱԿԱՆ ԱՎԱՆԴ */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full sm:w-64 lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-purple-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/deposits/1/1613390220029/415x261.jpg"
                  alt={t('Դասական ավանդ')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 break-words">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2">
                  {t('Դասական ավանդ')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {t(
                    'Ձեր անհոգ ապագայի համար առաջարկում ենք ավելացնել Ձեր խնայողությունները՝ ներդնելով Դասական ավանդ՝ կայուն և բարձր եկամտաբերությամբ:'
                  )}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-sm">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('Սկսած')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">100,000 ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Գումար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('31-1,825 օր')}
                    </span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('մինչև')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">10.5% ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Տոկոսադրույք')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('սկսած')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">100,000 ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Համալրման հնարավորություն')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/deposits/classic')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* ՄԱՆԿԱԿԱՆ ԱՎԱՆԴ */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full sm:w-64 lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-yellow-400 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/deposits/1/16133900414285/415x261.jpg"
                  alt={t('Մանկական ավանդ')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 break-words">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2">
                  {t('Մանկական ավանդ')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {t(
                    'Ձեր երեխայի անհոգ ապագայի համար առաջարկում ենք ներդնել «Մանկական» ավանդ: «Մանկական» ժամկետային ավանդն ընդունվում ենք ֆիզիկական անձանցից՝ երեխաների անունով ներդնելու պայմանով:'
                  )}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-sm">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('Սկսած')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">100,000 ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Գումար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('մինչև')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('18 լրանալը')}
                    </span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">9.5% ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Տոկոսադրույք')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('սկսած')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">40,000 ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Համալրման հնարավորություն')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/deposits/children')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* ԱՎԱՆԴ EVOCA ONLINE */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full sm:w-64 lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-purple-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/deposits/1/16133900122121/415x261.jpg"
                  alt={t('Ավանդ Evoca Online')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 break-words">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2">
                  {t('Ավանդ Evoca Online')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {t(
                    'Ցանկանո՞ւմ եք ներդնել ավանդ բարձր տոկոսադրույքով, բայց չունե՞ք ժամանակ: Ձևակերպե՛ք EvocaONLINE ավանդ՝ առանց բանկ այցելելու: Իսկ մենք բոլոր փաստաթղթերը կուղարկենք Ձեր էլ. հասցեին:'
                  )}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-sm">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('Սկսած')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">100,000 ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Գումար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('31-1,825 օր')}
                    </span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs block mb-0.5 sm:mb-1">{t('մինչև')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">10.75% ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Տոկոսադրույք')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/deposits/evoca-online')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}