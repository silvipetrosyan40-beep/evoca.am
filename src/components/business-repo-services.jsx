import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/pagination';
import { Home, Globe, Search, Menu, X, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

export default function InvestmentServicesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  return (
    <div className="w-full bg-gray-50 min-h-screen font-sans flex flex-col justify-between overflow-x-hidden">
      <div>
        {/* ՀԵԴԵՐ (HEADER) */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
          {/* Վերևի բար (Top Bar) */}
          <div className="hidden lg:block border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-10 text-xs xl:text-sm">
                <nav className="flex space-x-5 xl:space-x-6 items-center">
                  <button
                    onClick={() => handleNavigation('/hy/loans')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                      isActive('/loans')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Անհատ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/business')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                      isActive('/business')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Բիզնես')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                      isActive('/instant-payments')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Ակնթարթային վճարումներ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/about')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                      isActive('/about')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Մեր մասին')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/all-news')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                      isActive('/news')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Նորություններ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/blog')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                      isActive('/blog')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Բլոգ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/career')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                      isActive('/career')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Կարիերա')}
                  </button>

                  {/* Առցանց հայտեր */}
                  <div className="relative">
                    <button
                      onClick={() => {
                        setIsOnlineAppsOpen(!isOnlineAppsOpen);
                        setIsContactOpen(false);
                        setIsLangOpen(false);
                      }}
                      className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none"
                    >
                      <span>{t('Առցանց հայտեր')}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOnlineAppsOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOnlineAppsOpen && (
                      <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                        <button onClick={() => handleNavigation('/online-apps/sme-lending')} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                          {t('ՓՄՁ վարկավորում')}
                        </button>
                        <button onClick={() => handleNavigation('/cards/visa-infinite')} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                          Visa Infinite
                        </button>
                        <button onClick={() => handleNavigation('/cards/mastercard-gold')} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                          MasterCard Gold
                        </button>
                        <button onClick={() => handleNavigation('/cards/visa-gold')} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                          Visa Gold
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Հետադարձ կապ */}
                  <div className="relative">
                    <button
                      onClick={() => {
                        setIsContactOpen(!isContactOpen);
                        setIsOnlineAppsOpen(false);
                        setIsLangOpen(false);
                      }}
                      className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none"
                    >
                      <span>{t('Հետադարձ կապ')}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isContactOpen && (
                      <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-50 space-y-2 text-sm">
                        <a href="tel:+37410605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 10 605555</a>
                        <a href="tel:+37498205555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 98 205555</a>
                        <a href="tel:+37499605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 99 605555</a>
                        <a href="tel:8444" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">8444</a>
                        <button onClick={() => handleNavigation('/callback-order')} className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer">
                          {t('Պատվիրել զանգ')}
                        </button>
                      </div>
                    )}
                  </div>
                </nav>

                {/* Աջ կողմի իկոնկաներ + Գլոբուս */}
                <div className="flex items-center space-x-5 text-gray-700">
                  <button onClick={() => handleNavigation('/branches')} aria-label={t('Մասնաճյուղեր')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                    <MapPin className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleNavigation('/help')} aria-label={t('Օգնություն')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                    <HelpCircle className="w-4 h-4" />
                  </button>

                  {/* ԳԼՈԲՈՒՍ ԼԵԶՎԻ ԸՆՏՐՈՒԹՅԱՄԲ */}
                  <div className="relative">
                    <button
                      onClick={() => {
                        setIsLangOpen(!isLangOpen);
                        setIsOnlineAppsOpen(false);
                        setIsContactOpen(false);
                      }}
                      aria-label={t('Լեզու')}
                      className="flex items-center space-x-1 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                    >
                      <Globe className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase">{currentLang}</span>
                    </button>

                    {isLangOpen && (
                      <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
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

                  <button onClick={() => handleNavigation('/search')} aria-label={t('Որոնել')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                    <Search className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleNavigation('/menu')} aria-label={t('Գլխավոր մենյու')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                    <Menu className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Հիմնական նավիգացիոն բար (Main Bar) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 sm:h-20">
              <div className="flex items-center space-x-6 xl:space-x-10">
                <div onClick={() => handleNavigation('/')} className="flex items-center cursor-pointer">
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-700">evoca</span>
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
                </div>

                <nav className="hidden lg:flex space-x-4 xl:space-x-6 text-sm">
                  <button
                    onClick={() => handleNavigation('/hy/business')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('/business') && !isActive('investment') && !isActive('repo') && !isActive('bonds')
                        ? 'text-purple-700 font-bold'
                        : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Վարկեր')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/leasing-evoca')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('leasing-evoca') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('լիզինգ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/business-account-opening-and-services')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('business-account') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Հաշիվներ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/business-classical-deposit')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('deposit') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Ավանդներ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/business-investment-services')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('investment') || isActive('repo') || isActive('bonds') || isActive('evocainvest')
                        ? 'text-purple-700 font-bold border-b-2 border-purple-700 pb-1'
                        : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Արժեթղթերի շուկա')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/guarantee')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('guarantee') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Առևտրի ֆինանսավորում')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/v-pos-terminal')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('v-pos') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Դիջիթալ')}
                  </button>
                  <button
                    onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('safe-deposit') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Այլ')}
                  </button>
                </nav>
              </div>

              {/* Աջ մաս՝ EvocaONLINE + Հեռախոսի գլոբուս և մենյուի կոճակ */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="relative lg:hidden">
                  <button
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
                  onClick={() => handleNavigation('/evoca-online')}
                  className="bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-medium px-3.5 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none"
                >
                  EvocaONLINE
                </button>

                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label="Menu"
                  className="lg:hidden p-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* ՀԵՌԱԽՈՍԻ ԲԱՑՎՈՂ ՄԵՆՅՈՒ (MOBILE DRAWER) */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-gray-100 px-4 pt-4 pb-6 space-y-4 shadow-lg">
              <div className="flex space-x-2 pb-3 border-b border-gray-100">
                <button
                  onClick={() => handleNavigation('/hy/loans')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer ${
                    isActive('/loans') ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {t('Անհատ')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/business')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer ${
                    isActive('/business') ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {t('Բիզնես')}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <button onClick={() => handleNavigation('/hy/business')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Վարկեր')}</button>
                <button onClick={() => handleNavigation('/hy/leasing-evoca')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('լիզինգ')}</button>
                <button onClick={() => handleNavigation('/hy/business-account-opening-and-services')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Հաշիվներ')}</button>
                <button onClick={() => handleNavigation('/hy/business-classical-deposit')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Ավանդներ')}</button>
                <button onClick={() => handleNavigation('/hy/business-investment-services')} className="text-left py-2 px-3 rounded-lg bg-purple-50 text-purple-700 font-bold border-none">{t('Արժեթղթերի շուկա')}</button>
                <button onClick={() => handleNavigation('/hy/guarantee')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Առևտրի ֆինանսավորում')}</button>
                <button onClick={() => handleNavigation('/hy/v-pos-terminal')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Դիջիթալ')}</button>
                <button onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Այլ')}</button>
              </div>

              <div className="pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs text-gray-600">
                <button onClick={() => handleNavigation('/hy/instant-payments')} className="text-left py-1.5 px-3 bg-transparent border-none">{t('Ակնթարթային վճարումներ')}</button>
                <button onClick={() => handleNavigation('/hy/about')} className="text-left py-1.5 px-3 bg-transparent border-none">{t('Մեր մասին')}</button>
                <button onClick={() => handleNavigation('/hy/news')} className="text-left py-1.5 px-3 bg-transparent border-none">{t('Նորություններ')}</button>
                <button onClick={() => handleNavigation('/hy/blog')} className="text-left py-1.5 px-3 bg-transparent border-none">{t('Բլոգ')}</button>
                <button onClick={() => handleNavigation('/hy/career')} className="text-left py-1.5 px-3 bg-transparent border-none">{t('Կարիերա')}</button>
                <button onClick={() => handleNavigation('/branches')} className="text-left py-1.5 px-3 bg-transparent border-none">{t('Մասնաճյուղեր')}</button>
              </div>
            </div>
          )}
        </header>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-6 sm:space-x-8 h-12 items-center text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
              <button
                onClick={() => handleNavigation('/hy/business-investment-services')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-investment-services')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('Ներդրումային ծառայություններ')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/business-bonds')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-bonds')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('Պարտատոմսեր')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/business-repo-services')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-repo-services')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('ՀԿԴ ծառայություններ')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/business-repo-reverse')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-repo-reverse')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('Ռեպո/Հակադարձ ռեպո գործարքներ')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/business-evocainvest')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-evocainvest')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                EvocaINVEST
              </button>
            </nav>
          </div>
        </div>

        {/* BREADCRUMBS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 my-5 lg:ml-7">
            <button onClick={() => handleNavigation('/')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0">
              <Home className="w-4 h-4" />
            </button>
            <span>›</span>
            <button onClick={() => handleNavigation('/hy/business')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0">
              {t('Բիզնես')}
            </button>
            <span>›</span>
            <button onClick={() => handleNavigation('/hy/business-investment-services')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0">
              {t('Արժեթղթերի շուկա')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold bg-purple-50 px-2.5 py-0.5 rounded-full">
              {t('ՀԿԴ ծառայություններ')}
            </span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 relative">
          <div className="hidden xl:flex flex-col items-center justify-center bg-gray-100/80 rounded-lg p-2 space-y-3 absolute left-2 top-8 shadow-xs">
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

          <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 pl-0 xl:pl-12">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-snug">
              {t('Հայաստանի Կենտրոնական Դեպոզիտարիայի (ՀԿԴ) ծառայություններ')}
            </h1>

            <div className="text-sm sm:text-base text-gray-700 space-y-5 sm:space-y-6 leading-relaxed">
              <p>
                {t('ՀՀ Կենտրոնական Դեպոզիտարիան հաճախորդների սպասարկումն իրականացնում է բացառապես Հաշվի Օպերատորների միջնորդությամբ:')}
              </p>

              <p>
                {t('Հաշվի Օպերատորը ՀՀ Կենտրոնական Դեպոզիտարիայի հետ կնքած պայմանագրի հիման վրա միջնորդավորում է ՀՀ Կենտրոնական Դեպոզիտարիայի կողմից մատուցվող ծառայությունները:')}
              </p>

              <p>
                {t('Evocabank-ը, որպես ՀՀ Կենտրոնական Դեպոզիտարիայի Հաշվի Օպերատոր և կարգավորվող շուկայի հաշվարկային համակարգի անդամ (ԿՇՀՀԱ), մատուցում է ռեեստրավարման և պահառության ծառայություններ՝ ապահովելով դրանց մատուցումը ինչպես Բանկի Գլխամասային գրասենյակում, այնպես էլ՝ մասնաճյուղերում:')}
              </p>

              <div className="pt-2 sm:pt-4 space-y-4">
                <div>
                  <a
                    href="#cda-tariffs"
                    className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors break-words"
                  >
                    {t('Հայաստանի Կենտրոնական դեպոզիտարիայի կողմից մատուցվող ծառայությունների միջնորդավորման գործունեության սակագներ (Սակագների ուժի մեջ մտնելու ամսաթիվ – 01.04.2026թ.)')}
                  </a>
                </div>

                <div>
                  <a
                    href="#cda-rules"
                    className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors break-words"
                  >
                    {t('Հայաստանի Կենտրոնական դեպոզիտարիայի կողմից մատուցվող ծառայությունների միջնորդավորման գործունեության կանոններ')}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex xl:hidden items-center space-x-4 pt-6 border-t border-gray-200">
              <span className="text-xs text-gray-500 font-medium">{t('Կիսվել')}:</span>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:text-purple-700">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:text-purple-700">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:text-purple-700">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </main>
      </div>

      {/* ՖՈՒԹԵՐ (FOOTER) */}
      <Footer />
    </div>
  );
}