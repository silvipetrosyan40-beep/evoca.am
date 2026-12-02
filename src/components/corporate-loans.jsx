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
      desc: 'ՀՀ դրամ, ԱՄՆ դոլար կամ եվրո',
    },
    {
      id: 2,
      title: 'Վարկառու',
      desc: 'ՀՀ ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական անձ, անհատ ձեռնարկատեր',
    },
    {
      id: 3,
      title: 'Նպատակ',
      desc: '• Հիմնական միջոցների ձեռքբերում/կապիտալ ներդրումների իրականացում\n• Նախագծերի ֆինանսավորում\n• Շրջանառու միջոցների համալրում\n• Ընթացիկ ծախսերի ֆինանսավորում, կրեդիտորական պարտքի մարում\n• Այլ ֆինանսական կազմակերպություններում և/կամ Էվոկաբանկ ՓԲԸ-ում գործող վարկերի վերաֆինանսավորում\n• Այլ նպատակներ',
    },
    {
      id: 4,
      title: 'Սահմանաչափ',
      desc: '10,000,000 - 4,000,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ',
    },
    {
      id: 5,
      title: 'Տրամադրման եղանակ',
      desc: '• Անկանխիկ\n• Վարկերը կարող են տրամադրվել միանվագ կամ փուլերով',
    },
    {
      id: 6,
      title: 'Մարման ժամկետ',
      desc: '• Մինչև 120 ամիս՝ հաստատուն տոկոսադրույքի դեպքում\n• Մինչև 180 ամիս՝ լողացող տոկոսադրույքի դեպքում**',
    },
    {
      id: 7,
      title: 'Մարման եղանակը',
      desc: '• «Անուիտետային»\n• «Հավասարաչափ»\n• «Անհատական»՝ կախված հաճախորդի գործունեության տեսակի առանձնահատկությունից.\nԱնհատական մարման եղանակի դեպքում մայր գումարի մարումները պետք է լինեն տարեկան հավասարաչափ և նվազագույնը տարվա ընթացքում մայր գումարի 3 մարում (չի վերաբերվում արտոնյալ ժամանակահատվածին և նախագծերի ֆինանսավորումներին).',
    },
    {
      id: 8,
      title: 'Արտոնյալ ժամանակահատված',
      desc: 'Սահմանվում է բիզնեսի առանձնահատկություններից ելնելով',
    },
    {
      id: 9,
      title: 'Տարեկան անվանական տոկոսադրույք*',
      desc: '• ՀՀ դրամ՝ Հաստատուն՝ սկսված 12.25%-ից | Լողացող՝ սկսված 11.5%-ից (սկսված 4.78%-ից + փոփոխուն բաղադրիչի հանրագումար).\n• ԱՄՆ դոլար՝ Հաստատուն՝ սկսված 8.5%-ից | Լողացող՝ սկսված 8.4%-ից (սկսված 4.69%-ից + փոփոխուն բաղադրիչի հանրագումար).\n• Եվրո՝ Հաստատուն՝ սկսված 8.2%-ից | Լողացող՝ սկսված 8.2%-ից (սկսված 5.65%-ից + փոփոխուն բաղադրիչի հանրագումար).',
    },
    {
      id: 10,
      title: 'Վարկի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր',
      desc: '• Ժամկետանց վարկի դեպքում՝ օրական 0.015%-ի չափով\n• Ժամկետանց տոկոսագումարների դեպքում՝ օրական 0.1%-ի չափով',
    },
    {
      id: 11,
      title: 'Ժամկետից շուտ մարելու տուգանք',
      desc: '• Մինչև պայմանագրի գործողության ժամկետի կեսը մարումների ժամանակացույցով սահմանված ամսական վարկի մայր գումարի չափից ավելին մարելու դեպքում վճարվում է տուգանք՝ մարումների ժամանակացույցով սահմանված ամսական վարկի գումարի չափը գերազանցող գումարի 5%-ի չափով.',
    },
    {
      id: 12,
      title: 'Ապահովում',
      desc: 'Գրավ և/կամ երաշխավորություն',
    },
    {
      id: 13,
      title: 'Երաշխավոր',
      desc: 'ՀՀ ռեզիդենտ իրավաբանական անձ, ֆիզիկական անձ (ըստ անհրաժեշտության)',
    },
    {
      id: 14,
      title: 'Վարկի տրամադրման միանվագ վճար',
      desc: '0.5%, սակայն առավելագույնը 100,000 ՀՀ դրամ (գանձվում է վարկի տրամադրման պահին)',
    },
    {
      id: 15,
      title: 'Վարկի օգտագործում',
      desc: 'Համաձայն Բանկային հաշվի սպասարկման պայմանների և սակագների',
    },
    {
      id: 16,
      title: 'Այլ ծախսեր',
      desc: '• ՀՀ պետական իրավասու մարմիններում գրավի պետական գրանցման վճար\n• Նոտարական ծառայությունների վճար\n• Գրավադրվող արժեքների գնահատման վճար՝ անկախ գնահատող կազմակերպությունների սահմանած սակագների համաձայն',
    },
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
                          const isCurrentSub = sub.title === 'Խոշոր և ՓՄՁ բիզնես վարկ';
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

            {/* Աջ կողմի աղյուսակ և լրացուցիչ բաժիններ */}
            <div className="lg:col-span-8 space-y-6 sm:space-y-8 min-w-0">
              <div className="space-y-4 sm:space-y-6 min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 break-words">
                  {t('Խոշոր և ՓՄՁ բիզնես վարկ')}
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

              {/* Լրացուցիչ տեղեկատվական բլոկներ */}
              <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-4 sm:p-6 lg:p-8 text-[#1d2b36] space-y-10 min-w-0">
                {/* Բաժին 1: Անհրաժեշտ տեղեկատվություն */}
                <section className="space-y-4 sm:space-y-5">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
                    {t('Անհրաժեշտ տեղեկատվություն')}
                  </h2>
                  <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Ձեզ հետ փոխհարաբերությունները կարգավորվում են վարկային պայմանագրով՝ ՀՀ օրենսդրական ակտերին համապատասխան:'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Վարկավորման տոկոսադրույքները, ժամկետները, սահմանաչափերը, պայմանները և սկզբունքները սահմանվում են մեր «Վարկային քաղաքականությում» և վարկավորման գործընթացը կարգավորող ներքին այլ իրավական ակտերով:'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Մենք՝ Ծրագրային վարկավորման գործընթացներում ընդգրկվելու դեպքում, վարկային միջոցները տրամադրում ենք տվյալ Ծրագրի վարկավորման պայմաններով՝ տոկոսադրույքներ, սահմանաչափեր, մարման ժամկետ, գրավ/վարկ հարաբերակցություն և այլն (Ծրագրային վարկավորման պայմանները չեն կարգավորվում մեր «Վարկային քաղաքականությում»):'
                        )}
                      </span>
                    </li>
                  </ul>
                </section>

                {/* Բաժին 2: Վարկ/գրավ ընունելի սահմանաչափերը՝ ըստ գրավի տեսակների */}
                <section className="space-y-4 sm:space-y-5">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
                    {t('Վարկ/գրավ ընունելի սահմանաչափերը՝ ըստ գրավի տեսակների')}
                  </h2>
                  <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Անշարժ գույքի և այլ հիմնական միջոցների դեպքում՝')}
                        </strong>{' '}
                        {t('գնահատված շուկայական արժեքի մինչև 70%-ի չափով:')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Պետական կարճաժամկետ պարտատոմսերի դեպքում՝')}
                        </strong>{' '}
                        {t('անվանական արժեքի մինչև 95%-ի չափով:')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Այլ արժեթղթերի դեպքում՝')}
                        </strong>{' '}
                        {t('գնահատված արժեքի մինչև 70%-ի չափով:')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t(
                            'Ոսկու ստանդարտացված ձլակտորների և թանկարժեք մետաղների զարդերի դիմաց՝'
                          )}
                        </strong>{' '}
                        {t('գնահատված արժեքի մինչև 95%-ի չափով:')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Թանկարժեք և կիսաթանկարժեք քարերի դիմաց՝')}
                        </strong>{' '}
                        {t('գնահատված արժեքի մինչև 50%-ի չափով:')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Դրամական միջոցների (ավանդային և ընթացիկ հաշվի դեպքում)՝')}
                        </strong>{' '}
                        {t('մինչև 90%-ի չափով:')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Շրջանառու միջոցների դեպքում՝')}
                        </strong>{' '}
                        {t('գնահատված արժեքի մինչև 50%-ի չափով:')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Դրամական հոսքերով ապահովված վարկեր՝')}
                        </strong>{' '}
                        {t(
                          'տրամադրում ենք առնվազն 1 տարվա մեր հաճախորդներին՝ մեզ մոտ ունեցած ընթացիկ հաշվով կատարված տարեկան շարժի մինչև 30%-ի չափով (մինչև 180 օր մարման ժամկետով):'
                        )}
                      </span>
                    </li>
                  </ul>
                </section>

                {/* Բաժին 3: Որոշումների կայացման և վարկերի տրամադրման ժամկետները */}
                <section className="space-y-4 sm:space-y-5">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
                    {t('Որոշումների կայացման և վարկերի տրամադրման ժամկետները')}
                  </h2>
                  <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Որոշումը կայացնում ենք անհրաժեշտ փաստաթղթերը մեզ ներկայացնելուց հետո 10 (տասը) բանկային օրվա ընթացքում:'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Վարկի դիմումի վերաբերյալ որոշման արդյունքների մասին ձեզ տեղեկացնում ենք 1 (մեկ) բանկային օրվա ընթացքում՝ բանավոր կամ ձեր ցանկության դեպքում նաև գրավոր:'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Վարկը տրամադրում ենք գույքի գրավադրման գործընթացն ավարտելուց հետո՝ 5 (հինգ) բանկային օրվա ընթացքում (պահանջվող փաստաթղթերի ամբողջական փաթեթի կազմման պարագայում):'
                        )}
                      </span>
                    </li>
                  </ul>
                </section>

                {/* Վարկի վերաբերյալ որոշման կայացման չափանիշները */}
                <section className="space-y-6">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
                    {t('Վարկի վերաբերյալ որոշման կայացման չափանիշները')}
                  </h2>

                  <div className="space-y-4">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-purple-800 break-words">
                      {t('Դրական որոշման կայացման չափանիշները՝')}
                    </h3>
                    <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Ձեր վարկունակության բավարար մակարդակը՝ ըստ մեր իրավական ակտերով սահմանված գնահատման չափանիշների:'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t('Մեզ ներկայացված տվյալների և փաստաթղթերի արժանահավատությունը:')}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Ձեր պատասխանատվության և պարտաճանաչության դրական գնահատումը՝ ըստ ձեր վարկային պատմության ուսումնասիրության և վերլուծության:'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Գրավի իրացվելիության բավարար մակարդակը՝ ըստ մեր իրավական ակտերով սահմանված չափանիշների և «գրավ/վարկ» հարաբերակցության ընունելի սահմանաչափերի:'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t('Վարկի օգտագործման նպատակների կամ գործարար ծրագրերի հիմնավոր լինելը:')}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-purple-800 break-words">
                      {t('Մերժման չափանիշները՝')}
                    </h3>
                    <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Ձեր վարկունակության ոչ բավարար մակարդակի գնահատումը՝ ըստ մեր իրավական ակտերով սահմանված հաճախորդ-վարկառուների վարկունակության գնահատման չափանիշների:'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t('Մեզ ներկայացված տվյալների և փաստաթղթերի անարժանահավատությունը:')}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Ձեր պատասխանատվության և պարտաճանաչության բացասական գնահատումը՝ ըստ ձեր վարկային պատմության ուսումնասիրության և վերլուծության:'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Վարկի օգտագործման նպատակների կամ գործարար ծրագրերի շահութաբերության թերիհիմնավորումը:'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Այլ հիմնավոր պատճառներ, որոնք կարող են ազդել տրամադրվող վարկի վերադարձելիության վրա:'
                          )}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-purple-800 break-words">
                      {t('Վարկերի մարման, տոկոսների հաշվեգրման և վճարման կարգը')}
                    </h3>
                    <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <div className="space-y-2 min-w-0">
                          <span className="break-words">
                            {t(
                              'Վարկերը մարում եք գրաֆիկի համաձայն, հետևյալ երկու եղանակներից մեկով, ըստ ձեր ցանկության՝'
                            )}
                          </span>
                          <ul className="space-y-2 pl-3 sm:pl-4 pt-1">
                            <li className="flex items-start gap-2">
                              <span className="text-purple-700 font-bold shrink-0">-</span>
                              <span className="break-words min-w-0">
                                <strong className="text-gray-900">
                                  {t('«Անուիտետային»')}
                                </strong>{' '}
                                {t(
                                  '(հավասարաչափ ամսական մարում), որը փոփոխական մասերով ներառում է մայր գումարը և կուտակված տոկոսները:'
                                )}
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-purple-700 font-bold shrink-0">-</span>
                              <span className="break-words min-w-0">
                                <strong className="text-gray-900">
                                  {t('«Հավասարաչափ»')}
                                </strong>{' '}
                                {t(
                                  '(փոփոխական ամսական մարում), որը ներառում է մայր գումարի մարումը հավասար, իսկ կուտակված տոկոսները՝ փոփոխական չափով:'
                                )}
                              </span>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Վարկերի տոկոսագումարները հաշվում ենք գումարի փաստացի մնացորդի նկատմամբ՝ վարկի տրամադրման օրվանից մինչև ձեր կողմից մեզ հանդեպ ստանձնած պարտավորությունների կատարման նախորդ օրն ընկած ժամանակաշրջանի համար (վարկի մարման օրվա նկատմամբ տոկոսագումար չենք գանձում):'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Տոկոսագումարների գծով հաշվարկները կատարվում են 365 օրացուցային օրերի համար: Եթե վճարման օրը ոչ աշխատանքային է, ապա վճարում եք դրան հաջորդող աշխատանքային օրվա ընթացքում:'
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 sm:gap-3">
                        <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                          •
                        </span>
                        <span className="break-words min-w-0">
                          {t(
                            'Վճարումները կարող եք իրականացնել մեր Գլխամասային գրասենյակում և ցանկացած մասնաճյուղում (բացառությամբ «Էրեբունի»-ի):'
                          )}
                        </span>
                      </li>
                    </ul>
                  </div>
                </section>

                {/* Վարկային գծերի տրամադրումը */}
                <section className="space-y-4 sm:space-y-5">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
                    {t('Վարկային գծերի տրամադրումը')}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed break-words">
                    {t(
                      'Վարկային գծեր տրամադրում ենք Հայաստանի ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական և անհատ ձեռնարկատեր անձանց՝ բիզնես վարկերի համար սահմանված տոկոսադրույքներով, մինչև 5 տարի մարման ժամկետով, դրամով կամ արտարժույթով: Կարող եք օգտվել հետևյալ վարկային գծերից՝'
                    )}
                  </p>
                  <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Վարկային գիծ վերականգնվող,')}
                        </strong>{' '}
                        {t(
                          'որի դեպքում կարող եք հաստատված վարկային գծի սահմանաչափում և գործելու ժամանակահատվածում պարբերաբար մարումներ կատարել և մնացորդի սահմաններում միջոցներ ստանալ վարկային գծից: Ընդ որում՝ վարկային գծի չօգտագործված մասի վրա սահմանվում է 0-4% տարեկան տոկոսադրույք:'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        <strong className="text-gray-900">
                          {t('Ուղղակի վարկային գիծ,')}
                        </strong>{' '}
                        {t(
                          'որի դեպքում վարկային գիծը տրամադրում ենք մաս-մաս, և կատարված մարումներից հետո վարկային գծի սահմանաչափը չի վերականգնվում, ընդ որում՝ չօգտագործված մասի վրա տոկոսների հաշվարկում չենք կատարում:'
                        )}
                      </span>
                    </li>
                  </ul>
                </section>

                {/* Վաղաժամկետ մարման պայմանները */}
                <section className="space-y-4 sm:space-y-5">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
                    {t('Վաղաժամկետ մարման պայմանները')}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed break-words">
                    {t(
                      'Մինչև պայմանագրի գործողության ժամկետի կեսը մարումների ժամանակացույցով սահմանված ամսական վարկի մայր գումարի չափից ավելին մարելու դեպքում վճարում է տուգանք՝ մարումների ժամանակացույցով սահմանված ամսական վարկի գումարի չափը գերազանցող գումարի 5 %-ի չափով:'
                    )}
                  </p>
                </section>

                {/* Զգուշացում */}
                <section className="space-y-4 sm:space-y-5">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-purple-800 break-words">
                    {t('Զգուշացում')}
                  </h2>
                  <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Տոկոսագումարների և վարկի գումարի մարումները ժամանակին չկատարելու դեպքում գրավադրված գույքը կարող է օրենքով սահմանված կարգով ԲՌՆԱԳԱՆՁՎԵԼ, իսկ ձեր մասին տեղեկատվությունը կգրանցվի Վարկային ռեգիստրում (ինչը հետագայում կարող է խոչընդոտել նոր վարկերի ստացումը):'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="text-purple-700 font-bold text-base sm:text-xl mt-0.5 shrink-0">
                        •
                      </span>
                      <span className="break-words min-w-0">
                        {t(
                          'Վարկային պարտավորությունների չկատարման հետևանքով գրավի հաշվին պարտավորությունները մարելու դեպքում, եթե վարկառուի վարկային պարտավորությունները ծածկելու համար գրավի արժեքը չի բավարարում, ապա մենք (գործող օրենսդրության համաձայն) հնարավորություն ունենք կատարել վարկային պարտավորությունների մարումներ ձեր այլ գույքի հաշվին (առկայության դեպքում):'
                        )}
                      </span>
                    </li>
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}