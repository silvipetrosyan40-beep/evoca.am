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

  const [activeYear, setActiveYear] = useState(2026);
  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'hy').slice(0, 2);
  const currentPath = location.pathname;

  const isIndividualActive =
    currentPath.includes('/loans') || currentPath.includes('/individual');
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

  const historyData = {
    2026: {
      text: t(
        'Բանկը բացեց նոր «Աջափնյակ» մասնաճյուղը, կնքեց նոր միջազգային համագործակցության պայմանագրեր, մասնակցեց միջազգային կոնֆերանսների, արժանացավ հեղինակավոր մրցանակների և կյանքի կոչեց Երևանը գունավորող street art-ը:'
      ),
      image: 'https://www.evoca.am/images-cache/histories/1/17823049564741/450x330.png',
    },
    2025: {
      text: t(
        'Բանկը փոխեց իր կազմակերպաիրավական ձևը՝ ՓԲԸ-ից ԲԲԸ-ի: Evoca-ն և EBRD-ն ստորագրեցին համագործակցության համաձայնագիր: Ներկայացվեց Evoca Travel Card-ը: Մեկնարկեցին Evoca Partners Club-ը և Evoca Benefits նախագիծը:'
      ),
      image: 'https://www.evoca.am/images-cache/histories/1/17574211752061/450x330.png',
    },
    2024: {
      text: t(
        'Evocabank-ը ձեռք է բերել նոր միջազգային գործընկերներ, այդ թվում՝ EIB Global-ը, հովանավորել մի շարք նախագծեր, ներկայացրել իր նոր EvocaHOME օվերդրաֆտը, ինչպես նաև արժանացել միջազգային մրցանակների:'
      ),
      image: 'https://www.evoca.am/images-cache/histories/1/17240707281875/450x330.png',
    },
    2023: {
      text: t(
        'Evocabank-ը թողարկել է նոր, գերժամանակակից EvocaTOUCH 2 և EvocaINVEST հավելվածները: Գործընկերներին է ներկայացրել Evoca Digital քարտը, Action օնլայն վարկը, էլեկտրոնային ստորագրության e-Sign համակարգը:'
      ),
      image: 'https://www.evoca.am/images-cache/histories/1/17001230844576/450x330.jpg',
    },
    2022: {
      text: t(
        'Evoca-ն համալրել է կանոնադրական կապիտալը 3 մլրդ դրամով: Թողարկել է պարտատոմսեր: Ներկայացրել է Visa Vision քարտը: Հայփոստի հետ սկսել է համագործակցություն՝ հարմարավետ և հասանելի ֆինտեխ ծառայությունների գծով: Գործարկվել է Evoca mobile POS-ը:'
      ),
      image: 'https://www.evoca.am/images-cache/histories/1/16542512333235/450x330.png',
    },
    2021: {
      text: t(
        'Evoca-ի նոր, կրեատիվ լուծումներով կայքը Awwwards թիմի կողմից արժանացել է 2 մրցանակի: Բանկը ներկայացրել է իր Evoca Gift Card-ը: Բանկը 2 փուլով թողարկել է պարտատոմսեր, այդ թվում՝ online տարբերակով:'
      ),
      image: 'https://www.evoca.am/images-cache/histories/1/16448252170155/450x330.png',
    },
  };

  const years = [2026, 2025, 2024, 2023, 2022, 2021];

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* ԱԲՈՒԹԻ ՀԵԴԵՐ (Ամենավերևի բար, Լոգո, Մենյու, Երկրորդային մանուշակագույն բար) */}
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
                  className="font-semibold text-purple-700 hover:text-purple-900 pb-0.5 border-b-2 border-purple-700 bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap shrink-0"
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
                          handleNavigation('/online-apps/visa-infinite');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('Visa Infinite')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/online-apps/mastercard-gold');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('MasterCard Gold')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/online-apps/visa-gold');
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
                  className="text-purple-700 font-bold bg-transparent border-none cursor-pointer hover:text-purple-900 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Evoca-ի մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Սակագներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Հաշվետվություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/announcements')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap shrink-0"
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
                  onClick={() => handleNavigation('/hy/about')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/hy/about') &&
                    !currentPath.includes('/structure') &&
                    !currentPath.includes('/shareholders') &&
                    !currentPath.includes('/management') &&
                    !currentPath.includes('/partners') &&
                    !currentPath.includes('/awards') &&
                    !currentPath.includes('/csr') &&
                    !currentPath.includes('/group')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ընդհանուր')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/structure')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/structure')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Կառուցվածք')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/shareholders')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/shareholders')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Բաժնետերեր')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/management')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/management')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ղեկավարություն')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/partners')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/partners')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Գործընկերներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/awards')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/awards')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Մրցանակներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/csr')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/csr')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('CSR')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/group')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.includes('/group')
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Էվոկա ֆինանսական խումբ')}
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
              onClick={() => handleNavigation('/hy/about/evoca')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Evoca-ի մասին')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold break-words">
              {t('Ընդհանուր')}
            </span>
          </div>

          <div className="space-y-6 sm:space-y-10 min-w-0">
            {/* ԸՆԴՀԱՆՈՒՐ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ ԲԼՈԿ */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 min-w-0">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-5 sm:mb-8 break-words">
                {t('Ընդհանուր տեղեկատվություն')}
              </h1>

              <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-10 min-w-0">
                <div className="flex-1 space-y-3.5 sm:space-y-4 text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
                  <p className="break-words">
                    <strong className="text-purple-900 font-semibold">
                      {t('Evocabank')}
                    </strong>
                    {t(
                      '-ը արագ, պարզ և նորարար ծառայություններ մատուցող բանկ է, որն առանձնանում է տեղեկատվական նորագույն տեխնոլոգիաների ակտիվ կիրառմամբ:'
                    )}
                  </p>
                  <p className="break-words">
                    {t('Մենք հատուկ ուշադրություն ենք դարձնում մոբայլ ծառայությունների զարգացմանը:')}
                  </p>
                  <p className="break-words">
                    {t(
                      'Մենք աշխատում ենք mobile-first ֆորմատով՝ յուրաքանչյուր նոր ծառայություն նախագծելիս նախևառաջ հաշվի ենք առնում դրա՝ հավելվածով օգտագործման հարմարավետությունը:'
                    )}
                  </p>
                  <p className="break-words">
                    {t('Աշխարհը թվային է դառնում, և մենք պատրաստ ենք դրան:')}
                  </p>
                </div>

                <div className="w-full lg:w-[480px] h-52 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center bg-neutral-900 shadow-md">
                  <img
                    src="https://www.evoca.am/images-cache/about_pages/1/16201288751575/780x570.png"
                    alt={t('Evocabank Ընդհանուր տեղեկատվություն')}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* ՄԵՐ ՏԵՍԱԼԱԿԱՆԸ ԲԼՈԿ */}
            <div className="bg-purple-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm text-white min-w-0">
              <h2 className="text-xl sm:text-3xl font-extrabold mb-4 sm:mb-6 break-words">
                {t('Մեր տեսլականը')}
              </h2>
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className="w-8 sm:w-12 h-1 bg-white mt-2.5 sm:mt-3 shrink-0"></div>
                <p className="text-sm sm:text-base lg:text-xl leading-relaxed text-purple-100 break-words">
                  {t(
                    'Դառնալ գլոբալ ֆինտեխ գործընկեր, որը միավորում է լավագույն փորձն ու տեխնոլոգիական նորարարությունները հարմարավետ և ճկուն ծառայություններ ապահովելու համար:'
                  )}
                </p>
              </div>
            </div>

            {/* ՄԵՐ ԱՌԱՔԵԼՈՒԹՅՈՒՆԸ ԲԼՈԿ */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 space-y-5 sm:space-y-8 min-w-0">
              <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 break-words">
                {t('Մեր առաքելությունը')}
              </h2>

              <div className="relative rounded-2xl overflow-hidden shadow-sm min-h-[280px] sm:min-h-[380px] flex items-end">
                <div className="absolute inset-0 z-0">
                  <img
                    src="https://www.evoca.am/images-cache/about_pages/1/160992374514/946x430.jpg"
                    alt={t('Evocabank գրասենյակ')}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Կիսաթափանցիկ սպիտակ քարտ վրան */}
                <div className="relative z-10 m-3 sm:m-6 lg:m-8 p-4 sm:p-6 lg:p-8 bg-white/95 backdrop-blur-sm rounded-2xl border-l-4 border-purple-800 shadow-lg max-w-2xl">
                  <p className="text-gray-800 text-xs sm:text-base lg:text-lg leading-relaxed break-words">
                    {t(
                      'Որպես human-first և խելացի ֆինտեխ ընկերություն՝ մենք հնարավորություն ենք տալիս մարդկանց երազելու ավելի համարձակ, բիզնեսներին՝ բացահայտելու նոր հորիզոններ, և հասարակությանը՝ կառուցելու ավելի լավ ապագա:'
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* ԲԱՆԿԻ ՊԱՏՄՈՒԹՅՈՒՆԸ (TIMELINE) */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 font-sans min-w-0">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-6 sm:mb-8 break-words">
                {t('Բանկի պատմությունը')}
              </h2>

              {/* Ժամանակացույց (Timeline) */}
              <div className="relative flex items-center justify-between max-w-4xl mx-auto mb-8 sm:mb-12 px-1 sm:px-4 gap-1">
                {/* Հորիզոնական գիծ */}
                <div className="absolute left-2 right-2 sm:left-4 sm:right-4 top-[34px] sm:top-[38px] h-0.5 bg-purple-200 z-0"></div>

                {years.map((year) => {
                  const isActive = activeYear === year;
                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => setActiveYear(year)}
                      className="relative z-10 flex flex-col items-center bg-transparent border-none cursor-pointer group px-1"
                    >
                      <span
                        className={`text-xs sm:text-base lg:text-lg font-bold mb-2 transition-colors ${
                          isActive
                            ? 'text-purple-700'
                            : 'text-gray-400 group-hover:text-gray-600'
                        }`}
                      >
                        {year}
                      </span>
                      <div
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full transition-all ${
                          isActive
                            ? 'bg-purple-700 ring-4 ring-purple-100 scale-110'
                            : 'bg-gray-300 group-hover:bg-gray-400'
                        }`}
                      ></div>
                    </button>
                  );
                })}
              </div>

              {/* Բովանդակության բլոկ (Տեքստ և Նկար) */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 bg-gray-50/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-purple-50 min-w-0">
                <div className="flex-1 bg-white p-4 sm:p-6 lg:p-8 rounded-2xl shadow-sm border border-gray-100 min-w-0">
                  <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                    {historyData[activeYear].text}
                  </p>
                </div>

                <div className="w-full lg:w-[450px] h-52 sm:h-72 lg:h-[330px] rounded-2xl overflow-hidden shrink-0 shadow-md bg-white flex items-center justify-center">
                  <img
                    src={historyData[activeYear].image}
                    alt={`${t('Evocabank')} ${activeYear}`}
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                </div>
              </div>
            </div>

            {/* ԱՐԺԵՔՆԵՐ ԵՎ ԱՌԱՋՆԱՅՈՒԹՅՈՒՆՆԵՐ ԵՎ ԿՈՐՊՈՐԱՏԻՎ ՍՈՑԻԱԼԱԿԱՆ ՊԱՏԱՍԽԱՆԱՏՎՈՒԹՅՈՒՆ */}
            <div className="space-y-6 sm:space-y-12 font-sans max-w-7xl mx-auto my-4 sm:my-6 min-w-0">
              {/* Արժեքներ և առաջնայնություններ */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 min-w-0">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-6 sm:mb-8 break-words">
                  {t('Արժեքներ և առաջնայնություններ')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                  {/* Human-first */}
                  <div className="bg-gray-50/50 p-5 sm:p-6 rounded-2xl border border-purple-50 space-y-2.5 sm:space-y-3 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-purple-900 break-words">
                      {t('Human-first')}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">
                      {t(
                        'Առաջին տեղում միշտ մարդիկ են՝ մեր հաճախորդները, Evoca-թիմը և հասարակությունը: Չէ՞ որ աշխարհում ամեն ինչ արվում է մարդկանց կողմից մարդկանց համար:'
                      )}
                    </p>
                  </div>

                  {/* Նորարարություն */}
                  <div className="bg-gray-50/50 p-5 sm:p-6 rounded-2xl border border-purple-50 space-y-2.5 sm:space-y-3 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-purple-900 break-words">
                      {t('Նորարարություն')}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">
                      {t(
                        'Նորարարությունը մեր ԴՆԹ-ի մասն է, իսկ փոփոխությունն այսօր միակ հաստատունն է: Մենք բաց ենք և պատրաստակամ զարգանալու համար:'
                      )}
                    </p>
                  </div>

                  {/* Դրական ազդեցություն */}
                  <div className="bg-gray-50/50 p-5 sm:p-6 rounded-2xl border border-purple-50 space-y-2.5 sm:space-y-3 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-purple-900 break-words">
                      {t('Դրական ազդեցություն')}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">
                      {t(
                        'Մենք ձգտում ենք ունենալ դրական ազդեցություն և նպաստել աշխարհն ավելի լավը դարձնելուն:'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Կորպորատիվ սոցիալական պատասխանատվություն */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 min-w-0">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 break-words">
                  {t('Կորպորատիվ սոցիալական պատասխանատվություն')}
                </h2>

                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 break-words">
                  {t(
                    'Բանկը շարունակաբար աջակցություն է ցուցաբերում հանրության տարբեր խմբերին և հասարակական նախաձեռնություններին հետևյալ ոլորտներում՝'
                  )}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="flex items-start gap-3 bg-gray-50/50 p-4 sm:p-5 rounded-2xl border border-purple-50 min-w-0">
                    <div className="w-3 h-3 bg-purple-700 rounded-full mt-1.5 shrink-0"></div>
                    <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed break-words">
                      {t('Նորագույն տեխնոլոգիաների զարգացում, նորարար նախաձեռնություններ, startup-եր,')}
                    </p>
                  </div>

                  <div className="flex items-start gap-3 bg-gray-50/50 p-4 sm:p-5 rounded-2xl border border-purple-50 min-w-0">
                    <div className="w-3 h-3 bg-purple-700 rounded-full mt-1.5 shrink-0"></div>
                    <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed break-words">
                      {t('Երիտասարդության կրթական, գիտական և մշակութային նախաձեռնություններ,')}
                    </p>
                  </div>

                  <div className="flex items-start gap-3 bg-gray-50/50 p-4 sm:p-5 rounded-2xl border border-purple-50 min-w-0">
                    <div className="w-3 h-3 bg-purple-700 rounded-full mt-1.5 shrink-0"></div>
                    <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed break-words">
                      {t('Հասարակական կարևոր նշանակություն ունեցող նախաձեռնություններ,')}
                    </p>
                  </div>

                  <div className="flex items-start gap-3 bg-gray-50/50 p-4 sm:p-5 rounded-2xl border border-purple-50 min-w-0">
                    <div className="w-3 h-3 bg-purple-700 rounded-full mt-1.5 shrink-0"></div>
                    <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed break-words">
                      {t(
                        'Հասարակության առավել խոցելի խմբեր, մասնավորապես՝ ծնողազուրկ կամ հատուկ խնամքի տակ գտնվող երեխաներ:'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* ԲԱՆԿԻ ԼՈԳՈՏԻՊԸ, ԲՐԵՆԴԲՈՒՔԸ ԵՎ ԿՈՐՊՈՐԱՏԻՎ ԳՈՒՅՆԵՐԸ */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 max-w-7xl mx-auto my-4 sm:my-6 font-sans space-y-8 sm:space-y-12 min-w-0">
                {/* Բանկի լոգոտիպը */}
                <div className="min-w-0">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-4 break-words">
                    {t('Բանկի լոգոտիպը')}
                  </h2>
                  <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-6 break-words">
                    {t(
                      'Բանկի լոգոն կազմված է evolution` էվոլյուցիա բառի արմատից և նմանեցված է evoke` զարթնեցնել բառին: Բառի երկրորդ տառը՝ V-ն, պատկերված է կորացված անկյուններով հավասարակշռում եռանկյան տեսքով և նմանեցված է դեպի աջ և վեր ուղղված սլաքի տեսքով՝ խորհրդանշելով Բանկի ձգտումը դեպի առաջընթաց:'
                    )}
                  </p>
                  <div className="bg-gray-50/50 p-5 sm:p-8 rounded-2xl border border-gray-100 flex items-center justify-center">
                    <img
                      src="https://www.evoca.am/file_manager/icons/logo.png"
                      alt={t('Evocabank Logo')}
                      className="max-h-12 sm:max-h-16 object-contain"
                    />
                  </div>
                </div>

                {/* Բանկի բրենդբուքը */}
                <div className="min-w-0">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-4 break-words">
                    {t('Բանկի բրենդբուքը')}
                  </h2>
                  <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-6 break-words">
                    {t(
                      'Բրենդբուքում կգտնեք Բանկի լոգոյի կիրառման կանոնները, բրենդային գույները, տառատեսակները և բրենդի այլ կարևոր տարրեր: Սա պարզապես ուղեցույց չէ, այլ ոգեշնչման աղբյուր՝ ուժեղ և ճանաչելի բրենդ կառուցելու համար:'
                    )}
                  </p>
                  <a
                    href="#brandbook"
                    className="block relative rounded-2xl overflow-hidden shadow-sm bg-neutral-900 h-32 sm:h-40 group cursor-pointer no-underline"
                  >
                    <img
                      src="https://www.evoca.am/file_manager/other/52.png"
                      alt={t('Brandbook background')}
                      className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-300"
                    />
                  </a>
                </div>

                {/* Բանկի կորպորատիվ գույները */}
                <div className="min-w-0">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-4 break-words">
                    {t('Բանկի կորպորատիվ գույները')}
                  </h2>
                  <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-6 break-words">
                    {t('Բանկի կորպորատիվ գույներն են՝ սպիտակը, մոխրագույնը և մանուշակագույնը:')}
                  </p>

                  <div className="space-y-3 sm:space-y-4 bg-gray-50/50 p-4 sm:p-6 rounded-2xl border border-purple-50">
                    <div className="flex items-center gap-3 sm:gap-4 bg-white p-3.5 sm:p-4 rounded-xl border border-gray-100 shadow-sm min-w-0">
                      <div className="w-5 h-5 rounded-full bg-white border-2 border-gray-300 shrink-0"></div>
                      <p className="text-gray-700 text-xs sm:text-sm lg:text-base break-words">
                        <strong>{t('Սպիտակը')}</strong> {t('խորհրդանշում է նորը:')}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 bg-white p-3.5 sm:p-4 rounded-xl border border-gray-100 shadow-sm min-w-0">
                      <div className="w-5 h-5 rounded-full bg-gray-500 shrink-0"></div>
                      <p className="text-gray-700 text-xs sm:text-sm lg:text-base break-words">
                        <strong>{t('Մոխրագույնը')}</strong>{' '}
                        {t('խորհրդանշում է նորագույն տեխնոլոգիաների կիրառումը:')}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 bg-white p-3.5 sm:p-4 rounded-xl border border-gray-100 shadow-sm min-w-0">
                      <div className="w-5 h-5 rounded-full bg-purple-700 shrink-0"></div>
                      <p className="text-gray-700 text-xs sm:text-sm lg:text-base break-words">
                        <strong>{t('Մանուշակագույնը')}</strong>{' '}
                        {t('երիտասարդության, ստեղծարարության և նորարարության գույնն է:')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ՅՈՒԹՈՒԲՅԱՆ ՏԵՍԱՆՅՈՒԹ ԵՎ ISO27001:2026 ՄԻՋԱԶԳԱՅԻՆ ՀԱՎԱՍՏԱԳԻՐ */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-sm border border-gray-100 max-w-7xl mx-auto my-4 sm:my-6 font-sans space-y-6 sm:space-y-10 min-w-0">
                {/* Տեսանյութի բլոկ */}
                <div className="space-y-4 min-w-0">
                  <div className="relative rounded-2xl overflow-hidden shadow-md bg-neutral-900 aspect-video flex items-center justify-center group">
                    {/* Տեսանյութի ֆոնային նկար/պլեյլիստ */}
                    <img
                      src="https://img.youtube.com/vi/QTuqGz3USRE/maxresdefault.jpg"
                      alt={t('Evocabank 2025 Q4 Ամփոփում')}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* YouTube Play կոճակ */}
                    <a
                      href="https://youtu.be/QTuqGz3USRE"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t('Դիտել Յություբում')}
                      className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors"
                    >
                      <div className="w-14 h-10 sm:w-20 sm:h-14 bg-red-600 hover:bg-red-700 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                        <svg
                          className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-current ml-0.5 sm:ml-1"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </a>

                    {/* Վերին ձախ անկյան տեղեկատվություն */}
                    <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 flex items-center space-x-2 bg-black/60 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-white text-[11px] sm:text-sm font-medium max-w-[75%]">
                      <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0"></span>
                      <span className="truncate">
                        {t('Evocabank: 2025 Q4 Ամփոփում | ARM')}
                      </span>
                    </div>

                    {/* Ներքին հղումներ տեսանյութի վրա */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between text-white text-[11px] sm:text-sm gap-2">
                      <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl shrink-0">
                        <span>🔗</span>
                      </div>
                      <a
                        href="https://youtu.be/QTuqGz3USRE"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 bg-black/60 hover:bg-black/80 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl transition-colors no-underline text-white font-medium whitespace-nowrap"
                      >
                        <span>{t('Դիտեք այստեղ՝')}</span>
                        <span className="font-bold text-red-500">{t('YouTube')}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* ISO27001:2026 միջազգային հավաստագիր */}
                <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
                  <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 break-words">
                    {t('ISO27001:2026 միջազգային հավաստագիր')}
                  </h2>

                  <p className="text-purple-900 font-semibold text-sm sm:text-base break-words">
                    {t('Evocabank-ը ստացել է ISO27001:2026 միջազգային հավաստագիր')}
                  </p>

                  <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                    {t(
                      'Հավաստագիրը վկայում է Բանկում ֆինանսական պրոդուկտների և ծառայությունների, տվյալների բազաների, տեղեկատվության մշակման և պահպանման օբյեկտների, հաճախորդների և բանկային հիմնական գործարքների վերաբերյալ ֆինանսական տեղեկատվության անվտանգ կառավարման համակարգի առկայության մասին:'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}