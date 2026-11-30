import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/pagination';
import { Home, Globe, Search, Menu, X, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

export default function InvestmentServicesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const currentLang = ['hy', 'en', 'ru'].includes(i18n.language) ? i18n.language : 'hy';

  useEffect(() => {
    const savedLang = localStorage.getItem('lang');
    if (savedLang && ['hy', 'en', 'ru'].includes(savedLang) && i18n.language !== savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
    setIsLangOpen(false);
  };

  const toggleAccordion = (key) => {
    setOpenIndex((prev) => (prev === key ? null : key));
  };

  const handleNavigation = (path) => {
    setIsMobileMenuOpen(false);
    setIsOnlineAppsOpen(false);
    setIsContactOpen(false);
    setIsLangOpen(false);
    navigate(path);
  };

  const isActive = (slug) => location.pathname.includes(slug);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const languages = [
    { code: 'hy', label: 'Հայերեն' },
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
  ];

  const videoIds = [
    '5kUF-3KueZ8',
    'wax5BjEOAGQ',
    'oxxOZXf2kPA',
    'XCz2N5eicHs',
    '8_C9YpvlZAE',
    '3mPDelJ-KcM',
    'OIfnnN40_DA',
  ];

  const faqs = [
    {
      id: 'faq-1',
      q: 'Ի՞նչ է բաժնետոմսը:',
      a: 'Բաժնետոմսը բաժնային արժեթուղթ է, որը հավաստում է ընկերության կապիտալում մասնակցության և շահութաբաժին ստանալու իրավունքը:',
    },
    {
      id: 'faq-2',
      q: 'Ի՞նչ է պարտատոմսը:',
      a: 'Պարտատոմսը պարտքային արժեթուղթ է, որով թողարկողը պարտավորվում է սահմանված ժամկետում վերադարձնել անվանական արժեքը և վճարել տոկոսներ:',
    },
    {
      id: 'faq-3',
      q: 'Ի՞նչ է ETF-ը:',
      a: 'ETF-ը (Exchange Traded Fund) բորսայում վաճառվող ֆոնդ է, որը միավորում է տարբեր արժեթղթեր մեկ ընդհանուր գործիքի մեջ:',
    },
    {
      id: 'faq-4',
      q: 'Ո՞րն է տարբերությունը բաժնետոմսերի, պարտատոմսերի և ETF-ների միջև:',
      a: 'Բաժնետոմսերը տալիս են ընկերության սեփականության իրավունք, պարտատոմսերը պարտքային գործիքներ են կանխատեսելի եկամտով, իսկ ETF-ները ապահովում են դիվերսիֆիկացիա՝ ներառելով բազմաթիվ ակտիվներ:',
    },
    {
      id: 'faq-5',
      q: 'Կարո՞ղ եմ բրոքերային հաշիվ բացել առանց մասնաճյուղ այցելելու:',
      a: 'Այո, հաշիվը կարող եք բացել առցանց՝ EvocaTOUCH հավելվածի միջոցով մի քանի րոպեում:',
    },
    {
      id: 'faq-6',
      q: 'Ո՞ր շուկաներին և գործիքներին է EvocaINVEST-ը ապահովում հասանելիություն:',
      a: 'Հասանելիություն է տրամադրվում տեղական և միջազգային ֆոնդային բորսաներում ներդրումներ կատարելու համար:',
    },
    {
      id: 'faq-7',
      q: 'Կարո՞ղ եմ միաժամանակ ունենալ տարբեր տեսակի արժեթղթեր:',
      a: 'Այո, ձեր պորտֆոլիոյում կարող եք համատեղել տարբեր տեսակի ակտիվներ:',
    },
    {
      id: 'faq-8',
      q: 'Ինչպե՞ս գտնել և գնել կոնկրետ արժեթուղթ:',
      a: 'Արժեթուղթը կարող եք գտնել որոնման դաշտում ըստ անվանման կամ ticker-ի և տեղադրել համապատասխան պատվեր:',
    },
    {
      id: 'faq-9',
      q: 'Ո՞րն է տարբերությունը լիմիտային և շուկայական պատվերների միջև:',
      a: 'Լիմիտային պատվերը թույլ է տալիս նշել կոնկրետ գին, իսկ շուկայական պատվերն իրականացվում է տվյալ պահի ընթացիկ շուկայական գնով:',
    },
    {
      id: 'faq-10',
      q: 'Ի՞նչ է ticker-ը:',
      a: 'Ticker-ը արժեթղթի կամ ընկերության եզակի հապավումն է բորսայում (օրինակ՝ AAPL Apple-ի համար):',
    },
    {
      id: 'faq-11',
      q: 'Ի՞նչ է դիվիդենտը:',
      a: 'Դիվիդենտը ընկերության շահույթի մի մասն է, որը վճարվում է բաժնետերերին:',
    },
    {
      id: 'faq-12',
      q: 'Կարո՞ղ եմ պատվերներ տեղադրել բորսայի աշխատանքային ժամերից դուրս:',
      a: 'Այո, կարող եք տեղադրել 24/7 ռեժիմով, և դրանք կկատարվեն բորսայի բացման պես:',
    },
    {
      id: 'faq-13',
      q: 'Ինչո՞ւ է կարևոր դիվերսիֆիկացիան:',
      a: 'Դիվերսիֆիկացիան նվազեցնում է ռիսկերը՝ բաշխելով ներդրումները տարբեր ակտիվների միջև:',
    },
    {
      id: 'faq-14',
      q: 'Կարո՞ղ եմ վաճառել արժեթուղթը ցանկացած պահի:',
      a: 'Այո, շուկայի աշխատանքային ժամերին կարող եք ցանկացած պահին իրացնել ձեր ակտիվները:',
    },
    {
      id: 'faq-15',
      q: 'Ի՞նչ արժույթներով կարող եմ ներդրումներ կատարել:',
      a: 'Ներդրումները հնարավոր է իրականացնել հարթակում առաջարկվող հիմնական արժույթներով:',
    },
    {
      id: 'faq-16',
      q: 'Ի՞նչ ռիսկեր ունի ներդրումը:',
      a: 'Ցանկացած ներդրում կապված է շուկայական տատանումների և գների հնարավոր անկման ռիսկերի հետ:',
    },
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen font-sans flex flex-col justify-between overflow-x-hidden">
      <div>
        {/* ՀԵԴԵՐ (HEADER) */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
{/* Վերևի բար (Desktop / Tablet) */}
          <div className="hidden md:block border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-11 gap-3 text-[11px] lg:text-xs">
                <nav className="flex items-center gap-3 lg:gap-5 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/loans')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/loans')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Անհատ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/business')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Բիզնես')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/instant-payments')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Ակնթարթային վճարումներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/about')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/about')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Մեր մասին')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/all-news')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/news')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Նորություններ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/blog')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/blog')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
                  >
                    {t('Բլոգ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/career')}
                    className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 ${
                      isActive('/career')
                        ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                        : 'text-gray-600 hover:text-gray-900 border-none'
                    }`}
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
                      className="flex items-center gap-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap shrink-0"
                    >
                      <span>{t('Առցանց հայտեր')}</span>
                      <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOnlineAppsOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOnlineAppsOpen && (
                      <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                        <button
                          type="button"
                          onClick={() => handleNavigation('/online-apps/sme-lending')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          {t('ՓՄՁ վարկավորում')}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/cards/visa-infinite')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          Visa Infinite
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/cards/mastercard-gold')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          MasterCard Gold
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/cards/visa-gold')}
                          className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                        >
                          Visa Gold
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
                      className="flex items-center gap-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap shrink-0"
                    >
                      <span>{t('Հետադարձ կապ')}</span>
                      <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isContactOpen && (
                      <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-50 space-y-2 text-sm">
                        <a href="tel:+37410605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          +374 10 605555
                        </a>
                        <a href="tel:+37498205555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          +374 98 205555
                        </a>
                        <a href="tel:+37499605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          +374 99 605555
                        </a>
                        <a href="tel:8444" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">
                          8444
                        </a>
                        <button
                          type="button"
                          onClick={() => handleNavigation('/callback-order')}
                          className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer"
                        >
                          {t('Պատվիրել զանգ')}
                        </button>
                      </div>
                    )}
                  </div>
                </nav>

                <div className="flex items-center gap-3 lg:gap-4 text-gray-700 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/branches')}
                    aria-label={t('Մասնաճյուղեր')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/help')}
                    aria-label={t('Օգնություն')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>

                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsLangOpen(!isLangOpen);
                        setIsOnlineAppsOpen(false);
                        setIsContactOpen(false);
                      }}
                      aria-label={t('Լեզու')}
                      className="flex items-center gap-1 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 p-1"
                    >
                      <Globe className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-semibold uppercase">{currentLang}</span>
                    </button>

                    {isLangOpen && (
                      <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => changeLanguage(lang.code)}
                            className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between transition-colors bg-transparent border-none cursor-pointer ${
                              currentLang === lang.code
                                ? 'bg-purple-50 text-purple-700 font-bold'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <span>{lang.label}</span>
                            {currentLang === lang.code && <span className="w-2 h-2 rounded-full bg-purple-700"></span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNavigation('/search')}
                    aria-label={t('Որոնել')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/menu')}
                    aria-label={t('Գլխավոր մենյու')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer shrink-0 p-1"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Հիմնական նավիգացիոն բար */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 md:h-20">
              <div className="flex items-center space-x-6 lg:space-x-10 xl:space-x-12">
                <div onClick={() => handleNavigation('/')} className="flex items-center cursor-pointer">
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-700">evoca</span>
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
                </div>

                <nav className="hidden md:flex space-x-4 lg:space-x-6 xl:space-x-8 text-xs lg:text-sm">
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('/business') && !isActive('investment') && !isActive('repo') && !isActive('bonds') && !isActive('evocainvest')
                        ? 'text-purple-700 font-bold'
                        : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Վարկեր')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/leasing-evoca')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('leasing-evoca') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('լիզինգ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-account-opening-and-services')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('business-account') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Հաշիվներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-classical-deposit')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('deposit') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Ավանդներ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/business-investment-services')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('investment') || isActive('repo') || isActive('bonds') || isActive('evocainvest')
                        ? 'text-purple-700 font-bold border-b-2 border-purple-700 pb-1'
                        : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Արժեթղթերի շուկա')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/guarantee')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('guarantee') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Առևտրի ֆինանսավորում')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/v-pos-terminal')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('v-pos') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Դիջիթալ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')}
                    className={`transition-colors bg-transparent border-none cursor-pointer ${
                      isActive('safe-deposit') ? 'text-purple-700 font-bold' : 'text-gray-900 font-medium hover:text-purple-700'
                    }`}
                  >
                    {t('Այլ')}
                  </button>
                </nav>
              </div>

              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="relative md:hidden">
                  <button
                    type="button"
                    onClick={() => setIsLangOpen(!isLangOpen)}
                    aria-label={t('Լեզու')}
                    className="p-2 text-gray-700 hover:text-purple-700 flex items-center space-x-1 bg-transparent border-none cursor-pointer"
                  >
                    <Globe className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase">{currentLang}</span>
                  </button>

                  {isLangOpen && (
                    <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => changeLanguage(lang.code)}
                          className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between transition-colors bg-transparent border-none cursor-pointer ${
                            currentLang === lang.code
                              ? 'bg-purple-50 text-purple-700 font-bold'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{lang.label}</span>
                          {currentLang === lang.code && <span className="w-2 h-2 rounded-full bg-purple-700"></span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigation('/evoca-online')}
                  className="bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-medium px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none"
                >
                  EvocaONLINE
                </button>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label="Menu"
                  className="md:hidden p-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Drawer */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-4 pb-6 space-y-4 shadow-lg">
              <div className="flex space-x-2 pb-3 border-b border-gray-100">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer ${
                    isActive('/loans') ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {t('Անհատ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer ${
                    isActive('/business') ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {t('Բիզնես')}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <button type="button" onClick={() => handleNavigation('/hy/business')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Վարկեր')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/leasing-evoca')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('լիզինգ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/business-account-opening-and-services')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Հաշիվներ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/business-classical-deposit')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Ավանդներ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/business-investment-services')} className="text-left py-2 px-3 rounded-lg bg-purple-50 text-purple-700 font-bold border-none">{t('Արժեթղթերի շուկա')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/guarantee')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Առևտրի ֆինանսավորում')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/v-pos-terminal')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Դիջիթալ')}</button>
                <button type="button" onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')} className="text-left py-2 px-3 rounded-lg hover:bg-purple-50 text-gray-800 font-medium bg-transparent border-none">{t('Այլ')}</button>
              </div>
            </div>
          )}
        </header>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-6 sm:space-x-8 h-12 items-center text-xs sm:text-sm font-medium overflow-x-auto">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-investment-services')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-investment-services')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('Ներդրումային ծառայություններ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-bonds')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-bonds')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('Պարտատոմսեր')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-repo-services')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-repo-services')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('ՀԿԴ ծառայություններ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-repo-reverse')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-repo-reverse')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                {t('Ռեպո/Հակադարձ ռեպո գործարքներ')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business-evocainvest')}
                className={`h-full flex items-center transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer whitespace-nowrap ${
                  isActive('business-evocainvest')
                    ? 'text-white font-bold border-b-2 border-white'
                    : 'text-purple-200 hover:text-white border-none'
                }`}
              >
                EvocaINVEST
              </button>
            </nav>
          </div>
        </div>

        {/* BREADCRUMBS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 my-5 lg:ml-7">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0"
            >
              <Home className="w-4 h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/business')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Բիզնես')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/business-investment-services')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Արժեթղթերի շուկա')}
            </button>
            <span>›</span>
            <span className="text-gray-800 font-medium">EvocaINVEST</span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mb-16 relative">
          {/* Սոցիալական կոճակներ ձախ կողմում՝ SVG-ներով */}
          <div className="hidden lg:flex flex-col items-center justify-center bg-gray-100/80 rounded-lg p-2 space-y-3 absolute left-[-60px] top-28 shadow-xs">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          <div className="max-w-5xl mx-auto space-y-8 pl-0 lg:pl-12">
            {/* EvocaINVEST Banner / Promo Section */}
            <div className="bg-gray-100/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 my-4 sm:my-8 shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                {/* Ձախ կողմի տեքստային հատված */}
                <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
                  <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
                    {t('Կատարիր ներդրումներ և ստացիր եկամուտ EvocaINVEST հավելվածով')}
                  </h2>
                  <p className="text-sm sm:text-lg text-gray-700 leading-relaxed">
                    {t('EvocaINVEST հավելվածի միջոցով կարող ես կատարել ներդրումներ մի շարք միջազգային ֆինանսական շուկաներում:')}
                  </p>
                </div>

                {/* Աջ կողմի նկարը */}
                <div className="flex justify-center lg:justify-end">
                  <img
                    src="https://www.evoca.am/images-cache/menu/1/17812684765006/780x585.png"
                    alt="EvocaINVEST Ներդրումներ"
                    className="w-full max-w-xs sm:max-w-sm h-auto rounded-2xl object-contain shadow-md"
                  />
                </div>
              </div>
            </div>

            <div className="text-gray-700 space-y-5 sm:space-y-6 leading-relaxed text-sm sm:text-base">
              <p className="font-medium text-gray-900 text-base sm:text-lg">
                {t('Apple, Tesla, Google, Amazon, թե՞ Nike:')}
              </p>

              <p>
                <strong className="text-purple-800">EvocaINVEST</strong>
                {t('-ի միջոցով դու կարող ես ներդրումներ կատարել միջազգային և տեղական կապիտալի շուկաներում: Իսկ բրոքերային հաշիվ կարող ես բացել ընդամենը մի քանի րոպեում՝ անմիջապես ')}{' '}
                <strong className="text-purple-800">EvocaTOUCH</strong>{' '}
                {t('հավելվածից:')}
              </p>

              <p>
                {t('Գնի՛ր բաժնետոմսեր, պարտատոմսեր, ETF-ներ և կառավարի՛ր պորտֆոլիոդ մեկ հարթակից:')}
              </p>

              <div className="pt-2">
                <h3 className="text-lg sm:text-xl font-bold text-purple-800 mb-3">
                  {t('Քո ներդրումային գործիքները')}
                </h3>
                <p className="mb-3">
                  <strong className="text-purple-800">EvocaINVEST</strong>
                  {t('-ը հնարավորություն է տալիս ներդրումներ կատարել ամերիկյան, եվրոպական և ասիական ֆոնդային բորսաներում՝ ընտրելով քեզ հարմար ռազմավարությունը:')}
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong className="text-purple-800">{t('Բաժնետոմսեր՝')}</strong>{' '}
                    {t('ներդրումներ համաշխարհային առաջատար ընկերություններում')}
                  </li>
                  <li>
                    <strong className="text-purple-800">{t('Պարտատոմսեր և Եվրապարտատոմսեր՝')}</strong>{' '}
                    {t('ավելի կանխատեսելի ներդրումների և կայուն եկամտի հնարավորություն')}
                  </li>
                  <li>
                    <strong className="text-purple-800">ETF-</strong>
                    {t('ներ՝ դիվերսիֆիկացված ներդրումներ մեկ գործիքի միջոցով')}
                  </li>
                </ul>
              </div>

              <p>
                {t('Անկախ նրանից՝ նո՞ր ես սկսում ներդրում կատարել, թե՞ արդեն ունես փորձ, կատարում ես երկարաժամկետ, թե՞ կարճաժամկետ ներդրումներ, ')}{' '}
                <strong className="text-purple-800">EvocaINVEST</strong>
                {t('-ը տալիս է բոլոր անհրաժեշտ գործիքները քո ներդրումային ռազմավարության համար:')}
              </p>

              <div className="pt-4">
                <h3 className="text-lg sm:text-xl font-bold text-purple-800 mb-4 uppercase tracking-wide">
                  {t('Բացիր բրոքերային հաշիվ 3 պարզ քայլով')}
                </h3>

                <div className="space-y-6">
                  {/* Քայլ 1 */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 text-base sm:text-lg">
                      {t('1. Ներբեռնիր EvocaTOUCH հավելվածը')}
                    </h4>
                    <p>
                      {t('Բանկային և ներդրումային գործառույթները՝ մեկ հավելվածում: Հասանելի է iOS և Android համակարգերում:')}
                    </p>
                    <p>
                      {t('Ներբեռնելու համար անցիր (')}
                      <a href="#app-store" className="text-purple-700 underline font-medium hover:text-purple-900">
                        App Store
                      </a>{' '}
                      {t('և')}{' '}
                      <a href="#google-play" className="text-purple-700 underline font-medium hover:text-purple-900">
                        Google Play
                      </a>
                      ):
                    </p>
                  </div>

                  {/* Քայլ 2 */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 text-base sm:text-lg">
                      {t('2. Բացիր Բրոքերային հաշիվ')}
                    </h4>
                    <p>
                      {t('Մուտք գործիր հավելվածի «Հաշիվներ» բաժին, ընտրիր «Բրոքերային հաշիվ» և ավարտիր գրանցումը մի քանի րոպեում՝ առանց Բանկ այցելելու անհրաժեշտության:')}
                    </p>
                  </div>

                  {/* Քայլ 3 */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-purple-800 text-base sm:text-lg">
                      {t('3. Սկսիր ներդրումներ կատարել')}
                    </h4>
                    <p>
                      {t('Փնտրիր ընկերությունն ըստ անվան կամ ticker-ի EvocaINVEST հավելվածում, տեղադրիր լիմիտային կամ շուկայական պատվեր և հետևիր պորտֆոլիոդ:')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              {/* Քայլերի նկար */}
              <div className="flex justify-center my-4 sm:my-6">
                <img
                  src="https://www.evoca.am/file_manager/other/invest%20steps%20(1).png"
                  alt="EvocaINVEST Քայլեր"
                  className="w-full max-w-4xl h-auto rounded-2xl object-contain shadow-md"
                />
              </div>

              {/* Ինչո՞ւ ընտրել EvocaINVEST ներդրումային հարթակը */}
              <div className="space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold text-purple-800">
                  {t('Ինչո՞ւ ընտրել EvocaINVEST ներդրումային հարթակը')}
                </h2>

                <div className="space-y-2">
                  <h3 className="font-bold text-purple-800 text-base sm:text-lg">
                    {t('24/7 պատվերներ')}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                    {t('Տեղադրիր պատվերդ ցանկացած ժամի, այն կհերթագրվի և կկատարվի ավտոմատ՝ բորսայի բացվելուն պես:')}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-purple-800 text-base sm:text-lg">
                    {t('Մրցակցային սակագներ')}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                    {t('Մրցակցային և թափանցիկ միջնորդավճարներ: Ամբողջական սակագներին ծանոթանում ես նախքան գործարքը հաստատելը:')}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-purple-800 text-base sm:text-lg">
                    {t('Լիմիտային և շուկայական պատվերներ')}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                    {t('Պատվերներն ավտոմատ կիրառվում են որպես լիմիտային՝ գնի ճշգրտության համար: Անհրաժեշտության դեպքում կարող ես ակնթարթորեն անցնել շուկայական պատվերի, եթե արագությունն ավելի կարևոր է:')}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-purple-800 text-base sm:text-lg">
                    {t('Զարգացրու ոչ միայն պորտֆոլիոդ, այլ նաև գիտելիքդ')}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                    {t('Միանալով ')}
                    <strong className="text-purple-800">EvocaINVEST</strong>{' '}
                    {t('տելեգրամյան ալիքին՝ դու կգտնես.')}
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm sm:text-base">
                    <li>{t('Ներդրումների մասին պարզ և հասկանալի նյութեր,')}</li>
                    <li>{t('Շուկայական հետազոտություններ և վերլուծություններ,')}</li>
                    <li>{t('Փորձագետների կարծիքներ միջազգային ներդրումային մասնագետների կողմից,')}</li>
                    <li>{t('Համաշխարհային ներդրումային շուկաների մասին կարևոր թարմացումներ:')}</li>
                  </ul>
                  <p className="text-gray-700 pt-1 text-sm sm:text-base">
                    {t('Միացիր մեր տելեգրամյան ալիքին ')}{' '}
                    <a href="#telegram" className="text-purple-700 underline font-medium hover:text-purple-900">
                      {t('այս հղումով')}
                    </a>
                    :
                  </p>
                </div>
              </div>

              {/* Դեռ չե՞ս օգտվում EvocaINVEST-ից */}
              <div className="bg-purple-50/50 border border-purple-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-purple-800">
                  {t('Դեռ չե՞ս օգտվում EvocaINVEST-ից')}
                </h3>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {t('Պատրաստ ես բացահայտել ներդրումների աշխարհը:')}
                </p>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {t('Լրացրու տվյալներդ, և մենք կապ կհաստատենք քեզ հետ:')}
                </p>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {t('Կամ կարող ես անմիջապես կապ հաստատել մեր ներդրումային բաժնի հետ:')}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-purple-800 font-medium text-sm sm:text-base">
                  <a href="mailto:investsecurities@evoca.am" className="flex items-center space-x-2 hover:underline break-all">
                    <span>✉️</span>
                    <span>investsecurities@evoca.am</span>
                  </a>
                  <a href="tel:+37433777453" className="flex items-center space-x-2 hover:underline">
                    <span>📞</span>
                    <span>+37433777453</span>
                  </a>
                </div>
              </div>

              {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ */}
              <div className="space-y-4 pt-4">
                <h3 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight uppercase">
                  {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
                </h3>

                <div className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('useful-materials')}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group"
                  >
                    <span className="font-semibold text-purple-800 text-sm sm:text-lg group-hover:text-purple-900 transition-colors">
                      {t('EvocaINVEST օգտակար նյութեր')}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-purple-700 shrink-0 ml-2 transition-transform duration-300 ${
                        openIndex === 'useful-materials' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openIndex === 'useful-materials' && (
                    <div className="px-4 sm:px-5 pb-6 pt-3 text-sm sm:text-base border-t border-gray-100 text-gray-700 leading-relaxed space-y-6">
                      <p>{t('Այստեղ կարող եք գտնել EvocaINVEST-ին վերաբերող տեսանյութերն ու օգտակար նյութերը:')}</p>

                      <div className="flex flex-col space-y-6 items-center">
                        {videoIds.map((vid, idx) => (
                          <div
                            key={vid}
                            className="w-full max-w-xl border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-xs hover:border-purple-300 transition-all"
                          >
                            <div className="aspect-video w-full bg-gray-100">
                              <iframe
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${vid}`}
                                title={`${t('EvocaINVEST Տեսանյութ')} ${idx + 1}`}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Հաճախ տրվող հարցեր (FAQ) */}
              <div className="space-y-6 pt-4">
                <h3 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                  {t('Հաճախ տրվող հարցեր')}
                </h3>

                <div className="space-y-3">
                  {faqs.map((item) => {
                    const isOpen = openIndex === item.id;
                    return (
                      <div
                        key={item.id}
                        className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300"
                      >
                        <button
                          type="button"
                          onClick={() => toggleAccordion(item.id)}
                          className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group"
                        >
                          <span className="font-semibold text-purple-800 text-sm sm:text-lg group-hover:text-purple-900 transition-colors pr-2">
                            {t(item.q)}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-purple-700 shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-sm sm:text-base border-t border-gray-100 text-gray-700 leading-relaxed">
                            <p>{t(item.a)}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Կարևոր ծանուցում */}
              <div className="space-y-3 pt-2">
                <h3 className="text-lg sm:text-xl font-bold text-purple-800">
                  {t('Կարևոր')}
                </h3>
                <p className="text-gray-700 leading-relaxed text-xs sm:text-base">
                  <strong className="text-purple-800">EvocaINVEST</strong>
                  {t('-ը հնարավորություն է տալիս բացահայտել ներդրումային հնարավորությունները. այս հարթակում և մյուս սոց. հարթակներում ներկայացված նյութերը բացառապես տեղեկատվական նպատակի համար են: Յուրաքանչյուր ներդրումային որոշում կայացվում է օգտատիրոջ կողմից՝ սեփական գնահատման հիման վրա: Ներդրումները կապված են ռիսկերի հետ, հետևաբար նախորդ ցուցանիշները չեն կարող դիտվել որպես ապագա արդյունքների երաշխիք:')}
                </p>
              </div>

              {/* EvocaINVEST հետադարձ կապ (Ֆորմա) */}
              <form
                onSubmit={handleSubmit}
                className="border border-purple-200 bg-gray-50/50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs"
              >
                <h3 className="text-lg sm:text-2xl font-bold text-center text-gray-800 mb-4 sm:mb-6">
                  {t('EvocaINVEST հետադարձ կապ')}
                </h3>

                <div className="space-y-4">
                  <p className="text-sm font-medium text-gray-700">{t('Անձնական տվյալներ')}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder={t('Անուն')}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 text-gray-800 placeholder-gray-400 text-sm"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder={t('Ազգանուն')}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 text-gray-800 placeholder-gray-400 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('Էլ. Հասցե')}</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('Էլ. հասցե')}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-purple-600 text-gray-800 placeholder-gray-400 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('Հեռախոսահամար')}</label>
                    <div className="flex bg-white border border-gray-300 rounded-xl overflow-hidden focus-within:border-purple-600">
                      <div className="flex items-center px-3 bg-gray-50 border-r border-gray-300 text-gray-700 text-sm font-medium shrink-0">
                        🇦🇲 +374
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-white focus:outline-none text-gray-800 text-sm min-w-0"
                      />
                    </div>
                  </div>

                  {submitted && (
                    <p className="text-center text-sm font-medium text-purple-700">
                      {t('Ձեր հայտը հաջողությամբ ուղարկվել է։')}
                    </p>
                  )}

                  <div className="flex justify-center pt-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-full transition-colors shadow-sm cursor-pointer border-none"
                    >
                      {t('Ուղարկել')}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>

      {/* ՖՈՒԹԵՐ (FOOTER) */}
      <Footer />
    </div>
  );
}