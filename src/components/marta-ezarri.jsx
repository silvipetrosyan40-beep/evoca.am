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

export default function MartaEzarriPage() {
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
              {t('Մարտա Էզարրի')}
            </span>
          </div>

          {/* Անհատական էջի բովանդակություն */}
          <div className="bg-white p-4 sm:p-6 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-10 min-w-0">
            {/* Ձախ կողմ՝ Նկար և հիմնական տվյալներ */}
            <div className="w-full md:w-1/3 flex flex-col items-center text-center space-y-3 sm:space-y-4 shrink-0 min-w-0">
              <div className="w-full max-w-[280px] sm:max-w-full aspect-square bg-gray-50 rounded-2xl overflow-hidden shadow-md relative">
                <img
                  src="https://www.evoca.am/images-cache/team_members/1/17544805530896/400x400.png"
                  alt={t('Մարտա Էզարրի')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 w-full">
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 break-words">
                  {t('ՄԱՐՏԱ ԷԶԱՐՐԻ')}
                </h1>
                <p className="text-purple-900 font-semibold text-xs sm:text-sm md:text-base mt-1 break-words">
                  {t('Խորհրդի անդամ, Աուդիտի կոմիտեի անդամ, Ռազմավարության կոմիտեի անդամ')}
                </p>
              </div>
            </div>

            {/* Աջ կողմ՝ Կրթություն, Կարիերա և այլ փորձ */}
            <div className="w-full md:w-2/3 space-y-6 sm:space-y-8 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed min-w-0">
              {/* Կրթություն */}
              <div className="space-y-3 sm:space-y-4 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-purple-900 uppercase tracking-wide break-words">
                  {t('Կրթություն')}
                </h3>
                <ul className="list-disc pl-4 sm:pl-5 space-y-2 sm:space-y-2.5 break-words">
                  <li>
                    <strong className="text-gray-900">{t('2003թ.')}</strong> -{' '}
                    {t('ավարտել է ESSEC Փարիզի բիզնես դպրոցը:')}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2001 - 2005թթ.')}</strong> -{' '}
                    {t(
                      'սովորել է Northeastern University և ICADE (E4)-ում՝ Միջազգային բիզնեսի կառավարում երկաստիճան ծրագրի շրջանակներում՝ ստանալով մասնագիտացում Միջազգային բիզնես, ֆինանսներ և շուկայավարում ոլորտում:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2019թ.')}</strong> -{' '}
                    {t(
                      'մասնակցել է IE university-ի՝ Հարբերության էքսպոնենցիալ աճ 1-շաբաթյա դասընթացին:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2020թ.')}</strong> -{' '}
                    {t('մասնակցել է ISDI Dibex: Թվային բիզնես ղեկավարների համար ծրագրին:')}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2023թ.')}</strong> -{' '}
                    {t(
                      'ավարտել է Singularity University կրթական ծրագիրը՝ նախատեսված ղեկավարների համար: Ներկայումս նույն համալսարանում հանդիսանում է հյուր-խոսնակ միջազգային գագաթաժողովների համար:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2026թ.')}</strong> -{' '}
                    {t(
                      'Fundación Rafael del Pino հիմնադրամի կրթաթոշակառուի կարգավիճակով մասնակցել է MIT-ի «Frontiers of Innovation» ծրագրին (Բոստոն):'
                    )}
                  </li>
                </ul>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 break-words">
                  {t(
                    'Ունի հավաստագրեր ֆինանսական ոլորտում՝ series 7 և series 63 հավաստագրեր, Հարվարդի համալսարանի Բանակցելու հմտություններ դասընթաց, Բլումբերգի դասընթաց NYC ընկերության գլխամասային գրասենյակում, պորտֆելի կառավարում IEB, Մադրիդ համալսարանում, Հարկեր և իրավաբանական նորություններ Իսպանիայում՝ Deloitte and Garrigues, տարբեր բանկային դասընթացներ Լոնդոնում, Նյու Յորքում և Ժնևում՝ J.P.Morgan-ի գրասենյակներում:'
                  )}
                </p>
              </div>

              {/* Կարիերա */}
              <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-gray-100 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-purple-900 uppercase tracking-wide break-words">
                  {t('Կարիերա')}
                </h3>
                <ul className="list-disc pl-4 sm:pl-5 space-y-2 sm:space-y-2.5 break-words">
                  <li>
                    <strong className="text-gray-900">{t('2005 - 2008թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է UBS Bank S.A.-ում՝ որպես Հարստության կառավարման վերլուծաբան:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2008 - 2012թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է J.P.MORGAN International Bank Ltd. Sucursal en Espana-ում՝ որպես Ասոցացված անհատական բանկիր:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2012 - 2015թթ.')}</strong> -{' '}
                    {t(
                      'զբաղեցրել է J.P.MORGAN International Bank Ltd. Sucursal en Espana-ի Փոխնախագահ-անհատական բանկիրի պաշտոնը:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2015 - 2019թթ.')}</strong> -{' '}
                    {t(
                      'զբաղեցրել է J.P.MORGAN International Bank Ltd. Sucursal en Espana-ի Գործադիր տնօրեն-անհատական բանկիրի պաշտոնը:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2019 - 2020թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է LOMBARD ODIER GROUP -ում՝ որպես Ավագ փոխնախագահ - անհատական բանկիր:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2020 - 2023թթ.')}</strong> -{' '}
                    {t(
                      'աշխատել է N26 BANK GmbH, Sucursal en Espana-ում՝ որպես Իսպանիայի և Պորտուգալիայի հարցերով գլխավոր մենեջեր:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2023 - 2024թթ.')}</strong> -{' '}
                    {t(
                      'զբաղեցրել է WESTERN UNION միջազգային բանկի՝ Եվրոպայում թվային բանկինգի ստորաբաժանման ղեկավարի և Western Union միջազգային բանկի գործադիր տնօրենի տեղակալի պաշտոնները:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2024թ.')}</strong> -{' '}
                    {t('հանդիսանում է MUSE MOVEMENT SL-ի հիմնադիր:')}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2024թ.')}</strong> -{' '}
                    {t(
                      'հանդես է գալիս որպես տեխնոլոգիաների ռազմավարագետ և հիմնական զեկուցող նորարարությանը նվիրված միջազգային ֆորումներում, այդ թվում՝ The Future is Now (Մադրիդ), TedxIE (Մադրիդ), Inmerge24 (Բաքու), Digitalización Superintendencia de Bancos (Դոմինիկյան Հանրապետություն) և Հայաստանի Բանկերի Միության (Վիեննա) միջոցառումներում:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2025թ.')}</strong> -{' '}
                    {t(
                      'հիմնադրել է KIRI SL-ը և զբաղեցնում է գլխավոր գործադիր տնօրենի (CEO) պաշտոնը: KIRI-ն անչափահասների համար նախատեսված ներդրումային հաշիվ է, որի նպատակն է նպաստել Իսպանիայի երեխաների երկարաժամկետ ֆինանսական կրթությանը: Ծրագիրն իրականացվում է որպես My Investor թվային բանկի ֆինանսական գործակալ:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2025թ.')}</strong> -{' '}
                    {t(
                      'KPMG Startup Connect նախաձեռնության արտաքին խորհրդատու և համաձղեկավար՝ ղեկավարելով Իսպանիայի թվային էկոհամակարգում բիզնետի զարգացման ուղղությունը:'
                    )}
                  </li>
                  <li>
                    <strong className="text-gray-900">{t('2025թ.')}</strong> -{' '}
                    {t(
                      'հանդիսանում է Էվոկաբանկի Խորհրդի անդամ, Աուդիտի կոմիտեի անդամ, Ռազմավարության կոմիտեի անդամ:'
                    )}
                  </li>
                </ul>
              </div>

              {/* ԽՈՐՀՐԴԻ ԱՆԴԱՄԻ ԱՇԽԱՏԱՆՔԻ ՓՈՐՁ */}
              <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-gray-100 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-purple-900 uppercase tracking-wide break-words">
                  {t('ԽՈՐՀՐԴԻ ԱՆԴԱՄԻ ԱՇԽԱՏԱՆՔԻ ՓՈՐՁ')}
                </h3>
                <p className="text-gray-700 leading-relaxed break-words">
                  {t(
                    'Ունի Խորհրդի անդամի լայն փորձ հանդիսանալով IDEADED (Deep Tech) ընկերության խորհրդի անդամ, Quiero Trabajo հիմնադրամի խորհրդակցական խորհրդի նախագահ, Crescenta-ի խորհրդակցական խորհրդի անդամ, Calafia Iberia-ի հիմնադիր անդամ (հրեշտակ ներդրող և ներդրումային ակումբի մեդիայի և հանրային կապերի գործառնական ղեկավար), Եվրոպական հանձնաժողովի Horizon Europe ծրագրի նորարարության փորձագետի կարգավիճակով ԵՄ Կանանց նորարարների մրցանակի ժյուրիի անդամ (2024-2025թթ.), FEDEPE-ի (Իսպանիայի կին տնօրենների, ղեկավարների, մասնագետների և ձեռնարկատերերի ֆեդերացիա) խորհրդի նախկին անդամ, ինչպես նաև PwC-ի «Women to Watch» ծրագրի 7-րդ թողարկման մասնակից:'
                  )}
                </p>
              </div>

              {/* ԴԱՍԱՎԱՆԴՄԱՆ ՓՈՐՁ */}
              <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-gray-100 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-purple-900 uppercase tracking-wide break-words">
                  {t('ԴԱՍԱՎԱՆԴՄԱՆ ՓՈՐՁ')}
                </h3>
                <p className="text-gray-700 leading-relaxed break-words">
                  {t(
                    'Ունի դասավանդման լայն փորձ որպես Fintech-ի, թվային բանկինգի և ֆինանսների ոլորտում դիսցիպլինայի թեմաներով դասախոս: Դասավանդում է որպես ասոցացված պրոֆեսոր ISDI-ում, IE-ում, ESADE-ում, ICADE-ում և Advantere-ում, ինչպես նաև ունեցել է առանձին համագործակցություններ NYU-ի հետ:'
                  )}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}