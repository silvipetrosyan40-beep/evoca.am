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

const INVESTOR_PRESENTATIONS = [
  {
    year: '2026',
    items: [
      { label: 'Q1 2026', image: 'https://www.evoca.am/images-cache/presentations/1/178056974111/310x249.jpg' },
      { label: 'Q2 2026', image: 'https://www.evoca.am/images-cache/presentations/1/17878389620338/310x249.png' },
      { label: 'Q3 2026', image: 'https://www.evoca.am/images-cache/presentations/1/17936881194348/310x249.png' },
    ],
  },
  {
    year: '2025',
    items: [
      { label: 'Q1 2025', image: 'https://www.evoca.am/images-cache/presentations/1/1770815788229/310x249.jpg' },
      { label: 'Q2 2025', image: 'https://www.evoca.am/images-cache/presentations/1/1770815788229/310x249.jpg' },
      { label: 'Q3 2025', image: 'https://www.evoca.am/images-cache/presentations/1/1770815788229/310x249.jpg' },
      { label: 'Q4 2025', image: 'https://www.evoca.am/images-cache/presentations/1/1770815788229/310x249.jpg' },
    ],
  },
  {
    year: '2024',
    items: [
      { label: 'Q1 2024', image: 'https://www.evoca.am/images-cache/presentations/1/17302985228644/310x249.png' },
      { label: 'Q2 2024', image: 'https://www.evoca.am/images-cache/presentations/1/17302985228644/310x249.png' },
      { label: 'Q3 2024', image: 'https://www.evoca.am/images-cache/presentations/1/17302985228644/310x249.png' },
      { label: 'Q4 2024', image: 'https://www.evoca.am/images-cache/presentations/1/17302985228644/310x249.png' },
    ],
  },
  {
    year: '2023',
    items: [
      { label: 'Q1 2023', image: 'https://www.evoca.am/images-cache/presentations/1/17302968217456/310x249.jpg' },
      { label: 'Q2 2023', image: 'https://www.evoca.am/images-cache/presentations/1/17302968217456/310x249.jpg' },
      { label: 'Q3 2023', image: 'https://www.evoca.am/images-cache/presentations/1/17302968217456/310x249.jpg' },
      { label: 'Q4 2023', image: 'https://www.evoca.am/images-cache/presentations/1/17302968217456/310x249.jpg' },
    ],
  },
  {
    year: '2022',
    items: [
      { label: 'Q1 2022', image: 'https://www.evoca.am/images-cache/presentations/1/16524487203697/310x249.jpg' },
      { label: 'Q2 2022', image: 'https://www.evoca.am/images-cache/presentations/1/16524487203697/310x249.jpg' },
      { label: 'Q3 2022', image: 'https://www.evoca.am/images-cache/presentations/1/16524487203697/310x249.jpg' },
    ],
  },
  {
    year: '2021',
    items: [
      { label: 'Q1 2021', image: 'https://www.evoca.am/images-cache/presentations/1/16214240534691/310x249.jpg' },
      { label: 'Q2 2021', image: 'https://www.evoca.am/images-cache/presentations/1/16214240534691/310x249.jpg' },
      { label: 'Q3 2021', image: 'https://www.evoca.am/images-cache/presentations/1/16214240534691/310x249.jpg' },
      { label: 'Q4 2021', image: 'https://www.evoca.am/images-cache/presentations/1/16214240534691/310x249.jpg' },
    ],
  },
  {
    year: '2020',
    items: [
      { label: 'Q1 2020', image: 'https://www.evoca.am/images-cache/presentations/1/16164091530204/310x249.jpg' },
      { label: 'Q2 2020', image: 'https://www.evoca.am/images-cache/presentations/1/16164091530255/310x249.png' },
      { label: 'Q3 2020', image: 'https://www.evoca.am/images-cache/presentations/1/16164091530255/310x249.png' },
      { label: 'Q4 2020', image: 'https://www.evoca.am/images-cache/presentations/1/16164091530255/310x249.png' },
    ],
  },
  {
    year: '2019',
    items: [
      { label: 'Q3 2019', image: 'https://www.evoca.am/images-cache/presentations/1/16164099260851/310x249.png' },
      { label: 'Q4 2019', image: 'https://www.evoca.am/images-cache/presentations/1/16164099260851/310x249.png' },
    ],
  },
];

const DownloadIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
    />
  </svg>
);

export default function GeneralInformationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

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
  const isAnnouncementsActive = currentPath.includes('/about/announcements');
  const isReportsActive =
    currentPath.includes('/about/reports') ||
    (!isTariffsActive &&
      !isAnnouncementsActive &&
      !currentPath.includes('/about/evoca') &&
      currentPath !== '/hy/about');
  const isAboutEvocaActive =
    !isTariffsActive && !isReportsActive && !isAnnouncementsActive;

  // Մանուշակագույն բարի ակտիվ բաժինների ստուգում
  const isAuditActive = currentPath.includes('/reports/audit');
  const isFinancialActive = currentPath.includes('/reports/financial');
  const isSemiannualActive = currentPath.includes('/reports/semiannual');
  const isAnnualActive = currentPath.includes('/reports/annual');
  const isInvestorsActive =
    currentPath.includes('/reports/investors') ||
    (!isAuditActive &&
      !isFinancialActive &&
      !isSemiannualActive &&
      !isAnnualActive);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleSelectLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('i18nextLng', langCode);
    document.documentElement.lang = langCode;
    setIsLangOpen(false);
  };

  const getTopNavClass = (isActive) =>
    `pb-0.5 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 transition-colors ${
      isActive
        ? 'font-semibold text-purple-700 hover:text-purple-900 border-b-2 border-purple-700'
        : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
    }`;

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* ԱԲՈՒԹԻ ՀԵԴԵՐ (Լոգո, Մենյու, Երկրորդային մանուշակագույն բար) */}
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
            {/* ձախ կողմ՝ լոգո և հիմնական մենյու */}
            <div className="flex items-center gap-6 sm:gap-10 lg:gap-12 min-w-0">
              {/* Evoca լոգո */}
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

              {/* Հիմնական նավարկություն */}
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

            {/* Աջ կողմ՝ EvocaONLINE կոճակ */}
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

          {/* Ներքին մանուշակագույն երկրորդային ենթաբաժինների բար */}
          <div className="bg-purple-800 text-white shadow-sm">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
              <nav className="flex flex-wrap gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-1.5 py-2.5 sm:py-3 items-center text-xs sm:text-sm font-medium">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer border-none whitespace-nowrap shrink-0 ${
                    isAuditActive
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Աուդիտորական եզրակացություն')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports/financial')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer border-none whitespace-nowrap shrink-0 ${
                    isFinancialActive
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ֆինանսական հաշվետվություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports/investors')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer border-none whitespace-nowrap shrink-0 ${
                    isInvestorsActive
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ներդրողների համար')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports/semiannual')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer border-none whitespace-nowrap shrink-0 ${
                    isSemiannualActive
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Կիսամյակային հաշվետվություն')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports/annual')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer border-none whitespace-nowrap shrink-0 ${
                    isAnnualActive
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Տարեկան հաշվետվություն')}
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-10 sm:mb-16 min-w-0">
          {/* Breadcrumbs */}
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
              onClick={() => handleNavigation('/hy/about/reports')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Հաշվետվություններ')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold break-words">
              {t('Ներդրողների համար')}
            </span>
          </div>

          <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-6 sm:py-12 text-[#1d2b36] space-y-6 sm:space-y-10 text-xs sm:text-sm md:text-base min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-purple-900 break-words">
              {t('Ներդրողների համար')}
            </h1>

            {INVESTOR_PRESENTATIONS.map((group) => (
              <div key={group.year} className="space-y-3 sm:space-y-4 min-w-0">
                <h3 className="font-bold text-purple-900 text-base sm:text-lg">
                  {group.year}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-purple-50/40 p-3.5 sm:p-6 rounded-2xl border border-purple-100 shadow-sm min-w-0">
                  {group.items.map((item) => (
                    <div
                      key={item.label}
                      className="group bg-white border border-purple-100 rounded-xl overflow-hidden shadow-sm hover:border-purple-300 transition-all duration-300 flex flex-col cursor-pointer min-w-0"
                    >
                      {/* Ամեն քարտ ունի իր առանձին image դաշտը */}
                      <div className="w-full h-36 bg-purple-100/50 flex items-center justify-center overflow-hidden relative">
                        <img
                          src={item.image}
                          alt={item.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <div className="p-3 sm:p-4 flex items-center justify-between gap-2 bg-white border-t border-purple-50 min-w-0">
                        <span className="font-semibold text-purple-900 text-xs sm:text-sm truncate">
                          {item.label}
                        </span>
                        <div className="p-1.5 bg-purple-50 text-purple-700 rounded-lg group-hover:bg-purple-700 group-hover:text-white transition-colors shrink-0">
                          <DownloadIcon />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}