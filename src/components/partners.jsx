import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';
import { Home, Globe, ChevronDown, MapPin, HelpCircle, Search, Menu } from 'lucide-react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/navigation';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export default function GeneralInformationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [currentSlide, setCurrentSlide] = useState(1);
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

  // Սլայդ 1-ի լոգոներ և նկարների հղումներ
  const slide1Partners = [
    {
      name: 'Chip Store',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/17104032198171/348x150.png',
    },
    {
      name: t('Ֆաբ Լաբ Հայաստան'),
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/17077436606929/348x150.png',
    },
    {
      name: 'IMR',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/17107493820339/348x150.png',
    },
    {
      name: 'Dignisi',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/17072192942611/348x150.png',
    },
    {
      name: 'Center Hand Icon',
      type: 'badge',
      image: 'https://www.evoca.am/images-cache/partners/1/17072192635138/348x150.png',
    },
    {
      name: 'Wizzy',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/17072192435541/348x150.png',
    },
    {
      name: 'KamoBlog',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/16104577054001/348x150.png',
    },
    {
      name: 'Dalma Garden Mall',
      type: 'logo',
      image:
        'https://www.evoca.am/images-cache/partners/1/16104577054001/348x150_grayscale.png',
    },
    {
      name: t('Նոր Տուն'),
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/16104583322099/348x150.png',
    },
  ];

  // Սլայդ 2-ի լոգոներ և նկարների հղումներ
  const slide2Partners = [
    {
      name: 'Factory',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/17689930369925/348x150.png',
    },
    {
      name: 'Indigo',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/16104594273635/348x150.png',
    },
    {
      name: 'Futuris Home',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/1610459808737/348x150.png',
    },
    {
      name: 'Center Hand Icon',
      type: 'badge',
      image: 'https://www.evoca.am/images-cache/partners/1/16104599802947/348x150.png',
    },
    {
      name: 'Adelie & the Stone',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/16104603665095/348x150.png',
    },
    {
      name: 'Earlyone',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/16104604109064/348x150.png',
    },
    {
      name: 'Easypay',
      type: 'logo',
      image: 'https://www.evoca.am/images-cache/partners/1/16104604382658/348x150.png',
    },
  ];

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
                    currentPath.includes('/management')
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
                    currentPath.includes('/partners') ||
                    !currentPath.includes('/hy/about')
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
              onClick={() => handleNavigation('/hy/about/evoca')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Evoca-ի մասին')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold break-words">
              {t('Գործընկերներ')}
            </span>
          </div>

          {/* Գործընկերների բաժին */}
          <section className="py-4 sm:py-6 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5 sm:mb-8 break-words">
              {t('Գործընկերներ')}
            </h2>

            {/* Ցանցային աղյուսակ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border border-purple-200 bg-white rounded-2xl overflow-hidden min-w-0">
              {currentSlide === 1
                ? slide1Partners.map((partner, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center p-5 sm:p-8 border border-purple-100 h-28 sm:h-36 md:h-44 hover:shadow-sm transition-all bg-white min-w-0"
                    >
                      {partner.type === 'badge' ? (
                        <div className="relative flex items-center justify-center">
                          <img
                            src={partner.image}
                            alt={partner.name}
                            className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-full"
                          />
                        </div>
                      ) : (
                        <img
                          src={partner.image}
                          alt={partner.name}
                          className="max-h-12 sm:max-h-16 max-w-[80%] object-contain"
                        />
                      )}
                    </div>
                  ))
                : slide2Partners.map((partner, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-center p-5 sm:p-8 border border-purple-100 h-28 sm:h-36 md:h-44 hover:shadow-sm transition-all bg-white min-w-0 ${
                        partner.name === 'Earlyone' ? 'md:row-span-2 md:h-full' : ''
                      }`}
                    >
                      {partner.type === 'badge' ? (
                        <div className="relative flex items-center justify-center">
                          <img
                            src={partner.image}
                            alt={partner.name}
                            className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-full"
                          />
                        </div>
                      ) : (
                        <img
                          src={partner.image}
                          alt={partner.name}
                          className="max-h-12 sm:max-h-16 max-w-[80%] object-contain"
                        />
                      )}
                    </div>
                  ))}
            </div>

            {/* Նավիգացիա (Սլայդների կոճակներ) */}
            <div className="flex items-center gap-4 sm:gap-6 mt-5 sm:mt-6">
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev === 1 ? 2 : 1))}
                aria-label={t('Նախորդ էջ')}
                className="text-gray-400 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none shrink-0"
              >
                <FiArrowLeft size={20} />
              </button>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentSlide(1)}
                  className={`w-7 h-7 rounded-full font-medium text-xs sm:text-sm flex items-center justify-center transition-all cursor-pointer border-none shrink-0 ${
                    currentSlide === 1
                      ? 'bg-purple-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100 bg-transparent'
                  }`}
                >
                  1
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentSlide(2)}
                  className={`w-7 h-7 rounded-full font-medium text-xs sm:text-sm flex items-center justify-center transition-all cursor-pointer border-none shrink-0 ${
                    currentSlide === 2
                      ? 'bg-purple-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100 bg-transparent'
                  }`}
                >
                  2
                </button>
              </div>

              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev === 1 ? 2 : 1))}
                aria-label={t('Հաջորդ էջ')}
                className="text-gray-400 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none shrink-0"
              >
                <FiArrowRight size={20} />
              </button>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}