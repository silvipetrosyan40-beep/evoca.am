import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/pagination';
import { Home, Globe, Search, Menu, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export default function InvestmentServicesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'hy').slice(0, 2);
  const currentPath = location.pathname;

  const isIndividualActive = currentPath.includes('/loans') || currentPath.includes('/individual');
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
        {/* ՀԵԴԵՐ (HEADER) */}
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
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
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
                    <span className="text-[11px] sm:text-xs font-semibold uppercase">{currentLang}</span>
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
                          <span className="text-[10px] sm:text-xs uppercase opacity-70">{option.code}</span>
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

          {/* ՀԻՄՆԱԿԱՆ ՄԵՆՅՈՒ */}
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 sm:h-20 gap-3 sm:gap-6">
              <div className="flex items-center gap-6 sm:gap-10 lg:gap-12 min-w-0">
                <div
                  onClick={() => handleNavigation('/')}
                  className="flex items-center cursor-pointer shrink-0"
                >
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-700">
                    evoca
                  </span>
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
                </div>

                <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-xs lg:text-sm min-w-0">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('Վարկեր')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/leasing-evoca')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('լիզինգ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-account-opening-and-services')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('Հաշիվներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-classical-deposit')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('Ավանդներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-investment-services')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('Արժեթղթերի շուկա')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/guarantee')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('Առևտրի ֆինանսավորում')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/v-pos-terminal')}
                    className="text-purple-700 font-semibold hover:text-purple-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('Դիջիթալ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t('Այլ')}
                  </button>
                </nav>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/evoca-online')}
                  className="bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-medium px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none whitespace-nowrap"
                >
                  {t('EvocaONLINE')}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex flex-wrap gap-x-4 sm:gap-x-8 gap-y-1.5 py-2.5 sm:py-3 items-center text-xs sm:text-sm font-medium">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/v-pos-terminal')}
                className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap ${
                  currentPath.includes('/v-pos-terminal') ||
                  (!currentPath.includes('/pos-terminal') &&
                    !currentPath.includes('/tariffs') &&
                    !currentPath.includes('/terminal-application') &&
                    !currentPath.includes('/evoca-mobile-pos'))
                    ? 'text-white font-bold bg-purple-900 shadow-inner'
                    : 'text-purple-200 hover:text-white bg-transparent'
                }`}
              >
                {t('V-POS Տերմինալ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/pos-terminal')}
                className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap ${
                  currentPath.includes('/pos-terminal') && !currentPath.includes('/v-pos-terminal')
                    ? 'text-white font-bold bg-purple-900 shadow-inner'
                    : 'text-purple-200 hover:text-white bg-transparent'
                }`}
              >
                {t('POS Տերմինալ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/tariffs')}
                className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap ${
                  currentPath.includes('/tariffs')
                    ? 'text-white font-bold bg-purple-900 shadow-inner'
                    : 'text-purple-200 hover:text-white bg-transparent'
                }`}
              >
                {t('Սակագներ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/terminal-application')}
                className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap ${
                  currentPath.includes('/terminal-application')
                    ? 'text-white font-bold bg-purple-900 shadow-inner'
                    : 'text-purple-200 hover:text-white bg-transparent'
                }`}
              >
                {t('Տերմինալի տեղադրման հայտ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/evoca-mobile-pos')}
                className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap ${
                  currentPath.includes('/evoca-mobile-pos')
                    ? 'text-white font-bold bg-purple-900 shadow-inner'
                    : 'text-purple-200 hover:text-white bg-transparent'
                }`}
              >
                {t('Evoca Mobile POS⁺ mPOS')}
              </button>
            </nav>
          </div>
        </div>

        {/* BREADCRUMBS */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 mt-4 sm:mt-6 sm:ml-7">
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
              onClick={() => handleNavigation('/hy/business')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Բիզնես')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/v-pos-terminal')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Դիջիթալ')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold break-words">
              {t('V-POS Տերմինալ')}
            </span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-10 sm:mb-16 relative min-w-0">
          {/* Սոցիալական կոճակներ ձախ կողմում՝ SVG-ներով */}
          <div className="hidden lg:flex flex-col items-center justify-center bg-gray-100/80 rounded-lg p-2 space-y-3 absolute left-[-60px] top-28 shadow-xs">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-purple-700 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-purple-700 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-purple-700 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          <div className="max-w-full mx-auto space-y-6 sm:space-y-8 pl-0 lg:pl-12 min-w-0">
            {/* ՎԵՐԻՆ ՀԱՏՎԱԾ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg min-w-0">
                <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 tracking-tight break-words">
                  {t('V-POS Տերմինալ')}
                </h2>
                <p className="break-words">
                  {t(
                    'V-POS-ը (virtual point of sale) վիրտուալ վճարային համակարգն է, որը հարմարավետ, ապահով և հեշտ լուծում է օնլայն առևտրով զբաղվող բիզնեսների համար: Արագ և տեղում օնլայն վճարումներ կատարելն այսօր կարևոր նախապայման է Ձեր գնորդների համար։'
                  )}
                </p>
              </div>

              {/* Աջ կողմի նկարը */}
              <div className="lg:col-span-5 flex justify-center min-w-0">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16158111599306/780x585.jpg"
                  alt={t('V-POS Տերմինալ')}
                  className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-sm object-cover"
                />
              </div>
            </div>

            {/* ՆԵՐԱԾՈՒԹՅՈՒՆ ԵՎ ՍԱԿԱԳՆԵՐ */}
            <div className="space-y-8 sm:space-y-12 min-w-0">
              <div className="space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg max-w-4xl">
                <p className="break-words">
                  {t('Evocabank-ը կապահովի Ձեր կայքում V-POS տերմինալի տեղադրումը: Այն հնարավորություն կտա Ձեզ')}{' '}
                  <span className="text-purple-700 font-semibold">
                    {t('խուսափել լրացուցիչ ծրագրային ծախսերից')}
                  </span>
                  {t(', սերտիֆիկացումից և հետագա ծրագրային ապահովումից:')}
                </p>
                <p className="break-words">
                  {t(
                    'Ձեր գնորդները կկարողանան գնումներ կատարել Ձեր կայքից ու վճարել դրանց համար իրենց միջազգային VISA, Mastercard և տեղական ArCa վճարային քարտերով:'
                  )}
                </p>
                <p className="break-words">
                  {t('V-POS-ը հասանելի կլինի ինչպես Ձեր կայքում, այնպես էլ՝ մոբայլ հավելվածում:')}
                </p>
              </div>

              {/* Ինչու տեղադրել բաժին */}
              <div className="space-y-5 sm:space-y-6 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-purple-900 break-words">
                  {t('Իսկ ինչո՞ւ տեղադրել Evocabank-ի V-POS տերմինալ՝')}
                </h3>
                <ul className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-600 shrink-0"></span>
                    <span className="break-words">
                      {t('Օնլայն վաճառքների շնորհիվ')}{' '}
                      <strong className="text-gray-900">{t('կաճեն Ձեր եկամուտները')}</strong>
                      {t(':')}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-600 shrink-0"></span>
                    <span className="break-words">
                      {t('Evocabank-ը V-POS-ով կատարված վաճառքներից կգանձի')}{' '}
                      <strong className="text-gray-900">{t('նվազագույն միջնորդավճարներ')}</strong>{' '}
                      {t('հատուկ Ձեր բիզնեսի համար.')}
                    </span>
                  </li>
                </ul>

                {/* Սակագների աղյուսակ */}
                <div className="overflow-x-auto pt-2 sm:pt-4">
                  <table className="w-full min-w-[580px] text-left text-xs sm:text-sm text-gray-700 border-collapse border border-purple-100 rounded-2xl overflow-hidden">
                    <thead>
                      <tr className="bg-purple-50/50 border-b border-purple-100">
                        <th className="p-3 sm:p-4 font-semibold text-gray-900">
                          {t('Գործարքի տեսակ')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold text-gray-900">
                          {t('Արշա /ArCa/ վճարային համակարգի քարտերով կատարված գործարքների դեպքում')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold text-gray-900">
                          {t('ՀՀ տարածքում գործող բանկերի կողմից թողարկված MasterCard, Visa, քարտերի դեպքում')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold text-gray-900">
                          {t('Արտասահմանյան բանկերի կողմից թողարկված MasterCard, Visa, քարտերի դեպքում')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold text-gray-900">
                          {t('QR կոդով վճարման դեպքում')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-purple-100">
                        <td className="p-3 sm:p-4 font-medium text-gray-900">
                          {t('Վճարվող գումարի չափ')}
                          <span className="text-xs text-purple-700">[1]</span>
                        </td>
                        <td className="p-3 sm:p-4">1.50%</td>
                        <td className="p-3 sm:p-4">1.90%</td>
                        <td className="p-3 sm:p-4">3.00%</td>
                        <td className="p-3 sm:p-4">1%</td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/20">
                        <td className="p-3 sm:p-4 font-medium text-gray-900">
                          {t('200,000 (երկու հարյուր հազար) ՀՀ դրամը չգերազանցող շրջանառության պարագայում')}
                        </td>
                        <td colSpan={4} className="p-3 sm:p-4 text-gray-600">
                          3000<span className="text-xs text-purple-700">[2]</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900">
                          {t('Վճարային էջի ստանդարտից դուրս դիզայնի պատվիրման պարագայում')}
                        </td>
                        <td colSpan={4} className="p-3 sm:p-4 text-gray-600">
                          20000<span className="text-xs text-purple-700">[3]</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="text-xs text-gray-500 space-y-1 pt-2">
                  <p>
                    {t('[1] Կախված ոլորտի առանձնահատկություններից և շրջանառությունից՝ սակագները կարող են փոխվել:')}
                  </p>
                  <p>{t('[2] Ներառյալ կիրառելի բոլոր հարկերը:')}</p>
                  <p>{t('[3] Ներառյալ կիրառելի բոլոր հարկերը:')}</p>
                </div>

                {/* Առավելություններ */}
                <ul className="space-y-3 pt-4 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-600 shrink-0"></span>
                    <span className="break-words">
                      {t('Վճարումներն անվտանգ են, գործում են 3D Secure Code անվտանգության համակարգերը:')}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-600 shrink-0"></span>
                    <span className="break-words">
                      {t('Վճարման պարզ գործընթաց, Ձեր գնորդները վճարում կկատարեն 1 քայլով:')}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-600 shrink-0"></span>
                    <span className="break-words">
                      {t('Անվճար տեխնիկական խորհրդատվություն և տեխնիկական սպասարկում Բանկի մասնագետների կողմից:')}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-purple-600 shrink-0"></span>
                    <span className="break-words">
                      {t('Անհատական մոտեցում Ձեր բիզնեսին ու կայքին:')}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Միջին նկար */}
              <div className="flex justify-center min-w-0">
                <img
                  src="https://www.evoca.am/file_manager/pos2-600x315.jpg"
                  alt={t('POS տերմինալ')}
                  className="w-full max-w-md sm:max-w-lg h-auto rounded-2xl sm:rounded-3xl shadow-sm object-cover"
                />
              </div>

              {/* Բիզնես վարկ POS տերմինալի շրջանառության հիման վրա */}
              <div className="space-y-5 sm:space-y-6 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-purple-900 break-words">
                  {t('Բիզնես վարկ POS տերմինալի շրջանառության հիման վրա')}
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base break-words">
                  {t(
                    'Եթե ունեք փոքր և միջին բիզնես ու իրականացնում եք անկանխիկ գործարքներ, ապա այս բիզնես վարկը Ձեզ համար է: Մեզ մոտ փոքր և միջին բիզնեսներն ունեն հնարավորություն ձևակերպել արագ բիզնես վարկեր իրենց կարճաժամկետ ֆինանսական խնդիրները լուծելու համար:'
                  )}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2 sm:pt-4">
                  <div className="bg-purple-50/40 p-4 sm:p-6 rounded-2xl border border-purple-100 space-y-3 min-w-0">
                    <h4 className="font-bold text-purple-900 text-sm sm:text-base break-words">
                      {t('Վարկի համար կարող են դիմել՝')}
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                      <li className="break-words">
                        •{' '}
                        {t(
                          'ՀՀ ռեզիդենտ անհատ ձեռնարկատեր և իրավաբանական անձինք, ովքեր գրանցված գործունեություն են ծավալում առնվազն 12 ամիս'
                        )}
                      </li>
                      <li className="break-words">
                        •{' '}
                        {t(
                          'Այն հաճախորդները, ովքեր Evocabank-ի հետ ունեն կնքված POS տերմինալի համագործակցության պայմանագիր'
                        )}
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-50/40 p-4 sm:p-6 rounded-2xl border border-purple-100 space-y-3 min-w-0">
                    <h4 className="font-bold text-purple-900 text-sm sm:text-base break-words">
                      {t('Որպես վարկի ապահովման միջոց կարող են հանդիսանալ՝')}
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                      <li className="break-words">• {t('POS տերմինալի շրջանառություն')}</li>
                      <li className="break-words">
                        • {t('Անհրաժեշտության դեպքում՝ ֆիզիկական և/կամ իրավաբանական անձի երաշխավորություն')}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Բիզնես օվերդրաֆտ POS տերմինալի շրջանառության հիման վրա */}
              <div className="space-y-5 sm:space-y-6 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold text-purple-900 break-words">
                  {t('Բիզնես օվերդրաֆտ POS տերմինալի շրջանառության հիման վրա')}
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base break-words">
                  {t(
                    'Evocabank-ում կարող եք ձեռք բերել բիզնես օվերդրաֆտ՝ առանց ավելորդ թղթաբանության և ժամանակի կորստի: Եթե կան կարճաժամկետ ֆինանսական խնդիրներ կամ պարզապես ցանկանում եք ավելի զարգացնել բիզնեսը, ապա մեզ մոտ շատ արագ և պարզ տարբերակով կարող եք ձևակերպել բիզնես օվերդրաֆտ:'
                  )}
                </p>

                <div className="bg-purple-50/40 p-4 sm:p-6 rounded-2xl border border-purple-100 space-y-3 min-w-0">
                  <h4 className="font-bold text-purple-900 text-sm sm:text-base break-words">
                    {t('Օվերդրաֆտի համար կարող են դիմել՝')}
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                    <li className="break-words">
                      •{' '}
                      {t(
                        'ՀՀ ռեզիդենտ իրավաբանական և անհատ ձեռնարկատեր անձինք, ովքեր գրանցված գործունեություն են ծավալում առնվազն 12 ամիս'
                      )}
                    </li>
                    <li className="break-words">
                      •{' '}
                      {t(
                        'Այն հաճախորդները, ովքեր Evocabank-ի հետ ունեն կնքված POS տերմինալի համագործակցության առնվազն 6 ամսվա պայմանագիր'
                      )}
                    </li>
                  </ul>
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