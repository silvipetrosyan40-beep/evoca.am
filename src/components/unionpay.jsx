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
    { path: '/hy/loans', label: t('Քարտեր') },
    { path: '/hy/cards-provision-and-service', label: t('Քարտերի տրամադրում և սպասարկում') },
    { path: '/hy/pension-cards', label: t('Սոցիալական ապահովության վճարային քարտեր') },
  ];

  const filterButtons = [
    { matchPath: '/cards', path: '/cards', label: t('Բոլորը'), type: 'text' },
    { matchPath: '/cards/premium', path: '/cards/premium', label: t('Պրեմիում'), type: 'text' },
    { matchPath: '/cards/gift', path: '/cards/gift', label: t('Նվեր քարտեր'), type: 'text' },
    { matchPath: '/cards/digital', path: '/cards/digital', label: t('Թվային քարտեր'), type: 'text' },
    { matchPath: '/cards/arca', path: '/cards/arca', label: 'arca', type: 'arca' },
    { matchPath: '/cards/visa', path: '/cards/visa', label: 'VISA', type: 'visa' },
    { matchPath: '/cards/mastercard', path: '/cards/mastercard', label: 'Mastercard', type: 'mastercard' },
    { matchPath: '/cards/unionpay', path: '/cards/unionpay', label: t('UnionPay'), type: 'unionpay' },
  ];

  const rawPath = location.pathname.replace(/\/+$/, '') || '/';
  const normalizedPath = rawPath.replace(/^\/(hy|en|ru)(?=\/|$)/, '') || '/';

  const activeFilterObj =
    [...filterButtons]
      .sort((a, b) => b.matchPath.length - a.matchPath.length)
      .find(
        (btn) =>
          normalizedPath === btn.matchPath || normalizedPath.startsWith(`${btn.matchPath}/`)
      ) || filterButtons.find((btn) => btn.matchPath === '/cards/unionpay') || filterButtons[0];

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
                onClick={() => handleNavigation('/hy/loans')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
              >
                {t('Քարտեր')}
              </button>
              <span>›</span>
              <span className="text-gray-800 font-medium">{activeFilterObj.label}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{activeFilterObj.label}</span>
              <span className="text-purple-600 truncate">
                {location.pathname || '/cards/unionpay'}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 break-words">
            {activeFilterObj.label}
          </h1>

          {/* ԷՋ ՏԱՆՈՂ ԿՈՃԱԿՆԵՐ */}
          <div className="flex items-center gap-2.5 sm:gap-3 mb-8 sm:mb-12 overflow-x-auto sm:flex-wrap pb-2 sm:pb-0 scrollbar-none">
            {filterButtons.map((btn) => {
              const isActive = activeFilterObj.matchPath === btn.matchPath;
              return (
                <button
                  key={btn.matchPath}
                  type="button"
                  onClick={() => handleNavigation(btn.path)}
                  className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm transition-all cursor-pointer border-none flex items-center justify-center shrink-0 ${
                    btn.type === 'text' ? 'whitespace-nowrap' : ''
                  } ${
                    isActive
                      ? 'bg-[#6400DC] text-white font-bold shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium'
                  }`}
                >
                  {btn.type === 'arca' && (
                    <span className="font-extrabold text-blue-600 tracking-tighter">
                      ar<span className="text-green-500">c</span>a
                    </span>
                  )}
                  {btn.type === 'visa' && (
                    <span className="font-black italic tracking-wider text-blue-900">VISA</span>
                  )}
                  {btn.type === 'mastercard' && (
                    <div className="flex -space-x-1.5 items-center">
                      <div className="w-3.5 h-3.5 rounded-full bg-red-600 opacity-90"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 opacity-90"></div>
                    </div>
                  )}
                  {btn.type === 'unionpay' && (
                    <span className="font-extrabold text-xs tracking-tighter bg-red-500 text-white px-1.5 py-0.5 rounded">
                      {btn.label}
                    </span>
                  )}
                  {btn.type === 'text' && btn.label}
                </button>
              );
            })}
          </div>

          {/* ՔԱՐՏԵՐԻ ԸՆԴՀԱՆՈՒՐ ԲԼՈԿ՝ ՏԱՐԱԾՈՒԹՅԱՄԲ (space-y-6) */}
          <div className="space-y-4 sm:space-y-6 min-w-0">
            {/* UNIONPAY BUSINESS PLATINUM */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full sm:w-64 lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17249401821904/415x261.png"
                  alt={t('UnionPay Business Platinum')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 break-words">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2">
                  {t('UnionPay Business Platinum')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {t('Այս պրեմիում դասի քարտը կդառնա Ձեր գործընկերը հաջողության ճանապարհին:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-sm">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">0.5%</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('5 տարի')}
                    </span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Քարտի ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">15000 ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('Ամենուր')}
                    </span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Կիրառություն')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/unionpay-platinum')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* UNIONPAY GOLD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full sm:w-64 lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-amber-500 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17262129422977/415x261.png"
                  alt={t('UnionPay Gold')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 break-words">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2">
                  {t('UnionPay Gold')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  {t('Ամբողջ աշխարհում քո արագ և հարմար վճարումների ուղեկիցը:')}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-sm">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">0.5%</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('5 տարի')}
                    </span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Քարտի ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">15000 ֏</span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('Ամենուր')}
                    </span>
                    <span className="text-gray-500 text-xs block mt-0.5 break-words">
                      {t('Կիրառություն')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/unionpay-gold')}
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