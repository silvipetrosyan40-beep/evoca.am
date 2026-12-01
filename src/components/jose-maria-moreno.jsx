import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';
import { Home, Globe, ChevronDown, MapPin, HelpCircle, Search, Menu } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export default function JoseMariaMorenoDeBarredaPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'hy').slice(0, 2);
  const currentPath = location.pathname;

  const isIndividualActive =
    currentPath.includes('/loans') || currentPath.includes('/individual');
  const isBusinessActive = !isIndividualActive;

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleSelectLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('i18nextLng', langCode);
    document.documentElement.lang = langCode;
    setIsLangOpen(false);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Հեդեր */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
          {/* ԱՄԵՆԱՎԵՐԻՆ ՄԵՆՅՈՒ */}
          <div className="w-full px-3 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center min-h-10 py-1.5 text-xs border-b border-gray-100 gap-2 sm:gap-4">
              <nav className="flex items-center flex-wrap gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-1 min-w-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className={`pb-0.5 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 transition-colors ${
                    isIndividualActive
                      ? 'font-semibold text-purple-700 hover:text-purple-900 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('Անհատ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className={`pb-0.5 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 transition-colors ${
                    isBusinessActive
                      ? 'font-semibold text-purple-700 hover:text-purple-900 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('Բիզնես')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('Ակնթարթային վճարումներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className="font-semibold text-purple-700 hover:text-purple-900 pb-0.5 border-b-2 border-purple-700 bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('Մեր մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/all-news')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('Նորություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/blog')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('Բլոգ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/career')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('Կարիերա')}
                </button>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOnlineAppsOpen(!isOnlineAppsOpen);
                      setIsContactOpen(false);
                      setIsLangOpen(false);
                    }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t('Առցանց հայտեր')}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isOnlineAppsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOnlineAppsOpen && (
                    <div className="fixed sm:absolute left-2 right-2 sm:left-0 sm:right-auto mt-2 w-auto sm:w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/online-apps/sme-lending');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('ՓՄՁ վարկավորում')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/cards/visa-infinite');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('Visa Infinite')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/cards/mastercard-gold');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('MasterCard Gold')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/cards/visa-gold');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('Visa Gold')}
                      </button>
                    </div>
                  )}
                </div>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsContactOpen(!isContactOpen);
                      setIsOnlineAppsOpen(false);
                      setIsLangOpen(false);
                    }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t('Հետադարձ կապ')}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isContactOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isContactOpen && (
                    <div className="fixed sm:absolute left-2 right-2 sm:left-0 sm:right-auto mt-2 w-auto sm:w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-50 space-y-2 text-sm">
                      <a
                        href="tel:+37410605555"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        +374 10 605555
                      </a>
                      <a
                        href="tel:+37498205555"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        +374 98 205555
                      </a>
                      <a
                        href="tel:+37499605555"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        +374 99 605555
                      </a>
                      <a
                        href="tel:8444"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        8444
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/callback-order');
                          setIsContactOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('Պատվիրել զանգ')}
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              <div className="flex items-center gap-2.5 sm:gap-4 text-gray-700 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/branches')}
                  aria-label={t('Մասնաճյուղեր')}
                  className="hidden sm:inline-flex hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/help')}
                  aria-label={t('Օգնություն')}
                  className="hidden sm:inline-flex hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>

                {/* ԳԼՈԲՈՒՍ՝ ԼԵԶՈՒՆԵՐԻ ԲԱՑՎՈՂ ՑՈՒՑԱԿՈՎ */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLangOpen(!isLangOpen);
                      setIsOnlineAppsOpen(false);
                      setIsContactOpen(false);
                    }}
                    aria-label={t('Լեզու')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer flex items-center space-x-1"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="text-[11px] sm:text-xs font-semibold uppercase">
                      {currentLang}
                    </span>
                  </button>

                  {isLangOpen && (
                    <div className="absolute right-0 mt-2 w-36 sm:w-40 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-xs sm:text-sm">
                      {LANGUAGE_OPTIONS.map((option) => (
                        <button
                          key={option.code}
                          type="button"
                          onClick={() => handleSelectLanguage(option.code)}
                          className={`w-full text-left px-3.5 sm:px-4 py-2 font-medium transition-colors bg-transparent border-none cursor-pointer flex items-center justify-between ${
                            currentLang === option.code
                              ? 'text-purple-700 bg-purple-50 font-bold'
                              : 'text-gray-800 hover:bg-purple-50 hover:text-purple-700'
                          }`}
                        >
                          <span>{option.label}</span>
                          <span className="text-[10px] sm:text-xs uppercase opacity-70">
                            {option.code}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigation('/search')}
                  aria-label={t('Որոնել')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/menu')}
                  aria-label={t('Գլխավոր մենյու')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Վերին սպիտակ հեդերի հատված */}
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
            <div className="flex items-center gap-6 sm:gap-10 lg:gap-12 min-w-0">
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                className="bg-transparent border-none cursor-pointer flex items-center shrink-0"
              >
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-600">
                  evoca
                </span>
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
              </button>

              <nav className="hidden md:flex items-center gap-5 lg:gap-8 text-xs lg:text-sm font-semibold min-w-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className="text-purple-700 font-bold bg-transparent border-none cursor-pointer hover:text-purple-900 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Evoca-ի մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Սակագներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Հաշվետվություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/announcements')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Հայտարարություններ')}
                </button>
              </nav>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/evocaonline')}
                className="px-4 py-2 sm:px-6 sm:py-2.5 bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold rounded-full transition-colors shadow-sm cursor-pointer border-none whitespace-nowrap"
              >
                {t('EvocaONLINE')}
              </button>
            </div>
          </div>

          {/* Երկրորդային մանուշակագույն բար */}
          <div className="bg-purple-800 text-white shadow-sm">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
              <nav className="flex flex-wrap gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-1.5 py-2.5 sm:py-3 items-center text-xs sm:text-sm font-medium">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/hy/about') &&
                    !currentPath.includes('/structure') &&
                    !currentPath.includes('/shareholders') &&
                    !currentPath.includes('/management') &&
                    !currentPath.includes('/partners') &&
                    !currentPath.includes('/awards') &&
                    !currentPath.includes('/csr') &&
                    !currentPath.includes('/group')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ընդհանուր')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/structure')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/structure')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Կառուցվածք')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/shareholders')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/shareholders')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Բաժնետերեր')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/management')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/management') ||
                    !currentPath.includes('/hy/about')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ղեկավարություն')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/partners')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/partners')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Գործընկերներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/awards')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/awards')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Մրցանակներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/csr')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/csr')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('CSR')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/group')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/group')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Էվոկա ֆինանսական խումբ')}
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* Հացի փշուրներ և բովանդակություն */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-10 sm:mb-16 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/about')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Մեր մասին')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/about/management')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Ղեկավարություն')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold break-words">
              {t('Խոսե Մարիա Մորենո դե Բարրեդա')}
            </span>
          </div>

          {/* Անհատական էջի բովանդակություն */}
          <div className="bg-white p-4 sm:p-6 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-10 min-w-0">
            {/* Ձախ կողմ՝ Նկար և հիմնական տվյալներ */}
            <div className="w-full md:w-1/3 flex flex-col items-center text-center space-y-3 sm:space-y-4 shrink-0 min-w-0">
              <div className="w-full max-w-[280px] sm:max-w-full aspect-square bg-gray-50 rounded-2xl overflow-hidden shadow-md relative">
                <img
                  src="https://www.evoca.am/images-cache/team_members/1/1675080847328/400x400.png"
                  alt={t('Խոսե Մարիա Մորենո դե Բարրեդա')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 w-full">
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 break-words">
                  {t('ԽՈՍԵ ՄԱՐԻԱ ՄՈՐԵՆՈ ԴԵ ԲԱՐՐԵԴԱ, LL.M., MBA, PhD')}
                </h1>
                <p className="text-purple-900 font-semibold text-xs sm:text-sm md:text-base mt-1 break-words">
                  {t(
                    'Խորհրդի անդամ, Ռիսկերի և համապատասխանության կոմիտեի նախագահ, Ռազմավարության կոմիտեի անդամ'
                  )}
                </p>
              </div>
            </div>

            {/* Աջ կողմ՝ Կրթություն և Կարիերա */}
            <div className="w-full md:w-2/3 space-y-6 sm:space-y-8 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed min-w-0">
              {/* Կրթություն */}
              <div className="space-y-3 sm:space-y-4 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-purple-900 uppercase tracking-wide break-words">
                  {t('Կրթություն')}
                </h3>
                <ul className="list-disc pl-4 sm:pl-5 space-y-2 sm:space-y-2.5 break-words">
                  <li>
                    <strong className="text-gray-900">{t('1987-1992թթ.')}</strong> -{' '}
                    {t(
                      'սովորել է Իսպանիայի UNIVERSIDAD SAN PABLO CEU համալսարանում (Եվրոպական իրավունքի և բիզնես վարչարարության դիպլոմ):'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('1987-1993թթ.')}</strong> -{' '}
                    {t(
                      'սովորել է UNIVERSIDAD COMPLUTENSE Իսպանիայում (Իրավագիտության բակալավրի աստիճան):'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('1995-1996թթ.')}</strong> -{' '}
                    {t(
                      'սովորել է Լոնդոնի համալսարանի KING’S COLLEGE-ում (Իրավագիտության մագիստրոսի աստիճան - Միջազգային բիզնեսի իրավունք):'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2001թ.')}</strong> -{' '}
                    {t(
                      'սովորել է Իսպանիայի IE BUSINESS SCHOOL-ում (Բիզնես վարչարարության մագիստրոսի աստիճան):'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2016-2022թթ.')}</strong> -{' '}
                    {t(
                      'սովորել է Իսպանիայի UNIVERSIDAD DE SALAMANCA-ում (ուսումնասիրության թեման՝ Թվային տեխնոլոգիաների միջոցով ֆինանսական միջոցների հասանելիությանապահովում - Դոկտորի աստիճան):'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2018թ.')}</strong> -{' '}
                    {t(
                      'ստացել է առանց գործադիր լիազորությունների ընկերության Խորհրդի անդամի հավաստագիր Միացյալ Թագավորությունում Տնօրենների Ինստիտուտի կողմից:'
                    )}
                  </li>
                </ul>
              </div>

              {/* Կարիերա */}
              <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-gray-100 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-purple-900 uppercase tracking-wide break-words">
                  {t('Կարիերա')}
                </h3>
                <ul className="list-disc pl-4 sm:pl-5 space-y-2 sm:space-y-2.5 break-words">
                  <li>
                    <strong className="text-gray-900">{t('1992-1993թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է Իսպանիայի CITI-ում՝ որպես իրավաբանական հարցերով խորհրդատու:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('1993-1994թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է ROYAL ARTILLERY CORPS-ում՝ Իսպանիայում՝ որպես աշխատակազմի ղեկավարի օգնական:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('1994-1997թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է BARCLAYS BANK-ում՝ Իսպանիայում՝ որպես մասնավոր բանկային ծառայությունների մասնագետ:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('1997-2000թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է PRICEWATERHOUSECOOPERS-ում (Իսպանիա, Միացյալ Թագավորություն, Նիդերլանդներ)՝ որպես ավագ խորհրդատու:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2000-2001թթ.')}</strong> -{' '}
                    {t('աշխատել է Իսպանիայի ACCENTURE-ում՝ որպես ավագ խորհրդատու:')}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2002-2004թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է EPAM-ում (Իսպանիա, Մեքսիկա) ռազմավարական հարցերով խորհրդատվության ոլորտում՝ որպես մենեջեր:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2004-2005 թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է BOOZ ALLEN HAMILTON-ում՝ որպես ավագ խորհրդատու (Sr. Associate) Իսպանիայում, Իռլանդիայում, Նիգերիայում, Քուվեյթում, Օմանում և Ֆինլանդիայում:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2006-2012թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է EY ԽՈՐՀՐԴԱՏՎԱԿԱՆ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐՈՒՄ (նախկինում՝ Greenwich Consulting) EMEA/LAC/ASIAPAC՝ որպես Հիմնադիր գործընկեր և գործադիր տնօրեն:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2012-2015թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է CREATIA CONSULTING-ում (EMEA/LAC/ASIA)՝ որպես ավագ գործընկեր և գործադիր տնօրեն:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2013-2014թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է Իսպանիայի MFO & Partners-ում՝ Միաձուլումներ և ձեռքբերումներ և մասնավոր սեփական կապիտալ ոլորտներում՝ որպես ավագ խորհրդատու:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2014թ.')}</strong> -{' '}
                    {t(
                      'աշխատում է ՄՖԿ-ում (Համաշխարհային բանկի խումբ)՝ Թվային ֆինանսական ծառայությունների ոլորտում՝ որպես Գլոբալ թվային ֆինանսների ավագ խորհրդատու:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2022-2024թթ.')}</strong> -{' '}
                    {t('հանդիսացել է Evocabank-ի Խորհրդի նախագահ:')}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2024թ.')}</strong> -{' '}
                    {t('հանդիսանում է Evocabank-ի Խորհրդի անդամ:')}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2024թ.')}</strong> -{' '}
                    {t('հանդիսացել է Evocabank-ի Աուդիտի կոմիտեի անդամ:')}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2025թ.')}</strong> -{' '}
                    {t(
                      'հանդիսանում է Evocabank-ի Ռիսկերի և համապատասխանության կոմիտեի Նախագահ, Ռազմավարության կոմիտեի անդամ:'
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}