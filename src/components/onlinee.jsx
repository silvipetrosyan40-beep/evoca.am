import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, Globe, ChevronDown, MapPin, HelpCircle, Search, Menu } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export default function GeneralInformationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  // Պահում ենք բացված կատեգորիաների անունները
  const [openCategories, setOpenCategories] = useState({
    'Ավանդների սակագներ': true,
  });
  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'hy').slice(0, 2);
  const currentPath = location.pathname;

  // Ամենավերևի մենյուի ակտիվ բաժինների ստուգում
  const isIndividualActive =
    currentPath.includes('/loans') || currentPath.includes('/individual');
  const isBusinessActive = currentPath.includes('/business');
  const isInstantPaymentsActive =
    currentPath.includes('/instant-payments') ||
    currentPath.includes('/akntartayinvcharumner');
  const isAboutActive = currentPath.includes('/about');
  const isNewsActive =
    currentPath.includes('/news') || currentPath.includes('/all-news');
  const isBlogActive = currentPath.includes('/blog');
  const isCareerActive = currentPath.includes('/career');

  // Երկրորդ սպիտակ մենյուի ակտիվ բաժինների ստուգում
  const isTariffsActive = currentPath.includes('/about/tariffs');
  const isReportsActive = currentPath.includes('/about/reports');
  const isAnnouncementsActive = currentPath.includes('/about/announcements');
  const isAboutEvocaActive =
    isAboutActive && !isTariffsActive && !isReportsActive && !isAnnouncementsActive;

  // Մանուշակագույն բարի ակտիվ բաժինների ստուգում
  const isCorporateLoans = currentPath.includes('/corporate-loans');
  const isDeposits = currentPath.includes('/deposits');
  const isArchive = currentPath.includes('/archive');
  const isCommissions =
    currentPath.includes('/commissions') ||
    currentPath.includes('/cards/') ||
    currentPath.includes('/accounts/') ||
    currentPath.includes('/transfers/') ||
    currentPath.includes('/other/');
  const isIndividualLoans =
    !isCorporateLoans && !isDeposits && !isArchive && !isCommissions;

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleSelectLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('i18nextLng', langCode);
    document.documentElement.lang = langCode;
    setIsLangOpen(false);
  };

  const toggleCategory = (categoryName) => {
    setOpenCategories((prev) => ({
      ...prev,
      [categoryName]: !prev[categoryName],
    }));
  };

  const getTopNavClass = (isActive) =>
    `pb-0.5 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 transition-colors ${
      isActive
        ? 'font-semibold text-purple-700 hover:text-purple-900 border-b-2 border-purple-700'
        : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
    }`;

  const categories = [
    {
      name: 'Ավանդների սակագներ',
      subitems: [
        { title: 'Դասական ավանդ', path: '/hy/about/tariffs/deposits' },
        { title: 'Evoca Online Ավանդ', path: '/hy/about/tariffs/deposits/online' },
        { title: 'Մանկական ավանդ', path: '/hy/about/tariffs/deposits/children' },
      ],
    },
  ];

  const paymentCardsData = [];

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
                  className={getTopNavClass(isIndividualActive)}
                >
                  {t('Անհատ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className={getTopNavClass(isBusinessActive)}
                >
                  {t('Բիզնես')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                  className={getTopNavClass(isInstantPaymentsActive)}
                >
                  {t('Ակնթարթային վճարումներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className={getTopNavClass(isAboutActive)}
                >
                  {t('Մեր մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/all-news')}
                  className={getTopNavClass(isNewsActive)}
                >
                  {t('Նորություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/blog')}
                  className={getTopNavClass(isBlogActive)}
                >
                  {t('Բլոգ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/career')}
                  className={getTopNavClass(isCareerActive)}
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
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isAboutEvocaActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
                >
                  {t('Evoca-ի մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs')}
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isTariffsActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
                >
                  {t('Սակագներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports')}
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isReportsActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
                >
                  {t('Հաշվետվություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/announcements')}
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isAnnouncementsActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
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
                  onClick={() => handleNavigation('/hy/about/tariffs')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isIndividualLoans
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Վարկեր ֆիզիկական անձանց')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/corporate-loans')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isCorporateLoans
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Վարկեր իրավաբանական անձանց')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/commissions')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isCommissions
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Միջնորդավճարների սակագները')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/deposits')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isDeposits
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ավանդների սակագներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/archive')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isArchive
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Արխիվ')}
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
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
              onClick={() => handleNavigation('/hy/about/tariffs')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Սակագներ')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold break-words">
              {t('Ավանդների սակագներ')}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 min-w-0">
            {/* Ձախ կողմի բացվող-փակվող մենյու */}
            <div className="lg:col-span-4 space-y-2.5 sm:space-y-3 min-w-0">
              {categories.map((cat, idx) => {
                const isOpen = !!openCategories[cat.name];
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all min-w-0"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(cat.name)}
                      className={`w-full flex items-center justify-between p-3.5 sm:p-4 text-left font-semibold text-xs sm:text-sm transition-colors cursor-pointer border-none gap-2 ${
                        isOpen
                          ? 'text-purple-900 bg-purple-50/50'
                          : 'text-gray-700 hover:bg-gray-50 bg-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0 break-words">
                        {isOpen && (
                          <span className="w-1 h-5 bg-purple-700 rounded-full inline-block shrink-0"></span>
                        )}
                        <span>{t(cat.name)}</span>
                      </span>
                      <span
                        className={`text-purple-700 transition-transform duration-300 text-xs shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        ⌄
                      </span>
                    </button>

                    {isOpen && cat.subitems.length > 0 && (
                      <div className="px-3 sm:px-4 py-2.5 sm:py-3 space-y-1.5 sm:space-y-2 bg-purple-50/20 border-t border-purple-100/50 min-w-0">
                        {cat.subitems.map((sub, sIdx) => {
                          const isCurrentSub = sub.title === 'Evoca Online Ավանդ';
                          return (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => handleNavigation(sub.path)}
                              className={`w-full text-left text-xs py-1.5 pl-3 border-l-2 transition-colors cursor-pointer block break-words ${
                                isCurrentSub
                                  ? 'font-bold text-purple-700 border-purple-700 bg-purple-100/60'
                                  : 'font-semibold text-purple-900 border-purple-300 hover:bg-purple-100/50 bg-transparent'
                              }`}
                            >
                              {t(sub.title)}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Աջ կողմի աղյուսակ */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-6 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 break-words">
                {t('Evoca Online Ավանդ')}
              </h2>

              <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-6 sm:py-12 text-[#1d2b36] space-y-6 text-xs sm:text-sm md:text-base min-w-0">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-white shadow-sm rounded-lg overflow-hidden text-left text-xs md:text-sm">
                    <thead>
                      <tr className="bg-purple-50 text-purple-900 border-b border-purple-100">
                        <th className="p-3 font-semibold" rowSpan="2">
                          {t('Նվազագույն գումար և արժույթ')}
                        </th>
                        <th className="p-3 font-semibold" rowSpan="2">
                          {t('Տոկոսների վճարման եղանակը')}
                        </th>
                        <th
                          className="p-3 font-semibold text-center border-l border-purple-100"
                          colSpan="7"
                        >
                          {t('Ընդունման ժամկետներն ըստ օրերի քանակի')}
                        </th>
                      </tr>
                      <tr className="bg-purple-50/50 text-purple-800 text-xs border-b border-purple-100">
                        <th className="p-2 text-center border-l border-purple-100">
                          {t('31 - 90 օր')}
                        </th>
                        <th className="p-2 text-center">{t('91 - 180 օր')}</th>
                        <th className="p-2 text-center">{t('181 - 270 օր')}</th>
                        <th className="p-2 text-center">{t('271 - 365 օր')}</th>
                        <th className="p-2 text-center">{t('366 - 549 օր')}</th>
                        <th className="p-2 text-center">{t('550 - 730 օր')}</th>
                        <th className="p-2 text-center">{t('731 - 1825 օր')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      {/* 100,000 ՀՀ դրամ */}
                      <tr>
                        <td className="p-3 font-medium align-middle" rowSpan="3">
                          {t('100,000 ՀՀ դրամ')}
                        </td>
                        <td className="p-3">
                          {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100">4.50 %</td>
                        <td className="p-3 text-center">6.00 %</td>
                        <td className="p-3 text-center">7.00 %</td>
                        <td className="p-3 text-center">8.00 %</td>
                        <td className="p-3 text-center">9.75 %</td>
                        <td className="p-3 text-center">10.25 %</td>
                        <td className="p-3 text-center">10.75 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Ամսական տոկոսների վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          4.00 %
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">5.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">6.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">7.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">9.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">9.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">10.25 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Տոկոսները եռամսյա վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          -
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">5.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">6.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">7.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">9.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">9.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">10.25 %</td>
                      </tr>

                      {/* 200 ԱՄՆ դոլար */}
                      <tr className="border-t-2 border-purple-100">
                        <td className="p-3 font-medium align-middle" rowSpan="3">
                          {t('200 ԱՄՆ դոլար')}
                        </td>
                        <td className="p-3">
                          {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100">0.75 %</td>
                        <td className="p-3 text-center">2.00 %</td>
                        <td className="p-3 text-center">2.50 %</td>
                        <td className="p-3 text-center">3.00 %</td>
                        <td className="p-3 text-center">4.25 %</td>
                        <td className="p-3 text-center">4.75 %</td>
                        <td className="p-3 text-center">5.25 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Ամսական տոկոսների վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          0.50 %
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">1.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">4.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">4.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">5.00 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Տոկոսները եռամսյա վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          -
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">1.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">4.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">4.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">5.00 %</td>
                      </tr>

                      {/* 200 եվրո */}
                      <tr className="border-t-2 border-purple-100">
                        <td className="p-3 font-medium align-middle" rowSpan="3">
                          {t('200 եվրո')}
                        </td>
                        <td className="p-3">
                          {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100">0.35 %</td>
                        <td className="p-3 text-center">1.00 %</td>
                        <td className="p-3 text-center">1.50 %</td>
                        <td className="p-3 text-center">1.75 %</td>
                        <td className="p-3 text-center">2.25 %</td>
                        <td className="p-3 text-center">2.75 %</td>
                        <td className="p-3 text-center">3.25 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Ամսական տոկոսների վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          0.25 %
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">0.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">1.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">1.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">3.00 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Տոկոսները եռամսյա վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          -
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">0.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">1.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">1.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">2.50 %</td>
                        <td className="p-3 text-center border-t border-gray-100">3.00 %</td>
                      </tr>

                      {/* 30,000 ՌԴ Ռուբլի */}
                      <tr className="border-t-2 border-purple-100">
                        <td className="p-3 font-medium align-middle" rowSpan="3">
                          {t('30,000 ՌԴ Ռուբլի')}
                        </td>
                        <td className="p-3">
                          {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100">4.00 %</td>
                        <td className="p-3 text-center">5.00 %</td>
                        <td className="p-3 text-center">5.25 %</td>
                        <td className="p-3 text-center">5.50 %</td>
                        <td className="p-3 text-center">6.25 %</td>
                        <td className="p-3 text-center">-</td>
                        <td className="p-3 text-center">-</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Ամսական տոկոսների վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          3.75 %
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">4.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">5.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">5.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">6.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">-</td>
                        <td className="p-3 text-center border-t border-gray-100">-</td>
                      </tr>
                      <tr>
                        <td className="p-3 border-t border-gray-100">
                          {t('Տոկոսները եռամսյա վճարմամբ')}
                        </td>
                        <td className="p-3 text-center border-l border-gray-100 border-t border-gray-100">
                          -
                        </td>
                        <td className="p-3 text-center border-t border-gray-100">4.75 %</td>
                        <td className="p-3 text-center border-t border-gray-100">5.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">5.25 %</td>
                        <td className="p-3 text-center border-t border-gray-100">6.00 %</td>
                        <td className="p-3 text-center border-t border-gray-100">-</td>
                        <td className="p-3 text-center border-t border-gray-100">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {paymentCardsData.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden">
                  <table className="w-full text-left border-collapse text-sm text-gray-700">
                    <tbody>
                      {paymentCardsData.map((row) => (
                        <tr
                          key={row.id}
                          className="border-b border-purple-50 hover:bg-purple-50/10 transition-colors"
                        >
                          <td className="p-4 font-medium text-gray-500 w-16 text-center align-top border-r border-purple-50">
                            {row.id}.
                          </td>
                          <td className="p-4 font-semibold text-neutral-900 w-1/3 align-top border-r border-purple-50">
                            {t(row.title)}
                          </td>
                          <td className="p-4 text-gray-700 align-top whitespace-pre-line">
                            {t(row.desc)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-8 sm:py-12 text-[#1d2b36] space-y-6 sm:space-y-8 text-xs sm:text-sm md:text-base min-w-0">
                <ol className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed list-none p-0 m-0">
                  <li className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                    <span className="text-purple-700 font-bold shrink-0">1.</span>
                    <span className="min-w-0 break-words">
                      {t('Ավանդն ընդունվում է ֆիզիկական անձանցից')}{' '}
                      <strong className="text-purple-900">{t('բացառապես')}</strong>{' '}
                      {t('«EvocaTouch» կամ «EvocaOnline» հեռակառավարման համակարգերի միջոցով')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                    <span className="text-purple-700 font-bold shrink-0">2.</span>
                    <div className="min-w-0 break-words">
                      <span>
                        {t(
                          'Ավելացման հնարավորությամբ ավանդ ներդնելու դեպքում ՀՀ դրամով ավանդների համար սահմանվում է վերոհիշյալ սանդղակի տոկոսադրույքներից 0.5 %-ով պակաս տոկոսադրույք, իսկ ԱՄՆ դոլարով, եվրոյով և ՌԴ ռուբլով ավանդների համար սահմանվում է վերոհիշյալ սանդղակի տոկոսադրույքներից 0.25 %-ով պակաս տոկոսադրույք: Ավանդի համալրումները կարող են իրականացվել ինչպես Բանկի գործունեության վայրում, այնպես էլ «EvocaTouch» կամ «EvocaOnline» հեռակառավարման համակարգերի միջոցով: Ավանդատուն կարող է համալրել (ավելացնել) իր Ավանդի գումարը սկսած նվազագույնը 40,000 ՀՀ դրամից, 100 ԱՄՆ դոլարից, 100 եվրոյից կամ 10,000 ՌԴ ռուբլուց: Կատարված բոլոր համալրումների հանրագումարը չի կարող գերազանցել՝'
                        )}
                      </span>
                      <ul className="list-disc pl-5 mt-2 space-y-2">
                        <li>
                          {t(
                            'ՀՀ դրամի դեպքում Ավանդի ներդրման սկզբնական գումարի կրկնապատիկը'
                          )}
                        </li>
                        <li>
                          {t(
                            'ԱՄՆ դոլարի, եվրոյի և ՌԴ ռուբլու դեպքում Ավանդի ներդրման սկզբնական գումարը'
                          )}
                        </li>
                      </ul>
                      <p className="mt-2">
                        {t(
                          'Ավանդային պայմանագրի գործողության վերջին 3 (երեք) ամիսների ընթացքում Ավանդի գումարի համալրում չի թույլատրվում'
                        )}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                    <span className="text-purple-700 font-bold shrink-0">3.</span>
                    <span className="min-w-0 break-words">
                      {t('Ավանդի գումարի մասնակի նվազեցում չի թույլատրվում')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                    <span className="text-purple-700 font-bold shrink-0">4.</span>
                    <span className="min-w-0 break-words">
                      {t(
                        'Ավանդատուի պահանջով ավանդային պայմանագիրը ժամկետից շուտ լուծելու դեպքում Բանկը իրականացնում է Ավանդի տոկոսագումարների վերահաշվարկ հետևյալ դրույքաչափերով'
                      )}
                    </span>
                  </li>
                </ol>

                {/* Աղյուսակ */}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-white shadow-sm rounded-lg overflow-hidden text-left">
                    <thead>
                      <tr className="bg-purple-50 text-purple-900 border-b border-purple-100">
                        <th className="p-3 font-semibold w-1/3">{t('Ավանդի արժույթ')}</th>
                        <th className="p-3 font-semibold text-center" colSpan="2">
                          {t('Տարեկան տոկոսադրույք ըստ ժամկետների')}
                        </th>
                      </tr>
                      <tr className="bg-purple-50/50 text-purple-800 text-xs border-b border-purple-100">
                        <th></th>
                        <th className="p-2 text-center">{t('Մինչև 365 օր')}</th>
                        <th className="p-2 text-center">{t('366 - 1825 օր')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium">{t('ՀՀ դրամ')}</td>
                        <td className="p-3 text-center">0.5 %</td>
                        <td className="p-3 text-center">8.5 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">{t('ԱՄՆ դոլար')}</td>
                        <td className="p-3 text-center">0.1 %</td>
                        <td className="p-3 text-center">3.5 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">{t('Եվրո')}</td>
                        <td className="p-3 text-center">0.1 %</td>
                        <td className="p-3 text-center">1.5 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">{t('ՌԴ ռուբլի')}</td>
                        <td className="p-3 text-center">0.1 %</td>
                        <td className="p-3 text-center">5 %</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ol className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed list-none p-0 m-0">
                  <li className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                    <span className="text-purple-700 font-bold shrink-0">6.</span>
                    <span className="min-w-0 break-words">
                      {t('Ավանդի գումարի մասնակի նվազեցում չի թույլատրվում')}
                    </span>
                  </li>
                </ol>
              </div>

              <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-8 sm:py-12 text-[#1d2b36] space-y-6 sm:space-y-8 text-xs sm:text-sm md:text-base min-w-0">
                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <h3 className="text-purple-900 font-bold text-base md:text-lg">
                    {t('Լրացուցիչ պայմաններ')}
                  </h3>
                  <ol className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed list-none p-0 m-0">
                    <li className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                      <span className="text-purple-700 font-bold shrink-0">1.</span>
                      <span className="min-w-0 break-words">
                        {t(
                          'ՀՀ ռեզիդենտ հանդիսացող ավանդատուի ցանկության դեպքում Բանկը կարող է տրամադրել վճարային քարտ առանց տարեկան սպասարկման վճարի գանձման'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                      <span className="text-purple-700 font-bold shrink-0">2.</span>
                      <span className="min-w-0 break-words">
                        {t(
                          'Տրամադրվող վճարային քարտի տեսակները, ըստ ներդրվող ավանդի գումարի, սահմանվում է ստորև'
                        )}
                      </span>
                    </li>
                  </ol>
                </div>

                {/* Աղյուսակ */}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-white shadow-sm rounded-lg overflow-hidden text-left text-xs md:text-sm">
                    <thead>
                      <tr className="bg-purple-50 text-purple-900 border-b border-purple-100">
                        <th className="p-3 font-semibold">{t('Ավանդի արժույթ/Քարտի տեսակ *')}</th>
                        <th className="p-3 font-semibold">
                          {t('ArCa Classic/ Mastercard Standard/ Visa Classic')}
                        </th>
                        <th className="p-3 font-semibold">
                          {t('Mastercard Gold/Evoca Travel/Visa Platinum')}{' '}
                          <br />
                          <span className="text-xs font-normal text-gray-500">
                            {t('(ըստ հաճախորդի ընտրության)')}
                          </span>
                        </th>
                        <th className="p-3 font-semibold">{t('VISA Infinite')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      <tr>
                        <td className="p-3 font-medium">{t('ՀՀ դրամ')}</td>
                        <td className="p-3">{t('500,000 - 10,000,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('10,000,000 - 40,000,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('40,000,000 և ավել')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">{t('ԱՄՆ դոլար')}</td>
                        <td className="p-3">{t('1,000 - 25,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('25,000 - 100,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('100,000 և ավել')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">{t('Եվրո')}</td>
                        <td className="p-3">{t('1,000 - 20,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('20,000 - 100,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('100,000 և ավել')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">{t('ՌԴ ռուբլի')}</td>
                        <td className="p-3">{t('60,000 - 3,000,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('2,000,000 - 7,000,000 (ներառյալ)')}</td>
                        <td className="p-3">{t('7,000,000 և ավել')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ul className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed list-disc pl-5">
                  <li>
                    {t(
                      'Քարտերը տրամադրվում են տվյալ քարտային պրոդուկտի համար հասանելի արժույթով ըստ հաճախորդի ցանկության'
                    )}
                  </li>
                  <li>
                    {t(
                      'Հաճախորդի ցանկությամբ վերջինիս ընտանիքի անդամներին (ծնողներ, ամուսին/կին, չափահաս երեխաներ) կարող է տրամադրվել նույն դասի քարտ 50% զեղչով՝ բացառությամբ Infinite քարտի'
                    )}
                  </li>
                  <li>
                    {t(
                      'Մեկ ավանդի շրջանակներում տրամադրվում է մեկ անվճար քարտ ավանդատուի անունով: Ավանդատուի կողմից 1-ից ավել ավանդներ ներդնելու դեպքում յուրաքանչյուր ավանդը դիտարկվում է առանձին'
                    )}
                  </li>
                  <li>
                    {t(
                      'Ավանդի ժամկետը լրանալու կամ ավանդատուի կողմից Ավանդի պայմանագիրը ժամկետից շուտ դադարեցնելու դեպքում, Ավանդի ներդրման դիմաց տրամադրված վճարային քարտի սպասարկումը շարունակվում է իրականացվել առանց տարեկան սպասարկման վճարի գանձման, մինչև վճարային քարտի սպասարկման ժամկետի ավարտը, բացառությամբ Ավանդի ներդրման դիմաց տրամադրված Visa Infinite վճարային քարտերի'
                    )}
                  </li>
                  <li>
                    {t(
                      'Visa Infinite վճարային քարտապանների կողմից Ավանդի պայմանագիրը ժամկետից շուտ դադարեցվելու կամ Ավանդի ժամկետը լրանալու դեպքում Բանկն իրավունք ունի փակել նաև այդ Ավանդի ներդրման դիմաց տրամադրված Visa Infiite վճարային քարտը կամ հաճախորդի ցանկության դեպքում սկսել կիրառել տվյալ պահին Բանկում գործող սակագները և դրույքները'
                    )}
                  </li>
                  <li>
                    {t(
                      'Տրամադրվող հասանելի քարտի դասը որոշվում է քարտի բացման պահին ավանդի գումարի չափով: Ավանդի համալրման դեպքում, եթե հաճախորդը ցանկանում է ավելի բարձր դասի քարտ, ապա գործող քարտը պետք է փակվի և բացվի նոր ավելի բարձր դասի քարտ'
                    )}
                  </li>
                  <li>
                    {t('Քարտի վերթողարկումը գործողության ժամկետը լրանալու կամ այլ պատճառով, իրականացվում է.')}
                    <ul className="list-disc pl-5 mt-2 space-y-2">
                      <li>
                        {t(
                          'Անվճար, եթե հաճախորդի ավանդը գործում է, կամ եթե վերթողարկման պահին հաճախորդի անունով գործում է համապատասխան սահմանաչափով այլ ավանդ, և որի շրջանակներում հաճախորդին արդեն չի տրամադրվել անվճար քարտ'
                        )}
                      </li>
                      <li>
                        {t(
                          'Բանկի կողմից մատուցվող ծառայությունների սակագներով, եթե ավանդի ժամկետը լրացել է և չի երկարաձգվել'
                        )}
                      </li>
                    </ul>
                  </li>
                  <li>
                    {t(
                      'Քարտերի սպասարկման այլ սակագները և պայմանները՝ համաձայն Բանկի կողմից մատուցվող ծառայությունների սակագների և պայմանների'
                    )}
                  </li>
                </ul>

                <div className="space-y-4 pt-4 border-t border-gray-200">
                  <h3 className="text-purple-900 font-bold text-base md:text-lg">
                    {t('Ավանդի տարեկան տոկոսային եկամտաբերության չափը')}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {t(
                      'Տարեկան տոկոսային եկամտաբերությունը ըստ ավանդատեսակների՝ հաշվարկված ՀՀ Կենտրոնական բանկի կողմից սահմանված կարգով, կարող եք ծանոթանալ ստորև՝'
                    )}
                  </p>
                  <p className="text-xs text-gray-500 font-medium">
                    {t('ԱՏ - անվանական տոկոսադրույք')}
                    <br />
                    {t('ՏՏԵ - տարեկան տոկոսային եկամտաբերություն')}
                  </p>
                </div>

                <div className="space-y-6">
                  <h4 className="font-bold text-purple-900 text-sm md:text-base">
                    {t('EVOCA ONLINE ԱՎԱՆԴԱՏԵՍԱԿԻ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆ')}
                  </h4>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse bg-white shadow-sm rounded-lg overflow-hidden text-left text-xs md:text-sm">
                      <thead>
                        <tr className="bg-purple-50 text-purple-900 border-b border-purple-100">
                          <th className="p-3 font-semibold" rowSpan="2">
                            {t('Արժույթ')}
                          </th>
                          <th className="p-3 font-semibold text-center border-l border-purple-100" colSpan="2">
                            {t('31-90 օր')}
                          </th>
                          <th className="p-3 font-semibold text-center border-l border-purple-100" colSpan="2">
                            {t('91-180 օր')}
                          </th>
                          <th className="p-3 font-semibold text-center border-l border-purple-100" colSpan="2">
                            {t('181-270 օր')}
                          </th>
                        </tr>
                        <tr className="bg-purple-50/50 text-purple-800 text-xs border-b border-purple-100">
                          <th className="p-2 text-center border-l border-purple-100">
                            {t('Անվանական %-դրույք')}
                          </th>
                          <th className="p-2 text-center">
                            {t('Տարեկան %-ային եկամտաբերություն')}
                          </th>
                          <th className="p-2 text-center border-l border-purple-100">
                            {t('Անվանական %-դրույք')}
                          </th>
                          <th className="p-2 text-center">
                            {t('Տարեկան %-ային եկամտաբերություն')}
                          </th>
                          <th className="p-2 text-center border-l border-purple-100">
                            {t('Անվանական %-դրույք')}
                          </th>
                          <th className="p-2 text-center">
                            {t('Տարեկան %-ային եկամտաբերություն')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-gray-700">
                        <tr className="bg-purple-50/20 font-medium">
                          <td className="p-3 text-purple-900" colSpan="7">
                            {t('Տոկոսների ամսական վճարման դեպքում')}
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">AMD</td>
                          <td className="p-3 text-center border-l border-gray-100">4.00%</td>
                          <td className="p-3 text-center">4.07%</td>
                          <td className="p-3 text-center border-l border-gray-100">5.50%</td>
                          <td className="p-3 text-center">5.64%</td>
                          <td className="p-3 text-center border-l border-gray-100">6.50%</td>
                          <td className="p-3 text-center">6.70%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">USD</td>
                          <td className="p-3 text-center border-l border-gray-100">0.50%</td>
                          <td className="p-3 text-center">0.50%</td>
                          <td className="p-3 text-center border-l border-gray-100">1.75%</td>
                          <td className="p-3 text-center">1.76%</td>
                          <td className="p-3 text-center border-l border-gray-100">2.25%</td>
                          <td className="p-3 text-center">2.27%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">EUR</td>
                          <td className="p-3 text-center border-l border-gray-100">0.25%</td>
                          <td className="p-3 text-center">0.25%</td>
                          <td className="p-3 text-center border-l border-gray-100">0.75%</td>
                          <td className="p-3 text-center">0.75%</td>
                          <td className="p-3 text-center border-l border-gray-100">1.25%</td>
                          <td className="p-3 text-center">1.26%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">RUB</td>
                          <td className="p-3 text-center border-l border-gray-100">3.75%</td>
                          <td className="p-3 text-center">3.82%</td>
                          <td className="p-3 text-center border-l border-gray-100">4.75%</td>
                          <td className="p-3 text-center">4.85%</td>
                          <td className="p-3 text-center border-l border-gray-100">5.00%</td>
                          <td className="p-3 text-center">5.12%</td>
                        </tr>

                        <tr className="bg-purple-50/20 font-medium">
                          <td className="p-3 text-purple-900" colSpan="7">
                            {t('Տոկոսների եռամսյակային վճարման դեպքում')}
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">AMD</td>
                          <td className="p-3 text-center border-l border-gray-100">-</td>
                          <td className="p-3 text-center">-</td>
                          <td className="p-3 text-center border-l border-gray-100">5.50%</td>
                          <td className="p-3 text-center">5.61%</td>
                          <td className="p-3 text-center border-l border-gray-100">6.50%</td>
                          <td className="p-3 text-center">6.66%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">USD</td>
                          <td className="p-3 text-center border-l border-gray-100">-</td>
                          <td className="p-3 text-center">-</td>
                          <td className="p-3 text-center border-l border-gray-100">1.75%</td>
                          <td className="p-3 text-center">1.76%</td>
                          <td className="p-3 text-center border-l border-gray-100">2.25%</td>
                          <td className="p-3 text-center">2.27%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">EUR</td>
                          <td className="p-3 text-center border-l border-gray-100">-</td>
                          <td className="p-3 text-center">-</td>
                          <td className="p-3 text-center border-l border-gray-100">0.75%</td>
                          <td className="p-3 text-center">0.75%</td>
                          <td className="p-3 text-center border-l border-gray-100">1.25%</td>
                          <td className="p-3 text-center">1.26%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">RUB</td>
                          <td className="p-3 text-center border-l border-gray-100">-</td>
                          <td className="p-3 text-center">-</td>
                          <td className="p-3 text-center border-l border-gray-100">4.75%</td>
                          <td className="p-3 text-center">4.84%</td>
                          <td className="p-3 text-center border-l border-gray-100">5.00%</td>
                          <td className="p-3 text-center">5.09%</td>
                        </tr>

                        <tr className="bg-purple-50/20 font-medium">
                          <td className="p-3 text-purple-900" colSpan="7">
                            {t('Տոկոսների տարեկան կամ ժամկետի վերջում վճարելու դեպքում')}
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">AMD</td>
                          <td className="p-3 text-center border-l border-gray-100">4.50%</td>
                          <td className="p-3 text-center">4.50%</td>
                          <td className="p-3 text-center border-l border-gray-100">6.00%</td>
                          <td className="p-3 text-center">6.00%</td>
                          <td className="p-3 text-center border-l border-gray-100">7.00%</td>
                          <td className="p-3 text-center">7.00%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">USD</td>
                          <td className="p-3 text-center border-l border-gray-100">0.75%</td>
                          <td className="p-3 text-center">0.75%</td>
                          <td className="p-3 text-center border-l border-gray-100">2.00%</td>
                          <td className="p-3 text-center">2.00%</td>
                          <td className="p-3 text-center border-l border-gray-100">2.50%</td>
                          <td className="p-3 text-center">2.50%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">EUR</td>
                          <td className="p-3 text-center border-l border-gray-100">0.35%</td>
                          <td className="p-3 text-center">0.35%</td>
                          <td className="p-3 text-center border-l border-gray-100">1.00%</td>
                          <td className="p-3 text-center">1.00%</td>
                          <td className="p-3 text-center border-l border-gray-100">1.50%</td>
                          <td className="p-3 text-center">1.50%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">RUB</td>
                          <td className="p-3 text-center border-l border-gray-100">4.00%</td>
                          <td className="p-3 text-center">4.00%</td>
                          <td className="p-3 text-center border-l border-gray-100">5.00%</td>
                          <td className="p-3 text-center">5.00%</td>
                          <td className="p-3 text-center border-l border-gray-100">5.25%</td>
                          <td className="p-3 text-center">5.25%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}