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
            'Վարկ՝ ուղղված տնտեսության արդիականացման նպատակային ծրջանակում արտադրողականության խթանմանը (գործելու է մինչև 31.12.2026թ.)',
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
      title: 'Վարկառուները',
      desc: '• ՀՀ ռեզիդենտ իրավաբանական և անհատ ձեռնարկատեր անձինք, ովքեր գրանցված գործունեություն են ծավալում առնվազն 12 ամիս.\n• Այն հաճախորդները ովքեր Էվոկաբանկ ՓԲԸ-ի հետ ունեն կնքված POS տերմինալի համագործակցության պայմանագիր առնվազն 6 ամիս վաղտության.',
    },
    {
      id: 3,
      title: 'Սահմանաչափերը',
      desc: '1,000,000 - 10,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ',
    },
    {
      id: 4,
      title: 'Սահմանաչափի տեսակ',
      desc: 'Վերականգնվող սահմանաչափ՝ ամսական նվազագույն մարման պահանջով',
    },
    {
      id: 5,
      title: 'Ամսական նվազագույն մարման պահանջ',
      desc: 'Վարկառուն պարտավորվում է վճարել նախորդ ամսվա ընթացքում օգտագործված սահմանաչափի 10%-ը (նվազագույնը՝ 5,000 ՀՀ դրամ)+կուտակված % մինչև քաղվածքում նշված վերջնաժամկետը։ Ամիս է սահմանվում յուրաքանչյուր ամսվա 1-ից մինչև հաջորդ ամսվա 1-ը ընկած ժամանակահատվածը.',
    },
    {
      id: 6,
      title: 'Տրամադրման եղանակը',
      desc: 'անկանխիկ',
    },
    {
      id: 7,
      title: 'Մարման ժամկետը',
      desc: '6-12 ամիս (առանց վաղաժամ մարման տուգանքի)',
    },
    {
      id: 8,
      title: 'Տոկոսադրույքը /տարեկան/',
      desc: '• ՀՀ դրամ՝ 14.5-16%\n• ԱՄՆ դոլար՝ 11.5-13%\n• Եվրո՝ 9-10%\nՉօգտագործված մասի նկատմամբ տոկոսադրույք՝ 0-0.5%.\nՏոկոսադրույքների միջակայքում հաստատվող տոկոսները կապված են, եթե ապահովվում են կամ ըստ գնահատման, կարող են տարեկան կտրվածքով ապահովել 1 մլն. ՀՀ դրամ կամ ավել ոչ տոկոսային եկամուտներ.',
    },
    {
      id: 9,
      title: 'Վարկի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր',
      desc: '• ժամկետանց վարկի դեպքում՝ օրական 0.015%-ի չափով.\n• ժամկետանց տոկոսագումարների դեպքում՝ օրական 0.1%-ի չափով.',
    },
    {
      id: 10,
      title: 'Քաղվածքի օր',
      desc: 'Յուրաքանչյուր ամսվա 1-ը',
    },
    {
      id: 11,
      title: 'Վճարման ժամկետ՝ սկսած քաղվածքի օրվանից',
      desc: '15 օր (Վերջնաժամկետ է համարվում յուրաքանչյուր ամսվա 16-ը)',
    },
    {
      id: 12,
      title: 'Վարկի վերադարձելիության ապահովման միջոցներ',
      desc: '• POS տերմինալի շրջանառություն.\n• Անհրաժեշտության դեպքում՝ ֆիզիկական և/կամ իրավաբանական անձանց երաշխավորություն.',
    },
    {
      id: 13,
      title: 'Վարկառուին ներկայացվող պահանջներ',
      desc: '• Վարկի գումարը չի կարող գերազանցել բանկի POS տերմինալների միջոցով իրականացված միջին ամսական գումարային մուտքերի եռապատիկը.\n• Վարկառուի ընդհանուր ժամկետանց օրերի քանակը վերջին 12 ամսվա ընթացքում չպետք է գերազանցի 30 օրը, ինչպես նաև ընթացքում չպետք է ունենա դասակարգված վարկեր.\n• Այն դեպքում երբ վարկառուն 12-ից 24 ամիսների ընթացքում ունեցել է հսկվող դասով դասակարգման մեկ դեպք, ապա որոշում կայացնող Լիազոր մարմնի կողմից հայտը կարող է դիտարկվել, եթե՝\n  - Վճարումների ուշացումը չի գերազանցել 5 օրը.\n  - և կան հիմնավոր փաստարկներ, որ ուշացումները պայմանավորված են եղել ոչ թե ֆինանսական հանգամանքներով, այլ տեխնիկական և սուբյեկտիվ պատճառներով (քարտային գերծախսա, օվերդրաֆտի օգտագործված սահմանաչափի նվազագույն գումարի ոչ ամբողջական մուտքագրում, երկրից բացակայություն և այլն).\n• Վարկառուի՝ գրավով չապահովված վարկերը չպետք է լինեն ավվելին, քան հինգը և դրանց գումարային մնացորդը չպետք է գերազանցի 10,000,000 ՀՀ դրամը կամ/և համարժեք արտարժույթը՝ չներառված տվյալ վարկը.\n• Հարցման օրվա դրությամբ վարկավորման դիմում-հայտ ներկայացնող կազմակերպությունը չպետք է ունենա դասակարգված երաշխավորություն, ժամկետանց վարկեր, ինչպես նաև՝ ժամկետանց հարկային պարտավորություններ կամ ԴԱՀԿ արգելանք.\n• Առնվազն 6 ամսվա POS տերմինալի շրջանառություն «ԷՎՈԿԱԲԱՆԿ» ՓԲԸ-ով.\n• POS տերմինալի տեղափոխությունը այլ բանկ հնարավոր է բացառապես տվյալ վարկատեսակի մասով, բանկի հանդեպ ունեցած ամբողջ պարտավորության մարման դեպքում.',
    },
    {
      id: 14,
      title: 'Երաշխավոր անձանց ներկայացվող պահանջներ',
      desc: '• Ֆիզիկական անձ երաշխավոր՝\n  - ունեն կայուն եկամուտ, որը արտացոլվում է «Նորք» տեղեկատվավերլուծական կենտրոն»-ի համակարգում կամ գույքի սեփականատեր են.\n  - վերջին 12 ամսում չպետք է ունենան դասակարգված վարկեր, իսկ ընդհանուր ժամկետանց օրերի քանակը չպետք է գերազանցի 30 օրը.\n• Իրավաբանական անձ երաշխավորներ՝\n  - Գրանցված գործունեություն է ծավալում առնվազն 12 ամիս և վերջին 12 ամսում չպետք է ունենա դասակարգված վարկեր, իսկ ընդհանուր ժամկետանց օրերի քանակը չպետք է գերազանցի 30 օրը.\n  - վերջին 12 ամսում չպետք է ունենա 0-հաշվետվություն կամ գործունեության դադարեցում.\n  - հարցման օրվա դրությամբ չպետք է ունենա դասակարգված երաշխավորություն, ժամկետանց վարկեր, ինչպես նաև՝ ժամկետանց հարկային պարտավորություններ կամ ԴԱՀԿ արգելանք.',
    },
    {
      id: 15,
      title: 'Գանձվող վճարներ',
      desc: '• Վարկային հաշվի սպասարկման վճար - վարկի գումարի 1%-ի չափով, նվազագույնը 20,000 ՀՀ դրամ.\n• Վարկի գումարը կանխիկ ստանալու դեպքում գանձվում է բանկային հաշվից կանխիկացման վճար՝ ըստ գործող սակագների.',
    },
    {
      id: 16,
      title: 'Ժամկետից շուտ մարելու տուգանք',
      desc: 'Չի գանձվում',
    },
    {
      id: 17,
      title: 'Վերլուծություն',
      desc: 'Պարզեցված բիզնես վերլուծություն',
    },
    {
      id: 18,
      title: 'Այլ պայմաններ',
      desc: '• Եթե վարկը հաստատվում է որևէ նախապայմանով (գործող այլ վարկային պարտավորությունների մասնակի կամ ամբողջական մարում, հարկային պարտավորությունների մարում և այլն), ապա վարկի տրամադրումը կատարվում է կամ փուլային կամ միանվագ տրամադրման տարբերակով տրամադրման պահին նախապայմանի կատարման ամբողջական վերահսկողությամբ։ Նախապայմանի կատարման և վերահսկման պատասխանատու են հանդիսանում, համապատասխանաբար՝ հայտը կազմող Վարկային մասնագետը և վարկը տրամադրող տարածքային կամ կառուցվածքային ստորաբաժանման ղեկավարը.\n• Եթե հաճախորդը ունի գործող POS տերմինալի շրջանառության հիման վրա բիզնես վարկ, կարող է դիմել 2-րդ վարկին, չխախտելով վարկատեսակով նախատեսված առավելագույն շեմը՝ 10.0 մլն. ՀՀ դրամ.\n• Տվյալ վարկատեսակով գործող հաճախորդների դեպքում նույն վարկատեսակով նոր հայտ քննարկելիս, Լիազոր մարմինը կարող է հաստատել հայտը նախապայմանով՝ գործող պարտավորության մնացորդի մարման (անձնական միջոցներով կամ նոր վարկի հաշվին), եթե հաճախորդը համապատասխանում է վարկավորման չափանիշներին և կատարել է պայմանագրային գումարի 50% և ավել մարում։ Տվյալ դեպքում վարկը չի դիտարկվում վերաֆինանսավորված/վերաձևակերպված.',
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
                          const isCurrentSub =
                            sub.title ===
                            'Բիզնես վարկ POS տերմինալի շրջանառության հիման վրա';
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
                {t('Բիզնես վարկ POS տերմինալի շրջանառության հիման վրա')}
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
        </main>
      </div>

      <Footer />
    </div>
  );
}