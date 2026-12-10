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

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        {/* Հեդերի միացումը */}
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
            <nav className="flex items-center gap-4 sm:gap-8 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => handleNavigation('/cards')}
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

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-6 mb-10 sm:mb-16 min-w-0">
         
          {/* Breadcrumbs */}
          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 min-w-0">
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
            <span className="text-gray-800 font-medium">{t('Քարտեր')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-5 sm:mb-8 break-words leading-snug">
            {t('Քարտեր')}
          </h1>

          {/* ԷՋ ՏԱՆՈՂ ԿՈՃԱԿՆԵՐ */}
          <div className="flex items-center gap-2 sm:gap-3 mb-7 sm:mb-12 overflow-x-auto pb-1 no-scrollbar min-w-0">
            <button
              type="button"
              onClick={() => handleNavigation('/cards')}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border-none bg-[#6400DC] text-white shadow-sm whitespace-nowrap shrink-0"
            >
              {t('Բոլորը')}
            </button>

            <button
              type="button"
              onClick={() => handleNavigation('/cards/premium')}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-none bg-gray-100 text-gray-700 hover:bg-gray-200 whitespace-nowrap shrink-0"
            >
              {t('Պրեմիում')}
            </button>

            <button
              type="button"
              onClick={() => handleNavigation('/cards/gift')}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-none bg-gray-100 text-gray-700 hover:bg-gray-200 whitespace-nowrap shrink-0"
            >
              {t('Նվեր քարտեր')}
            </button>

            <button
              type="button"
              onClick={() => handleNavigation('/cards/digital')}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-none bg-gray-100 text-gray-700 hover:bg-gray-200 whitespace-nowrap shrink-0"
            >
              {t('Թվային քարտեր')}
            </button>

            <button
              type="button"
              onClick={() => handleNavigation('/cards/arca')}
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-none bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center justify-center shrink-0"
            >
              <span className="font-extrabold text-blue-600 tracking-tighter">
                ar<span className="text-green-500">c</span>a
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigation('/cards/visa')}
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-none bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center justify-center shrink-0"
            >
              <span className="font-black italic tracking-wider text-blue-900">VISA</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigation('/cards/mastercard')}
              aria-label="Mastercard"
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-none bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center justify-center shrink-0"
            >
              <div className="flex -space-x-1.5 items-center">
                <div className="w-3.5 h-3.5 rounded-full bg-red-600 opacity-90" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-500 opacity-90" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleNavigation('/cards/unionpay')}
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border-none bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center justify-center shrink-0"
            >
              <span className="font-extrabold text-xs tracking-tighter bg-red-500 text-white px-1.5 py-0.5 rounded">
                UnionPay
              </span>
            </button>
          </div>

          {/* ՔԱՐՏԵՐԻ ԸՆԴՀԱՆՈՒՐ ԲԼՈԿ */}
          <div className="space-y-4 sm:space-y-6 min-w-0">
            {/* NO1 EVOCA TRAVEL CARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-purple-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg"
                  alt={t('Evoca Travel Card')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Evoca Travel Card')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Սիրո՞ւմ ես ճամփորդել․ ուրեմն ժամանակն է ձեռք բերելու Evoca Mastercard Travel Card, որը կդառնա քո ճամփորդական անբաժան ընկերը:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('մինչև')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Cashback արտասահմանում իրականացրած վճարումների համար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('Անվճար')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">{t('6 մուտք')}</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Lounge Key սրահներ քեզ և հյուրերիդ համար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('Անվճար')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">{t('6 անգամ')}</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Fast track-ից օգտվելու հնարավորություն քեզ և հյուրերիդ համար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">16.000 ֏</span>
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
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO2 EVOCA VISA PLATINUM */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17798007931247/415x261.png"
                  alt={t('Evoca Visa Platinum')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Evoca Visa Platinum')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Պրեմիում առավելություններ պրեմիում քարտով:')}
                </p>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">30.000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('Անվճար')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">{t('6 մուտք')}</span>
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
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO3 WILCO VISA INFINITE */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-200 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17815131185095/415x261.png"
                  alt={t('Wilco Visa Infinite')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Wilco Visa Infinite')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Բացահայտե՛ք պրեմիում բանկինգի և անհատականացված ֆինանսական փորձառությունը Wilco Visa Infinite քարտի հետ:')}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/wilco-visa-infinite')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO4 EVOCA GIFT CARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png"
                  alt={t('Evoca Gift Card')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Evoca Gift Card')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Գնի՛ր Evoca Gift Card, և լավագույն նվերը կլինի քոնը:')}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/gift-card')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO6 VISA VISION */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/1714986482757/415x261.png"
                  alt={t('Visa Vision')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Visa Vision')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Կյանքին նայիր մանուշակագույն ակնոցով ու տես Visa Vision քարտի բազմաթիվ առավելությունները:')}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/visa-vision')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO7 MASTERCARD WORLD DIGITAL */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-950 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17639683196125/415x261.png"
                  alt={t('Mastercard World Digital')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Mastercard World Digital')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Mastercard World Digital քարտն արդեն հասանելի է EvocaTOUCH հավելվածում: Պատվիրիր թվային քարտը հիմա և այն հասանելի կլինի քո հավելվածում հաշված րոպեների ընթացքում:')}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի բանկոմատներից')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">2.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա համակարգի անդամ հանդիսացող ՀՀ բանկերի բանկոմատներից և POS տերմինալների միջոցով')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1,000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/mastercard-world-digital')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO8 UNIONPAY BUSINESS PLATINUM */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17249401821904/415x261.png"
                  alt={t('UnionPay Business Platinum')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('UnionPay Business Platinum')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Այս պրեմիում դասի քարտը կդառնա Ձեր գործընկերը հաջողության ճանապարհին:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">{t('5 տարի')}</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտի ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">15,000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">{t('Ամենուր')}</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կիրառություն')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/unionpay-platinum')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO9 MYLER GIFT CARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-blue-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17655348192361/415x261.png"
                  alt={t('MyLer Gift Card')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('MyLer Gift Card')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Մեկ քարտ, անսահմանափակ արկածներ։')}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/myler-gift-card')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO10 UNIONPAY GOLD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-amber-500 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17262129422977/415x261.png"
                  alt={t('UnionPay Gold')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('UnionPay Gold')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Ամբողջ աշխարհում քո արագ և հարմար վճարումների ուղեկիցը:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">{t('5 տարի')}</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտի ժամկետ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">15000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">{t('Ամենուր')}</span>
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
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO11 4U.AM GIFT CARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-blue-100 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png"
                  alt={t('4U.am Gift card')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('4U.am Gift card')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Երբ ժամանակակիցն ու կրեատիվը հանդիպում են, ստեղծվում է իդեալական նվեր:')}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/4u-gift')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO12 MASTERCARD GOLD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-amber-400 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png"
                  alt={t('Mastercard Gold')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Mastercard Gold')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Ընդգծիր կարգավիճակդ քո Mastercard Gold քարտով:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('մինչև 2 մլն ֏')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.8%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">min 1,500 ֏</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">15,000 ֏</span>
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
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO13 MASTERCARD STANDARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-purple-800 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17149866652788/415x261.png"
                  alt={t('Mastercard Standard')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Mastercard Standard')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Աշխարհի ցանկացած կետում, որտեղ էլ լինես, քո ֆինանսական միջոցները 24/7 սկզբունքով հասանելի կլինեն:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('մինչև 1 մլն ֏')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.8%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">min 1,500 ֏</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">5000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտի տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/mastercard-standard')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO14 VISA DIGITAL */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-gradient-to-r from-teal-400 via-purple-500 to-pink-500 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17485025148319/415x261.png"
                  alt={t('Visa Digital')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Visa Digital')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Պատվիրիր Evoca Digital քարտդ հիմա EvocaTOUCH հավելվածով, և քարտը կակտիվանա րոպեների ընթացքում:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի բանկոմատներից')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('մինչև')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">4%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('մինչև')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քեշբեք')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/visa-digital-card')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* NO15 VISA CLASSIC */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-purple-200 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png"
                  alt={t('Visa Classic')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Visa Classic')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Կատարիր մինչև 20,000 ՀՀ դրամի անհպում գործարքներ Visa Classic քարտով՝ առանց PIN կոդի մուտքագրման:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.8%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">min 1,500 ֏</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">5,000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/visa-classic')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* ARCA CLASSIC */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-purple-950 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png"
                  alt={t('Arca Classic')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Arca Classic')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Evocabank-ի հետ ցանկացած գնում և վճարում ապահով է և հուսալի:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('Արտարժույթ')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.5%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտով կանխիկի տրամադրում Բանկի ATM-ով')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">{t('մինչև 300,000 ֏ անվճար')}</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտով կանխիկի տրամադրում Բանկի ATM-ով')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Քարտով կանխիկի տրամադրում «Արքա» համակարգի այլ բանկերի ATM-ով և POS-ով')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1,500 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/arca-classic')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* VISA BUSINESS */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-300 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17149865475676/415x261.png"
                  alt={t('Visa Business')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Visa Business')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Գործուղման մեկնելիս Ձեր ներկայացուցչական ծախսերը կարող եք հոգալ Visa Business քարտով:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.8%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">min 1,500 ֏</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Բանկի տարածքում քարտային հաշվից կանխիկի տրամադրում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/visa-business-card')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* DALMA GIFT CARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-emerald-600 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17404717113297/415x261.png"
                  alt={t('Dalma Gift Card')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Dalma Gift Card')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Նվեր ընտրելն այլևս դժվար չէ:')}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/dalma-gift-card')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* RIO GIFT CARD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-gray-100 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17404717289057/415x261.png"
                  alt={t('Rio Gift Card')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Rio Gift Card')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Ամեն ինչ մեկ նվեր քարտում:')}
                </p>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/rio-gift-card-tariffs')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
                >
                  <span>{t('Մանրամասն')}</span>
                  <span className="text-base sm:text-lg">›</span>
                </button>
              </div>
            </div>

            {/* VISA GOLD */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow min-w-0">
              <div className="w-full lg:w-72 h-40 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-neutral-900 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17149865646885/415x261.png"
                  alt={t('Visa Gold')}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1.5 sm:mb-2 break-words">
                  {t('Visa Gold')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 break-words">
                  {t('Նոր քարտերի թողարկումը դադարեցված է 25.11.2024 թվականից:')}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm min-w-0">
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.2%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">0.8%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs block mb-0.5 sm:mb-1">min 1,500 ֏</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">1%</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-gray-400 text-[11px] sm:text-xs hidden sm:block mb-1">&nbsp;</span>
                    <span className="font-bold text-purple-700 text-base sm:text-lg block">15,000 ֏</span>
                    <span className="text-gray-500 text-[11px] sm:text-xs block mt-0.5 break-words">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/cards/visa-gold')}
                  className="w-full sm:w-auto bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border-none text-xs sm:text-sm"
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
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}