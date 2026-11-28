import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Home, ChevronRight, ChevronLeft, Globe, Search, Menu, ChevronDown, MapPin, HelpCircle, ArrowLeft } from 'lucide-react';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/navigation';

export default function ArcaUnionPayCard() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [activeTab, setActiveTab] = useState('about');
  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const currentLang = i18n.language || 'hy';

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('i18nextLng', langCode);
    setIsLangOpen(false);
  };

  // 14 հատ բիզնես վարկերի քարտեր սլայդերի համար
  const cards = [
    { id: 1, title: t('Արագ բիզնես վարկ/վարկային գիծ'), path: '/business-loans/fast-business-loan', image: 'https://www.evoca.am/images-cache/loans/1/17721008940374/415x261.png' },
    { id: 2, title: t('Տեքստիլ ոլորտում հումքի ներմուծմանն ուղղված վարկ'), path: '/business-loans/loans-for-importing-textile-raw-materials', image: 'https://www.evoca.am/images-cache/loans/1/17749381045652/415x261.png' },
    { id: 3, title: t('Բիզնես վարկերի վերաֆինանսավորում'), path: '/business-loans/Business-loan-refinancing', image: 'https://www.evoca.am/images-cache/loans/1/17822121684763/415x261.png' },
    { id: 4, title: t('Պարտատոմսերով ապահովված վարկ'), path: '/business-loans/Loan-secured-by-bonds', image: 'https://www.evoca.am/images-cache/loans/1/17848707149538/415x261.png' },
    { id: 5, title: t('Խոշոր և ՓՄՁ բիզնես վարկ'), path: '/business-loans/business-loan', image: 'https://www.evoca.am/images-cache/loans/1/16148637167789/415x261.jpg' },
    { id: 6, title: t('Evoca GO'), path: '/business-loans/evoca-go-loan', image: 'https://www.evoca.am/images-cache/loans/1/1614870243661/415x261.jpg' },
    { id: 7, title: t('Վարկեր ԳՀՀ - Էներգաարդյունավետություն ՓՄՁ-ների համար ծրագիր'), path: '/business-loans/loans-provided-within-the-framework-of-gaf-energy-efficiency-for-sme', image: 'https://www.evoca.am/images-cache/loans/1/16148681592638/415x261.jpg' },
    { id: 8, title: t('Ավանդի գրավով ապահովված վարկ / վարկային սահմանաչափ'), path: '/business-loans/deposit-secured-credit-line', image: 'https://www.evoca.am/images-cache/loans/1/16142658362638/415x261.jpg' },
    { id: 9, title: t('KFW ծրագիր՝ Բիզնեսի կանաչ ֆինանսավորում'), path: '/business-loans/loans-provided-within-the-framewok-of-renewable-energy-and-energy-saving-program', image: 'https://www.evoca.am/images-cache/loans/1/16148706367372/415x261.jpg' },
    { id: 10, title: t('Պարզ բիզնես վարկ'), path: '/business-loans/simple-business-loan', image: 'https://www.evoca.am/images-cache/loans/1/1614869229831/415x261.jpg' },
    { id: 11, title: t('Հաշվի վարկավորում'), path: '/business-loans/account-lending', image: 'https://www.evoca.am/images-cache/loans/1/16148678149192/415x261.jpg' },
    { id: 12, title: t('Վարկային գիծ'), path: '/business-loans/renewable-credit-line', image: 'https://www.evoca.am/images-cache/loans/1/16148665659945/415x261.jpg' },
    { id: 13, title: t('Արտադրողականության խթանման ծրագրի ներքո վարկ (գործում է մինչև 31.12.2026թ.)'), path: '/business-loans/loan-under-the-productivity-promotion-program', image: 'https://www.evoca.am/images-cache/loans/1/16148696068365/415x261.jpg' },
    { id: 14, title: t('KFW բանկի կողմից ՄՓՄՁ-ների ֆինանսավորում'), path: '/business-loans/kfw-bank-program-loan', image: 'https://www.evoca.am/images-cache/loans/1/16394873850552/415x261.png' },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans">
      <style>{`
        @media (max-width: 640px) {
          .lsm-hero-section {
            padding-top: 20px !important;
            padding-bottom: 20px !important;
          }
          .lsm-hero-card {
            padding: 20px !important;
            gap: 20px !important;
          }
          .lsm-hero-title {
            font-size: 26px !important;
          }
          .lsm-hero-desc {
            font-size: 14px !important;
          }
          .lsm-hero-img {
            max-height: 200px !important;
          }
          .lsm-main {
            padding-top: 20px !important;
            padding-bottom: 36px !important;
          }
          .lsm-rates-box {
            padding: 18px !important;
          }
            .lsm-card-box {
            padding: 18px !important;
          }
          .lsm-table td,
          .lsm-table th {
            padding: 10px 8px !important;
            font-size: 13px !important;
          }
        }
      `}</style>

      <div>
        {/* ՀԵԴԵՐ (HEADER) */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
          {/* Վերին բար (Top Bar) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
            <div className="flex justify-between items-center min-h-10 py-1 text-xs sm:text-sm border-b border-gray-100 overflow-visible">
              
              {/* Ձախ կողմի հղումներ */}
              <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 overflow-visible">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                >
                  {t("Անհատ")}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className="font-semibold text-purple-700 hover:text-purple-900 pb-1 border-b-2 border-purple-700 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap"
                >
                  {t("Բիզնես")}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                >
                  {t("Ակնթարթային վճարումներ")}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                >
                  {t("Մեր մասին")}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/all-news')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                >
                  {t("Նորություններ")}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/blog')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                >
                  {t("Բլոգ")}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/career')}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                >
                  {t("Կարիերա")}
                </button>

                {/* Առցանց հայտեր Dropdown */}
                <div className="relative shrink-0 overflow-visible">
                  <button
                    type="button"
                    onClick={() => { setIsOnlineAppsOpen(!isOnlineAppsOpen); setIsContactOpen(false); setIsLangOpen(false); }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t("Առցանց հայտեր")}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isOnlineAppsOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOnlineAppsOpen && (
                    <div className="absolute left-0 top-full mt-2 w-60 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 z-[9999] overflow-visible">
                      <button
                        type="button"
                        onClick={() => { handleNavigation('/online-apps/sme-lending'); setIsOnlineAppsOpen(false); }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t("ՓՄՁ վարկավորում")}
                      </button>
                      <button
                        type="button"
                        onClick={() => { handleNavigation('/cards/visa-infinite'); setIsOnlineAppsOpen(false); }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t("Visa Infinite")}
                      </button>
                      <button
                        type="button"
                        onClick={() => { handleNavigation('/cards/mastercard-gold'); setIsOnlineAppsOpen(false); }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t("MasterCard Gold")}
                      </button>
                      <button
                        type="button"
                        onClick={() => { handleNavigation('/cards/visa-gold'); setIsOnlineAppsOpen(false); }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t("Visa Gold")}
                      </button>
                    </div>
                  )}
                </div>

                {/* Հետադարձ կապ Dropdown */}
                <div className="relative shrink-0 overflow-visible">
                  <button
                    type="button"
                    onClick={() => { setIsContactOpen(!isContactOpen); setIsOnlineAppsOpen(false); setIsLangOpen(false); }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t("Հետադարձ կապ")}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isContactOpen && (
                    <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-4 px-2 z-[9999] space-y-2 text-sm overflow-visible">
                      <a href="tel:+37410605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 10 605555</a>
                      <a href="tel:+37498205555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 98 205555</a>
                      <a href="tel:+37499605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 99 605555</a>
                      <a href="tel:8444" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">8444</a>
                      <button
                        type="button"
                        onClick={() => { handleNavigation('/callback-order'); setIsContactOpen(false); }}
                        className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t("Պատվիրել զանգ")}
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              {/* Աջ կողմի գործիքներ և իքոնկեք */}
              <div className="flex items-center space-x-5 text-gray-700 shrink-0 overflow-visible">
                <button
                  type="button"
                  onClick={() => handleNavigation('/branches')}
                  aria-label={t("Մասնաճյուղեր")}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/help')}
                  aria-label={t("Օգնություն")}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>

                {/* Լեզվի բացվող մենյու */}
                <div className="relative flex items-center overflow-visible">
                  <button
                    type="button"
                    onClick={() => { setIsLangOpen(!isLangOpen); setIsOnlineAppsOpen(false); setIsContactOpen(false); }}
                    aria-label={t("Լեզու")}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer flex items-center justify-center"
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
                          onClick={() => handleLanguageChange(lang.code)}
                          className={`w-12 py-2.5 text-center text-xs tracking-wide transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                            lang.border ? 'border-b border-[#6400DC]' : 'border-b-0'
                          } ${
                            currentLang.startsWith(lang.code)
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

                <button
                  type="button"
                  onClick={() => handleNavigation('/search')}
                  aria-label={t("Որոնել")}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/menu')}
                  aria-label={t("Գլխավոր մենյու")}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Հիմնական նավիգացիա (Main Navigation) */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center space-x-12">
                <div onClick={() => handleNavigation('/')} className="flex items-center cursor-pointer">
                  <span className="text-3xl font-extrabold tracking-tight text-gray-700">evoca</span>
                  <span className="w-2.5 h-2.5 bg-purple-600 rounded-full ml-0.5 mb-3"></span>
                </div>

                <nav className="hidden md:flex space-x-6 lg:space-x-8 text-sm">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("Վարկեր")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/leasing-evoca')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("լիզինգ")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-account-opening-and-services')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("Հաշիվներ")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-classical-deposit')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("Ավանդներ")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-investment-services')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("Արժեթղթերի շուկա")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/guarantee')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("Առևտրի ֆինանսավորում")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/v-pos-terminal')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("Դիջիթալ")}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')}
                    className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                  >
                    {t("Այլ")}
                  </button>
                </nav>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleNavigation('/evoca-online')}
                  className="bg-purple-700 hover:bg-purple-800 text-white font-medium px-6 py-3 rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none whitespace-nowrap"
                >
                  {t("EvocaONLINE")}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8 h-12 items-center text-sm font-medium overflow-x-auto">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-loans')}
                className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 whitespace-nowrap"
              >
                {t("Բիզնես վարկեր")}
              </button>
            </nav>
          </div>
        </div>

        {/* HERO SECTION */}
        <section className="lsm-hero-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="lsm-hero-card bg-white rounded-3xl p-8 sm:p-14 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center overflow-hidden">
            <div className="space-y-6">
              <h1 className="lsm-hero-title text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
                {t("Խոշոր և ՓՄՁ բիզնես վարկ")}
              </h1>
              <p className="lsm-hero-desc text-gray-600 text-base sm:text-lg leading-relaxed">
                {t("Զարգացրե'ք Ձեր բիզնեսը Evocabank-ի հետ փոխշահավետ պայմաններով:")}
              </p>
            </div>
            <div className="w-full flex justify-center">
              <img 
                src="https://www.evoca.am/images-cache/loans/1/16148637167782/560x400.png" 
                alt={t("Արագ բիզնես վարկ")} 
                className="lsm-hero-img max-h-80 object-contain drop-shadow-md"
              />
            </div>
          </div>
        </section>

        {/* BREADCRUMBS & BACK BUTTON */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/hy/business')} 
            className="flex items-center space-x-2 px-5 py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit cursor-pointer font-medium text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t("Վերադառնալ")}</span>
          </button>

          <div className="flex items-center space-x-2 text-sm text-gray-500 overflow-x-auto pb-2 sm:pb-0">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              aria-label={t("Գլխավոր")}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0"
            >
              <Home className="w-4 h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/business')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t("Բիզնես")}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/business-loans')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t("Վարկեր")}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/business-loans')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t("Բիզնես վարկեր")}
            </button>
            <span>›</span>
            <span className="text-gray-800 font-medium shrink-0">
              {t("Խոշոր և ՓՄՁ բիզնես վարկ")}
            </span>
          </div>
        </div>

        {/* Հիմնական բովանդակություն */}
        <main className="lsm-main flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 w-full">
          
          {/* Ներդիրների կոճակներ (Tabs) */}
          <div className="flex border-b border-gray-200 space-x-8 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`pb-4 font-semibold text-base whitespace-nowrap transition-colors border-b-2 cursor-pointer bg-transparent border-t-0 border-x-0 ${
                activeTab === 'about'
                  ? 'border-purple-600 text-purple-700'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t("Վարկի մասին")}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('conditions')}
              className={`pb-4 font-semibold text-base whitespace-nowrap transition-colors border-b-2 cursor-pointer bg-transparent border-t-0 border-x-0 ${
                activeTab === 'conditions'
                  ? 'border-purple-600 text-purple-700'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t("Պայմաններ և սակագներ")}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('documents')}
              className={`pb-4 font-semibold text-base whitespace-nowrap transition-colors border-b-2 cursor-pointer bg-transparent border-t-0 border-x-0 ${
                activeTab === 'documents'
                  ? 'border-purple-600 text-purple-700'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t("Պահանջվող փաստաթղթեր")}
            </button>
          </div>

          {/* ԲՈՎԱՆԴԱԿՈՒԹՅԱՆ ՓՈՓՈԽՎՈՂ ՀԱՏՎԱԾԸ (ԿԱԽՎԱԾ ԸՆՏՐՎԱԾ ԹԱԲԻՑ) */}
          {activeTab === 'about' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-6 text-gray-700 leading-relaxed text-base sm:text-lg">
                <p>
                  Evocabank-ը {t("առաջարկում է")} <strong className="text-purple-700">{t("Բիզնես վարկեր")}</strong> {t("Հայաստանի ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական անձանց և անհատ ձեռնարկատերերի համար՝ բիզնեսի զարգացման, կապիտալ ներդրումների իրականացման, շրջանառու կապիտալի համալրման և այլ նպատակներով:")}
                </p>
                
                <p>
                  <strong className="text-purple-700">{t("Վարկի")}</strong> {t("համար կարող են դիմել արդյունաբերության, շինարարության, առևտրի, տրանսպորտի և կապի, գյուղատնտեսության և այլ ոլորտներում գործունեություն ծավալող կազմակերպությունները: Վարկերը կարող են տրամադրվել միանվագ կամ փուլային եղանակով, ինչպես նաև, կախված գործունեության ոլորտից, կարող են ունենալ մարման արտոնյալ ժամանակաշրջան:")}
                </p>

                <p className="text-sm text-gray-500 pt-2">
                  {t("Վարկերը/վարկային գծերը կարող եք ձևակերպել մեր Գլխամասային գրասենյակում և ցանկացած մասնաճյուղում (բացառությամբ՝ «Երևան Մոլ», «Հանրապետության» «Էրեբունի» մասնաճյուղերի):")}
                </p>
              </div>

              {/* Աջ կողմի վիճակագրական տուփը (Rates Box) */}
              <div className="lsm-rates-box lg:col-span-5 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex space-x-3 pb-2">
                  <span className="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm">{t("դ")}</span>
                  <span className="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm">$</span>
                  <span className="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm">€</span>
                </div>

                <div className="border-b border-gray-100 pb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t("մինչև")}</p>
                    <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">{t("4 մլրդ ֏")}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-700 font-medium text-sm sm:text-base">{t("Կամ համարժեք արտարժույթ")}</span>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t("մինչև")}</p>
                    <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">180</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-700 font-medium text-sm sm:text-base">{t("ամիս")}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t("սկսած")}</p>
                    <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">{t("8.2%-ից")}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-700 font-medium text-sm sm:text-base">{t("տոկոսադրույք")}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
     {activeTab === 'conditions' && (
            <div className="space-y-8">
              <div className="lsm-card-box bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-bold text-purple-900 mb-4">{t("Վարկավորման մանրամասն պայմաններ")}</h3>
                
                <div className="overflow-x-auto">
                  <table className="lsm-table w-full text-left text-sm text-gray-700 border-collapse border border-purple-100 rounded-2xl overflow-hidden">
                    <tbody>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 w-12 text-center align-top">1.</td>
                        <td className="p-4 font-semibold text-gray-900 w-1/3 align-top">{t("Արժույթ")}</td>
                        <td className="p-4 align-top">{t("ՀՀ դրամ, ԱՄՆ դոլար կամ Եվրո")}</td>
                      </tr>
                      <tr className="border-b border-purple-100">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">2.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Վարկառու")}</td>
                        <td className="p-4 align-top">{t("ՀՀ ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական անձ, անհատ ձեռնարկատեր*")}</td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">3.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Նպատակ")}</td>
                        <td className="p-4 align-top space-y-2">
                          <ul className="list-disc pl-4 space-y-1">
                            <li>{t("Հիմնական միջոցների ձեռքբերում/կապիտալ ներդրումների իրականացում,")}</li>
                            <li>{t("Նախագծերի ֆինանսավորում,")}</li>
                            <li>{t("Շրջանառու միջոցների համալրում,")}</li>
                            <li>{t("Ընթացիկ ծախսերի ֆինանսավորում, կրեդիտորական պարտքի մարում,")}</li>
                            <li>{t("Այլ ֆինանսական կազմակերպություններում և/կամ «Էվոկաբանկ» ՓԲԸ-ում գործող վարկերի վերաֆինանսավորում,")}</li>
                            <li>{t("Այլ նպատակներ:")}</li>
                          </ul>
                        </td>
                      </tr>
                      <tr className="border-b border-purple-100">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">4.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Սահմանաչափ")}</td>
                        <td className="p-4 align-top">{t("10,000,000-4,000,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ")}</td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">5.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Տրամադրման եղանակ")}</td>
                        <td className="p-4 align-top space-y-1">
                          <p>• {t("Անկանխիկ")}</p>
                          <p>• {t("Վարկերը կարող են տրամադրվել միանվագ կամ փուլերով")}</p>
                        </td>
                      </tr>
                      <tr className="border-b border-purple-100">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">6.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Մարման ժամկետ")}</td>
                        <td className="p-4 align-top space-y-1">
                          <p>• {t("Մինչև 120 ամիս՝ հաստատուն տոկոսադրույքի դեպքում,")}</p>
                          <p>• {t("Մինչև 180 ամիս՝ լողացող տոկոսադրույքի դեպքում**:")}</p>
                        </td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">7.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Մարման եղանակը")}</td>
                        <td className="p-4 align-top space-y-2">
                          <ul className="list-disc pl-4 space-y-1">
                            <li>{t("«Անուիտետային»")}</li>
                            <li>{t("«Զսպանակաձև»")}</li>
                            <li>{t("Անհատական՝ կախված հաճախորդի գործունեության տեսակի առանձնահատկությունից:")}</li>
                          </ul>
                        </td>
                      </tr>
                      <tr className="border-b border-purple-100">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">8.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Արտոնյալ ժամանակահատված")}</td>
                        <td className="p-4 align-top">{t("Սահմանվում է բիզնեսի առանձնահատկություններից ելնելով")}</td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">9.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Տարեկան անվանական տոկոսադրույք*")}</td>
                        <td className="p-4 align-top">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs border border-purple-200 mt-2">
                              <thead>
                                <tr className="bg-purple-100">
                                  <th className="p-2 border-b">{t("Արժույթ")}</th>
                                  <th className="p-2 border-b">{t("Հաստատուն")}</th>
                                  <th className="p-2 border-b">{t("Լողացող")}</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="p-2 border-b">{t("ՀՀ դրամ")}</td>
                                  <td className="p-2 border-b">{t("Սկսած՝ 12.25%-ից")}</td>
                                  <td className="p-2 border-b">{t("Սկսած՝ 11.5%-ից (սկսած՝ 4.78% + փոփոխուն բաղադրիչ)")}</td>
                                </tr>
                                <tr>
                                  <td className="p-2 border-b">{t("ԱՄՆ դոլար")}</td>
                                  <td className="p-2 border-b">{t("Սկսած՝ 8.5%-ից")}</td>
                                  <td className="p-2 border-b">{t("Սկսած՝ 8.4%-ից (սկսած՝ 4.69% + փոփոխուն բաղադրիչ)")}</td>
                                </tr>
                                <tr>
                                  <td className="p-2">{t("Եվրո")}</td>
                                  <td className="p-2">{t("Սկսած՝ 8.2%-ից")}</td>
                                  <td className="p-2">{t("Սկսած՝ 8.2%-ից (սկսած՝ 5.65% + փոփոխուն բաղադրիչ)")}</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b border-purple-100">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">10.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Ժամկետանց տույժեր")}</td>
                        <td className="p-4 align-top space-y-1">
                          <p>• {t("Մայր գումարի ուշացման դեպքում՝ օրական 0.015%")}</p>
                          <p>• {t("Տոկոսագումարի ուշացման դեպքում՝ օրական 0.1%")}</p>
                        </td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">11.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Ժամկետից շուտ մարելու տուգանք")}</td>
                        <td className="p-4 align-top">{t("Մինչև պայմանագրի կեսը ժամանակացույցից ավել մարելիս՝ գերազանցող գումարի 5%-ի չափով")}</td>
                      </tr>
                      <tr className="border-b border-purple-100">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">12.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Ապահովում")}</td>
                        <td className="p-4 align-top">{t("Գրավ և/կամ երաշխավորություն")}</td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">13.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Երաշխավոր")}</td>
                        <td className="p-4 align-top">{t("ՀՀ ռեզիդենտ իրավաբանական անձ, ֆիզիկական անձ (ըստ անհրաժեշտության)")}</td>
                      </tr>
                      <tr className="border-b border-purple-100">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">14.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Տրամադրման միանվագ վճար")}</td>
                        <td className="p-4 align-top">{t("0.5%, սակայն առավելագույնը 100,000 ՀՀ դրամ")}</td>
                      </tr>
                      <tr className="border-b border-purple-100 bg-purple-50/30">
                        <td className="p-4 font-bold text-gray-900 text-center align-top">15.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Վարկի օգտագործում")}</td>
                        <td className="p-4 align-top">{t("Համաձայն Բանկային հաշվի սպասարկման պայմանների և սակագների")}</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold text-gray-900 text-center align-top">16.</td>
                        <td className="p-4 font-semibold text-gray-900 align-top">{t("Այլ ծախսեր")}</td>
                        <td className="p-4 align-top space-y-1">
                          <p>• {t("Պետ. իրավասու մարմիններում գրավի գրանցման վճար")}</p>
                          <p>• {t("Նոտարական ծառայությունների վճար")}</p>
                          <p>• {t("Գրավադրվող արժեքների գնահատման վճար")}</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="text-xs text-gray-500 space-y-1 pt-2 border-t border-gray-100">
                  <p>{t("* Անհատ ձեռնարկատեր հանդիսացող ֆիզիկական անձի տարիքը վարկի սպասարկման ամբողջ ընթացքում չպետք է գերազանցի 70 տարեկանը")}</p>
                  <p>{t("** 120 ամիսը գերազանցող ժամկետով ֆինանսավորում կարող է տրամադրվել միայն հիմնական միջոցների ձեռքբերման, կառուցապատման կամ նախագծերի ֆինանսավորման նպատակով")}</p>
                </div>
              </div>

              {/* Անհրաժեշտ տեղեկատվություն և գրավի սահմանաչափեր */}
              <div className="lsm-card-box bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-bold text-purple-900 mb-2">{t("Անհրաժեշտ տեղեկատվություն")}</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
                  <li>{t("Ձեզ հետ փոխհարաբերությունները կարգավորվում են վարկային պայմանագրով՝ ՀՀ օրենսդրական ակտերին համապատասխան")}</li>
                  <li>{t("Վարկավորման տոկոսադրույքները, ժամկետները, սահմանաչափերը, պայմանները և սկզբունքները սահմանվում են «Վարկային քաղաքականությամբ» և վարկավորման գործընթացը կարգավորող ներքին այլ իրավական ակտերով")}</li>
                  <li>{t("Ծրագրային վարկավորման գործընթացներում ընդգրկվելու դեպքում, վարկային միջոցները տրամադրում ենք տվյալ Ծրագրի վարկավորման պայմաններով (տոկոսադրույքներ, սահմանաչափեր, մարման ժամկետ, գրավ/վարկ հարաբերակցություն և այլն)")}</li>
                </ul>

                <h4 className="text-lg font-bold text-purple-900 pt-4">{t("Վարկ/գրավ ընդունելի սահմանաչափերը՝ ըստ գրավի տեսակների")}</h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
                  <li><strong>{t("Անշարժ գույքի և այլ հիմնական միջոցների դեպքում՝")}</strong> {t("գնահատված շուկայական արժեքի մինչև 70%-ի չափով")}</li>
                  <li><strong>{t("Պետական կարճաժամկետ պարտատոմսերի դեպքում՝")}</strong> {t("անվանական արժեքի մինչև 95%-ի չափով")}</li>
                  <li><strong>{t("Այլ արժեթղթերի դեպքում՝")}</strong> {t("գնահատված արժեքի մինչև 70%-ի չափով")}</li>
                  <li><strong>{t("Ոսկու ստանդարտացված ձուլակտորների և թանկարժեք մետաղների զարդերի դիմաց՝")}</strong> {t("գնահատված արժեքի մինչև 95%-ի չափով")}</li>
                  <li><strong>{t("Թանկարժեք և կիսաթանկարժեք քարերի դիմաց՝")}</strong> {t("գնահատված արժեքի մինչև 50%-ի չափով")}</li>
                  <li><strong>{t("Դրամական միջոցների (ավանդային և ընթացիկ հաշվի) դեպքում՝")}</strong> {t("մինչև 90%-ի չափով")}</li>
                  <li><strong>{t("Շրջանառու միջոցների դեպքում՝")}</strong> {t("գնահատված արժեքի մինչև 50%-ի չափով")}</li>
                  <li><strong>{t("Դրամական հոսքերով ապահովված վարկեր՝")}</strong> {t("տրամադրում ենք առնվազն 1 տարվա մեր հաճախորդներին՝ մեզ մոտ ունեցած ընթացիկ հաշվով կատարված տարեկան շարժի մինչև 30%-ի չափով (մինչև 180 օր մարման ժամկետով)")}</li>
                </ul>

                <h4 className="text-lg font-bold text-purple-900 pt-4">{t("Որոշումների կայացման և վարկերի տրամադրման ժամկետները")}</h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
                  <li>{t("Որոշումը կայացնում ենք անհրաժեշտ փաստաթղթերը մեզ ներկայացնելուց հետո 10 (տասը) բանկային օրվա ընթացքում")}</li>
                  <li>{t("Վարկի դիմումի վերաբերյալ որոշման արդյունքների մասին ձեզ տեղեկացնում ենք 1 (մեկ) բանկային օրվա ընթացքում՝ բանավոր կամ ձեր ցանկության դեպքում՝ նաև գրավոր")}</li>
                  <li>{t("Վարկը տրամադրում ենք գույքի գրավադրման գործընթացն ավարտելուց հետո՝ 5 (հինգ) բանկային օրվա ընթացքում (պահանջվող փաստաթղթերի ամբողջական փաթեթի կազմման պարագայում)")}</li>
                </ul>

                <h4 className="text-lg font-bold text-purple-900 pt-4">{t("Վարկի վերաբերյալ որոշման կայացման չափանիշները")}</h4>
                <div className="space-y-3 text-sm text-gray-700">
                  <p><strong>{t("Դրական որոշման կայացման չափանիշները՝")}</strong></p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>{t("Ձեր վարկունակության բավարար մակարդակը՝ ըստ մեր իրավական ակտերով սահմանված գնահատման չափանիշների")}</li>
                    <li>{t("Մեզ ներկայացված տվյալների և փաստաթղթերի արժանահավատությունը")}</li>
                    <li>{t("Ձեր պատասխանատվության և պարտաճանաչության դրական գնահատումը՝ ըստ ձեր վարկային պատմության ուսումնասիրության և վերլուծության")}</li>
                    <li>{t("Գրավի իրացվելիության բավարար մակարդակը՝ ըստ մեր իրավական ակտերով սահմանված չափանիշների և «գրավ/վարկ» հարաբերակցության ընունելի սահմանաչափերի")}</li>
                    <li>{t("Վարկի օգտագործման նպատակների կամ գործարար ծրագրերի հիմնավոր լինելը")}</li>
                  </ul>

                  <p className="pt-2"><strong>{t("Մերժման չափանիշները՝")}</strong></p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>{t("Ձեր վարկունակության ոչ բավարար մակարդակի գնահատումը")}</li>
                    <li>{t("Մեզ ներկայացված տվյալների և փաստաթղթերի անարժանահավատությունը")}</li>
                    <li>{t("Վարկի օգտագործման նպատակների կամ գործարար ծրագրերի շահութաբերության թերհիմնավորումը")}</li>
                    <li>{t("Այլ հիմնավոր պատճառներ, որոնք կարող են ազդել տրամադրվող վարկի վերադարձելիության վրա")}</li>
                  </ul>
                </div>

                <h4 className="text-lg font-bold text-purple-900 pt-4">{t("Վարկերի մարման, տոկոսների հաշվեգրման և վճարման կարգը")}</h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
                  <li>{t("Վարկերը մարում եք գրաֆիկի համաձայն, հետևյալ երկու եղանակներից մեկով՝ ըստ ձեր ցանկության՝")}
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li><strong>{t("«Անուիտետային»")}</strong> {t("(հավասարաչափ ամսական մարում), որը փոփոխական մասերով ներառում է մայր գումարը և կուտակված տոկոսները")}</li>
                      <li><strong>{t("«Զսպանակաձև»")}</strong> {t("(փոփոխական ամսական մարում), որը ներառում է մայր գումարի մարումը՝ հավասար, իսկ կուտակված տոկոսները՝ փոփոխական չափով")}</li>
                    </ul>
                  </li>
                  <li>{t("Վարկերի տոկոսագումարները հաշվում ենք գումարի փաստացի մնացորդի նկատմամբ՝ վարկի տրամադրման օրվանից մինչև ձեր կողմից մեր հանդեպ ստանձնած պարտավորությունների կատարման նախորդ օրն ընկած ժամանակաշրջանի համար")}</li>
                  <li>{t("Տոկոսագումարների գծով հաշվարկները կատարվում են 365 օրացուցային օրվա համար")}</li>
                  <li>{t("Վճարումները կարող են իրականացվել մեր Գլխամասային գրասենյակում և ցանկացած մասնաճյուղում (բացառությամբ «Էրեբունի»-ի)")}</li>
                </ul>

                <h4 className="text-lg font-bold text-purple-900 pt-4">{t("Վարկային գծերի տրամադրումը")}</h4>
                <p className="text-sm text-gray-700">{t("Վարկային գծեր տրամադրում ենք ՀՀ ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական և անհատ ձեռնարկատեր անձանց բիզնես վարկերի համար սահմանված տոկոսադրույքներով, մինչև 5 տարի մարման ժամկետով, դրամով կամ արտարժույթով")}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm mt-2">
                  <li><strong>{t("Վարկային գիծ վերականգնվող՝")}</strong> {t("որի դեպքում կարող եք հաստատված վարկային գծի սահմանաչափում և գործելու ժամանակահատվածում պարբերաբար մարումներ կատարել և մնացորդի սահմաններում միջոցներ ստանալ վարկային գծից: Ընդ որում՝ վարկային գծի չօգտագործված մասի վրա սահմանվում է 0-4% տարեկան տոկոսադրույք")}</li>
                  <li><strong>{t("Ուղղակի վարկային գիծ՝")}</strong> {t("որի դեպքում վարկային գիծը տրամադրում ենք մաս-մաս, և կատարված մարումներից հետո վարկային գծի սահմանաչափը չի վերականգնվում, ընդ որում՝ չօգտագործված մասի վրա տոկոսների հաշվարկ չենք կատարում")}</li>
                </ul>

                <h4 className="text-lg font-bold text-purple-900 pt-4">{t("Վաղաժամկետ մարման պայմանները")}</h4>
                <p className="text-sm text-gray-700">{t("Մինչև պայմանագրի գործողության ժամկետի կեսը մարումների ժամանակացույցով սահմանված ամսական վարկի մայր գումարի չափից ավելին մարելու դեպքում վճարում եք տուգանք՝ մարումների ժամանակացույցով սահմանված ամսական վարկի գումարի չափը գերազանցող գումարի 5%-ի չափով")}</p>

                <h4 className="text-lg font-bold text-purple-900 pt-4 text-red-600">{t("Զգուշացում")}</h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
                  <li>{t("Տոկոսագումարների և վարկի գումարի մարումները ժամանակին չկատարելու դեպքում գրավադրված գույքը կարող է օրենքով սահմանված կարգով բռնագանձվել, իսկ ձեր մասին տեղեկատվությունը կգրանցվի Վարկային ռեգիստրում (ինչը հետագայում կարող է խոչընդոտել նոր վարկերի ստացումը)")}</li>
                  <li>{t("Վարկային պարտավորությունների չկատարման հետևանքով գրավի հաշվին պարտավորությունները մարելու դեպքում, եթե վարկառուի վարկային պարտավորությունները ծածկելու համար գրավի արժեքը չի բավարարում, ապա մենք (գործող օրենսդրության համաձայն) հնարավորություն ունենք կատարել վարկային պարտավորությունների մարումներ ձեր այլ գույքի հաշվին (առկայության դեպքում)")}</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="lsm-card-box space-y-6 bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-purple-900 mb-6">{t("Պահանջվող փաստաթղթեր և տեղեկատվություն")}</h3>
              
              <div className="space-y-4">
                {/* Փաստաթուղթ 1 */}
                <a 
                  href="#download" 
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center justify-between p-5 bg-purple-50/40 hover:bg-purple-50 border border-purple-100 rounded-2xl transition-all group cursor-pointer no-underline"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg group-hover:bg-purple-700 group-hover:text-white transition-colors shrink-0">
                      📄↓
                    </div>
                    <span className="font-semibold text-gray-900 text-base sm:text-lg">
                      {t("Վարկավորման նպատակով հաճախորդներից պահանջվող փաստաթղթերի և տվյալների ցանկ")}
                    </span>
                  </div>
                  <span className="text-purple-700 font-bold text-xl group-hover:translate-x-1 transition-transform shrink-0">
                    ↓
                  </span>
                </a>

                {/* Փաստաթուղթ 2 */}
                <a 
                  href="#download" 
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center justify-between p-5 bg-purple-50/40 hover:bg-purple-50 border border-purple-100 rounded-2xl transition-all group cursor-pointer no-underline"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg group-hover:bg-purple-700 group-hover:text-white transition-colors shrink-0">
                      📄↓
                    </div>
                    <span className="font-semibold text-gray-900 text-base sm:text-lg">
                      {t("Գնահատող ընկերությունների ցանկ")}
                    </span>
                  </div>
                  <span className="text-purple-700 font-bold text-xl group-hover:translate-x-1 transition-transform shrink-0">
                    ↓
                  </span>
                </a>

                {/* Փաստաթուղթ 3 */}
                <a 
                  href="#download" 
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center justify-between p-5 bg-purple-50/40 hover:bg-purple-50 border border-purple-100 rounded-2xl transition-all group cursor-pointer no-underline"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-lg group-hover:bg-purple-700 group-hover:text-white transition-colors shrink-0">
                      📄↓
                    </div>
                    <span className="font-semibold text-gray-900 text-base sm:text-lg">
                      {t("Կարևոր տեղեկատվություն")}
                    </span>
                  </div>
                  <span className="text-purple-700 font-bold text-xl group-hover:translate-x-1 transition-transform shrink-0">
                    ↓
                  </span>
                </a>
              </div>
            </div>
          )}

          {/* Այլ քարտեր բաժին (Swiper Սլայդեր) */}
          <div className="pt-12 border-t border-gray-100">
            <div className="relative">
              <div>
                {/* Վերնագիր և նավիգացիայի կոճակներ */}
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-extrabold text-gray-900">{t("Այլ վարկեր")}</h2>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      className="swiper-button-prev-custom w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 shadow-sm cursor-pointer transition-colors"
                    >
                      ❮
                    </button>
                    <button
                      type="button"
                      className="swiper-button-next-custom w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 shadow-sm cursor-pointer transition-colors"
                    >
                      ❯
                    </button>
                  </div>
                </div>

                {/* Swiper սլայդեր */}
                <Swiper
                  modules={[Navigation]}
                  spaceBetween={16}
                  slidesPerView={1}
                  navigation={{
                    prevEl: '.swiper-button-prev-custom',
                    nextEl: '.swiper-button-next-custom',
                  }}
                  breakpoints={{
                    640: { slidesPerView: 2, spaceBetween: 20 },
                    768: { slidesPerView: 3, spaceBetween: 24 },
                    1024: { slidesPerView: 4, spaceBetween: 24 },
                  }}
                  className="pb-4"
                >
                  {cards.map((card) => (
                    <SwiperSlide key={card.id}>
                      <Link 
                        to={card.path} 
                        className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer h-full block no-underline"
                      >
                        <div className="w-full h-36 sm:h-44 flex items-center justify-center mb-4 overflow-hidden rounded-xl bg-gray-50 p-2">
                          <img 
                            src={card.image} 
                            alt={card.title} 
                            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                          {card.title}
                        </h3>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>

        </main>
      </div>

      {/* Ֆութերը (Footer) */}
      <Footer />
    </div>
  );
}