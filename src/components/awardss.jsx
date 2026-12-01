import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import {
  Home,
  ChevronLeft,
  ChevronRight,
  Globe,
  ChevronDown,
  MapPin,
  HelpCircle,
  Search,
  Menu,
} from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export default function GeneralInformationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [currentPage, setCurrentPage] = useState(1);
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

  // Մրցանակների տվյալներն ըստ էջերի
  const awardsList = [
    // Էջ 1
    [
      {
        year: '2026 թ.',
        title: 'Դեպոզիտարիայի ավտոմատացված համակարգերի կիրառման',
        org: 'AMX',
        logo: 'https://www.evoca.am/images-cache/awards/amx.png',
        fallbackLogoText: 'AMX Armenia Stock Exchange',
        path: '/news/amx-awards',
      },
      {
        year: '2026 թ.',
        title: 'Լավագույն ՓՄՁ բանկը Հայաստանում',
        org: 'The Digital Banker',
        logo: 'https://www.evoca.am/images-cache/awards/digital-banker.png',
        fallbackLogoText: 'THE DIGITAL BANKER',
        path: '/prizes/new-award-best-sme-bank-by-digital-banker-2026',
      },
      {
        year: '2026 թ.',
        title: 'Excellence in Travel Segment Innovation',
        org: 'Mastercard',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
        fallbackLogoText: 'mastercard',
        path: '/news/allpage2/travel-segment-innovation',
      },
      {
        year: '2025 թ.',
        title: 'Best AI-Powered Mobile App',
        org: 'The Digital Banker',
        logo: 'https://www.evoca.am/images-cache/awards/digital-banker.png',
        fallbackLogoText: 'THE DIGITAL BANKER',
        path: '/news/allpage2/powered-mobile-app',
      },
      {
        year: '2025 թ.',
        title: 'Ամենանորարար ՓՄՁ վարկավորման',
        org: 'International Finance Magazine',
        logo: 'https://www.evoca.am/images-cache/awards/ifm.png',
        fallbackLogoText: 'INTERNATIONAL FINANCE',
        path: '/news/allpage2/banking-armenia-2025',
      },
      {
        year: '2025 թ.',
        title: 'Լավագույն Բանկը Հայաստանում 2025',
        org: 'International Investor Magazine',
        logo: 'https://www.evoca.am/images-cache/awards/iim.png',
        fallbackLogoText: 'INTERNATIONAL INVESTOR',
        path: '/news/allpage3/investor-magazine',
      },
      {
        year: '2025 թ.',
        title: 'Best Mobile Banking in Armenia',
        org: 'Global Business & Finance',
        logo: 'https://www.evoca.am/images-cache/awards/gbf.png',
        fallbackLogoText: 'Global Business & Finance',
        path: '/news/allpage4/finance-magazine',
      },
      {
        year: '2025 թ.',
        title: 'Լավագույն ՓՄՁ բանկը Հայաստանում',
        org: 'The Digital Banker',
        logo: 'https://www.evoca.am/images-cache/awards/digital-banker.png',
        fallbackLogoText: 'THE DIGITAL BANKER',
        path: '/news/allpage3/bank-in-armenia-2025',
      },
      {
        year: '2025 թ.',
        title: 'Most Innovative Digital Bank in Armenia',
        org: 'Global Business & Finance Magazine',
        logo: '',
        fallbackLogoText: 'GBF Magazine',
        path: '/news/allpage4/finance-magazine',
      },
      {
        year: '2025 թ.',
        title: 'Award for the Development of International Banking Cooperation',
        org: 'BACEE',
        logo: '',
        fallbackLogoText: 'BACEE',
        path: '/news/allpage3/award-from-bacee',
      },
      {
        year: '2025 թ.',
        title: 'Excellence in New Products Development',
        org: 'Mastercard',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
        fallbackLogoText: 'mastercard',
        path: '/news/allpage4/products-development',
      },
      {
        year: '2024 թ.',
        title: 'Highest Cashless Ratio Achievement',
        org: 'Visa International',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg',
        fallbackLogoText: 'VISA',
        path: '/news/allpage4/ratio-achievement',
      },
      {
        year: '2024 թ.',
        title: 'Լավագույն բջջային նորարարական բանկային հավելված՝ EvocaTOUCH',
        org: 'Armenia Digital Awards',
        logo: '',
        fallbackLogoText: 'DIGITAL AWARDS 2024',
        path: '/news/allpage5/armenia-digital-awards',
      },
      {
        year: '2024 թ.',
        title: 'Լավագույն վեբ դիզայն՝ evoca.am',
        org: 'Armenia Digital Awards',
        logo: '',
        fallbackLogoText: 'DIGITAL AWARDS 2024',
        path: '/news/allpage5/armenia-digital-awards',
      },
      {
        year: '2025 թ.',
        title: 'Լավագույն ՓՄՁ բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage5/bank-in-armenia',
      },
      {
        year: '2024 թ.',
        title: 'Ամենաինովացիոն թվային բանկը Հայաստանում',
        org: 'Global Business and Finance Magazine',
        logo: '',
        fallbackLogoText: 'GBF Magazine',
        path: '/news/allpage6/business-and-finance',
      },
      {
        year: '2024 թ.',
        title: 'Լավագույն թվային բանկը Հայաստանում',
        org: 'Global Banking & Finance Review',
        logo: '',
        fallbackLogoText: 'FINANCE REVIEW',
        path: '/news/allpage5/finance-review',
      },
      {
        year: '2024 թ.',
        title: 'Աջակցություն Project Management-ի զարգացմանը',
        org: 'PMI Armenia',
        logo: '',
        fallbackLogoText: 'PMI Armenia',
        path: '/hy/news/prizes/pmi-armenia-2024',
      },
    ],
    // Էջ 2
    [
      {
        year: '2024 թ.',
        title: 'Հայաստանում ամենարագ զարգացող',
        org: 'Global Business and Finance Magazine',
        logo: '',
        fallbackLogoText: 'GBF Magazine',
        path: '/news/allpage6/business-and-finance',
      },
      {
        year: '2023 թ.',
        title: 'Լավագույն սպառողական թվային բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage7/evoca-new-awards',
      },
      {
        year: '2023 թ.',
        title: 'Լավագույն սպառողական մոբայլ բանկային',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage7/evoca-new-awards',
      },
      {
        year: '2023 թ.',
        title: 'Լավագույն ՓՄՁ բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage7/evoca-new-awards',
      },
      {
        year: '2023 թ.',
        title: 'Լավագույն կորպորատիվ թվային բանկը',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage7/evoca-new-awards',
      },
      {
        year: '2023 թ.',
        title: 'Թվային վճարումների և փոխանցումների',
        org: 'Visa International',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg',
        fallbackLogoText: 'VISA',
        path: '/news/allpage8/visa-award-evoca',
      },
      {
        year: '2023 թ.',
        title: '«Օրինապահ հարկ վճարող» հավաստագիր',
        org: 'ՀՀ ՊԵԿ',
        logo: '',
        fallbackLogoText: 'ՀՀ ՊԵԿ',
        path: '/news/allpage8/orinapah',
      },
      {
        year: '2023 թ.',
        title: 'Ամենանորարար թվային բանկը Հայաստանում',
        org: 'Global Business & Finance Magazine',
        logo: '',
        fallbackLogoText: 'GBF Magazine',
        path: '/news/allpage7/digital-bank-2023',
      },
      {
        year: '2023 թ.',
        title: 'Լավագույն ՓՄՁ բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage8/GlobalFinanceSME2022',
      },
      {
        year: '2023 թ.',
        title: 'Երիտասարդ սերնդի արժեքների զարգացում',
        org: 'Mastercard',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
        fallbackLogoText: 'mastercard',
        path: '/news/allpage8/award-mastercard',
      },
      {
        year: '2023 թ.',
        title: 'Wallet վճարումների դինամիկ աճ',
        org: 'Mastercard',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg',
        fallbackLogoText: 'mastercard',
        path: '/news/allpage8/award-mastercard',
      },
      {
        year: '2023 թ.',
        title: 'Լավագույն ՓՄՁ բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage7/evoca-new-awards',
      },
      {
        year: '2022 թ.',
        title: 'Լավագույն ՓՄՁ բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage10/GlobalFinanceSME',
      },
      {
        year: '2022 թ.',
        title: 'Վիզա պրեմիումի ակտիվ թողարկում',
        org: 'Visa International',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg',
        fallbackLogoText: 'VISA',
        path: '/news/allpage10/visa-award',
      },
      {
        year: '2021 թ.',
        title: 'Լավագույն մոբայլ բանկը ՀՀ՝ ըստ SME Banking Club-ի',
        org: 'SME Banking Club',
        logo: '',
        fallbackLogoText: 'SME Banking Club',
        path: '/news/allpage10/SME-best-mobile-banking',
      },
      {
        year: '2021 թ.',
        title: 'Լավագույն թվային բանկը Հայաստանում',
        org: 'Global Banking & Finance Review',
        logo: '',
        fallbackLogoText: 'FINANCE REVIEW',
        path: '/news/allpage10/global-finance-banking',
      },
      {
        year: '2021 թ.',
        title: 'Լավագույն սպառողական թվային բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage11/digital-bank-of-armenia',
      },
      {
        year: '2021 թ.',
        title: 'Պատվավոր Մրցանակ Awwwards թիմի կողմից',
        org: 'Awwwards',
        logo: '',
        fallbackLogoText: 'awwwards.',
        path: '/news/allpage10/new-website-award',
      },
      {
        year: '2020 թ.',
        title: 'Լավագույն մոբայլ բանկը Հայաստանում՝ ըստ SME Banking',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage12/bank-in-armenia',
      },
      {
        year: '2020 թ.',
        title: 'Լավագույն թվային բանկը Հայաստանում',
        org: 'Global Banking and Finance Review',
        logo: '',
        fallbackLogoText: 'FINANCE REVIEW',
        path: '/news/allpage12/digital-bank-in-armenia',
      },
    ],
    // Էջ 3
    [
      {
        year: '2020 թ.',
        title: 'Լավագույն սպառողական թվային բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage11/digital-bank-of-armenia',
      },
      {
        year: '2019 թ.',
        title: 'Լավագույն սպառողական թվային բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage10/global_finance_2021',
      },
      {
        year: '2018 թ.',
        title: 'Լավագույն սպառողական թվային բանկը Հայաստանում',
        org: 'KamoBlog',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/allpage11/digital-bank-of-armenia',
      },
      {
        year: '2017 թ.',
        title: 'Տարվա լավագույն միջոցառում',
        org: 'KamoBlog',
        logo: '',
        fallbackLogoText: 'KAMOBLOG.TV',
        path: '/news/best-event-2017',
      },
      {
        year: '2017 թ.',
        title: 'Լավագույն սպառողական թվային բանկը Հայաստանում',
        org: 'Global Finance',
        logo: '',
        fallbackLogoText: 'GLOBAL FINANCE',
        path: '/news/consumer-digital-bank-2017',
      },
    ],
  ];

  const currentAwards = awardsList[currentPage - 1] || awardsList[0];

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
                    currentPath.includes('/awards') ||
                    !currentPath.includes('/hy/about')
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

        {/* Հացի փշուրներ և մրցանակների բովանդակություն */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-10 sm:mb-16 min-w-0">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">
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
              {t('Մրցանակներ')}
            </span>
          </div>

          {/* Մրցանակների հիմնական բլոկ */}
          <div className="relative bg-white rounded-2xl sm:rounded-[40px] p-4 sm:p-6 md:p-12 shadow-sm border border-gray-100 overflow-hidden min-w-0">
            {/* Ֆոնային մեղմ մոխրագույն/մանուշակագույն կորություն */}
            <div className="hidden lg:block absolute top-0 left-0 w-1/3 h-[500px] bg-gradient-to-br from-purple-50/80 to-gray-100/60 rounded-br-[120px] pointer-events-none"></div>

            <div className="relative z-10 flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-12 min-w-0">
              {/* ՁԱԽ ՄԱՍ՝ Դափնեպսակի և Գավաթի նկարները */}
              <div className="w-full lg:w-[32%] flex flex-col items-center justify-between py-3 sm:py-6 space-y-10 sm:space-y-24 shrink-0 min-w-0">
                {/* Առաջին նկարը՝ Դափնեպսակ */}
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
                  <span className="absolute -top-3 left-5 w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-b-[16px] border-b-yellow-400 -rotate-12"></span>
                  <span className="absolute top-2 right-10 w-3 h-6 bg-gradient-to-b from-fuchsia-500 to-purple-600 rounded-sm rotate-12"></span>
                  <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full border-4 border-dotted border-yellow-300/60 flex items-center justify-center p-3 sm:p-4">
                    <img
                      src="https://www.evoca.am/img/awards-wreath.png"
                      alt={t('Evoca դափնեպսակ')}
                      className="w-full h-full object-contain drop-shadow-md"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://cdn-icons-png.flaticon.com/512/3112/3112946.png';
                      }}
                    />
                  </div>
                </div>

                {/* Երկրորդ նկարը՝ Արծաթե գավաթ */}
                <div className="hidden lg:flex relative w-64 h-64 items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-purple-100/70 flex items-center justify-center relative">
                    <img
                      src="https://www.evoca.am/img/awards-cup.png"
                      alt={t('Evoca գավաթ')}
                      className="w-52 h-52 object-contain drop-shadow-xl -rotate-12"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://cdn-icons-png.flaticon.com/512/2617/2617955.png';
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* ԱՋ ՄԱՍ՝ Մրցանակների քարտերի ցանց */}
              <div className="flex-1 min-w-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 min-w-0">
                  {currentAwards.map((award, index) => (
                    <div
                      key={index}
                      onClick={() => handleNavigation(award.path)}
                      className="bg-white rounded-2xl p-5 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgba(107,33,168,0.12)] border border-gray-100 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[180px] sm:min-h-[210px] group min-w-0"
                    >
                      <div className="min-w-0">
                        <span className="text-[#6200ee] font-extrabold text-lg sm:text-xl block mb-2 sm:mb-3">
                          {t(award.year)}
                        </span>
                        <h3 className="text-gray-800 font-bold text-sm sm:text-base leading-snug group-hover:text-[#6200ee] transition-colors break-words">
                          {t(award.title)}
                        </h3>
                      </div>

                      <div className="mt-6 sm:mt-8 flex items-end justify-between gap-3 sm:gap-4 min-w-0">
                        <span className="text-xs text-gray-500 font-medium break-words">
                          {t(award.org)}
                        </span>

                        {/* Կազմակերպության լոգոն */}
                        <div className="h-8 sm:h-9 flex items-center justify-end shrink-0">
                          {award.logo ? (
                            <img
                              src={award.logo}
                              alt={t(award.org)}
                              className="max-h-full max-w-[90px] sm:max-w-[100px] object-contain"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                if (e.target.nextSibling) {
                                  e.target.nextSibling.style.display = 'block';
                                }
                              }}
                            />
                          ) : null}
                          <span
                            style={{ display: award.logo ? 'none' : 'block' }}
                            className="text-[10px] sm:text-[11px] font-black tracking-tighter text-gray-700 border border-gray-300 px-2 py-1 rounded uppercase"
                          >
                            {t(award.fallbackLogoText)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Ստորին էջերի փոխարկիչ (Pagination) */}
                <div className="mt-8 sm:mt-12 flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    aria-label={t('Նախորդ էջ')}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-transparent border-none cursor-pointer transition-colors shrink-0 ${
                      currentPage === 1
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-purple-700 hover:bg-purple-50'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  {[1, 2, 3].map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 150, behavior: 'smooth' });
                      }}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs font-bold flex items-center justify-center border-none cursor-pointer transition-all shrink-0 ${
                        currentPage === page
                          ? 'bg-[#6200ee] text-white shadow-md'
                          : 'bg-transparent text-gray-700 hover:bg-purple-100'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 3))}
                    disabled={currentPage === 3}
                    aria-label={t('Հաջորդ էջ')}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-transparent border-none cursor-pointer transition-colors shrink-0 ${
                      currentPage === 3
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-purple-700 hover:bg-purple-50'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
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