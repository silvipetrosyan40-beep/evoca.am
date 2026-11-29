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

  const languages = [
    { code: 'hy', label: 'Հայերեն' },
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('i18nextLng', lng);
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
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden">
      {/* ՀԵԴԵՐ (HEADER) */}
      <header className="w-full bg-white shadow-sm font-sans relative z-50">
        {/* Վերին բար (Top Bar) */}
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap xl:flex-nowrap justify-between items-center min-h-12 py-2.5 gap-y-2 gap-x-3 xl:gap-x-5 text-xs lg:text-sm xl:text-[15px] border-b border-gray-100">

            {/* Ձախ կողմի հղումներ */}
            <nav className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 xl:gap-x-6 gap-y-1.5 min-w-0">
              <button
                onClick={() => handleNavigation('/hy/loans')}
                className="font-semibold text-purple-700 hover:text-purple-900 pb-0.5 border-b-2 border-purple-700 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0"
              >
                {t('Անհատ')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/business')}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('Բիզնես')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('Ակնթարթային վճարումներ')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/about')}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('Մեր մասին')}
              </button>
              <button
                onClick={() => handleNavigation('/all-news')}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('Նորություններ')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/blog')}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('Բլոգ')}
              </button>
              <button
                onClick={() => handleNavigation('/hy/career')}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('Կարիերա')}
              </button>

              {/* Առցանց հայտեր Dropdown */}
              <div className="relative shrink-0">
                <button
                  onClick={() => { setIsOnlineAppsOpen(!isOnlineAppsOpen); setIsContactOpen(false); setIsLangOpen(false); }}
                  className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                >
                  <span>{t('Առցանց հայտեր')}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isOnlineAppsOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOnlineAppsOpen && (
                  <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                    <button onClick={() => { handleNavigation('/online-apps/sme-lending'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                      {t('ՓՄՁ վարկավորում')}
                    </button>
                    <button onClick={() => { handleNavigation('/cards/visa-infinite'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                      {t('Visa Infinite')}
                    </button>
                    <button onClick={() => { handleNavigation('/cards/mastercard-gold'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                      {t('MasterCard Gold')}
                    </button>
                    <button onClick={() => { handleNavigation('/cards/visa-gold'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                      {t('Visa Gold')}
                    </button>
                  </div>
                )}
              </div>

              {/* Հետադարձ կապ Dropdown */}
              <div className="relative shrink-0">
                <button
                  onClick={() => { setIsContactOpen(!isContactOpen); setIsOnlineAppsOpen(false); setIsLangOpen(false); }}
                  className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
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
                    <button onClick={() => { handleNavigation('/callback-order'); setIsContactOpen(false); }} className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer">
                      {t('Պատվիրել զանգ')}
                    </button>
                  </div>
                )}
              </div>
            </nav>

            {/* Աջ կողմի գործիքներ և իկոնկաներ */}
            <div className="flex items-center space-x-2.5 sm:space-x-3.5 text-gray-700 shrink-0 ml-auto">
              <button onClick={() => handleNavigation('/branches')} aria-label={t('Մասնաճյուղեր')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button onClick={() => handleNavigation('/help')} aria-label={t('Օգնություն')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Գլոբուսի կոճակ՝ լեզուների ցուցակով */}
              <div className="relative">
                <button
                  onClick={() => { setIsLangOpen(!isLangOpen); setIsOnlineAppsOpen(false); setIsContactOpen(false); }}
                  aria-label={t('Լեզու')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer flex items-center p-1"
                >
                  <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {isLangOpen && (
                  <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors bg-transparent border-none cursor-pointer ${
                          (i18n.language || 'hy').startsWith(lang.code)
                            ? 'font-bold text-purple-700 bg-purple-50'
                            : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button onClick={() => handleNavigation('/search')} aria-label={t('Որոնել')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button onClick={() => handleNavigation('/menu')} aria-label={t('Գլխավոր մենյու')} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>

       {/* Հիմնական նավիգացիա (Main Navigation) */}
        <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center min-h-16 sm:min-h-20 py-2 gap-2 sm:gap-4 lg:gap-6">
            <div className="flex items-center gap-3 sm:gap-5 lg:gap-7 xl:gap-10 min-w-0">
              <div
                onClick={() => handleNavigation('/')}
                className="flex items-center cursor-pointer shrink-0 select-none"
              >
                <span className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-gray-700 leading-none">
                  evoca
                </span>
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
              </div>

              <nav className="hidden md:flex flex-wrap lg:flex-nowrap items-center gap-x-2.5 lg:gap-x-4 xl:gap-x-6 2xl:gap-x-7 gap-y-1 text-xs lg:text-[13px] xl:text-[15px] min-w-0">
                <button
                  onClick={() => handleNavigation('/hy/business')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('Վարկեր')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/leasing-evoca')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('լիզինգ')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/business-account-opening-and-services')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('Հաշիվներ')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/business-classical-deposit')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('Ավանդներ')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/business-investment-services')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('Արժեթղթերի շուկա')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/guarantee')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('Առևտրի ֆինանսավորում')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/v-pos-terminal')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('Դիջիթալ')}
                </button>
                <button
                  onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')}
                  className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {t('Այլ')}
                </button>
              </nav>
            </div>

            <div className="shrink-0">
              <button
                onClick={() => handleNavigation('/evoca-online')}
                className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-3.5 py-2 sm:px-5 sm:py-2.5 lg:px-6 lg:py-3 text-xs sm:text-sm xl:text-[15px] rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none whitespace-nowrap"
              >
                {t('EvocaONLINE')}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
      <div className="bg-purple-800 text-white shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 h-12 items-center text-sm font-medium overflow-x-auto">
            <button onClick={() => handleNavigation('/hy/business-loans')} className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 whitespace-nowrap">{t('Բիզնես վարկեր')}</button>
          </nav>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 w-full">
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-14 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden">
          <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              {t('Վարկային գիծ')}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
              {t('Եթե Դուք ունեք կազմակերպություն կամ անհատ ձեռնարկատեր եք և ցանկանում եք մշտապես ունենալ հասանելի վարկային միջոցներ, ապա կարող եք օգտվել Evocabank-ի վերականգնվող և չվերականգնվող վարկային գծերից:')}
            </p>
          </div>
          <div className="w-full flex justify-center">
            <img
              src="https://www.evoca.am/images-cache/loans/1/1614866565994/560x400.png"
              alt={t('Արագ բիզնես վարկ')}
              className="w-full max-w-xs sm:max-w-md lg:max-h-80 object-contain drop-shadow-md"
            />
          </div>
        </div>
      </section>

      {/* BREADCRUMBS & BACK BUTTON */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 w-full">
        <button
          onClick={() => navigate('/hy/business')}
          className="flex items-center space-x-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit cursor-pointer font-medium text-xs sm:text-sm shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('Վերադառնալ')}</span>
        </button>

        <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 overflow-x-auto pb-1 sm:pb-0">
          <button onClick={() => handleNavigation('/')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0"><Home className="w-4 h-4" /></button>
          <span>›</span>
          <button onClick={() => handleNavigation('/hy/business')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t('Բիզնես')}</button>
          <span>›</span>
          <button onClick={() => handleNavigation('/hy/business-loans')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t('Վարկեր')}</button>
          <span>›</span>
          <button onClick={() => handleNavigation('/hy/business-loans')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t('Բիզնես վարկեր')}</button>
          <span>›</span>
          <span className="text-gray-800 font-medium shrink-0">
            {t('Վարկային գիծ')}
          </span>
        </div>
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10 sm:space-y-16 w-full">

        {/* Ներդիրների կոճակներ (Tabs) */}
        <div className="flex border-b border-gray-200 space-x-6 sm:space-x-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('about')}
            className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap transition-colors border-b-2 cursor-pointer ${
              activeTab === 'about'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Վարկի մասին')}
          </button>
          <button
            onClick={() => setActiveTab('conditions')}
            className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap transition-colors border-b-2 cursor-pointer ${
              activeTab === 'conditions'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Պայմաններ և սակագներ')}
          </button>
        </div>

        {/* ԲՈՎԱՆԴԱԿՈՒԹՅԱՆ ՓՈՓՈԽՎՈՂ ՀԱՏՎԱԾԸ (ԿԱԽՎԱԾ ԸՆՏՐՎԱԾ ԹԱԲԻՑ) */}
        {activeTab === 'about' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg">
              <p>
                {t('Վարկային գծերը տրամադրվում են Հայաստանի ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական և անհատ ձեռնարկատեր անձանց՝ բիզնես վարկերի համար սահմանված տոկոսադրույքներով, մինչև 5 տարի մարման ժամկետով, դրամով կամ արտարժույթով՝ շրջանառու կապիտալի համալրման նպատակով: Կարող եք օգտվել հետևյալ վարկային գծերից՝')}
              </p>

              <ul className="space-y-3 sm:space-y-4 pl-5 list-disc text-gray-600 text-sm sm:text-base">
                <li>
                  <strong className="text-gray-900">{t('Վարկային գիծ վերականգնվող')}</strong>, {t('որի դեպքում կարող եք հաստատված վարկային գծի սահմանաչափում և գործելու ժամանակահատվածում պարբերաբար մարումներ կատարել և մնացորդի սահմաններում միջոցներ ստանալ վարկային գծից: Ընդ որում՝ վարկային գծի չօգտագործված մասի վրա սահմանվում է')} <strong className="text-gray-900">{t('0-3%')}</strong> {t('տարեկան տոկոսադրույք:')}
                </li>
                <li>
                  <strong className="text-gray-900">{t('Չվերականգնվող վարկային գիծ')}</strong>, {t('որի դեպքում վարկային գիծը տրամադրում ենք մաս-մաս, և կատարված մարումներից հետո վարկային գծի սահմանաչափը չի վերականգնվում, ընդ որում՝ չօգտագործված մասի վրա տոկոսների հաշվարկում չի կատարվում:')}
                </li>
              </ul>

              <p className="text-xs sm:text-sm text-gray-500 pt-2">
                {t('Վարկերը կարող եք ձևակերպել մեր Գլխամասային գրասենյակում և ցանկացած մասնաճյուղում (բացառությամբ «Էրեբունի», «Երևան Մոլ», «Հանրապետություն» մասնաճյուղերի):')}
              </p>
            </div>

            {/* Աջ կողմի վիճակագրական տուփը (Rates Box) */}
            <div className="lg:col-span-5 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm space-y-5 sm:space-y-6">
              <div className="flex space-x-3 pb-2">
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm">դ</span>
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm">$</span>
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm">€</span>
              </div>

              <div className="border-b border-gray-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t('մինչև')}</p>
                  <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">{t('1.5 մլրդ. ֏')}</span>
                </div>
                <div className="sm:text-right">
                  <span className="text-gray-700 font-medium text-sm sm:text-base">{t('Սահմանաչափ')}</span>
                </div>
              </div>

              <div className="border-b border-gray-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t('մինչև')}</p>
                  <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">{t('5 տարի')}</span>
                </div>
                <div className="sm:text-right">
                  <span className="text-gray-700 font-medium text-sm sm:text-base">{t('Մարման ժամկետ')}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t('սկսած')}</p>
                  <span className="text-xl sm:text-2xl font-extrabold text-purple-700">{t('6%-ից')}</span>
                </div>
                <div className="sm:text-right">
                  <span className="text-gray-700 font-medium text-sm sm:text-base">{t('Տոկոսադրույք')}</span>
                </div>
              </div>
            </div>
          </div>
        )}
 {activeTab === 'conditions' && (
          <div className="space-y-6 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100">
            <h3 className="text-lg sm:text-xl font-bold text-purple-900 mb-4">
              {t('Վարկավորման մանրամասն պայմաններ')}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs sm:text-sm text-gray-700 border-collapse border border-purple-100 rounded-2xl overflow-hidden">
                <tbody>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 w-12 text-center align-top">1.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 w-1/3 align-top">{t('Վարկային գիծ')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-1">
                      <p>• {t('Վերականգնվող վարկային գիծ / Վերականգնվող վարկային գիծ գրաֆիկական մարումով')}</p>
                      <p>• {t('Չվերականգնվող վարկային գիծ / Չվերականգնվող վարկային գիծ գրաֆիկական մարումով')}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">2.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Արժույթ')}</td>
                    <td className="p-3 sm:p-4 align-top">{t('ՀՀ դրամ, ԱՄՆ դոլար, Եվրո')}</td>
                  </tr>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">3.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Վարկառու')}</td>
                    <td className="p-3 sm:p-4 align-top">{t('Հայաստանի ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական անձ, անհատ ձեռնարկատեր')}</td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">4.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Նպատակ')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-2">
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">{t('Վերականգնվող վարկային գծի դեպքում՝')}</p>
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t('Շրջանառու միջոցների համալրում')},</li>
                          <li>{t('Ընթացիկ ծախսերի ֆինանսավորում')},</li>
                          <li>{t('Կրեդիտորական պարտքի մարում')}:</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">{t('Չվերականգնվող վարկային գծի դեպքում՝')}</p>
                        <ul className="list-disc pl-4 space-y-1">
                          <li>{t('Կապիտալ ներդրումների իրականացում/հիմնական միջոցների ձեռքբերում')},</li>
                          <li>{t('Նախագծերի ֆինանսավորում')},</li>
                          <li>{t('Շրջանառու միջոցների համալրում')},</li>
                          <li>{t('Ընթացիկ ծախսերի ֆինանսավորում')},</li>
                          <li>{t('Կրեդիտորական պարտքի մարում')},</li>
                          <li>{t('Այլ նպատակներ')}:</li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">5.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Սահմանաչափ')}</td>
                    <td className="p-3 sm:p-4 align-top">{t('5,000,001 - 1,500,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ')}</td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">6.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Տրամադրման եղանակ')}</td>
                    <td className="p-3 sm:p-4 align-top">{t('Անկանխիկ')}</td>
                  </tr>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">7.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Մարման ժամկետ')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-1">
                      <p>{t('12-60 ամիս')}</p>
                      <p className="text-xs text-gray-500">{t('Առավելագույնը 84 ամիս կարող է դիտարկվել, եթե նպատակը կապիտալ ներդրումների իրականացումն է, հիմնական միջոցների ձեռքբերումը, նախագծերի ֆինանսավորումը:')}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">8.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Մարման եղանակ')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-2">
                      <p>{t('Վարկային գծի դեպքում՝ մայր գումարը միանվագ ժամկետի վերջում, տոկոսագումարը՝ ամսական:')}</p>
                      <p className="font-semibold">{t('Գրաֆիկական մարումով վարկային գծի դեպքում՝')}</p>
                      <ul className="list-disc pl-4 space-y-1">
                        <li>{t('«Անուիտետային»')}</li>
                        <li>{t('«Զսպանակաձև»')}</li>
                        <li>{t('Կողմերի համաձայնությամբ կարող է սահմանվել այլ ժամանակացույց')}</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">9.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Տարեկան տոկոսադրույք')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-1">
                      <p>• {t('ՀՀ Դրամ՝ սկսած 12%-ից')}</p>
                      <p>• {t('ԱՄՆ Դոլար՝ սկսած 8%-ից')}</p>
                      <p>• {t('Եվրո՝ սկսած 6%-ից')}</p>
                      <p className="text-xs text-gray-500">{t('Տարեկան տոկոսադրույքը սահմանվում է՝ հաշվի առնելով Հաճախորդի կողմից Բանկի հետ համագործակցության շրջանակը, վարկավորման պայմանները, Բանկի վարկունակության չափանիշներին բավարարման աստիճանը, հաճախորդից ստացվող կամ ակնկալվող ոչ տոկոսային եկամուտը և այլն:')}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">10.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Վարկի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-1">
                      <p>• {t('Ժամկետանց վարկի դեպքում՝ օրական 0.015%-ի չափով')}</p>
                      <p>• {t('Ժամկետանց տոկոսագումարների դեպքում՝ օրական 0.1%-ի չափով')}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">11.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Վարկային սահմանաչափի չօգտագործված մասի տարեկան տոկոսադրույք')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-1">
                      <p>• <strong className="text-gray-900">{t('Վերականգնվող վարկային գծի դեպքում՝')}</strong> {t('0 - 3%')}</p>
                      <p>• <strong className="text-gray-900">{t('Չվերականգնվող վարկային գծի դեպքում՝')}</strong> -------</p>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">12.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Ապահովում')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-1">
                      <p>• {t('Գրավ և/կամ')}</p>
                      <p>• {t('Երաշխավորություն')}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">13.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Երաշխավոր')}</td>
                    <td className="p-3 sm:p-4 align-top">{t('ՀՀ ռեզիդենտ իրավաբանական անձ, ֆիզիկական անձ (ըստ անհրաժեշտության)')}</td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">14.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Վարկային սահմանաչափի տրամադրման միանվագ վճար')}</td>
                    <td className="p-3 sm:p-4 align-top">{t('Պայմանագրային գումարի 0.5%, առավելագույնը 100,000 ՀՀ դրամ')}</td>
                  </tr>
                  <tr className="border-b border-purple-100 bg-purple-50/30">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">15.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Այլ ծախսեր')}</td>
                    <td className="p-3 sm:p-4 align-top space-y-1">
                      <p>• {t('ՀՀ պետական իրավասու մարմիններում գրավի պետական գրանցման վճար, գրավի պայմանագրի վավերացման և գրանցման համար')}</p>
                      <p>• {t('Գրավադրվող արժեքների գնահատման ծառայության վճար')}</p>
                      <p>• {t('Նոտարական ծառայությունների վճար')}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-purple-100">
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">16.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Լրացուցիչ դրույթ')}</td>
                    <td className="p-3 sm:p-4 align-top text-xs text-gray-600">
                      {t('Վերականգնվող/չվերականգնվող վարկային գիծը կարող է տրամադրվել վարկային պայմանագրի գործողության ժամկետի սահմանված ժամանակահատվածի համար, տվյալ ժամանակահատվածի ավարտից հետո մինչև վարկային պայմանագրի գործողության ժամկետի ավարտը ձևավորվում է մայր գումարի մարման գրաֆիկ:')}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-bold text-gray-900 text-center align-top">17.</td>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900 align-top">{t('Զգուշացում')}</td>
                    <td className="p-3 sm:p-4 align-top text-red-600 space-y-2 text-xs">
                      <p>• {t('Տոկոսագումարների և վարկի գումարի մարումները ժամանակին չկատարելու դեպքում գրավադրված գույքը կարող է օրենքով սահմանված կարգով ԲՌՆԱԳԱՆՁՎԵԼ, իսկ ձեր մասին տեղեկատվությունը կգրանցվի Վարկային ռեգիստրում (ինչը հետագայում կարող է խոչընդոտել նոր վարկերի ստացմանը):')}</p>
                      <p>• {t('Վարկային պարտավորությունների չկատարման հետևանքով գրավի հաշվին պարտավորությունները մարելու դեպքում, եթե վարկառուի վարկային պարտավորությունները ծածկելու համար գրավի արժեքը չի բավարարում, ապա մենք (գործող օրենսդրության համաձայն) հնարավորություն ունենք կատարել վարկային պարտավորությունների մարումներ ձեր այլ գույքի հաշվին (առկայության դեպքում):')}</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Այլ քարտեր բաժին (Swiper Սլայդեր) */}
        <div className="pt-8 sm:pt-12 border-t border-gray-100">
          <div className="relative">
            <div>
              {/* Վերնագիր և նավիգացիայի կոճակներ */}
              <div className="flex justify-between items-center mb-4 sm:mb-6 gap-3">
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">{t('Այլ վարկեր')}</h2>
                <div className="flex space-x-2 shrink-0">
                  <button className="swiper-button-prev-custom w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 shadow-sm cursor-pointer transition-colors">
                    ❮
                  </button>
                  <button className="swiper-button-next-custom w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 shadow-sm cursor-pointer transition-colors">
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
                      className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer h-full block"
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

      {/* Ֆութերը (Footer) */}
      <Footer />
    </div>
  );
}