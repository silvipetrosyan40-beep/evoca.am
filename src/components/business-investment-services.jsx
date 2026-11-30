import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/pagination';
import { Home, Globe, Search, Menu, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

export default function InvestmentServicesPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActivePath = (paths) => paths.includes(location.pathname);

  return (
    <div className="w-full bg-gray-50 min-h-screen font-sans flex flex-col justify-between overflow-x-hidden">
      <div>
        {/* ՀԵԴԵՐ (HEADER) */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
          <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap xl:flex-nowrap justify-between items-center min-h-10 py-1.5 gap-y-1.5 gap-x-2 sm:gap-x-3 xl:gap-x-5 text-[11px] sm:text-xs xl:text-[15px] border-b border-gray-100">

              <nav className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 xl:gap-x-6 gap-y-1 min-w-0 overflow-visible">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className={`cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 transition-colors ${
                    isActivePath(['/hy/loans'])
                      ? 'font-semibold text-purple-700 hover:text-purple-900 pb-0.5 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-none'
                  }`}
                >
                  {t("Անհատ")}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className={`transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActivePath([
                      '/hy/business',
                      '/hy/business-investment-services',
                      '/hy/business-bonds',
                      '/hy/business-repo-services',
                      '/hy/business-repo-reverse',
                      '/hy/business-evocainvest'
                    ])
                      ? 'font-semibold text-purple-700 hover:text-purple-900 pb-0.5 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-none'
                  }`}
                >
                  {t("Բիզնես")}
                </button>
                <button type="button" onClick={() => handleNavigation('/hy/akntartayinvcharumner')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Ակնթարթային վճարումներ")}</button>
                <button type="button" onClick={() => handleNavigation('/hy/about')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Մեր մասին")}</button>
                <button type="button" onClick={() => handleNavigation('/all-news')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Նորություններ")}</button>
                <button type="button" onClick={() => handleNavigation('/hy/blog')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Բլոգ")}</button>
                <button type="button" onClick={() => handleNavigation('/hy/career')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Կարիերա")}</button>

                <div className="relative shrink-0 overflow-visible">
                  <button
                    type="button"
                    onClick={() => { setIsOnlineAppsOpen(!isOnlineAppsOpen); setIsContactOpen(false); setIsLangOpen(false); }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t("Առցանց հայտեր")}</span>
                    <ChevronDown className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform ${isOnlineAppsOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOnlineAppsOpen && (
                    <div className="absolute left-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-[9999]">
                      <button type="button" onClick={() => { handleNavigation('/online-apps/sme-lending'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("ՓՄՁ վարկավորում")}
                      </button>
                      <button type="button" onClick={() => { handleNavigation('/cards/visa-infinite'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("Visa Infinite")}
                      </button>
                      <button type="button" onClick={() => { handleNavigation('/cards/mastercard-gold'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("MasterCard Gold")}
                      </button>
                      <button type="button" onClick={() => { handleNavigation('/cards/visa-gold'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("Visa Gold")}
                      </button>
                    </div>
                  )}
                </div>

                <div className="relative shrink-0 overflow-visible">
                  <button
                    type="button"
                    onClick={() => { setIsContactOpen(!isContactOpen); setIsOnlineAppsOpen(false); setIsLangOpen(false); }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t("Հետադարձ կապ")}</span>
                    <ChevronDown className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isContactOpen && (
                    <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-[9999] space-y-2 text-sm">
                      <a href="tel:+37410605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 10 605555</a>
                      <a href="tel:+37498205555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 98 205555</a>
                      <a href="tel:+37499605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 99 605555</a>
                      <a href="tel:8444" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">8444</a>
                      <button type="button" onClick={() => { handleNavigation('/callback-order'); setIsContactOpen(false); }} className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer">
                        {t("Պատվիրել զանգ")}
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              <div className="flex items-center space-x-2.5 sm:space-x-4 xl:space-x-5 text-gray-700 shrink-0 ml-auto">
                <button type="button" onClick={() => handleNavigation('/branches')} aria-label={t("Մասնաճյուղեր")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <MapPin className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => handleNavigation('/help')} aria-label={t("Օգնություն")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <HelpCircle className="w-4 h-4" />
                </button>

                {/* Լեզվի բացվող մենյու */}
                <div className="relative flex items-center">
                  <button
                    type="button"
                    onClick={() => { setIsLangOpen(!isLangOpen); setIsOnlineAppsOpen(false); setIsContactOpen(false); }}
                    aria-label={t("Լեզու")}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer flex items-center justify-center p-1"
                  >
                    <Globe className="w-4 h-4" />
                  </button>

                  {isLangOpen && (
                    <div className="absolute right-0 top-full mt-3 w-20 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100 py-1.5 z-[9999] flex flex-col items-center rounded-xl">
                      {[
                        { code: 'hy', label: 'ՀԱՅ', border: true },
                        { code: 'en', label: 'ENG', border: true },
                        { code: 'ru', label: 'РУС', border: false },
                      ].map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            i18n.changeLanguage(lang.code);
                            localStorage.setItem('i18nextLng', lang.code);
                            setIsLangOpen(false);
                          }}
                          className={`w-12 py-2.5 text-center text-xs tracking-wide transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                            lang.border ? 'border-b border-[#6400DC]' : 'border-b-0'
                          } ${
                            (i18n.language || 'hy').startsWith(lang.code)
                              ? 'font-extrabold text-gray-950'
                              : 'font-medium text-gray-700 hover:text-[#6400DC]'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button type="button" onClick={() => handleNavigation('/search')} aria-label={t("Որոնել")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <Search className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => handleNavigation('/menu')} aria-label={t("Գլխավոր մենյու")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Հիմնական նավիգացիա (Main Navigation) */}
          <div className="w-full px-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between min-h-16 sm:min-h-20 py-2 gap-3 lg:gap-4">
              <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 sm:gap-5 xl:gap-8 min-w-0">
                <div onClick={() => handleNavigation('/')} className="flex items-center cursor-pointer shrink-0 select-none">
                  <span className="text-2xl sm:text-3xl xl:text-[34px] font-extrabold tracking-tight text-gray-700 leading-none">evoca</span>
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
                </div>

                <nav className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 xl:gap-x-6 gap-y-1.5 text-xs sm:text-sm xl:text-[15px] min-w-0">
                  <button type="button" onClick={() => handleNavigation('/hy/business')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Վարկեր")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/leasing-evoca')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("լիզինգ")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/business-account-opening-and-services')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Հաշիվներ")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/business-classical-deposit')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Ավանդներ")}</button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-investment-services')}
                    className={`font-medium transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 py-1 ${
                      isActivePath([
                        '/hy/business-investment-services',
                        '/hy/business-bonds',
                        '/hy/business-repo-services',
                        '/hy/business-repo-reverse',
                        '/hy/business-evocainvest'
                      ])
                        ? 'text-purple-700 font-bold border-b-2 border-purple-700'
                        : 'text-gray-900 hover:text-purple-700 border-none'
                    }`}
                  >
                    {t("Արժեթղթերի շուկա")}
                  </button>
                  <button type="button" onClick={() => handleNavigation('/hy/guarantee')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Առևտրի ֆինանսավորում")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/v-pos-terminal')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Դիջիթալ")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Այլ")}</button>
                </nav>
              </div>

              <div className="shrink-0 ml-auto">
                <button
                  type="button"
                  onClick={() => handleNavigation('/evoca-online')}
                  className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-4 py-2 sm:px-5 sm:py-2.5 2xl:px-6 2xl:py-3 text-xs sm:text-sm 2xl:text-[15px] rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none whitespace-nowrap"
                >
                  {t("EvocaONLINE")}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex space-x-5 sm:space-x-8 h-12 items-center text-xs sm:text-sm font-medium overflow-x-auto">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-investment-services')}
                className={`transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 h-full flex items-center ${
                  location.pathname === '/hy/business-investment-services'
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t("Ներդրումային ծառայություններ")}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-bonds')}
                className={`transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 h-full flex items-center ${
                  location.pathname === '/hy/business-bonds'
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t("Պարտատոմսեր")}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-repo-services')}
                className={`transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 h-full flex items-center ${
                  location.pathname === '/hy/business-repo-services'
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t("ՀԿԴ ծառայություններ")}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-repo-reverse')}
                className={`transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 h-full flex items-center ${
                  location.pathname === '/hy/business-repo-reverse'
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t("Ռեպո/Հակադարձ ռեպո գործարքներ")}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-evocainvest')}
                className={`transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 h-full flex items-center ${
                  location.pathname === '/hy/business-evocainvest'
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t("EvocaINVEST")}
              </button>
            </nav>
          </div>
        </div>

        {/* BREADCRUMBS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 mb-3 sm:mb-6 mt-4 sm:mt-6 overflow-x-auto pb-1">
            <button type="button" onClick={() => handleNavigation('/')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0">
              <Home className="w-4 h-4" />
            </button>
            <span className="shrink-0">›</span>
            <button type="button" onClick={() => handleNavigation('/hy/business')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t("Բիզնես")}</button>
            <span className="shrink-0">›</span>
            <button type="button" onClick={() => handleNavigation('/hy/business-investment-services')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t("Արժեթղթերի շուկա")}</button>
            <span className="shrink-0">›</span>
            <span className="text-purple-700 font-semibold shrink-0">{t("Ներդրումային ծառայություններ")}</span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 mb-10 sm:mb-16 relative w-full">

          {/* Սոցիալական կոճակներ ձախ կողմում՝ SVG-ներով */}
          <div className="hidden xl:flex flex-col items-center justify-center bg-gray-100/80 rounded-lg p-2 space-y-3 absolute left-[-56px] top-12 shadow-xs">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 pl-0 lg:pl-6">
            <div className="space-y-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                {t("Բիզնես • Արժեթղթերի շուկա")}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {t("Ներդրումային ծառայություններ")}
              </h1>
            </div>

            <div className="bg-white border border-purple-200 rounded-2xl p-5 sm:p-8 shadow-xs text-gray-700 space-y-5 sm:space-y-6 leading-relaxed text-xs sm:text-sm lg:text-base">
              <p>
                {t("Բանկն իր հաճախորդներին ներդրումային ծառայություններ է մատուցում ինչպես տեղական, այնպես էլ՝ միջազգային շուկաներում: Բանկի կողմից առաջարկվող ծառայությունները հասանելի են իրավաբանական և ֆիզիկական անձ հանդիսացող հաճախորդներին:")}
              </p>

              <div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 mb-2 sm:mb-3">
                  {t("Ինչպե՞ս դառնալ հաճախորդ.")}
                </h3>
                <p className="mb-2">
                  {t("Ներդրումային ծառայություններից օգտվելու համար անհրաժեշտ է Բանկում ունենալ ընթացիկ բանկային հաշիվ, որի բացման համար պահանջվող փաստաթղթերին կարող եք ծանոթանալ")}{' '}
                  <a href="#docs" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                    {t("այստեղ")}
                  </a>:
                </p>
                <p>
                  {t("Բրոքերային հաշվի բացման համար անհրաժեշտ է այցելել Բանկի գլխամասային գրասենյակ:")}
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 mb-1.5 sm:mb-2">
                  {t("Հասցե՝")}
                </h3>
                <p>
                  {t("Երևան, Հանրապետության 44/2")}
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 mb-1.5 sm:mb-2">
                  {t("Հետադարձ կապ՝")}
                </h3>
                <p>{t("Հեռ.՝")} <a href="tel:+37410205555" className="hover:text-purple-700 transition-colors">+374 10 205555</a></p>
                <p>{t("Էլ. հասցե՝")} <a href="mailto:invest@evoca.am" className="text-purple-700 underline hover:text-purple-900 transition-colors">invest@evoca.am</a></p>
              </div>
            </div>

            {/* Ուշադրություն բլոկ */}
            <div className="bg-purple-50/70 p-4 sm:p-5 rounded-2xl border-l-4 border-purple-700 my-4 sm:my-6">
              <p className="text-xs sm:text-sm lg:text-base text-gray-800 leading-relaxed">
                <strong className="text-purple-900 uppercase">{t("Ուշադրություն.")}</strong> {t("Ֆինանսական շուկաներում գործարքների իրականացման հետ կապված ՌԻՍԿԸ ԿՐՈՒՄ Է ՀԱՃԱԽՈՐԴԸ: Բանկը ՉԻ ՓՈԽՀԱՏՈՒՑԵԼՈՒ հաճախորդի վնասները, եթե դրանք չեն պատճառվել Բանկի կողմից անբարեխիղճ վարքագծի արդյունքում:")}
              </p>
            </div>

            {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordions) */}
            <div className="mt-8 sm:mt-12">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide">
                {t("ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ")}
              </h2>

              <div className="space-y-4">
                {/* Accordion 1 */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('rules')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors leading-snug">
                      {t("Ներդրումային ծառայությունների մատուցման կանոններ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'rules' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'rules' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">
                      <div>
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg mb-2 sm:mb-3">
                          <a href="#brokerage-rules" className="hover:underline">
                            {t("Արժեթղթերի շուկայում բրոքերային ծառայությունների մատուցման կանոններ")}
                          </a>
                        </h4>
                        <p>
                          {t("Այս կանոնները սահմանում են մեր հաճախորդների կողմից մեզ ներկայացված արժեթղթերով գործարքների կնքման պատվերների ընդունման/հաղորդման, հաճախորդների հետ կապի իրականացման, հաճախորդների հաշվին արժեթղթերով գործարքների կատարման կարգն ու պայմանները, ինչպես նաև տրամադրում գործառնությունների իրականացման հետ կապված հնարավոր ռիսկերի վերաբերյալ ընդհանրական տեղեկություններ: Կանոնները մշակված են Հայաստանի քաղաքացիական օրենսգրքին, «Արժեթղթերի շուկայի մասին» ՀՀ օրենքին, ՀՀ Կենտրոնական բանկի նորմատիվ և այլ իրավական ակտերին համապատասխան:")}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg mb-2 sm:mb-3">
                          <a href="#custody-rules" className="hover:underline">
                            {t("Արժեթղթերի պահառության գործունեության կանոններ")}
                          </a>
                        </h4>
                        <p>
                          {t("Այս կանոնները սահմանում են արժեթղթերի հաշիվների հետ կատարվող գործառնությունների ցանկը, ծառայությունների մատուցման/կատարման կարգն ու պայմանները, պահառության հետ կապված հարաբերությունները, ինչպես նաև պահառուի աշխատանքների կանոնները: Կանոնները մշակված են Հայաստանի քաղաքացիական օրենսգրքին, «Արժեթղթերի շուկայի մասին» ՀՀ օրենքին և պահառության գործունեությունը կանոնակարգող իրավական այլ ակտերին (այդ թվում՝ Հայաստանի կենտրոնական դեպոզիտարիայի կանոնների պահանջներին) համապատասխան:")}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 2 */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('tariffs')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors leading-snug">
                      {t("Ծառայությունների մատուցման սակագներ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'tariffs' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'tariffs' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-3 sm:space-y-4">
                      <div>
                        <a href="#local-tariffs" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("Տեղական և Ռուսական շուկաներում ծառայությունների մատուցման սակագներ")}
                        </a>
                      </div>
                      <div>
                        <a href="#global-tariffs" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("Միջազգային շուկաներում ծառայությունների մատուցման սակագներ")}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 3 */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('extra')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors leading-snug">
                      {t("Լրացուցիչ տեղեկատվություն")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'extra' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'extra' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-3 sm:space-y-4">
                      <div>
                        <a href="#orders-procedure" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("«Արժեթղթերով գործարքներ կնքելու նպատակով պատվերների ընդունման և կատարման» ընթացակարգ")}
                        </a>
                      </div>
                      <div>
                        <a href="#conflict-procedure" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("«Շահերի բախման սահմանափակման» ընթացակարգ")}
                        </a>
                      </div>
                      <div>
                        <a href="#stock-exchanges" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("Ֆոնդային բորսաներ")}
                        </a>
                      </div>
                      <div>
                        <a href="#risk-notifications" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("Տեղեկացումներ հնարավոր ռիսկերի վերաբերյալ")}
                        </a>
                      </div>
                    </div>
                  )}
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