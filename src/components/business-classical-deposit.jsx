import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/pagination';
import { Home, Globe, Search, Menu, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

export default function UnallocatedMetalAccountsPage() {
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
                    isActivePath(['/hy/business', '/hy/business-classical-deposit', '/hy/business-unallocated-metal-accounts'])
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
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-classical-deposit')}
                    className={`font-medium transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 py-1 ${
                      isActivePath(['/hy/business-classical-deposit'])
                        ? 'text-purple-700 font-bold border-b-2 border-purple-700'
                        : 'text-gray-900 hover:text-purple-700 border-none'
                    }`}
                  >
                    {t("Ավանդներ")}
                  </button>
                  <button type="button" onClick={() => handleNavigation('/hy/business-investment-services')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Արժեթղթերի շուկա")}</button>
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
            <nav className="flex space-x-6 sm:space-x-8 h-12 items-center text-xs sm:text-sm font-medium overflow-x-auto">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-classical-deposit')}
                className="text-white font-bold border-b-2 border-white transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0 h-full flex items-center"
              >
                {t("Դասական ավանդ")}
              </button>
            </nav>
          </div>
        </div>

        {/* BREADCRUMBS ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 mb-10 sm:mb-16 relative w-full">

          {/* Սոցիալական կոճակներ ձախ կողմում՝ SVG-ներով */}
          <div className="hidden xl:flex flex-col items-center justify-center bg-gray-100/80 rounded-lg p-2 space-y-3 absolute left-[-56px] top-28 shadow-xs">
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

          {/* Հացի փշուրներ (Breadcrumbs) */}
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 overflow-x-auto pb-1">
            <button type="button" onClick={() => handleNavigation('/')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0">
              <Home className="w-4 h-4" />
            </button>
            <span className="shrink-0">›</span>
            <button type="button" onClick={() => handleNavigation('/hy/business')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t("Բիզնես")}</button>
            <span className="shrink-0">›</span>
            <button type="button" onClick={() => handleNavigation('/hy/business-classical-deposit')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t("Ավանդներ")}</button>
            <span className="shrink-0">›</span>
            <span className="text-purple-700 font-semibold shrink-0">{t("Դասական ավանդ")}</span>
          </div>

          {/* Վերնագիր և Նկար (Grid բաժանում) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-8 sm:mb-12">
            <div className="space-y-4 sm:space-y-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                {t("Բիզնես • Ավանդներ")}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                {t("Դասական ավանդ")}
              </h1>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                {t("Դասական ավանդը կայուն բարձր եկամտաբերությամբ կավելացնի ձեր խնայողությունները: Դասական ժամկետային ավանդն ընդունում ենք ֆիզիկական և իրավաբանական անձանցից: Ավանդ ներդնելիս ձեզ տրամադրում ենք անվճար միջազգային քարտ:")}
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="https://www.evoca.am/images-cache/menu/1/1615568375393/780x585.jpg"
                alt={t("Դասական ավանդ")}
                className="w-full max-w-lg rounded-2xl shadow-md object-cover"
              />
            </div>
          </div>

          {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ ԵՎ ԱՎԱՆԴԻ ՊԱՅՄԱՆՆԵՐ */}
          <div className="space-y-6 sm:space-y-10">

            {/* 1. Անհրաժեշտ տեղեկատվություն */}
            <div className="bg-white border border-purple-200 rounded-2xl p-5 sm:p-8 shadow-xs">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide border-b border-purple-100 pb-3 sm:pb-4">
                {t("Անհրաժեշտ տեղեկատվություն")}
              </h2>

              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 mb-3 sm:mb-4">
                {t("Ընդհանուր տեղեկատվություն")}
              </h3>

              <div className="space-y-5 sm:space-y-6 text-gray-700 leading-relaxed text-xs sm:text-sm lg:text-base">
                <ul className="list-disc pl-5 space-y-3 sm:space-y-4">
                  <li>
                    {t("Ժամկետային ավանդներն ընդունում ենք ֆիզիկական (այդ թվում՝ անհատ ձեռնարկատեր) և իրավաբանական անձ հաճախորդներից (ռեզիդենտ, ոչ ռեզիդենտ)՝")}
                    <ul className="list-disc pl-5 sm:pl-6 space-y-2 mt-2">
                      <li>
                        <strong className="text-gray-900">{t("դրամով, դոլարով, եվրոյով և ռուբլով,")}</strong>
                      </li>
                      <li>
                        <strong className="text-gray-900">{t("կանխիկ և անկանխիկ տարբերակով:")}</strong>
                      </li>
                    </ul>
                  </li>

                  <li>
                    {t("Ավանդներն ընդունում ենք մեր կողմից հաստատված պայմաններով և տոկոսադրույքներով:")}
                  </li>

                  <li>
                    {t("Ավանդների ընդունման և վերադարձման գործընթացում ղեկավարվում ենք Օրենսդրությամբ, Կենտրոնական բանկի որոշումներով և այլ իրավական ակտերով:")}
                  </li>

                  <li>
                    {t("Մենք, օրենսդրական ակտերի համաձայն, ապահովում ենք ավանդի ներդրման և դրա հետ կապված այլ գործառնությունների գաղտնիությունը: Ավանդի վերաբերյալ տեղեկատվության տրամադրումը երրորդ անձանց կատարվում է բացառապես «Բանկային գաղտնիքի մասին» օրենքով սահմանված դեպքերում և ընթացակարգով:")}
                  </li>
                </ul>

                {/* Ուշադրություն բլոկ */}
                <div className="bg-purple-50/60 p-4 rounded-xl border-l-4 border-purple-700 my-4">
                  <p className="text-xs sm:text-sm lg:text-base text-gray-800">
                    <strong className="text-purple-900">{t("Ուշադրություն.")}</strong> {t("Մեր կողմից պարբերաբար անցկացվող ավանդային ակցիաների պայմանները տարբերվում են մեր համակարգում ավանդների ներգրավման ընդհանուր պայմաններից և գործում են միայն պաշտոնապես հրապարակված ակցիայի շրջանակում ներգրավված ավանդների նկատմամբ:")}
                  </p>
                </div>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 pt-2 sm:pt-4 mb-3 sm:mb-4">
                  {t("Ավանդի տոկոսագումարների հաշվարկման և վճարման կարգը")}
                </h3>

                <ul className="list-disc pl-5 space-y-3 sm:space-y-4">
                  <li>
                    {t("Տոկոսագումարները հաշվում ենք ավանդի փաստացի մնացորդի նկատմամբ՝ օրական կտրվածքով, պարզ եղանակով, ավանդային պայմանագրի ամբողջ ժամկետի համար: Ավանդի յուրաքանչյուր օրվա տոկոսադրույքը հաշվում ենք սահմանված տոկոսադրույքի 1/365, իսկ նահանջ տարվա համար՝ 1/366 հարաբերակցությամբ:")}
                  </li>

                  <li>
                    {t("Տոկոսագումարները հաշվում ենք ավանդը բանկ մուտք լինելու օրվանից մինչև այն վերադարձնելու կամ ավանդային հաշվից այլ հիմքերով դուրս գրելու օրվան նախորդող օրն ընկած ժամանակահատվածի օրացույցային օրերի համար:")}
                  </li>

                  <li>
                    {t("Ավանդների դիմաց հաշվեգրվող տոկոսագումարները վճարում ենք կանխիկ և անկանխիկ եղանակով՝ ավանդատուի ցանկությամբ տոկոսագումարները կարող են վճարվել այն արտարժույթով, որով ներգրավվել է ավանդը, ինչպես նաև ՀՀ դրամով` հիմք ընդունելով վճարման օրը տվյալ արտարժույթի համար մեր կողմից սահմանված անկանխիկ առքի փոխարժեքը:")}
                  </li>

                  <li>
                    {t("Ձեր ընտրությամբ տոկոսագումարները վճարում ենք հետևյալ տարբերակներով՝")}
                    <ul className="list-disc pl-5 sm:pl-6 space-y-2 mt-2">
                      <li>
                        <strong className="text-gray-900">{t("Տոկոսագումարների պարբերական վճարումով,")}</strong> {t("որի դեպքում ավանդի դիմաց հաշվեգրված տոկոսագումարները ձեզ վճարում ենք երկկողմանի համաձայնեցված ժամանակացույցով, կամ՝")}
                      </li>
                      <li>
                        <strong className="text-gray-900">{t("Տոկոսագումարների վճարմամբ՝")}</strong> {t("պայմանագրի ժամկետի վերջում, որի դեպքում ավանդի դիմաց հաշվեգրված տոկոսագումարները վճարում ենք պայմանագրի գործողության ավարտին (վերադարձնում ենք ավանդի գումարի հետ միասին):")}
                      </li>
                    </ul>
                  </li>
                </ul>

                {/* Ուշադրություն (Տոկոսային եկամտաբերություն) */}
                <div className="bg-purple-50/60 p-4 rounded-xl border-l-4 border-purple-700 my-4">
                  <p className="text-xs sm:text-sm lg:text-base text-gray-800">
                    <strong className="text-purple-900">{t("Ուշադրություն՝")}</strong><br />
                    {t("Ձեր հաշվին առկա միջոցների նկատմամբ տոկոսագումարները հաշվում ենք ԱՆՎԱՆԱԿԱՆ տոկոսադրույքի հիման վրա, իսկ տարեկան ՍՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆԸ ցույց է տալիս, թե որքան եկամուտ կստանայիք դուք, եթե ձեր ավանդի դիմաց ստացված տոկոսագումարները վերանդրéիք ավանդի տեսքով: Տարեկան տոկոսային եկամտաբերության հաշվարկման կարգին (Կանոնակարգ 8-02) կարող եք ծանոթանալ www.cba.am կայքում:")}
                  </p>
                </div>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 pt-2 sm:pt-4 mb-3 sm:mb-4">
                  {t("Ավանդային հաշվի վերաբերյալ տրամադրվող տեղեկատվություն")}
                </h3>

                <ul className="list-disc pl-5 space-y-3 sm:space-y-4">
                  <li>
                    {t("Պայմանագրի գործողության ընթացքում պարտավոր ենք առնվազն 30-օրյա պարբերականությամբ ձեզ տրամադրել յուրաքանչյուր ավանդային հաշվի վերաբերյալ համապատասխան քաղվածք:")}
                  </li>
                  <li>
                    {t("Քաղվածքները ձեզ տրամադրում ենք գրավոր՝ փոստային կապի միջոցով, բացառությամբ այն դեպքի, երբ դուք գրավոր, այդ թվում` էլեկտրոնային դիմումի հիման վրա հրաժարվել եք հաշվի քաղվածքները փոստային կապի միջոցով ստանալու իրավունքից` դրանք էլեկտրոնային կամ կապի այլ միջոցներով, կամ մեր տարածքում առձեռն ստանալու պայմանով: Հաշվի քաղվածքների տրամադրման եղանակն ամրագրվում է Ավանդային պայմանագրով:")}
                  </li>
                  <li>
                    {t("Ավանդային հաշվի վերաբերյալ քաղվածքների կրկնօրինակների կամ այլ տեղեկատվության (հաշվի վերաբերյալ տեղեկանքներ) տրամադրման դիմաց ձեզանից գանձվում է միջնորդավճար` ըստ մեր սակագների, որոնք ներկայացված են Ընթացիկ հաշիվներ բաժնում:")}
                  </li>
                </ul>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-800 pt-2 sm:pt-4 mb-3 sm:mb-4">
                  {t("Այլ պայմաններ")}
                </h3>

                <ul className="list-disc pl-5 space-y-3 sm:space-y-4">
                  <li>
                    {t("Եթե պայմանագրի ժամկետի ավարտից հետո չեք պահանջում վճարել ժամկետային ավանդի գումարը կամ պայմանագրով նախատեսված հանգամանքները երևան գալուց հետո վերադարձնել այլ պայմաններով ներդրված ավանդի գումարը, ապա ավանդային պայմանագիրը համարվում է երկարաձգված ցպահանջ ավանդի պայմաններով, եթե այլ բան նախատեսված չէ պայմանագրով:")}
                  </li>
                  <li>
                    {t("Մենք չենք կարող միակողմանի նվազեցնել պայմանագրով որոշված ավանդի տոկոսագումարների չափը, որը դուք ներդրել եք որոշակի ժամկետի ավարտից կամ պայմանագրով նախատեսված հանգամանքները վրա հասնելուց հետո այն հետ ստանալու պայմանով, եթե այլ բան նախատեսված չէ օրենքով:")}
                  </li>
                  <li>
                    {t("Օրենսդրությամբ սահմանված կարգով դուք իրավունք ունեք ավանդ ներդնել երրորդ անձանց անունով:")}
                  </li>
                </ul>
              </div>
            </div>

            {/* 2. Երաշխավորված ավանդների սահմանաչափերը */}
            <div className="bg-white border border-purple-200 rounded-2xl p-5 sm:p-8 shadow-xs">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide border-b border-purple-100 pb-3 sm:pb-4">
                {t("Երաշխավորված ավանդների սահմանաչափերը")}
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-xs sm:text-sm lg:text-base">
                <p>
                  {t("Համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի՝ բանկում բացված հաշվարկային, ընթացիկ, ժամկետային, խնայողական կամ այլ հաշվի վրա գտնվող դրամական միջոցները համարվում են բանկային ավանդ: ՀՀ օրենքով երաշխավորված ավանդները հատուցում է Ավանդների հատուցումը երաշխավորող հիմնադրամը։")} <strong className="text-purple-900">{t("Եթե դուք անվճարունակ բանկում ունեք՝")}</strong>
                </p>
                <ul className="list-disc pl-5 space-y-2.5 sm:space-y-3">
                  <li>{t("Միայն դրամային ավանդ, ապա երաշխավորված ավանդի չափը 16 միլիոն դրամ է:")}</li>
                  <li>{t("Միայն արտարժութային ավանդ, ապա երաշխավորված ավանդի չափը 7 միլիոն դրամ է:")}</li>
                  <li>{t("Դրամային ու արտարժութային ավանդներ, և դրամային ավանդը 7 միլիոն դրամից է, ապա երաշխավորվում է միայն դրամային ավանդը՝ մինչև 16 միլիոն դրամով:")}</li>
                  <li>{t("Դրամային ու արտարժութային բանկային ավանդներ, և ձեր դրամային ավանդի գումարը պակաս է 7 միլիոն դրամից, ապա երաշխավորվում է դրամային ավանդն ամբողջությամբ և արտարժութային ավանդը՝ 7 միլիոն դրամի և հատուցված դրամային բանկային ավանդի տարբերության չափով:")}</li>
                </ul>
                <div className="bg-gray-50 p-4 rounded-xl text-xs sm:text-sm text-gray-600 mt-4 border border-gray-100">
                  <strong className="text-gray-900">{t("Ծանոթագրություն.")}</strong> {t("Նույն բանկում ունեցած ձեր բոլոր դրամային ավանդները համարվում են մեկ ավանդ, և բոլոր արտարժութային ավանդները՝ մեկ ավանդ: Եթե ունեք ավանդներ ՀՀ տարածքում գործող մի քանի բանկերում, ապա դրանք երաշխավորվում են յուրաքանչյուր բանկում առավելագույն սահմանաչափով:")}
                </div>
              </div>
            </div>

            {/* 3. Պայմաններ և սակագներ */}
            <div className="bg-white border border-purple-200 rounded-2xl p-5 sm:p-8 shadow-xs">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide border-b border-purple-100 pb-3 sm:pb-4">
                {t("Պայմաններ և սակագներ")}
              </h2>

              {/* Աղյուսակ 1 */}
              <div className="overflow-x-auto mb-6 rounded-xl border border-purple-100">
                <table className="w-full min-w-[640px] text-left border-collapse">
                  <thead>
                    <tr className="bg-purple-800 text-white text-xs sm:text-sm">
                      <th className="p-3 sm:p-3.5">{t("Ներգրավվող գումարների սահմանաչափեր ըստ արժույթի")}</th>
                      <th className="p-3 sm:p-3.5">{t("91 - 180 օր")}</th>
                      <th className="p-3 sm:p-3.5">{t("181 - 365 օր")}</th>
                      <th className="p-3 sm:p-3.5">{t("366 - 545 օր")}</th>
                      <th className="p-3 sm:p-3.5">{t("546 - 730 օր")}</th>
                      <th className="p-3 sm:p-3.5">{t("731 - 1095 օր")}</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-100">
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("200,000 - 25,000,000 ՀՀ դրամ")}</td>
                      <td className="p-3 sm:p-3.5">6 %</td>
                      <td className="p-3 sm:p-3.5">8 %</td>
                      <td className="p-3 sm:p-3.5">9.5 %</td>
                      <td className="p-3 sm:p-3.5">10 %</td>
                      <td className="p-3 sm:p-3.5">10.5 %</td>
                    </tr>
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("500 - 50,000 ԱՄՆ դոլար")}</td>
                      <td className="p-3 sm:p-3.5">2 %</td>
                      <td className="p-3 sm:p-3.5">3 %</td>
                      <td className="p-3 sm:p-3.5">4 %</td>
                      <td className="p-3 sm:p-3.5">4.5 %</td>
                      <td className="p-3 sm:p-3.5">5 %</td>
                    </tr>
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("500 - 40,000 եվրո")}</td>
                      <td className="p-3 sm:p-3.5">1 %</td>
                      <td className="p-3 sm:p-3.5">1.5 %</td>
                      <td className="p-3 sm:p-3.5">2 %</td>
                      <td className="p-3 sm:p-3.5">2.5 %</td>
                      <td className="p-3 sm:p-3.5">3 %</td>
                    </tr>
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("30,000 - 3,000,000 ՌԴ ռուբլի")}</td>
                      <td className="p-3 sm:p-3.5">5 %</td>
                      <td className="p-3 sm:p-3.5">5.5 %</td>
                      <td className="p-3 sm:p-3.5">6 %</td>
                      <td className="p-3 sm:p-3.5">-</td>
                      <td className="p-3 sm:p-3.5">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            
            <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm lg:text-base text-gray-700 leading-relaxed">
                <p>
                  {t("1. Ավանդն ընդունվում է ֆիզիկական և իրավաբանական անձանցից, ինչպես Բանկի գործունեության վայրում, այնպես էլ «EvocaTouch» կամ «EvocaOnline» հեռակառավարման համակարգերի միջոցով:")}
                </p>
                <p>
                  {t("2. Տոկոսագումարների պարբերաբար (ամսեկան, եռամսյակային, կիսամյակային, տարեկան) վճարման դեպքում ՀՀ դրամով ավանդների համար սահմանվում է վերոհիշյալ սանդղակի տոկոսադրույքներից 0.5 %-ով պակաս տոկոսադրույք, իսկ ԱՄՆ դոլարով, եվրոյով և ՌԴ ռուբլով ավանդների համար սահմանվում է վերոհիշյալ սանդղակի տոկոսադրույքներից 0.25 %-ով պակաս տոկոսադրույք:")}
                </p>
                <p>
                  {t("3. Ավանդատուն կարող է համալրել (ավելացնել) իր Ավանդի գումարը սկսած նվազագույնը 200.000 ՀՀ դրամից, 500 ԱՄՆ դոլարից, 500 եվրոյից կամ 30,000 ՌԴ ռուբլուց: Ավելացման հնարավորությամբ ավանդ ներդնելու դեպքում ՀՀ դրամով ավանդների համար սահմանվում է վերոհիշյալ սանդղակի տոկոսադրույքներից 0.5 %-ով պակաս տոկոսադրույք, իսկ ԱՄՆ դոլարով, եվրոյով և ՌԴ ռուբլով ավանդների համար սահմանվում է վերոհիշյալ սանդղակի տոկոսադրույքներից 0.25 %-ով պակաս տոկոսադրույք: Կատարված բոլոր համալրումների հանրագումարը չի կարող գերազանցել Ավանդի ներդրման սկզբնական գումարը: Ավանդային պայմանագրի գործողության վերջին 3 (երեք) ամիսների ընթացքում Ավանդի գումարի համալրում չի թույլատրվում:")}
                </p>
                <p>
                  {t("4. Ավանդատուի պահանջով ավանդային պայմանագիրը ժամկետից շուտ լուծելու դեպքում Բանկը իրականացնում է Ավանդի տոկոսագումարների վերահաշվարկ հետևյալ դրույքաչափերով՝")}
                </p>
              </div>

              {/* Աղյուսակ 2 (Ժամկետից շուտ լուծման) */}
              <div className="overflow-x-auto my-5 rounded-xl border border-purple-100">
                <table className="w-full min-w-[440px] text-left border-collapse">
                  <thead>
                    <tr className="bg-purple-800 text-white text-xs sm:text-sm">
                      <th className="p-3 sm:p-3.5">{t("Ավանդի արժույթ")}</th>
                      <th className="p-3 sm:p-3.5">{t("Մինչև 365 օր")}</th>
                      <th className="p-3 sm:p-3.5">{t("366 - 1095 օր")}</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-100">
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("ՀՀ դրամ")}</td>
                      <td className="p-3 sm:p-3.5">0.5 %</td>
                      <td className="p-3 sm:p-3.5">8.5 %</td>
                    </tr>
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("ԱՄՆ դոլար")}</td>
                      <td className="p-3 sm:p-3.5">0.1 %</td>
                      <td className="p-3 sm:p-3.5">3.5 %</td>
                    </tr>
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("Եվրո")}</td>
                      <td className="p-3 sm:p-3.5">0.1 %</td>
                      <td className="p-3 sm:p-3.5">1.5 %</td>
                    </tr>
                    <tr className="hover:bg-purple-50/50">
                      <td className="p-3 sm:p-3.5 font-medium">{t("ՌԴ ռուբլի")}</td>
                      <td className="p-3 sm:p-3.5">0.1 %</td>
                      <td className="p-3 sm:p-3.5">5 %</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs sm:text-sm lg:text-base text-gray-700">
                {t("5. Ավանդի գումարի մասնակի նվազեցում չի թույլատրվում:")}
              </p>
            </div>

            {/* 4. Լրացուցիչ պայմաններ */}
            <div className="bg-white border border-purple-200 rounded-2xl p-5 sm:p-8 shadow-xs">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold mb-4 sm:mb-6 uppercase tracking-wide border-b border-purple-100 pb-3 sm:pb-4 text-purple-800">
                {t("Լրացուցիչ պայմաններ")}
              </h2>

              <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm lg:text-base text-gray-700 mb-6 leading-relaxed">
                <p>
                  {t("1. Ավանդատուի ցանկության դեպքում, Բանկը կարող է տրամադրել վճարային քարտ առանց տարեկան սպասարկման վճարի գանձման:")}
                </p>
                <p>
                  {t("2. Տրամադրվող վճարային քարտի տեսակները, ըստ ներդրվող ավանդի գումարի սահմանվում է ստորև.")}
                </p>
              </div>

              {/* Աղյուսակ 3 (Քարտեր) */}
              <div className="mt-6 sm:mt-8">
                <div className="overflow-x-auto bg-white border border-purple-100 rounded-xl shadow-xs">
                  <table className="w-full min-w-[600px] text-left border-collapse">
                    <thead>
                      <tr className="bg-purple-800 text-white text-xs sm:text-sm">
                        <th className="p-3 sm:p-3.5">{t("Ավանդի արժույթ / Քարտի տեսակ")}</th>
                        <th className="p-3 sm:p-3.5">Mastercard Standard / Visa Classic</th>
                        <th className="p-3 sm:p-3.5">Mastercard Gold / Visa Gold</th>
                        <th className="p-3 sm:p-3.5">VISA Infinite</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs sm:text-sm text-gray-700 divide-y divide-gray-100">
                      <tr className="hover:bg-purple-50/50">
                        <td className="p-3 sm:p-3.5 font-medium">{t("ՀՀ դրամ")}</td>
                        <td className="p-3 sm:p-3.5">500,000 - 25,000,000</td>
                        <td className="p-3 sm:p-3.5">25,000,001 - 50,000,000</td>
                        <td className="p-3 sm:p-3.5">{t("50,000,001 և ավել")}</td>
                      </tr>
                      <tr className="hover:bg-purple-50/50">
                        <td className="p-3 sm:p-3.5 font-medium">{t("ԱՄՆ դոլար")}</td>
                        <td className="p-3 sm:p-3.5">1,000 - 50,000</td>
                        <td className="p-3 sm:p-3.5">50,001 - 100,000</td>
                        <td className="p-3 sm:p-3.5">{t("100,001 և ավել")}</td>
                      </tr>
                      <tr className="hover:bg-purple-50/50">
                        <td className="p-3 sm:p-3.5 font-medium">{t("Եվրո")}</td>
                        <td className="p-3 sm:p-3.5">1,000 - 40,000</td>
                        <td className="p-3 sm:p-3.5">40,001 - 100,000</td>
                        <td className="p-3 sm:p-3.5">{t("100,001 և ավել")}</td>
                      </tr>
                      <tr className="hover:bg-purple-50/50">
                        <td className="p-3 sm:p-3.5 font-medium">{t("ՌԴ ռուբլի")}</td>
                        <td className="p-3 sm:p-3.5">60,000 - 3,000,000</td>
                        <td className="p-3 sm:p-3.5">3,000,001 - 7,000,000</td>
                        <td className="p-3 sm:p-3.5">{t("7,000,001 և ավել")}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (FATCA Accordion) */}
            <div className="mt-8 sm:mt-12">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide">
                {t("ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ")}
              </h2>

              <div className="space-y-4">
                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('fatca')}
                    className="w-full flex items-center p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group space-x-3"
                  >
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === 'fatca' ? 'rotate-180' : ''}`} />
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors leading-snug">
                      {t("Օտարերկրյա Հաշիվների Հարկման Համապատասխանության ակտի (FATCA) ծանուցում")}
                    </span>
                  </button>

                  {openIndex === 'fatca' && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm lg:text-base border-t border-gray-100 animate-fadeIn space-y-3 sm:space-y-4 text-gray-700 leading-relaxed">
                      <p className="font-semibold text-gray-900">
                        {t("Հարգելի Հաճախորդ,")}
                      </p>
                      <p>
                        {t("«ԷՎՈԿԱԲԱՆԿ» ՓԲԸ-ն Հայաստանի Հանրապետության և Ամերիկայի Միացյալ Նահանգների միջև «Օտարերկրյա հաշիվների հարկային համապատասխանության ակտի» կիրարկմանն օժանդակելու համագործակցության մասին համաձայնագրի պահանջներից ելնելով իրավասու է հաճախորդներից պահանջել լրացուցիչ տեղեկատվություն, մասնավորապես հաճախորդներից պահանջվում է լրացնել վերջիններիս ԱՄՆ անձ կարգավիճակի նույնականացման համար պահանջվող հետևյալ ձևաթղթերը՝")}{' '}
                        <a href="#fatca-legal" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("Իրավաբանական անձ հաճախորդների ինքնահայտարարագրման ձև՝ Մոդել 2-ի համաձայն (FATCA)")}
                        </a>{' '}
                        {t("կամ")}{' '}
                        <a href="#fatca-individual" className="text-purple-700 underline font-medium hover:text-purple-900 transition-colors">
                          {t("Ֆիզիկական անձ (ներառյալ անհատ ձեռնարկատեր) հաճախորդների ինքնահայտարարագրման ձև FATCA նպատակների համար")}
                        </a>
                        :
                      </p>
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