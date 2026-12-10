import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass, Home } from 'lucide-react';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';

export default function LoansPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState('all');

  const handleNavigation = (path) => {
    setActiveFilter(path);
    navigate(path);
  };

  const filterButtons = [
    { path: '/cards', label: t('Բոլորը'), type: 'text' },
    { path: '/cards/premium', label: t('Պրեմիում'), type: 'text' },
    { path: '/cards/gift', label: t('Նվեր քարտեր'), type: 'text' },
    { path: '/cards/digital', label: t('Թվային քարտեր'), type: 'text' },
    { path: '/cards/arca', label: 'arca', type: 'arca' },
    { path: '/cards/visa', label: 'VISA', type: 'visa' },
    { path: '/cards/mastercard', label: 'Mastercard', type: 'mastercard' },
    { path: '/cards/unionpay', label: 'UnionPay', type: 'unionpay' },
  ];

  const activeCategory = filterButtons.find((btn) => btn.path === location.pathname);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-gray-50 font-sans flex flex-col justify-between">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        {/* Հեդերի միացումը */}
        <div className="w-full max-w-full overflow-x-clip min-w-0">
          <Header />
        </div>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
            <nav className="flex items-center gap-4 sm:gap-8 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/loans')}
                className="text-white border-b-2 border-white py-3 bg-transparent cursor-pointer border-t-0 border-x-0 whitespace-nowrap shrink-0"
              >
                {t('Քարտեր')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/cards-provision-and-service')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-3"
              >
                {t('Քարտերի տրամադրում և սպասարկում')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/pension-cards')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-3"
              >
                {t('Սոցիալական ապահովության վճարային քարտեր')}
              </button>
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS), ԸՆԹԱՑԻԿ ԷՋԻ ՑՈՒՑԻՉ ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 mb-10 sm:mb-16 min-w-0 overflow-x-clip">
          {/* Ընթացիկ էջի ցուցիչ և Breadcrumbs */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 break-words min-w-0">
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                aria-label={t('Գլխավոր')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0 shrink-0"
              >
                <Home className="w-4 h-4" />
              </button>
              <span>›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/loans')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0 text-xs sm:text-sm"
              >
                {t('Անհատ')}
              </button>
              <span>›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/loans')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0 text-xs sm:text-sm"
              >
                {t('Քարտեր')}
              </button>
              <span>›</span>
              <span className="text-gray-800 font-medium">{t('Քարտեր')}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {activeCategory ? activeCategory.label : t('Քարտեր')}
              </span>
              <span className="text-purple-600 truncate">
                {location.pathname} {activeFilter !== 'all' ? `• ${activeFilter}` : ''}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 break-words">
            {activeCategory ? activeCategory.label : t('Քարտեր')}
          </h1>

          {/* ԷՋ ՏԱՆՈՂ ԿՈՃԱԿՆԵՐ */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-12 min-w-0">
            {filterButtons.map((btn) => {
              const isActive = location.pathname === btn.path;
              return (
                <button
                  key={btn.path}
                  type="button"
                  onClick={() => handleNavigation(btn.path)}
                  className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm transition-all cursor-pointer border-none flex items-center justify-center shrink-0 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#6400DC] text-white font-bold shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium'
                  }`}
                >
                  {btn.type === 'arca' && (
                    <span
                      className={`font-extrabold tracking-tighter ${
                        isActive ? 'text-white' : 'text-blue-600'
                      }`}
                    >
                      ar<span className={isActive ? 'text-purple-200' : 'text-green-500'}>c</span>a
                    </span>
                  )}
                  {btn.type === 'visa' && (
                    <span
                      className={`font-black italic tracking-wider ${
                        isActive ? 'text-white' : 'text-blue-900'
                      }`}
                    >
                      VISA
                    </span>
                  )}
                  {btn.type === 'mastercard' && (
                    <div className="flex -space-x-1.5 items-center">
                      <div className="w-3.5 h-3.5 rounded-full bg-red-600 opacity-90"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 opacity-90"></div>
                    </div>
                  )}
                  {btn.type === 'unionpay' && (
                    <span className="font-extrabold text-xs tracking-tighter bg-red-500 text-white px-1.5 py-0.5 rounded">
                      UnionPay
                    </span>
                  )}
                  {btn.type === 'text' && btn.label}
                </button>
              );
            })}
          </div>

          {/* ՔԱՐՏԵՐԻ ԸՆԴՀԱՆՈՒՐ ԲԼՈԿ՝ ՏԱՐԱԾՈՒԹՅԱՄԲ (space-y-6) */}
          <div className="space-y-5 sm:space-y-6 min-w-0">
            {/* NO1 EVOCA TRAVEL CARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-purple-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg"
                  alt={t('Evoca Travel Card')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 break-words">
                  {t('Evoca Travel Card')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t(
                    'Սիրո՞ւմ ես ճամփորդել․ ուրեմն ժամանակն է ձեռք բերելու Evoca Mastercard Travel Card, որը կդառնա քո ճամփորդական անբաժան ընկերը:'
                  )}
                </p>

                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">
                      {t('մինչև')}
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">1.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Cashback արտասահմանում իրականացրած վճարումների համար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">
                      {t('Անվճար')}
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('6 մուտք')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Lounge Key սրահներ քեզ և հյուրերիդ համար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">
                      {t('Անվճար')}
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('6 անգամ')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Fast track-ից օգտվելու հնարավորություն քեզ և հյուրերիդ համար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('16.000 ֏')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտի տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/travel-card')}
                  className="w-full lg:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO2 EVOCA VISA PLATINUM */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17798007931247/415x261.png"
                  alt={t('Evoca Visa Platinum')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 break-words">
                  {t('Evoca Visa Platinum')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Պրեմիում առավելություններ պրեմիում քարտով:')}
                </p>

                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('30.000 ֏')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">
                      {t('Անվճար')}
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('6 մուտք')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Օդանավակայանների բիզնես սրահներ')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/visa-platinum-card')}
                  className="w-full lg:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO3 WILCO VISA INFINITE */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-200 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17815131185095/415x261.png"
                  alt={t('Wilco Visa Infinite')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 break-words">
                  {t('Wilco Visa Infinite')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t(
                    'Բացահայտե՛ք պրեմիում բանկինգի և անհատականացված ֆինանսական փորձառությունը Wilco Visa Infinite քարտի հետ:'
                  )}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/wilco-visa-infinite')}
                  className="w-full lg:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* VISA INFINITE */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-300 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/1772717001933/415x261.png"
                  alt={t('Visa Infinite')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 break-words">
                  {t('Visa Infinite')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Visa Infinite-ը Visa վճարային համակարգի ամենաբարձր դասի քարտն է:')}
                </p>

                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">1.2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">
                      {t('min 2,500 ֏')}
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">1.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('100,000 ֏')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/visa-infinite')}
                  className="w-full lg:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* UNIONPAY BUSINESS PLATINUM */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17262129422977/415x261.png"
                  alt={t('UnionPay Business Platinum')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 break-words">
                  {t('UnionPay Business Platinum')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Այս պրեմիում դասի քարտը կդառնա Ձեր գործընկերը հաջողության ճանապարհին:')}
                </p>

                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">0.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('5 տարի')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտի ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('15,000 ֏')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('Ամենուր')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կիրառություն')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/unionpay-gold')}
                  className="w-full lg:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* MASTERCARD GOLD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-amber-400 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png"
                  alt={t('Mastercard Gold')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2 break-words">
                  {t('Mastercard Gold')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Ընդգծիր կարգավիճակդ քո Mastercard Gold քարտով:')}
                </p>

                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">
                      {t('մինչև 2 մլն ֏')}
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">0%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">0.8%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">
                      {t('min 1,500 ֏')}
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">
                      &nbsp;
                    </span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg">
                      {t('15.000 ֏')}
                    </span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/mastercard-gold')}
                  className="w-full lg:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none"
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