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
    'Վարկեր իրավաբանական անձանց': true,
  });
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

  const toggleCategory = (categoryName) => {
    setOpenCategories((prev) => ({
      ...prev,
      [categoryName]: !prev[categoryName],
    }));
  };

  const categories = [
    {
      name: 'Վարկեր իրավաբանական անձանց',
      subitems: [
        {
          title: 'Խոշոր և ՓՄՁ բիզնես վարկ',
          path: '/hy/about/tariffs/corporate-loans',
        },
        {
          title: 'Վարկային գիծ',
          path: '/hy/about/tariffs/corporate-loans/credit-line',
        },
        {
          title: 'Փոքր և միջին բիզնեսի վարկավորում',
          path: '/hy/about/tariffs/corporate-loans/sme',
        },
        {
          title: 'Ավանդի գրավով ապահովված վարկ / վարկային սահմանաչափ',
          path: '/hy/about/tariffs/corporate-loans/deposit-secured',
        },
        {
          title: 'Վարկեր ԳՔՀ - ԷԱ ՓՄՁ-ների համար ծրագիր',
          path: '/hy/about/tariffs/corporate-loans/gkf-ea-sme',
        },
        {
          title: 'Պարզ բիզնես վարկ',
          path: '/hy/about/tariffs/corporate-loans/simple-business',
        },
        {
          title:
            'Վարկ՝ ուղղված տնտեսության արդիականացման նպատակային ծրագրի շրջանակում արտադրողականության խթանմանը (գործելու է մինչև 31.12.2026թ.)',
          path: '/hy/about/tariffs/corporate-loans/modernization',
        },
        {
          title: 'Evoca GO',
          path: '/hy/about/tariffs/corporate-loans/evoca-go',
        },
        {
          title: 'KFW ծրագիր՝ Բիզնեսի կանաչ ֆինանսավորում',
          path: '/hy/about/tariffs/corporate-loans/kfw-green',
        },
        {
          title: 'Բանկային երաշխիքներ',
          path: '/hy/about/tariffs/corporate-loans/bank-guarantees',
        },
        {
          title: 'Ֆակտորինգային ֆինանսավորում',
          path: '/hy/about/tariffs/corporate-loans/factoring',
        },
        {
          title: 'Աշխատավարձային նախագծի պայմաններ',
          path: '/hy/about/tariffs/corporate-loans/salary-project',
        },
        {
          title:
            'KFW բանկի կողմից ֆինանսավորվող «Միկրո, Փոքր և Միջին Ձեռներեցության ֆինանսավորում»',
          path: '/hy/about/tariffs/corporate-loans/kfw-mmsme',
        },
        {
          title: 'Լիզինգ',
          path: '/hy/about/tariffs/corporate-loans/leasing',
        },
        {
          title: 'Բիզնես վարկ POS տերմինալի շրջանառության հիման վրա',
          path: '/hy/about/tariffs/corporate-loans/pos-business-loan',
        },
        {
          title: 'Բիզնես Օվերդրաֆտ POS տերմինալի շրջանառության հիման վրա',
          path: '/hy/about/tariffs/corporate-loans/pos-overdraft',
        },
        {
          title: 'Արագ բիզնես վարկ',
          path: '/hy/about/tariffs/corporate-loans/fast-business-loan',
        },
        {
          title: 'Բիզնես վարկերի վերաֆինանսավորում',
          path: '/hy/about/tariffs/corporate-loans/business-refinancing',
        },
      ],
    },
  ];

  const evocaHomeData = [
    {
      id: 1,
      title: 'Արժույթ',
      desc: 'ՀՀ դրամ, ԱՄՆ դոլար, եվրո',
    },
    {
      id: 2,
      title: 'Լիզինգառուները',
      desc: 'ՀՀ ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական անձինք և անհատ ձեռնարկատերեր',
    },
    {
      id: 3,
      title: 'Լիզինգի առարկայի ձեռքբերման հնարավորությունները',
      desc: 'Լիզինգի առարկան կարող է ձեռք բերվել ինչպես ՀՀ-ից, այնպես էլ արտերկրից՝ առաջնային և երկրորդային շուկաներից',
    },
    {
      id: 4,
      title: 'Լիզինգի սահմանաչափերը',
      desc: '5,000,001-1,000,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ',
    },
    {
      id: 5,
      title: 'Կանխավճար',
      desc: 'նվազագույնը՝ 10%',
    },
    {
      id: 6,
      title: 'Մարման ժամկետը',
      desc: '6-72 ամիս՝ կախված ձեռքբերվող լիզինգի առարկայից',
    },
    {
      id: 7,
      title: 'Մարման եղանակը',
      desc: '• Անուիտետային\n• Հավասարաչափ\n• Պայմանագրային',
    },
    {
      id: 8,
      title: 'Տարեկան տոկոսադրույքը',
      desc: '• ՀՀ դրամ՝ սկսած 10.5%-ից\n• ԱՄՆ դոլար՝ սկսած 8%-ից\n• Եվրո՝ սկսած 6%-ից',
    },
    {
      id: 9,
      title: 'Լիզինգի մարման ժամկետների ուշացման դեպքում վճարվող տույժեր',
      desc: '• ժամկետանց լիզինգի մայր գումարի դեպքում՝ օրական 0.015%-ի չափով\n• ժամկետանց տոկոսագումարների դեպքում՝ օրական 0.1%-ի չափով',
    },
    {
      id: 10,
      title: 'Ժամկետից շուտ մարելու տուգանք',
      desc: '• Մինչև պայմանագրի գործողության ժամկետի կեսը մարումների ժամանակացույցով սահմանված ամսական վարձավճարից ավելին մարելու դեպքում վճարվում է տուգանք՝ մարումների ժամանակացույցով սահմանված ամսական Լիզինգի մայր գումարի չափը գերազանցող գումարի 5%-ի չափով.\n• Առանձին դեպքերում Բանկի լիազոր մարմնի որոշմամբ սահմանված տուգանքի չափը կարող է փոփոխվել.',
    },
    {
      id: 11,
      title: 'Ապահովվածություն',
      desc: '• Երաշխավորություններ՝ ըստ պահանջի.\n• Գույքի/իրավունքի գրավ՝ ըստ պահանջի.\n• Առանձին դեպքերում, բարձր ռիսկայնությամբ գործարքների դեպքում կարող է պահանջվել նաև այլ գրավ.',
    },
    {
      id: 12,
      title: 'Գանձվող վճարներ',
      desc: '• Լիզինգային հայտի ուսումնասիրման միանվագ վճար՝ 20,000 ՀՀ դրամ.\n• Լիզինգի գումարից միանվագ գանձվող միջնորդավճար՝ 0.4-1%, ոչ ավել քան 500,000 ՀՀ դրամ.',
    },
    {
      id: 13,
      title: 'Սեփականության իրավունքի փոխանցման վճար՝ յուրաքանչյուր պայմանագրի մասով անկախ դրա գույքերի քանակից',
      desc: '10,000 ՀՀ դրամ',
    },
    {
      id: 14,
      title: 'Լիզինգի պայմանների վերանայում',
      desc: '15,000 ՀՀ դրամ',
    },
    {
      id: 15,
      title: 'Ենթավարձակալությամբ տրադրելու համաձայնություն',
      desc: '50,000 ՀՀ դրամ',
    },
    {
      id: 16,
      title: 'Լիզինգի առարկայի տարեկան ապահովագրություն',
      desc: 'Լիզինգի տրամադրման ժամանակ՝ լիզինգի առարկայի ինքնարժեքի չափով, մնացած տարիների համար՝ լիզինգի մնացորդային արժեքի վրա',
    },
  ];

  const subsidizedSectors = [
    'Մշակող արդյունաբերություն',
    'Հանքագործական արդյունաբերություն և բացահանքերի շահագործում',
    'Տեղեկատվություն և կապ',
    'Շինարարություն',
    'Փոխադրում և պահեստային տնտեսություն',
    'Մասնագիտական գիտական և տեխնիկական գործունեություն',
    'Կրթություն',
    'Առողջապահություն և բնակչության սոցիալական սպասարկում',
  ];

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
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {t('Evoca-ի մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs')}
                  className="text-purple-700 font-bold bg-transparent border-none cursor-pointer hover:text-purple-900 transition-colors whitespace-nowrap shrink-0"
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
                    !currentPath.includes('/corporate-loans') &&
                    !currentPath.includes('/commissions') &&
                    !currentPath.includes('/deposits') &&
                    !currentPath.includes('/archive')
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
                    currentPath.includes('/corporate-loans') ||
                    !currentPath.includes('/about/tariffs/')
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
                    currentPath.includes('/commissions')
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
                    currentPath.includes('/deposits')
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
                    currentPath.includes('/archive')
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
              {t('Վարկեր իրավաբանական անձանց')}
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
                          const isCurrentSub = sub.title === 'Լիզինգ';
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
                {t('Լիզինգ')}
              </h2>

              <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden min-w-0">
                <div className="divide-y divide-purple-50">
                  {evocaHomeData.map((row) => (
                    <div
                      key={row.id}
                      className="flex flex-col sm:flex-row hover:bg-purple-50/10 transition-colors text-xs sm:text-sm text-gray-700 min-w-0"
                    >
                      <div className="px-3.5 pt-3 pb-1 sm:p-4 font-bold text-purple-700 sm:text-gray-500 sm:w-14 shrink-0 sm:text-center sm:border-r sm:border-purple-50">
                        {row.id}.
                      </div>
                      <div className="px-3.5 py-1 sm:p-4 font-semibold text-neutral-900 sm:w-1/3 shrink-0 sm:border-r sm:border-purple-50 break-words">
                        {t(row.title)}
                      </div>
                      <div className="px-3.5 pt-1 pb-3.5 sm:p-4 text-gray-700 flex-1 whitespace-pre-line break-words min-w-0">
                        {t(row.desc)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Լրացուցիչ պայմաններ՝ Արդիականացման Միջոցառում */}
          <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-8 sm:py-12 text-[#1d2b36] space-y-8 sm:space-y-12 min-w-0">
            {/* Ներածական */}
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed font-medium break-words">
              {t(
                'Լիզինգի տրամադրման վերջնական պայմանները, մասնավորապես մարման ժամկետը և տոկոսադրույքը կախված են լիզինգի առարկայի տեսակից, մատակարարից, բիզնեսի առանձնահատկություններից և այլ ռիսկերից:'
              )}
            </p>

            {/* Վերնագիր */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
              {t(
                'ՀՀ Կառավարության Տնտեսության Արդիականացման Միջոցառման շրջանակում տրամադրվող լիզինգի պայմաններ'
              )}
            </h2>

            {/* Տնտեսվարողների շրջանակը */}
            <section className="space-y-3 sm:space-y-4 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Տնտեսվարողների շրջանակը')}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
                {t(
                  'ՀՀ-ում կամ ԼՂ տարածքում գրանցված և փաստացի գործունեություն իրականացնող մասնավոր առևտրային կազմակերպությունը կամ անհատ ձեռնարկատերը (բացառությամբ լիցենզավորվող գործունեություն իրականացնող (բացառությամբ առողջապահության, տրանսպորտի և կրթության բնագավառի կամ պետական մասնակցությամբ առևտրային կազմակերպությունների), որն ապահովում է ստորև ներկայացված բոլոր չափանիշներին համապատասխանությունը:'
                )}
              </p>
            </section>

            {/* Նպատակը */}
            <section className="space-y-3 sm:space-y-4 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Նպատակը')}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
                {t(
                  'Նոր (չօգտագործված) սարքերի և սարքավորումների գնում կամ ներմուծում, պայմանով, որ գնորդի և մատակարարի միջև պայմանագիրը կնքվել է 2021 թվականի փետրվարի 1-ից հետո, և տվյալ սարքերը և սարքավորումները պետք է օգտագործվեն ՀՀ-ում արտադրություն կազմակերպելու կամ արտադրությունն ընդլայնելու նպատակով:'
                )}
              </p>
            </section>

            {/* Սուբսիդավորվող ոլորտները */}
            <section className="space-y-4 sm:space-y-6 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Սուբսիդավորվող ոլորտները՝')}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">
                {subsidizedSectors.map((sector, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 sm:gap-3">
                    <span className="text-purple-700 font-bold text-lg sm:text-xl mt-0.5 shrink-0">
                      •
                    </span>
                    <span className="break-words min-w-0">{t(sector)}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Ժամկետը */}
            <section className="space-y-3 sm:space-y-4 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Ժամկետը')}
              </h3>

              {/* Հարմարեցված աղյուսակ/քարտեր */}
              <div className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm min-w-0">
                <div className="hidden sm:grid sm:grid-cols-12 bg-purple-50 text-purple-900 font-bold text-xs md:text-sm border-b border-purple-200">
                  <div className="col-span-3 p-3 border-r border-purple-200">
                    {t('Տեսակը')}
                  </div>
                  <div className="col-span-4 p-3 border-r border-purple-200">
                    {t('Տրամադրվող լիզինգի գումարը')}
                  </div>
                  <div className="col-span-3 p-3 border-r border-purple-200">
                    {t('Սուբսիդավորման ժամանակահատվածը')}
                  </div>
                  <div className="col-span-2 p-3">{t('Լիզինգի ժամկետը')}</div>
                </div>

                <div className="divide-y divide-purple-200 text-xs sm:text-sm text-gray-700">
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="sm:col-span-3 p-3 font-semibold text-neutral-900 sm:border-r sm:border-purple-200 flex items-center break-words">
                      {t('Սարք, սարքավորումներ, բաղկացուցիչ մասեր')}
                    </div>
                    <div className="sm:col-span-9 divide-y divide-purple-200">
                      <div className="grid grid-cols-1 sm:grid-cols-9">
                        <div className="sm:col-span-4 px-3 py-2 sm:p-3 sm:border-r sm:border-purple-200 break-words">
                          <span className="sm:hidden font-semibold text-purple-900 block mb-0.5">
                            {t('Տրամադրվող լիզինգի գումարը')}:
                          </span>
                          {t('մինչև 200 մլն. դրամին համարժեք գումար')}
                        </div>
                        <div className="sm:col-span-3 px-3 py-2 sm:p-3 sm:border-r sm:border-purple-200 break-words">
                          <span className="sm:hidden font-semibold text-purple-900 block mb-0.5">
                            {t('Սուբսիդավորման ժամանակահատվածը')}:
                          </span>
                          {t('մինչև 42 ամիս')}
                        </div>
                        <div className="sm:col-span-2 px-3 py-2 sm:p-3 break-words">
                          <span className="sm:hidden font-semibold text-purple-900 block mb-0.5">
                            {t('Լիզինգի ժամկետը')}:
                          </span>
                          {t('մինչև 120 ամիս')}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-9">
                        <div className="sm:col-span-4 px-3 py-2 sm:p-3 sm:border-r sm:border-purple-200 break-words">
                          <span className="sm:hidden font-semibold text-purple-900 block mb-0.5">
                            {t('Տրամադրվող լիզինգի գումարը')}:
                          </span>
                          {t('ավելի քան 200 մլն. դրամին համարժեք գումար')}
                        </div>
                        <div className="sm:col-span-3 px-3 py-2 sm:p-3 sm:border-r sm:border-purple-200 break-words">
                          <span className="sm:hidden font-semibold text-purple-900 block mb-0.5">
                            {t('Սուբսիդավորման ժամանակահատվածը')}:
                          </span>
                          {t('մինչև 36 ամիս')}
                        </div>
                        <div className="sm:col-span-2 px-3 py-2 sm:p-3 break-words">
                          <span className="sm:hidden font-semibold text-purple-900 block mb-0.5">
                            {t('Լիզինգի ժամկետը')}:
                          </span>
                          {t('մինչև 120 ամիս')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed pt-2 break-words">
                {t(
                  'Ընդ որում, մատակարարման փուլի սուբսիդավորումը կատարվում է մինչև 180 օր ժամկետի համար՝ սկսած լիզինգի պայմանագրի կնքման օրվանից, իսկ 180 օր ժամկետը գերազանցող ժամկետի համար տոկոսների վճարման պարտականությունը կրում է լիզինգառուն:'
                )}
              </p>
            </section>

            {/* Սուբսիդավորման չափը */}
            <section className="space-y-3 sm:space-y-4 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Սուբսիդավորման չափը')}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <span className="text-purple-700 font-bold text-lg sm:text-xl mt-0.5 shrink-0">
                    •
                  </span>
                  <span className="break-words min-w-0">{t('ՀՀ դրամով՝ 10%')}</span>
                </li>
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <span className="text-purple-700 font-bold text-lg sm:text-xl mt-0.5 shrink-0">
                    •
                  </span>
                  <span className="break-words min-w-0">{t('Արտարժույթով՝ 8%')}</span>
                </li>
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <span className="text-purple-700 font-bold text-lg sm:text-xl mt-0.5 shrink-0">
                    •
                  </span>
                  <span className="break-words min-w-0">
                    {t('Լիզինգի մայր գումարի մարման արտոնյալ ժամանակահատված՝ մինչև 6 ամիս:')}
                  </span>
                </li>
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <span className="text-purple-700 font-bold text-lg sm:text-xl mt-0.5 shrink-0">
                    •
                  </span>
                  <span className="break-words min-w-0">
                    {t('Առավելագույն գումար՝ 1 մլրդ ՀՀ դրամ կամ համարժեք արտարժույթ:')}
                  </span>
                </li>
              </ul>

              <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed pt-2 break-words">
                {t(
                  'Եթե Տնտեսվարողը իր կանոնադրական կապիտալում 200 մլն դրամ և ավելի գումարի չափով ներդրում է կատարել 2021 թվականի հունվարի 1-ից մինչև աջակցության հայտը ներկայացնելու պահը, ապա առավելագույն գումարը սահմանվում է կանոնադրական կապիտալում կատարված ներդրման հինգապատիկի չափով, բայց ոչ ավելի, քան 10 մլրդ. դրամ, իսկ արտարժույթով վարկավորման դեպքում՝ 5 մլրդ. դրամին համարժեք ՀՀ դրամ:'
                )}
              </p>

              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed pt-2">
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <span className="text-purple-700 font-bold text-lg sm:text-xl mt-0.5 shrink-0">
                    •
                  </span>
                  <span className="break-words min-w-0">
                    {t(
                      'Լիզինգի տրամադրման/սպասարկման միջնորդավճարներ, վաղաժամկետ մարման համար տույժեր և (կամ) տուգանքներ կամ այլ վճարներ չեն կիրառվում:'
                    )}
                  </span>
                </li>
              </ul>
            </section>

            {/* Վերջնական նշում */}
            <p className="text-gray-600 italic text-xs sm:text-sm pt-4 border-t border-gray-200 break-words">
              {t('Սույն միջոցառումը գործում է մինչև 2024 թվականի դեկտեմբերի 31-ը:')}
            </p>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}