import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/pagination';
import { Home, Globe, Search, Menu, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

export default function BondsPage() {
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
            <span className="text-purple-700 font-semibold shrink-0">{t("Պարտատոմսեր")}</span>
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
                {t("Պարտատոմսեր")}
              </h1>
            </div>

            <div className="bg-white border border-purple-200 rounded-2xl p-5 sm:p-8 shadow-xs text-gray-700 space-y-5 sm:space-y-6 leading-relaxed text-xs sm:text-sm lg:text-base">
              <p>
                {t("Առաջին անգամ հայաստանյան ֆինանսական համակարգում Evocabank-ը, որպես նորարար և ժամանակակից Բանկ, իրականացրել է իր կողմից թողարկված պարտատոմսերի օնլայն տեղաբաշխում՝ EvocaTOUCH հավելվածի միջոցով:")}
              </p>

              <div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 mb-3">
                  {t("Պարտատոմսերը պահանջված և բարձր եկամտաբեր ֆինանսական գործիքներ են: Դրանք ապահով են և ունեն մի շարք առավելություններ՝")}
                </h3>
                <ul className="list-disc pl-5 space-y-3 mt-3">
                  <li>
                    {t("Անվանական պարտատոմսերով ներգրավված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և ՀՀ օրենսդրությամբ սահմանված չափերով երաշխավորված են «Ավանդների հատուցումը երաշխավորող հիմնադրամ»-ի կողմից:")}
                  </li>
                  <li>
                    {t("ՀՀ Ֆոնդային Բորսայում ցուցակված պարտատոմսերից ստացված եկամուտները ազատվում են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից՝ ապահովելով ավելի բարձր եկամտաբերություն:")}
                  </li>
                </ul>
              </div>
            </div>

            {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordions) */}
            <div className="mt-8 sm:mt-12">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide">
                {t("ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ")}
              </h2>

              <div className="space-y-4">
                {/* 1. Տասնչորսերորդ և տասնհինգերորդ թողարկում */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('issue-14-15')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors uppercase leading-snug">
                      {t("ՏԱՍՆՉՈՐՍԵՐՈՐԴ ԵՎ ՏԱՍՆՀԻՆԳԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'issue-14-15' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'issue-14-15' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">

                      <h3 className="text-center font-bold text-purple-800 text-base sm:text-lg lg:text-xl uppercase tracking-wider mb-3 sm:mb-4">
                        {t("ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ")}
                      </h3>

                      {/* Աղյուսակ */}
                      <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full min-w-[460px] text-left border-collapse">
                          <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-200">
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 w-1/3 border-r border-gray-200">{t("Դաս")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("Անվանական արժեկտրոնային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Անվանական արժեք")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("10,000 ՀՀ դրամ")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Ընդհանուր ծավալ")}</td>
                              <td className="p-3">{t("3,000,000,000 ՀՀ դրամ")}</td>
                              <td className="p-3">{t("15,000,000 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Թողարկվող պարտատոմսերի քանակ")}</td>
                              <td className="p-3">{t("300,000 հատ")}</td>
                              <td className="p-3">{t("150,000 հատ")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Շրջանառության ժամկետ")}</td>
                              <td className="p-3">{t("36 ամիս")}</td>
                              <td className="p-3">{t("36 ամիս")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնային տարեկան տոկոսադրույք")}</td>
                              <td className="p-3 font-semibold text-purple-800">10%</td>
                              <td className="p-3 font-semibold text-purple-800">5%</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնների վճարման պարբերականություն")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Տեղաբաշխող")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("«Էվոկաբանկ» ՓԲԸ")}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <p className="text-xs sm:text-sm lg:text-base text-gray-700 pt-1">
                        {t("Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ նախագահի 03.07.2024թ-ի թիվ 1/254Ա որոշմամբ:")}
                      </p>

                      {/* Փաստաթղթերի քարտեր */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <a href="#prospectus" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ծրագրային ազդագիր")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs">✔️</span>
                          </div>
                        </a>

                        <a href="#conditions-amd" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ՀՀ դրամով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">֏</span>
                          </div>
                        </a>

                        <a href="#conditions-usd" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ԱՄՆ դոլարով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">$</span>
                          </div>
                        </a>
                      </div>

                    </div>
                  )}
                </div>

              {/* 2. Տասներկուերորդ և տասներեքերորդ */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('issue-12-13')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors uppercase leading-snug">
                      {t("ՏԱՍՆԵՐԿՈՒԵՐՈՐԴ ԵՎ ՏԱՍՆԵՐԵՔԵՐՈՐԴ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'issue-12-13' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'issue-12-13' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">

                      <h3 className="text-center font-bold text-purple-800 text-base sm:text-lg lg:text-xl uppercase tracking-wider mb-3 sm:mb-4">
                        {t("ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ")}
                      </h3>

                      {/* Աղյուսակ */}
                      <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full min-w-[460px] text-left border-collapse">
                          <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-200">
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 w-1/3 border-r border-gray-200">{t("Դաս")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("Անվանական արժեկտրոնային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Անվանական արժեք")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("10,000 ՀՀ դրամ")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Ընդհանուր ծավալ")}</td>
                              <td className="p-3">{t("3,000,000,000 ՀՀ դրամ")}</td>
                              <td className="p-3">{t("15,000,000 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Թողարկվող պարտատոմսերի քանակ")}</td>
                              <td className="p-3">{t("300,000 հատ")}</td>
                              <td className="p-3">{t("150,000 հատ")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Շրջանառության ժամկետ")}</td>
                              <td className="p-3">{t("36 ամիս")}</td>
                              <td className="p-3">{t("36 ամիս")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնային տարեկան տոկոսադրույք")}</td>
                              <td className="p-3 font-semibold text-purple-800">10.25%</td>
                              <td className="p-3 font-semibold text-purple-800">5.25%</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնների վճարման պարբերականություն")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Տեղաբաշխող")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("«Էվոկաբանկ» ՓԲԸ")}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <p className="text-xs sm:text-sm lg:text-base text-gray-700 pt-1">
                        {t("Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ նախագահի 03.07.2024թ-ի թիվ 1/254Ա որոշմամբ:")}
                      </p>

                      {/* Փաստաթղթերի քարտեր */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <a href="#prospectus-12-13" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ծրագրային ազդագիր")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs">✔️</span>
                          </div>
                        </a>

                        <a href="#conditions-amd-12-13" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ՀՀ դրամով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">֏</span>
                          </div>
                        </a>

                        <a href="#conditions-usd-12-13" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ԱՄՆ դոլարով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">$</span>
                          </div>
                        </a>
                      </div>

                    </div>
                  )}
                </div>

                {/* 3. Տասներորդ և տասնմեկերորդ */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('issue-10-11')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors uppercase leading-snug">
                      {t("ՏԱՍՆԵՐՈՐԴ ԵՎ ՏԱՍՆՄԵԿԵՐՈՐԴ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'issue-10-11' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'issue-10-11' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">

                      <h3 className="text-center font-bold text-purple-800 text-base sm:text-lg lg:text-xl uppercase tracking-wider mb-3 sm:mb-4">
                        {t("ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ")}
                      </h3>

                      {/* Աղյուսակ */}
                      <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full min-w-[460px] text-left border-collapse">
                          <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-200">
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 w-1/3 border-r border-gray-200">{t("Դաս")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("Անվանական արժեկտրոնային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Անվանական արժեք")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("10,000 ՀՀ դրամ")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Ընդհանուր ծավալ")}</td>
                              <td className="p-3">{t("2,000,000,000 ՀՀ դրամ")}</td>
                              <td className="p-3">{t("10,000,000 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Թողարկվող պարտատոմսերի քանակ")}</td>
                              <td className="p-3">{t("200,000 հատ")}</td>
                              <td className="p-3">{t("100,000 հատ")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Շրջանառության ժամկետ")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնային տարեկան տոկոսադրույք")}</td>
                              <td className="p-3 font-semibold text-purple-800">11%</td>
                              <td className="p-3 font-semibold text-purple-800">5%</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնների վճարման պարբերականություն")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Տեղաբաշխող")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("«Էվոկաբանկ» ՓԲԸ")}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <p className="text-xs sm:text-sm lg:text-base text-gray-700 pt-1">
                        {t("Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ նախագահի 07.03.2023թ-ի թիվ 1/87Ա որոշմամբ:")}
                      </p>

                      {/* Փաստաթղթերի քարտեր (4 հատ) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                        <a href="#prospectus-10-11" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ծրագրային ազդագիր")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs">✔️</span>
                          </div>
                        </a>

                        <a href="#prospectus-amendment" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ազդագրի լրացում")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">+</span>
                          </div>
                        </a>

                        <a href="#conditions-amd-10-11" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ՀՀ դրամով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">֏</span>
                          </div>
                        </a>

                        <a href="#conditions-usd-10-11" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ԱՄՆ դոլարով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">$</span>
                          </div>
                        </a>
                      </div>

                    </div>
                  )}
                </div>

                {/* 4. Յոթերորդ, ութերորդ և իններորդ թողարկում */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('issue-7-8-9')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors uppercase leading-snug">
                      {t("ՅՈԹԵՐՈՐԴ, ՈՒԹԵՐՈՐԴ ԵՎ ԻՆՆԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'issue-7-8-9' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'issue-7-8-9' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">

                      <h3 className="text-center font-bold text-purple-800 text-base sm:text-lg lg:text-xl uppercase tracking-wider mb-3 sm:mb-4">
                        {t("ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ")}
                      </h3>

                      {/* Եռասյուն Աղյուսակ */}
                      <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full min-w-[560px] text-left border-collapse">
                          <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-200">
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 w-1/4 border-r border-gray-200">{t("Դաս")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="3">{t("Անվանական արժեկտրոնային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Անվանական արժեք")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("10,000 ՀՀ դրամ")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 ԱՄՆ դոլար")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 եվրո")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Ընդհանուր ծավալ")}</td>
                              <td className="p-3">{t("2,000,000,000 ՀՀ դրամ")}</td>
                              <td className="p-3">{t("10,000,000 ԱՄՆ դոլար")}</td>
                              <td className="p-3">{t("7,000,000 եվրո")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Թողարկվող պարտատոմսերի քանակ")}</td>
                              <td className="p-3">{t("200,000 հատ")}</td>
                              <td className="p-3">{t("100,000 հատ")}</td>
                              <td className="p-3">{t("70,000 հատ")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Շրջանառության ժամկետ")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                              <td className="p-3">{t("39 ամիս")}</td>
                              <td className="p-3">{t("39 ամիս")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնային տարեկան տոկոսադրույք")}</td>
                              <td className="p-3 font-semibold text-purple-800">11%</td>
                              <td className="p-3 font-semibold text-purple-800">5.25%</td>
                              <td className="p-3 font-semibold text-purple-800">4%</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնների վճարման պարբերականություն")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Տեղաբաշխող")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="3">{t("«Էվոկաբանկ» ՓԲԸ")}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <p className="text-xs sm:text-sm lg:text-base text-gray-700 pt-1">
                        {t("Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ նախագահի 07.03.2023թ-ի թիվ 1/87Ա որոշմամբ:")}
                      </p>

                      {/* Փաստաթղթերի քարտեր (4 հատ) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                        <a href="#prospectus-7-9" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ծրագրային ազդագիր")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs">✔️</span>
                          </div>
                        </a>

                        <a href="#conditions-amd-7-9" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ՀՀ դրամով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">֏</span>
                          </div>
                        </a>

                        <a href="#conditions-usd-7-9" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ԱՄՆ դոլարով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">$</span>
                          </div>
                        </a>

                        <a href="#conditions-eur-7-9" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ եվրոյով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">€</span>
                          </div>
                        </a>
                      </div>

                    </div>
                  )}
                </div>

              {/* 5. Հինգերորդ և վեցերորդ թողարկում */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('issue-5-6')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors uppercase leading-snug">
                      {t("ՀԻՆԳԵՐՈՐԴ ԵՎ ՎԵՑԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'issue-5-6' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'issue-5-6' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">

                      <h3 className="text-center font-bold text-purple-800 text-base sm:text-lg lg:text-xl uppercase tracking-wider mb-3 sm:mb-4">
                        {t("ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ")}
                      </h3>

                      {/* Աղյուսակ */}
                      <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full min-w-[460px] text-left border-collapse">
                          <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-200">
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 w-1/3 border-r border-gray-200">{t("Դաս")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("Անվանական արժեկտրոնային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Անվանական արժեք")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("10,000 ՀՀ դրամ")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Ընդհանուր ծավալ")}</td>
                              <td className="p-3">{t("2,000,000,000 ՀՀ դրամ")}</td>
                              <td className="p-3">{t("10,000,000 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Թողարկվող պարտատոմսերի քանակ")}</td>
                              <td className="p-3">{t("200,000 հատ")}</td>
                              <td className="p-3">{t("100,000 հատ")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Շրջանառության ժամկետ")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնային տարեկան տոկոսադրույք")}</td>
                              <td className="p-3 font-semibold text-purple-800">11%</td>
                              <td className="p-3 font-semibold text-purple-800">5%</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնների վճարման պարբերականություն")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Տեղաբաշխող")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("«Էվոկաբանկ» ՓԲԸ")}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <p className="text-xs sm:text-sm lg:text-base text-gray-700 pt-1">
                        {t("Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ նախագահի 11.03.2022թ-ի թիվ 1/106 Ա որոշմամբ:")}
                      </p>

                      {/* Փաստաթղթերի քարտեր (3 հատ) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <a href="#prospectus-5-6" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ծրագրային ազդագիր")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs">✔️</span>
                          </div>
                        </a>

                        <a href="#conditions-amd-5-6" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ՀՀ դրամով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">֏</span>
                          </div>
                        </a>

                        <a href="#conditions-usd-5-6" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ԱՄՆ դոլարով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">$</span>
                          </div>
                        </a>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-700 pt-1">
                        {t("Պարտատոմսերի թողարկման մանրամասներին կարող եք ծանոթանալ")}{' '}
                        <a href="#here" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("այստեղ")}
                        </a>:
                      </p>

                    </div>
                  )}
                </div>

                {/* 6. Երրորդ և չորրորդ թողարկում */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('issue-3-4')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors uppercase leading-snug">
                      {t("ԵՐՐՈՐԴ ԵՎ ՉՈՐՐՈՐԴ ԹՈՂԱՐԿՈՒՄ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'issue-3-4' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'issue-3-4' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">

                      <div className="space-y-3.5 sm:space-y-4">
                        <p>
                          {t("Հաշվի առնելով պարտատոմսերի նկատմամբ ներդրողների ցուցաբերած զգալի հետաքրքրությունը՝ Evocabank-ը մարտ ամսվա ընթացքում թողարկել է պարտատոմսերի հաջորդ տրանշը:")}
                        </p>
                        <p>
                          {t("Evocabank-ը 2021թ. մարտի 23-ին թողարկել է անվանական, արժեկտրոնային, ոչ փաստաթղթային, առանց հետգնման հնարավորության, ոչ փոխարկելի պարտատոմսերի 2-րդ տրանշը:")}
                        </p>
                        <p>
                          {t("Պարտատոմսերը ցուցակվելու են Հայաստանի ֆոնդային բորսայում և գնանշվելու են շուկա ստեղծողի (marketmaker) կողմից:")}
                        </p>
                        <p>
                          {t("Ինչպես և առաջին տրանշի ընթացքում, Բանկը տեղաբաշխել է 50,000 հատ դրամային և 50,000 հատ դոլարային պարտատոմս: Արժեկտրոններ կվճարվեն եռամսյակա պարբերականությամբ: Մեկ դրամային պարտատոմսի անվանական արժեքը կկազմի 10,000 ՀՀ դրամ, իսկ դոլարայինը՝ 100 ԱՄՆ դոլար:")}
                        </p>
                        <p>
                          {t("Պարտատոմսերի և՛ առաջին, և՛ երկրորդ տրանշի տեղաբաշխումն ավարտվել է ընդամենը մի քանի ժամում:")}
                        </p>
                        <p>
                          {t("Պարտատոմսերի տեղաբաշխմանը մասնակցել ցանկացողները պարտատոմսերի ազդագրի էլեկտրոնային տարբերակին (գրանցված ՀՀ ԿԲ նախագահի 07.10.2020թ. թիվ 1/562 Ա որոշմամբ), հիմնական պայմաններին ու այլ մանրամասներին կարող են ծանոթանալ")}{' '}
                          <a href="#here" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                            {t("այստեղ")}
                          </a>:
                        </p>
                      </div>

                      {/* Փաստաթղթերի քարտեր (4 հատ) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                        <a href="#prospectus-3-4" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ծրագրային ազդագիր")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs">✔️</span>
                          </div>
                        </a>

                        <a href="#prospectus-amendment-3-4" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ազդագրի լրացում")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">+</span>
                          </div>
                        </a>

                        <a href="#conditions-amd-3-4" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ՀՀ դրամով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">֏</span>
                          </div>
                        </a>

                        <a href="#conditions-usd-3-4" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ԱՄՆ դոլարով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">$</span>
                          </div>
                        </a>
                      </div>

                      <h3 className="text-center font-bold text-purple-800 text-base sm:text-lg lg:text-xl uppercase tracking-wider pt-2 mb-3 sm:mb-4">
                        {t("ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ")}
                      </h3>

                      {/* Աղյուսակ */}
                      <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full min-w-[460px] text-left border-collapse">
                          <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-200">
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 w-1/3 border-r border-gray-200">{t("Դաս")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("Անվանական արժեկտրոնային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Անվանական արժեք")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("10,000 ՀՀ դրամ")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Ընդհանուր ծավալ")}</td>
                              <td className="p-3">{t("500,000,000 ՀՀ դրամ")}</td>
                              <td className="p-3">{t("5,000,000 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Թողարկվող պարտատոմսերի քանակ")}</td>
                              <td className="p-3">{t("50,000 հատ")}</td>
                              <td className="p-3">{t("50,000 հատ")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Շրջանառության ժամկետ")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնային տարեկան տոկոսադրույք")}</td>
                              <td className="p-3 font-semibold text-purple-800">10%</td>
                              <td className="p-3 font-semibold text-purple-800">5.5%</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնների վճարման պարբերականություն")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Տեղաբաշխող")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("«Էվոկաբանկ» ՓԲԸ")}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                    </div>
                  )}
                </div>
              {/* 7. Առաջին և երկրորդ թողարկում */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('issue-1-2')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors uppercase leading-snug">
                      {t("ԱՌԱՋԻՆ ԵՎ ԵՐԿՐՈՐԴ ԹՈՂԱՐԿՈՒՄ")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'issue-1-2' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'issue-1-2' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-5 sm:space-y-6">
                      
                      <div className="space-y-3.5 sm:space-y-4">
                        <p>
                          {t("Evocabank-ը 2021թ. մարտի 2-ին առաջին տրանշով թողարկել է 10% և 5.5% եկամտաբերությամբ դրամային և դոլարային անվանական, արժեկտրոնային, ոչ փաստաթղթային, առանց հետգնման հնարավորության, ոչ փոխարկելի պարտատոմսեր՝ 500 մլն ՀՀ դրամ և 5 մլն ԱՄՆ դոլար ընդհանուր ծավալով:")}
                        </p>
                        <p>
                          {t("Բանկը տեղաբաշխել է 50,000 հատ դրամային և 50,000 հատ դոլարային պարտատոմս:")}
                        </p>
                        <p>
                          {t("Evocabank-ն առաջին իսկ օր՝ մի քանի ժամում, ավարտել է իր առաջին տրանշի պարտատոմսերի տեղաբաշխումը:")}
                        </p>
                        <p>
                          {t("Պարտատոմսերի տեղաբաշխմանը մասնակցել ցանկացողները պարտատոմսերի ազդագրի էլեկտրոնային տարբերակին (գրանցված ՀՀ ԿԲ նախագահի 07.10.2020թ. թիվ 1/562 Ա որոշմամբ), հիմնական պայմաններին ու այլ մանրամասներին կարող են ծանոթանալ")}{' '}
                          <a href="#here" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                            {t("այստեղ")}
                          </a>:
                        </p>
                      </div>

                      {/* Փաստաթղթերի քարտեր (4 հատ) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                        <a href="#prospectus-1-2" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ծրագրային ազդագիր")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs">✔️</span>
                          </div>
                        </a>

                        <a href="#prospectus-amendment-1-2" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Ազդագրի լրացում")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">+</span>
                          </div>
                        </a>

                        <a href="#conditions-amd-1-2" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ՀՀ դրամով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">֏</span>
                          </div>
                        </a>

                        <a href="#conditions-usd-1-2" className="border border-purple-200 bg-white hover:border-purple-400 p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center transition-all group shadow-xs">
                          <span className="text-purple-700 font-bold text-xs uppercase tracking-wider mb-2 group-hover:underline">{t("Պայմաններ ԱՄՆ դոլարով")}</span>
                          <div className="w-12 h-14 border-2 border-gray-300 rounded-lg flex flex-col items-center justify-center p-2 relative mt-2 bg-gray-50">
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-8 h-1 bg-gray-300 rounded mb-1.5"></div>
                            <div className="w-5 h-1 bg-gray-300 rounded mr-3 mb-1.5"></div>
                            <span className="absolute bottom-1 right-1 text-purple-700 text-xs font-bold">$</span>
                          </div>
                        </a>
                      </div>

                      <h3 className="text-center font-bold text-purple-800 text-base sm:text-lg lg:text-xl uppercase tracking-wider pt-2 mb-3 sm:mb-4">
                        {t("ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ")}
                      </h3>

                      {/* Աղյուսակ */}
                      <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full min-w-[460px] text-left border-collapse">
                          <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-200">
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 w-1/3 border-r border-gray-200">{t("Դաս")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("Անվանական արժեկտրոնային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Անվանական արժեք")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("10,000 ՀՀ դրամ")}</td>
                              <td className="p-3 font-semibold text-gray-900">{t("100 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Ընդհանուր ծավալ")}</td>
                              <td className="p-3">{t("500,000,000 ՀՀ դրամ")}</td>
                              <td className="p-3">{t("5,000,000 ԱՄՆ դոլար")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Թողարկվող պարտատոմսերի քանակ")}</td>
                              <td className="p-3">{t("50,000 հատ")}</td>
                              <td className="p-3">{t("50,000 հատ")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Շրջանառության ժամկետ")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                              <td className="p-3">{t("30 ամիս")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնային տարեկան տոկոսադրույք")}</td>
                              <td className="p-3 font-semibold text-purple-800">10%</td>
                              <td className="p-3 font-semibold text-purple-800">5.5%</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Արժեկտրոնների վճարման պարբերականություն")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                              <td className="p-3">{t("Եռամսյակային")}</td>
                            </tr>
                            <tr className="hover:bg-purple-50/50">
                              <td className="p-3 font-medium text-gray-500 border-r border-gray-200">{t("Տեղաբաշխող")}</td>
                              <td className="p-3 font-semibold text-gray-900" colSpan="2">{t("«Էվոկաբանկ» ՓԲԸ")}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                    </div>
                  )}
                </div>

                {/* 8. Հաճախ տրվող հարցեր պարտատոմսերի մասին */}
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('faq')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group gap-3"
                  >
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors leading-snug">
                      {t("Հաճախ տրվող հարցեր պարտատոմսերի մասին")}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'faq' ? 'rotate-180' : ''}`} />
                  </button>
                  {openIndex === 'faq' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-4 sm:space-y-5">
                      
                      {/* Նկարազարդում / Բաններ */}
                      <div className="flex justify-center my-3 sm:my-4">
                        <img 
                          src="https://www.evoca.am/file_manager/question-and-answer.png" 
                          alt={t("Հարց և Պատասխան")} 
                          className="max-w-[180px] sm:max-w-xs h-auto object-contain"
                        />
                      </div>

                      {/* Հարց 1 */}
                      <div className="space-y-1.5 sm:space-y-2">
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg">
                          ❓ {t("Ի՞նչ է պարտատոմսը։")}
                        </h4>
                        <p>
                          {t("Պարտատոմսը (լատիներեն՝ obligation - պարտավորություն) պարտքային արժեթուղթ է, որը հավաստում է դրա տիրապետողի իրավունքը՝ դրանում նշված ժամկետում պարտատոմսը թողարկած անձից ստանալ պարտատոմսի անվանական արժեքը, ինչպես նաև տոկոս:")}
                        </p>
                      </div>

                      {/* Հարց 2 */}
                      <div className="space-y-1.5 sm:space-y-2">
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg">
                          ❓ {t("Ի՞նչ կլինի, եթե պարտատոմսերում ներդրված գումարն ինձ անհրաժեշտ լինի մինչև մարման ժամկետը։")}
                        </h4>
                        <p>
                          {t("Evocabank-ի կողմից թողարկված պարտատոմսերը ցուցակվելու են Հայաստանի ֆոնդային բորսայում, և Դուք ցանկացած պահի կարող եք գնել կամ վաճառել դրանք:")}
                        </p>
                      </div>

                      {/* Հարց 3 */}
                      <div className="space-y-1.5 sm:space-y-2">
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg">
                          ❓ {t("Ինչո՞ւ պետք է գնեմ պարտատոմսեր՝ ավանդ ներդրելու փոխարեն։")}
                        </h4>
                        <p>
                          {t("Պարտատոմսեր գնելն էլ ավելի շահավետ է և հարմար: Պարտատոմսերն ունեն մի շարք առավելություններ՝")}
                        </p>
                        <ul className="list-disc pl-5 space-y-1.5 sm:space-y-2">
                          <li>{t("Պարտատոմսերից ստացված եկամուտները ազատված են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից:")}</li>
                          <li>{t("Պարտատոմսերը վաճառելու դեպքում Դուք պահպանում եք մինչև այդ պահը կուտակված տոկոսագումարները:")}</li>
                        </ul>
                      </div>

                      {/* Հարց 4 */}
                      <div className="space-y-1.5 sm:space-y-2">
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg">
                          ❓ {t("Իմ ավանդները երաշխավորված են ավանդների հատուցումը երաշխավորող հիմնադրամի կողմից, իսկ պարտատոմսե՞րը։")}
                        </h4>
                        <p>
                          {t("Պարտատոմսերը ևս երաշխավորված են:")}
                        </p>
                        <p>
                          {t("«Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի համաձայն՝ Բանկի կողմից թողարկված անվանական պարտատոմսերով ներգրավված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և երաշխավորված են «Ավանդների հատուցումը երաշխավորող հիմնադրամ»-ի կողմից:")}
                        </p>
                      </div>

                      {/* Հարց 5 */}
                      <div className="space-y-1.5 sm:space-y-2">
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg">
                          ❓ {t("Ինչպե՞ս կարող եմ գնել Evocabank-ի պարտատոմսեր։")}
                        </h4>
                        <p>
                          {t("Պարտատոմսեր գնելու համար անհրաժեշտ է՝")}
                        </p>
                        <p>
                          {t("Մոտենալ Բանկի ցանկացած գրասենյակ, լրացնել պարտատոմսերի ձեռքբերման հայտ-հանձնարարականը, մուտքագրել գումարը հատուկ հաշվին կամ online տարբերակով՝ աշխարհի ցանկացած վայրից, օրվա ցանկացած ժամին:")}
                        </p>
                      </div>

                      {/* Հարց 6 */}
                      <div className="space-y-1.5 sm:space-y-2">
                        <h4 className="font-bold text-purple-800 text-sm sm:text-base lg:text-lg">
                          ❓ {t("Կարող եմ արդյո՞ք անհրաժեշտության դեպքում պարտատոմսերի գրավով վարկ վերցնել։")}
                        </h4>
                        <p>
                          {t("Այո, կարող եք:")}
                        </p>
                        <p>
                          {t("Ինչպես և ավանդի դեպքում, պարտատոմսերի դեպքում ևս կարելի է պարտատոմսերի գրավով վերցնել կարճաժամկետ վարկ:")}
                        </p>
                        <p>
                          {t("Վարկը տրամադրվում է առավելագույնը պարտատոմսի մարման ժամկետով՝ պարտատոմսի արժեկտրոնային տոկոսադրույք +2%:")}
                        </p>
                      </div>

                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Փաստաթղթեր */}
            <div className="mt-12 sm:mt-16">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide">
                {t("Փաստաթղթեր")}
              </h2>

              <div className="space-y-3 sm:space-y-4">
                <a 
                  href="#usd-prices-file" 
                  className="flex items-center justify-between p-3 sm:p-4 bg-purple-50/40 hover:bg-purple-50 border border-purple-100 rounded-2xl transition-colors text-gray-800 group"
                >
                  <div className="flex items-center space-x-2.5 sm:space-x-3">
                    <span className="text-purple-700 text-lg sm:text-xl">📄</span>
                    <span className="font-medium text-xs sm:text-sm lg:text-base group-hover:text-purple-900 transition-colors">
                      {t("Դոլարային պարտատոմսերի գները 30.09.2024-29.11.2024 ժամանակահատվածի համար")}
                    </span>
                  </div>
                  <span className="text-purple-700 font-bold text-lg sm:text-xl pl-2">⬇</span>
                </a>

                <a 
                  href="#AMD-prices-file" 
                  className="flex items-center justify-between p-3 sm:p-4 bg-purple-50/40 hover:bg-purple-50 border border-purple-100 rounded-2xl transition-colors text-gray-800 group"
                >
                  <div className="flex items-center space-x-2.5 sm:space-x-3">
                    <span className="text-purple-700 text-lg sm:text-xl">📄</span>
                    <span className="font-medium text-xs sm:text-sm lg:text-base group-hover:text-purple-900 transition-colors">
                      {t("Դրամային պարտատոմսերի գները 30.09.2024-29.11.2024 ժամանակահատվածի համար")}
                    </span>
                  </div>
                  <span className="text-purple-700 font-bold text-lg sm:text-xl pl-2">⬇</span>
                </a>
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