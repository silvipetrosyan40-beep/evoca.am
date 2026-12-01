import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/pagination';
import { Home, Globe, Search, Menu, X, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

export default function GuaranteePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const currentLang = ['hy', 'en', 'ru'].includes(i18n.language) ? i18n.language : 'hy';

  useEffect(() => {
    const savedLang = localStorage.getItem('lang');
    if (savedLang && ['hy', 'en', 'ru'].includes(savedLang) && i18n.language !== savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
    setIsLangOpen(false);
  };

  const toggleAccordion = (key) => {
    setOpenIndex((prev) => (prev === key ? null : key));
  };

  const handleNavigation = (path) => {
    setIsMobileMenuOpen(false);
    setIsOnlineAppsOpen(false);
    setIsContactOpen(false);
    setIsLangOpen(false);
    navigate(path);
  };

  const isActive = (slug) => location.pathname.includes(slug);

  const languages = [
    { code: 'hy', label: 'Հայերեն' },
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
  ];

  const intlGuaranteeRows = [
    {
      num: '1.',
      label: 'Արժույթ',
      value: 'ԱՄՆ դոլար, Եվրո, ՌԴ ռուբլի կամ Բանկի համար ընունելի այլ արտարժույթ',
    },
    {
      num: '2.',
      label: 'Գումարային սահմանաչափ',
      value: 'Պայմանագրային',
    },
    {
      num: '3.',
      label: 'Ժամկետներ',
      value: 'Պայմանագրային',
    },
    {
      num: '4.',
      label: 'Երաշխիքի թողարկում և/կամ հաստատում (տարեկան)',
      value: 'Պայմանագրային',
    },
    {
      num: '5.',
      label: 'Երաշխիքի պայմանների փոփոխություն (այդ թվում՝ երկարաձգում)',
      value: '0.15%, նվազ. 50,000 ՀՀ դրամ',
    },
    {
      num: '6.',
      label: 'Երաշխիքի ծանուցում',
      value: '0.15%, նվազ. 50,000 ՀՀ դրամ',
    },
    {
      num: '7.',
      label: 'Բանկի կողմից թողարկված և/կամ հաստատված երաշխիքով վճարում',
      value: '0.5%, նվազ. 50,000 ՀՀ դրամ',
    },
    {
      num: '8.',
      label: 'Երաշխիքի հետ կանչում',
      value: '50,000 ՀՀ դրամ',
    },
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen font-sans flex flex-col justify-between overflow-x-hidden">
      <div>
        {/* ՀԵԴԵՐ (HEADER) */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
          {/* Վերևի բար (Desktop / Tablet) */}
          <div className="hidden md:block border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-11 gap-3 text-[11px] lg:text-xs">
                <nav className="flex items-center gap-3 lg:gap-5 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/loans')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/loans')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Անհատ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/business')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Բիզնես')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/instant-payments')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Ակնթարթային վճարումներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/about')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/about')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Մեր մասին')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/all-news')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/news')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Նորություններ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/blog')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/blog')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Բլոգ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/career')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/career')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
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
                      className="flex items-center gap-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap shrink-0"
                    >
                      <span>{t('Առցանց հայտեր')}</span>
                      <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOnlineAppsOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOnlineAppsOpen && (
                      <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                        <button
                          type="button"
                          onClick={() => handleNavigation('/online-apps/sme-lending')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          {t('ՓՄՁ վարկավորում')}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/cards/visa-infinite')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          Visa Infinite
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/cards/mastercard-gold')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          MasterCard Gold
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/cards/visa-gold')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          Visa Gold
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
                      className="flex items-center gap-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap shrink-0"
                    >
                      <span>{t('Հետադարձ կապ')}</span>
                      <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isContactOpen && (
                      <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-50 space-y-2 text-sm">
                        <a href="tel:+37410605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          +374 10 605555
                        </a>
                        <a href="tel:+37498205555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          +374 98 205555
                        </a>
                        <a href="tel:+37499605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          +374 99 605555
                        </a>
                        <a href="tel:8444" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          8444
                        </a>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/callback-order')}
                          className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer"
                        >
                          {t('Պատվիրել զանգ')}
                        </button>
                      </div>
                    )}
                  </div>
                </nav>

                <div className="flex items-center gap-3 lg:gap-4 text-gray-700 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/branches')}
                    aria-label={t('Մասնաճյուղեր')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/help')}
                    aria-label={t('Օգնություն')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>

                  {/* ԳԼՈԲՈՒՍ ԼԵԶՎԻ ԸՆՏՐՈՒԹՅԱՄԲ */}
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsLangOpen(!isLangOpen);
                        setIsOnlineAppsOpen(false);
                        setIsContactOpen(false);
                      }}
                      aria-label={t('Լեզու')}
                      className="flex items-center gap-1 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 p-1"
                    >
                      <Globe className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-semibold uppercase">{currentLang}</span>
                    </button>

                    {isLangOpen && (
                      <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => changeLanguage(lang.code)}
                            className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between transition-colors bg-transparent border-none cursor-pointer ${
                              currentLang === lang.code
                                ? 'bg-purple-50 text-purple-700 font-bold'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <span>{lang.label}</span>
                            {currentLang === lang.code && <span className="w-2 h-2 rounded-full bg-purple-700"></span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNavigation('/search')}
                    aria-label={t('Որոնել')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/menu')}
                    aria-label={t('Գլխավոր մենյու')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Հիմնական նավիգացիոն բար */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 md:h-20">
              <div className="flex items-center space-x-6 lg:space-x-10 xl:space-x-12">
                <div onClick={() => handleNavigation('/')} className="flex items-center cursor-pointer">
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-700">evoca</span>
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
                </div>

                <nav className="hidden md:flex space-x-4 lg:space-x-6 xl:space-x-8 text-xs lg:text-sm">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t('Վարկեր')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/leasing-evoca')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t('լիզինգ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-account-opening-and-services')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t('Հաշիվներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-classical-deposit')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t('Ավանդներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-investment-services')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t('Արժեթղթերի շուկա')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/guarantee')}
                    className="text-purple-700 font-bold border-b-2 border-purple-700 pb-1 transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap"
                  >
                    {t('Առևտրի ֆինանսավորում')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/v-pos-terminal')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t('Դիջիթալ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t('Այլ')}
                  </button>
                </nav>
              </div>

              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="relative md:hidden">
                  <button
                    type="button"
                    onClick={() => setIsLangOpen(!isLangOpen)}
                    aria-label={t('Լեզու')}
                    className="p-2 text-gray-700 hover:text-purple-700 flex items-center space-x-1 bg-transparent border-none cursor-pointer"
                  >
                    <Globe className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase">{currentLang}</span>
                  </button>

                  {isLangOpen && (
                    <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => changeLanguage(lang.code)}
                          className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between transition-colors bg-transparent border-none cursor-pointer ${
                            currentLang === lang.code
                              ? 'bg-purple-50 text-purple-700 font-bold'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{lang.label}</span>
                          {currentLang === lang.code && <span className="w-2 h-2 rounded-full bg-purple-700"></span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigation('/evoca-online')}
                  className="bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-medium px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none"
                >
                  EvocaONLINE
                </button>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label="Menu"
                  className="md:hidden p-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Drawer */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-4 pb-6 space-y-4 shadow-lg">
              <div className="flex space-x-2 pb-3 border-b border-gray-100">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer ${
                    isActive('/loans') ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {t('Անհատ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer ${
                    isActive('/business') ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {t('Բիզնես')}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <button type="button" onClick={() => handleNavigation('/hy/business')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Վարկեր')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/leasing-evoca')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('լիզինգ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/business-account-opening-and-services')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Հաշիվներ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/business-classical-deposit')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Ավանդներ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/business-investment-services')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Արժեթղթերի շուկա')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/guarantee')} className="text-left py-2 px-3 rounded-lg bg-purple-50 text-purple-700 font-bold border-none">{t('Առևտրի ֆինանսավորում')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/v-pos-terminal')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Դիջիթալ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Այլ')}</button>
              </div>
            </div>
          )}
        </header>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-6 sm:space-x-8 h-12 items-center text-xs sm:text-sm font-medium overflow-x-auto">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/guarantee')}
                className="text-white font-semibold hover:text-purple-200 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
              >
                {t('Երաշխիք')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/factoring-finance')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
              >
                {t('Ֆակտորինգային ֆինանսավորում')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/letter-of-credit')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
              >
                {t('Ակրեդիտիվ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/documentary-collection')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
              >
                {t('Ինկասո')}
              </button>
            </nav>
          </div>
        </div>

        {/* BREADCRUMBS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 my-5 lg:ml-7">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0"
            >
              <Home className="w-4 h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/business')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Բիզնես')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/guarantee')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Առևտրի ֆինանսավորում')}
            </button>
            <span>›</span>
            <span className="text-gray-800 font-medium">{t('Երաշխիք')}</span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mb-16 relative">
          {/* Սոցիալական կոճակներ ձախ կողմում՝ SVG-ներով */}
          <div className="hidden lg:flex flex-col items-center justify-center bg-gray-100/80 rounded-lg p-2 space-y-3 absolute left-[-60px] top-28 shadow-xs">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          <div className="max-w-5xl mx-auto space-y-8 pl-0 lg:pl-12">
            <div className="space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base">
              {/* Վերնագիր */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                {t('Երաշխիք')}
              </h1>

              {/* Նկարագրություն */}
              <div className="space-y-4">
                <p>
                  {t('Բանկային երաշխիքը անկախ, անվերապահ և գրավոր պարտավորություն է, որը բանկը ստանձնում է իր հաճախորդի (Applicant) հանձնարարությամբ հօգուտ երրորդ կողմի (Beneficiary)` վճարելու երաշխիքով սահմանված գումարը ներկայացված պահանջի դիմաց, եթե պահանջը համապատասխանում է երաշխիքի պայմաններին:')}
                </p>
                <p>
                  {t('Բանկային երաշխիքները, որպես կանոն, կարգավորվում են ')}{' '}
                  <a href="#icc" className="text-purple-700 underline font-medium hover:text-purple-900">
                    {t('Միջազգային առևտրի պալատի (ICC) կողմից ընդունված URDG 758 կանոններով')}
                  </a>
                  {t('՝ եթե երաշխիքում այլ բան նախատեսված չէ:')}
                </p>
              </div>

              {/* Հիմնական տեսակները */}
              <div className="space-y-6">
                <h3 className="text-lg sm:text-xl font-bold text-purple-800">
                  {t('Բանկային երաշխիքների հիմնական տեսակները')}
                </h3>

                <div className="space-y-6">
                  {/* 1. Կանխավճարային երաշխիք */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-700 inline-block"></span>
                      {t('Կանխավճարային երաշխիք')}
                    </h4>
                    <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 sm:p-5 text-sm sm:text-base space-y-2 text-gray-600 shadow-xs">
                      <p className="italic font-medium text-gray-500">(Advance Payment Guarantee)</p>
                      <p>
                        {t('Տրվում է այն դեպքերում, երբ գնորդը (Buyer) մատակարարին (Seller) տրամադրում է կանխավճար մինչև ապրանքի մատակարարումը կամ ծառայության մատուցումը:')}
                      </p>
                      <p>
                        {t('Երաշխիքը ապահովում է կանխավճարի վերադարձը բենեֆիցիարին, եթե դիմողը չի կատարում հիմնական պայմանագրով նախատեսված իր պարտավորությունները:')}
                      </p>
                    </div>
                  </div>

                  {/* 2. Պարտավորությունների կատարման երաշխիք */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-700 inline-block"></span>
                      {t('Պարտավորությունների կատարման երաշխիք')}
                    </h4>
                    <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 sm:p-5 text-sm sm:text-base space-y-2 text-gray-600 shadow-xs">
                      <p className="italic font-medium text-gray-500">(Performance Guarantee / Performance Bond)</p>
                      <p>
                        {t('Տրվում է պայմանագրով նախատեսված պարտավորությունների պատշաճ կատարումն ապահովելու նպատակով:')}
                      </p>
                      <p>
                        {t('Բանկը պարտավորվում է վճարել բենեֆիցիարին երաշխիքով սահմանված գումարը՝ պայմանագրային պարտավորությունների չկատարման կամ ոչ պատշաճ կատարման դեպքում:')}
                      </p>
                    </div>
                  </div>

                  {/* 3. Մրցույթային երաշխիք */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-700 inline-block"></span>
                      {t('Մրցույթային երաշխիք')}
                    </h4>
                    <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 sm:p-5 text-sm sm:text-base space-y-2 text-gray-600 shadow-xs">
                      <p className="italic font-medium text-gray-500">(Tender / Bid Guarantee)</p>
                      <p>
                        {t('Տրվում է մրցույթներին կամ տենդերներին մասնակցելու, ինչպես նաև պայմանագրի, որակավորման, կանխավճարի ապահովման նպատակներով:')}
                      </p>
                    </div>
                  </div>

                  {/* 4. Վճարման երաշխիք */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-700 inline-block"></span>
                      {t('Վճարման երաշխիք')}
                    </h4>
                    <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 sm:p-5 text-sm sm:text-base space-y-2 text-gray-600 shadow-xs">
                      <p className="italic font-medium text-gray-500">(Payment Guarantee)</p>
                      <p>
                        {t('Կիրառվում է բաց հաշվով վճարման (open account) առևտրային գործարքներում:')}
                      </p>
                      <p>
                        {t('Երաշխիքը ապահովում է բենեֆիցիարի վճարումը այն դեպքում, երբ դիմողը չի կատարում պայմանագրով սահմանված վճարային պարտավորությունները:')}
                      </p>
                    </div>
                  </div>

                  {/* 5. Մաքսային երաշխիք */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-700 inline-block"></span>
                      {t('Մաքսային երաշխիք')}
                    </h4>
                    <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 sm:p-5 text-sm sm:text-base space-y-2 text-gray-600 shadow-xs">
                      <p className="italic font-medium text-gray-500">(Customs Guarantee)</p>
                      <p>
                        {t('Տրվում է մաքսային մարմինների օգտին և ապահովում է մաքսային տուրքերի, հարկերի և այլ վճարների կատարումը՝ մաքսային օրենսդրությամբ նախատեսված դեպքերում:')}
                      </p>
                      <p>
                        {t('Մաքսային երաշխիքները կարող են կարգավորվել ինչպես ազգային օրենսդրությամբ, այնպես էլ համապատասխան միջազգային կանոններով:')}
                      </p>
                    </div>
                  </div>

                  {/* 6. Պահուստային ակրեդիտիվ */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-700 inline-block"></span>
                      {t('Պահուստային ակրեդիտիվ')}
                    </h4>
                    <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 sm:p-5 text-sm sm:text-base space-y-2 text-gray-600 shadow-xs">
                      <p className="italic font-medium text-gray-500">(Standby Letter of Credit - SBLC)</p>
                      <p>
                        {t('Պահուստային ակրեդիտիվը անկախ վճարային գործիք է, որը իր տնտեսական էությամբ համարժեք է բանկային երաշխիքին:')}
                      </p>
                      <p>
                        {t('Այն սովորաբար կարգավորվում է ')}{' '}
                        <a href="#isp98" className="text-purple-700 underline font-medium hover:text-purple-900">
                          ICC ISP98
                        </a>{' '}
                        {t('կամ')}{' '}
                        <a href="#ucp600" className="text-purple-700 underline font-medium hover:text-purple-900">
                          UCP 600
                        </a>{' '}
                        {t('կանոններով և կիրառվում է այն դեպքում, երբ բանկային երաշխիքի թողարկումը իրավական կամ գործառնական տեսանկյունից սահմանափակ է:')}
                      </p>
                      <p>
                        {t('SBLC-ի հիման վրա վճարումը կատարվում է միայն բենեֆիցիարի կողմից պայմաններին համապատասխան պահանջ ներկայացնելու դեպքում:')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Առավելությունները */}
              <div className="space-y-4 pt-4">
                <h3 className="text-lg sm:text-xl font-bold text-purple-800">
                  {t('Բանկային երաշխիքների առավելությունները')}
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-purple-700 inline-block mt-2 shrink-0"></span>
                    <span>{t('Նվազեցնում են առևտրային և ֆինանսական ռիսկերը,')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-purple-700 inline-block mt-2 shrink-0"></span>
                    <span>{t('ապահովում են գործարքների վստահելի իրականացումը,')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-purple-700 inline-block mt-2 shrink-0"></span>
                    <span>{t('հնարավորություն են տալիս կիրառել հետաձգված վճարման պայմաններ,')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-purple-700 inline-block mt-2 shrink-0"></span>
                    <span>{t('նպաստում են գործընկերների միջև երկարաժամկետ և վստահելի համագործակցությանը,')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-purple-700 inline-block mt-2 shrink-0"></span>
                    <span>{t('հանդիսանում են վարկային միջոցներին համեմատ ավելի ճկուն և ծախսաարդյունավետ գործիք:')}</span>
                  </li>
                </ul>
              </div>

              {/* Պայմանների հղում */}
              <div className="pt-2">
                <a href="#guarantee-terms" className="text-purple-700 underline font-bold hover:text-purple-900 transition-colors">
                  {t('Բանկային երաշխիքի պայմաններ')}
                </a>
              </div>

              {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Ակորդեոններ) */}
              <div className="space-y-4 pt-6">
                <h3 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight uppercase">
                  {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
                </h3>

                <div className="space-y-3">
                  {/* 1. Միջազգային Բանկային Երաշխիքներ */}
                  <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                    <button
                      type="button"
                      onClick={() => toggleAccordion('intl-guarantees')}
                      className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group"
                    >
                      <span className="font-semibold text-purple-800 text-sm sm:text-lg group-hover:text-purple-900 transition-colors">
                        {t('Միջազգային Բանկային Երաշխիքներ')}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-purple-700 shrink-0 ml-2 transition-transform duration-300 ${
                          openIndex === 'intl-guarantees' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openIndex === 'intl-guarantees' && (
                      <div className="px-4 sm:px-5 pb-6 pt-2 text-xs sm:text-base border-t border-gray-100 text-gray-700 leading-relaxed overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[480px]">
                          <tbody>
                            {intlGuaranteeRows.map((row) => (
                              <tr key={row.num} className="border-b last:border-b-0 border-gray-100 hover:bg-gray-50/50">
                                <td className="py-3 px-3 sm:px-4 font-medium text-gray-500 w-10 text-center">{row.num}</td>
                                <td className="py-3 px-3 sm:px-4 font-medium text-gray-800 w-2/5">{t(row.label)}</td>
                                <td className="py-3 px-3 sm:px-4 text-gray-600">{t(row.value)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                 

  {/* 2. Տեղական Բանկային Երաշխիքներ */}
<div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
  <button
    type="button"
    onClick={() => toggleAccordion('local-guarantees')}
    className="w-full flex items-center justify-between p-5 text-left bg-transparent border-none cursor-pointer group"
  >
    <span className="font-semibold text-purple-800 text-base sm:text-lg group-hover:text-purple-900 transition-colors">
      {t('Տեղական Բանկային Երաշխիքներ')}
    </span>
    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 ${openIndex === 'local-guarantees' ? 'rotate-180' : ''}`} />
  </button>
  {openIndex === 'local-guarantees' && (
    <div className="px-5 pb-6 pt-2 text-base border-t border-gray-100 text-gray-700 leading-relaxed overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <tbody>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 w-12 text-center">1.</td>
            <td className="py-3 px-4 font-medium text-gray-800 w-1/3">{t('Արժույթ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('ՀՀ դրամ կամ արտարժույթ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">2.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Գումարային սահմանաչափ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('Պայմանագրային')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">3.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Ժամկետներ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('Մինչև 60 ամիս մարման ժամկետով')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">4.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Գանձվող վճարներ')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('Իրավաբանական անձանց և անհատ ձեռնարկատերերին տրամադրված երաշխիքների դեպքում, եթե գանձման ենթակա տոկոսագումարը տրամադրվող երաշխիքի գործողության փաստացի կամ ամբողջ ժամանակահատվածի համար չի գերազանցում 20,000 ՀՀ դրամը, ապա Պրինցիպալից գանձվում է միանվագ վճար 20,000 ՀՀ դրամ գումարի չափով:')}
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">5.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Փոփոխություն')}</td>
            <td className="py-3 px-4 text-gray-600">{t('15 000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">6.</td>
            <td className="py-3 px-4 font-medium text-gray-800">
              {t('Տարեկան տոկոսադրույք՝ դրամական ապահովվածության դեպքում')}
            </td>
            <td className="py-3 px-4 text-gray-600">1-3%</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">7.</td>
            <td className="py-3 px-4 font-medium text-gray-800">
              {t('Տարեկան տոկոսադրույք՝ Այլ ապահովվածության դեպքում')}
            </td>
            <td className="py-3 px-4 text-gray-600">2-6%</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">8.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Չեղյալ համարում')}</td>
            <td className="py-3 px-4 text-gray-600">{t('25 000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">9.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վճարում պահանջի դիմաց')}</td>
            <td className="py-3 px-4 text-gray-600">{t('0.5%, նվազ. 50,000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">10.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վարկ դառնալու դեպքում')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('Ոչ ավել քան ՀՀ կենտրոնական բանկի սահմանված բանկային տոկոսի հաշվարկային տոկոսադրույքի կրկնապատիկ')}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )}
</div>

{/* 3. Առաջնակարգ ապահովվածությամբ առանց վարկունակության գնահատման Բանկային երաշխիքներ */}
<div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
  <button
    type="button"
    onClick={() => toggleAccordion('prime-collateral-guarantees')}
    className="w-full flex items-center justify-between p-5 text-left bg-transparent border-none cursor-pointer group"
  >
    <span className="font-semibold text-purple-800 text-base sm:text-lg group-hover:text-purple-900 transition-colors">
      {t('Առաջնակարգ ապահովվածությամբ առանց վարկունակության գնահատման Բանկային երաշխիքներ')}
    </span>
    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 ${openIndex === 'prime-collateral-guarantees' ? 'rotate-180' : ''}`} />
  </button>
  {openIndex === 'prime-collateral-guarantees' && (
    <div className="px-5 pb-6 pt-2 text-base border-t border-gray-100 text-gray-700 leading-relaxed overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <tbody>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 w-12 text-center">1.</td>
            <td className="py-3 px-4 font-medium text-gray-800 w-1/3">{t('Արժույթ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('ՀՀ դրամ կամ արտարժույթ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">2.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Գումարային սահմանաչափ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('Պայմանագրային')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">3.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Ժամկետներ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('Մինչև 60 ամիս մարման ժամկետով')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">4.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Ապահովվածություն')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('Դրամական միջոցների (ավանդային հաշվի կամ ընթացիկ հաշվի մնացորդ) մնացորդ, ինչպես նաև Բանկի կողմից թողարկված պարտատոմսեր, պետական պարտատոմսեր')}
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">5.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Գանձվող վճարներ')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('Իրավաբանական անձանց և անհատ ձեռնարկատերերին տրամադրված երաշխիքների դեպքում, եթե գանձման ենթակա տոկոսագումարը տրամադրվող երաշխիքի գործողության փաստացի կամ ամբողջ ժամանակահատվածի համար չի գերազանցում 20,000 ՀՀ դրամը, ապա Պրինցիպալից գանձվում է միանվագ վճար 20,000 ՀՀ դրամ գումարի չափով:')}
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">6.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Փոփոխություն')}</td>
            <td className="py-3 px-4 text-gray-600">{t('15 000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">7.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Տարեկան տոկոսադրույք')}</td>
            <td className="py-3 px-4 text-gray-600">1-3%</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">8.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Չեղյալ համարում')}</td>
            <td className="py-3 px-4 text-gray-600">{t('25 000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">9.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վճարում պահանջի դիմաց')}</td>
            <td className="py-3 px-4 text-gray-600">{t('0.5%, նվազ. 50,000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">10.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վարկ դառնալու դեպքում')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('Ոչ ավել քան ՀՀ կենտրոնական բանկի սահմանված բանկային տոկոսի հաշվարկային տոկոսադրույքի կրկնապատիկ')}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )}
</div>

{/* 4. Դրամական հոսքերով ապահովված առանց վարկունակության գնահատման Բանկային երաշխիքներ */}
<div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
  <button
    type="button"
    onClick={() => toggleAccordion('cashflow-guarantees')}
    className="w-full flex items-center justify-between p-5 text-left bg-transparent border-none cursor-pointer group"
  >
    <span className="font-semibold text-purple-800 text-base sm:text-lg group-hover:text-purple-900 transition-colors">
      {t('Դրամական հոսքերով ապահովված առանց վարկունակության գնահատման Բանկային երաշխիքներ')}
    </span>
    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 ${openIndex === 'cashflow-guarantees' ? 'rotate-180' : ''}`} />
  </button>
  {openIndex === 'cashflow-guarantees' && (
    <div className="px-5 pb-6 pt-2 text-base border-t border-gray-100 text-gray-700 leading-relaxed overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <tbody>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 w-12 text-center">1.</td>
            <td className="py-3 px-4 font-medium text-gray-800 w-1/3">{t('Արժույթ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('ՀՀ դրամ կամ արտարժույթ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">2.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Գումարային սահմանաչափ')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('Երաշխիքային գումարը չպետք է գերազանցի ԷՎՈԿԱԲԱՆԿ ՓԲԸ-ում նախորդ 12 ամիսների բոլոր արժույթներով հաշիվների զուտ շրջանառության 50%-ը: Ընդ որում՝ հաշիվների շրջանառության նույն ժամանակահատվածի համար իրականացվում է հարկային հաշվետվությունների համադրում և հիմք է հանդիսանում նվազագույնը:')}
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">3.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Ժամկետներ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('Մինչև 24 ամիս ժամկետով')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">4.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Պահանջներ վարկառուի և երաշխավոր անձանց նկատմամբ')}</td>
            <td className="py-3 px-4 text-gray-600">
              <ul className="list-disc pl-5 space-y-1.5">
                <li>{t('ՀՀ ռեզիդենտ իրավաբանական անձ, անհատ ձեռնարկատեր')}</li>
                <li>{t('Ժամկետանց պարտավորությունների բացակայություն (ներառյալ տրամադրված երաշխավորությունների գծով): Դիմումի պահին դասակարգումների բացակայություն')}</li>
                <li>{t('Նախորդ 12 ամիսների ընթացքում վարկային պարտավորությունների գծով դասակարգումների բացակայություն, իսկ մարումների գծով ուշացման օրերի հանրագումարը չպետք է գերազանցի 30 օրը, միանվագ՝ 15 օրը')}</li>
                <li>{t('Չունի Հարկային ժամկետանց պարտավորություններ և տույժեր')}</li>
                <li>{t('Հիմնադրի և/կամ իրական շահառուի անձնական երաշխավորությունը')}</li>
              </ul>
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">5.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Ապահովվածություն')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('ԷՎՈԿԱԲԱՆԿ ՓԲԸ-ում Հաճախորդի հաշիվների շրջանառություն')}
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">6.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Տարեկան տոկոսադրույք')}</td>
            <td className="py-3 px-4 text-gray-600">3-6%</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">7.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Չեղյալ համարում')}</td>
            <td className="py-3 px-4 text-gray-600">{t('25 000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">8.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վճարում պահանջի դիմաց')}</td>
            <td className="py-3 px-4 text-gray-600">{t('0.5%, նվազ. 50,000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">9.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վարկ դառնալու դեպքում')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('ՀՀ Կենտրոնական բանկի սահմանված բանկային տոկոսի հաշվարկային տոկոսադրույքի կրկնապատիկ')}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )}
</div>

{/* 5. Անշարժ գույքով ապահովված Բանկային երաշխիքներ */}
<div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
  <button
    type="button"
    onClick={() => toggleAccordion('realestate-guarantees')}
    className="w-full flex items-center justify-between p-5 text-left bg-transparent border-none cursor-pointer group"
  >
    <span className="font-semibold text-purple-800 text-base sm:text-lg group-hover:text-purple-900 transition-colors">
      {t('Անշարժ գույքով ապահովված Բանկային երաշխիքներ')}
    </span>
    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 ${openIndex === 'realestate-guarantees' ? 'rotate-180' : ''}`} />
  </button>
  {openIndex === 'realestate-guarantees' && (
    <div className="px-5 pb-6 pt-2 text-base border-t border-gray-100 text-gray-700 leading-relaxed overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <tbody>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 w-12 text-center">1.</td>
            <td className="py-3 px-4 font-medium text-gray-800 w-1/3">{t('Արժույթ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('ՀՀ դրամ կամ արտարժույթ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">2.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Գումարային սահմանաչափ')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('Առավելագույնը անշարժ գույքի գնահատված լիկվիդային արժեքի կրկնապատիկի չափով')}
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">3.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Ժամկետներ')}</td>
            <td className="py-3 px-4 text-gray-600">{t('Մինչև 60 ամիս ժամկետով')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">4.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Պահանջներ վարկառուի և երաշխավոր անձանց նկատմամբ')}</td>
            <td className="py-3 px-4 text-gray-600">
              <ul className="list-disc pl-5 space-y-1.5">
                <li>{t('ՀՀ ռեզիդենտ իրավաբանական անձ, անհատ ձեռնարկատեր')}</li>
                <li>{t('Հաճախորդը ունի 2 և ավելի տարի Պետական մարմինների հետ երաշխիքային համագործակցության փորձ (յուրաքանչյուր տարվա համար առնվազն մեկ պայմանագիր):')}</li>
                <li>{t('Դիմումի պահին ժ/գ կամ դասակարգված լինելու բացակայություն')}</li>
                <li>{t('Վերջին 12 ամսում գումարային ժամկետանց օրերը չեն գերազանցում 30 օրը, միանվագ՝ 15 օրը:')}</li>
                <li>{t('Չունի Հարկային ժամկետանց պարտավորություններ և տույժեր')}</li>
                <li>{t('Վերջին 24 ամսում չի գրանցվել հասույթի ավել քան 20% նվազում (հարկային հաշվետվությունների համաձայն):')}</li>
                <li>{t('Վերջին 24 ամսում չի ունեցել դասակարգված վարկային պարտավորություններ')}</li>
                <li>{t('Հիմնադրի և/կամ իրական շահառուի անձնական երաշխավորությունը:')}</li>
              </ul>
            </td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center align-top">5.</td>
            <td className="py-3 px-4 font-medium text-gray-800 align-top">{t('Ապահովվածություն')}</td>
            <td className="py-3 px-4 text-gray-600">{t('Բանկի համար ընդունելի անշարժ գույք')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">6.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Տարեկան տոկոսադրույք')}</td>
            <td className="py-3 px-4 text-gray-600">3-6%</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">7.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Չեղյալ համարում')}</td>
            <td className="py-3 px-4 text-gray-600">{t('25 000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">8.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վճարում պահանջի դիմաց')}</td>
            <td className="py-3 px-4 text-gray-600">{t('0.5%, նվազ. 50,000 ՀՀ դրամ')}</td>
          </tr>
          <tr className="hover:bg-gray-50/50">
            <td className="py-3 px-4 font-medium text-gray-500 text-center">9.</td>
            <td className="py-3 px-4 font-medium text-gray-800">{t('Վարկ դառնալու դեպքում')}</td>
            <td className="py-3 px-4 text-gray-600">
              {t('ՀՀ կենտրոնական բանկի սահմանված բանկային տոկոսի հաշվարկային տոկոսադրույքի կրկնապատիկի չափով')}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )}
</div>

{/* ՎԵՐՋԻՆ ՆՈՐՈՒԹՅՈՒՆՆԵՐԸ */}
        <div className="w-full py-12 px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              {t('Վերջին նորությունները')}
            </h2>
            <button
              type="button"
              onClick={() => navigate('/all-news')}
              className="inline-flex items-center px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-800 text-sm font-semibold rounded-full transition-colors group cursor-pointer border-none"
            >
              <span>{t('Բոլոր նորությունները')}</span>
              <span className="ml-1 transition-transform group-hover:translate-x-1">›</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <div
              onClick={() => navigate('/news/fincomm-2026')}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17915391966329/439x320.png"
                  alt={t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow space-y-3">
                <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-md w-fit">
                  {t('Կենսակերպ')}
                </span>
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2">
                  {t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">
                  08.10.2026
                </span>
              </div>
            </div>

            <div
              onClick={() => navigate('/news/trf-2026')}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17912685600228/439x320.png"
                  alt={t('Evocabank-ը TRF 2026-ի ֆինանսական գործընկեր')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow space-y-3">
                <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-md w-fit">
                  {t('Կենսակերպ')}
                </span>
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2">
                  {t('Evocabank-ը TRF 2026-ի ֆինանսական գործընկեր')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">
                  06.10.2026
                </span>
              </div>
            </div>

            <div
              onClick={() => navigate('/news/uk-business-forum')}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17913736819959/439x320.jpg"
                  alt={t('Evocabank-ը Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow space-y-3">
                <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-md w-fit">
                  {t('Կենսակերպ')}
                </span>
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2">
                  {t('Evocabank-ը Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                </h3>
               <span className="text-xs text-gray-400 mt-auto pt-2">
                  06.10.2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
</div>
</main>
</div>

      {/* ՖՈՒԹԵՐ (FOOTER) */}
      <Footer />
    </div>
  );
}