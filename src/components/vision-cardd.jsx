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
    Քարտեր: true,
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
  const isInstantPaymentsActive = currentPath.includes('/hy/akntartayinvcharumner');
  const isAboutActive = currentPath.includes('/about');
  const isNewsActive = currentPath.includes('/all-news');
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
    !currentPath.includes('/about/tariffs/');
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
      name: 'Քարտեր',
      subitems: [
        { title: 'Վճարային քարտեր', path: '/hy/about/tariffs/commissions' },
        { title: 'Visa Digital քարտեր', path: '/hy/about/tariffs/cards/digital-cardd' },
        { title: 'Visa Vision քարտեր', path: '/hy/about/tariffs/cards/vision-cardd' },
        { title: 'ArCa Classic քարտեր', path: '/hy/about/tariffs/cards/contactless-cardss' },
        {
          title: 'Սոցիալական հաշվի (կենսաթոշակային) քարտեր',
          path: '/hy/about/tariffs/cards/pension-cardsss',
        },
        {
          title: 'Mastercard World Digital քարտեր',
          path: '/hy/about/tariffs/cards/world-digital-carddd',
        },
        { title: 'Evoca Gift Card', path: '/hy/about/tariffs/cards/tariffs-gift-carddd' },
        {
          title: 'Mastercard Digital Gift Card',
          path: '/hy/about/tariffs/cards/terms-and-tariffs',
        },
        { title: 'UnionPay քարտեր', path: '/hy/about/tariffs/cards/tariffs-unionpay-carddd' },
        { title: 'Evoca Travel Card', path: '/hy/about/tariffs/cards/tariffs-travel-cardd' },
        { title: '4U.am Gift card', path: '/hy/about/tariffs/cards/uam-gift-cards-tariffss' },
        { title: 'Homplex Gift card', path: '/hy/about/tariffs/cards/Homplex-gift-cards' },
        { title: 'Dalma Gift Card', path: '/hy/about/tariffs/cards/dalma-gift-card-tariffs' },
        {
          title: "Garage Masters' Mall Gift Card",
          path: '/hy/about/tariffs/cards/mall-gift-card-tariffs',
        },
        { title: 'Rio Gift Card', path: '/hy/about/tariffs/cards/rio-gift-card-tariffs' },
        { title: 'MyLer Gift card', path: '/hy/about/tariffs/cards/MyLer-gift-cards-tariffs' },
        {
          title: 'Visa Infinite քարտեր',
          path: '/hy/about/tariffs/cards/tariffs-visa-infinite-cardd',
        },
        {
          title: 'Visa Platinum վճարային քարտեր',
          path: '/hy/about/tariffs/cards/tariffs-visa-platinum-card',
        },
        { title: 'Wilco Card', path: '/hy/about/tariffs/cards/tariffs-Wilco-card' },
        {
          title: 'ArCa Union Pay Co-badge քարտեր',
          path: '/hy/about/tariffs/cards/arca-unionpay-cobadge',
        },
      ],
    },
    {
      name: 'Հաշիվներ',
      subitems: [
        { title: 'Խնայողական հաշիվ', path: '/hy/about/tariffs/accounts/savings' },
        { title: 'Ընթացիկ հաշիվներ', path: '/hy/about/tariffs/accounts/current' },
        { title: 'Անվանատիրոջ հատուկ հաշիվներ', path: '/hy/about/tariffs/accounts/nominee' },
        {
          title: 'Նոտարի հատուկ հաշիվների բացում և վարում',
          path: '/hy/about/tariffs/accounts/notary',
        },
        {
          title: 'Սնանկության հատուկ հաշիվների բացում և վարում',
          path: '/hy/about/tariffs/accounts/bankruptcy',
        },
        {
          title: 'Էսքրոու հաշիվների բացում և վարում',
          path: '/hy/about/tariffs/accounts/escrow',
        },
        {
          title: 'Կառուցապատողի հատուկ հաշվի բացում և վարում',
          path: '/hy/about/tariffs/accounts/developer',
        },
      ],
    },
    {
      name: 'Փոխանցումներ',
      subitems: [
        { title: 'Բանկային փոխանցումներ', path: '/hy/about/tariffs/transfers/bank-transfers' },
        { title: 'UBPay արագ դրամական փոխանցումներ', path: '/hy/about/tariffs/transfers/ubpay' },
        {
          title:
            'Բանկի վիրտուալ տերմինալների միջոցով տեղական՝ լոկալ քարտից-քարտ (card-to card) փոխանցումների և Visa Direct, Money Send ծառայությունների սպասարկման միջնորդավճար',
          path: '/hy/about/tariffs/transfers/card-to-card',
        },
        { title: 'Անկանխիկ ոսկով փոխանցումներ', path: '/hy/about/tariffs/transfers/gold' },
      ],
    },
    {
      name: 'Այլ',
      subitems: [
        { title: 'Դրամարկղային գործառնություններ', path: '/hy/about/tariffs/other/cashier' },
        {
          title: 'Հաշիվների հեռակառավարում EvocaTOUCH, EvocaONLINE',
          path: '/hy/about/tariffs/other/remote-banking',
        },
        { title: 'Պահատուփեր', path: '/hy/about/tariffs/other/lockers' },
        {
          title: 'Այլ բանկերի թողարկած քարտերի սակագներ, բաց. MIR քարտերի',
          path: '/hy/about/tariffs/other/other-banks-cards',
        },
        { title: 'Բրոքերային ծառայություններ', path: '/hy/about/tariffs/other/brokerage' },
        { title: 'Պահառութային ծառայություններ', path: '/hy/about/tariffs/other/custody' },
        { title: 'Ակրեդիտիվներ', path: '/hy/about/tariffs/other/letters-of-credit' },
        { title: 'Փաստաթղթային ինկասո', path: '/hy/about/tariffs/other/collection' },
        { title: 'Բանկային երաշխիքներ', path: '/hy/about/tariffs/other/guarantees' },
        { title: 'Պահատուփերի վարձակալում', path: '/hy/about/tariffs/other/locker-rental' },
        {
          title: 'Գրությունների, թույլտվությունների և համաձայնությունների տրամադրում',
          path: '/hy/about/tariffs/other/letters-permissions',
        },
        { title: 'Այլ ծառայություններ', path: '/hy/about/tariffs/other/other-services' },
      ],
    },
  ];

  const paymentCardsData = [
    {
      id: 1,
      title: 'Քարտի տեսակ',
      desc: 'Visa Rewards',
    },
    {
      id: 2,
      title: 'Քարտի արժույթ',
      desc: 'ՀՀ դրամ, ԱՄՆ դոլար, եվրո',
    },
    {
      id: 3,
      title: 'Visa Vision քարտի սպասարկման վճար',
      desc: '• Տարեկան՝ 6500 ՀՀ դրամ\n• Ամսական՝ 600 ՀՀ դրամ (Ամսական սպասարկման վճարով քարտի պատվեր հնարավոր է իրականացնել միայն Բանկի մասնաճյուղերում)\n• 24.02.2022թ.-ից հետո Բանկի հաճախորդ դարձած օտարերկրյա ոչ ռեզիդենտ քաղաքացիների համար՝ 45,000 ՀՀ դրամ',
    },
    {
      id: 4,
      title: 'Քարտապանին այլ արժույթով Visa Classic քարտ՝ նվեր ցանկության դեպքում /Լրացուցիչ քարտ/',
      desc: 'Անվճար, առանց տարեկան սպասարկման վճարի',
    },
    {
      id: 5,
      title: 'Նույն հաշվեհամարին կից քարտ Visa Vision քարտի սպասարկման վճար',
      desc: 'Ամսական 300 ՀՀ դրամ։ Օտարերկրյա անձանց համար գործում է միանվագ 225,000 ՀՀ դրամ սակագին',
    },
    {
      id: 6,
      title: 'Visa Classic քարտի տրամադրում Visa Vision քարտապանի ընկերոջը՝ նվեր ցանկության դեպքում',
      desc: 'Անվճար, իսկ օտարերկրյա անձանց համար՝ 75,000 ՀՀ դրամ միանվագ',
    },
    {
      id: 7,
      title: 'Քարտային հաշվի չնվազող մնացորդ',
      desc: 'չի սահմանվում',
    },
    {
      id: 8,
      title: 'Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք',
      desc: 'ՀՀ դրամ՝ 4%, ԱՄՆ դոլար՝ 1%, Եվրո՝ 0.5%',
    },
    {
      id: 9,
      title: 'Քարտով կատարվող գործարքների դիմաց տրամադրվող cash back',
      desc: '• Արթա համակարգի բանկերի POS և vPOS տերմինալներով կատարված գործարքների դեպքում՝ 0.25 %, առավելագույնը՝ 5,000 ՀՀ դրամ.\n• Ոչ Արթա համակարգի բանկերի (արտերկրյա) POS և vPOS տերմինալներով կատարված գործարքների դեպքում՝ 0.5 %, առավելագույնը՝ 5,000 ՀՀ դրամ',
    },
    {
      id: 10,
      title: 'Կանխիկացում',
      desc: '• ՀՀ դրամ՝ Բանկի բանկոմատներից, քարտային հաշվից, Բանկի POS տերմինալների միջոցով՝ Ամսական մինչև 2,000,000 ՀՀ դրամ (ներառյալ)՝ Անվճար, 2,000,000 ՀՀ դրամը գերազանցող մասի նկատմամբ՝ 0.2 %, POS տերմինալների միջոցով՝ 0.2 %. ԱՄՆ դոլար՝ 0.5 %, Եվրո՝ 0.5%.\n• Արթա համակարգի անդամ հանդիսացող ՀՀ բանկերի բանկոմատներից և POS տերմինալների միջոցով՝ 1%.\n• Այլ բանկերի բանկոմատներից և POS-տերմինալների միջոցով՝ 1.5 %, min 1,500 ՀՀ դրամ',
    },
    {
      id: 11,
      title: 'Կանխիկացման օրական առավելագույն սահմանաչափեր',
      desc: '• Գումարային՝ 1,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ.\n• Քանակային՝ 10 հատ.\n• Բանկոմատի միջոցով կանխիկացման մեկ գործարքի առավելագույն գումարային սահմանաչափ՝ Նվազագույնը 300,000 ՀՀ դրամ (կախված է ԱԳՄ-ից)',
    },
    {
      id: 12,
      title: 'Կանխիկի մուտքագրում Բանկի վճարային տերմինալներով',
      desc: '0',
    },
    {
      id: 13,
      title: 'Բանկի վճարային տերմինալներով կանխիկի մուտքագրման մեկ գործարքի առավելագույն սահմանաչափ',
      desc: '100,000 ՀՀ դրամ',
    },
    {
      id: 14,
      title: 'Կանխիկի մուտքագրում Բանկի և Արթա անդամ այլ բանկերի բանկոմատներով (ATM CASH-IN)',
      desc: '0.6 %',
    },
    {
      id: 15,
      title: 'Քարտային հաշվի համալրում անկանխիկ փոխանցմամբ',
      desc: '0',
    },
    {
      id: 16,
      title: 'Ապրանքների և ծառայությունների դիմաց անկանխիկ վճարման միջնորդավճար',
      desc: '0',
    },
    {
      id: 17,
      title: 'Քարտից քարտ փոխանցումներ բանկոմատների միջոցով',
      desc: '• Բանկի հաճախորդների օգտին՝ 0.3 %\n• «Արթա» համակարգի անդամ հանդիսացող այլ բանկերի և Արթա համակարգի հետ H2H կապողով աշխատող բանկերի վճարային քարտերին՝ 0.5 %',
    },
    {
      id: 18,
      title: 'Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում',
      desc: '• Նույն արժույթով քարտին՝ 0%\n• Տարբեր արժույթով քարտին՝ 0.3 %',
    },
    {
      id: 19,
      title:
        'Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով «Արթա» համակարգի անդամ հանդիսացող այլ բանկերի և Արթա համակարգի հետ H2H կապողով աշխատող բանկերի վճարային քարտերին',
      desc: '0.5 %',
    },
    {
      id: 20,
      title: 'Քարտի գործողության կասեցում',
      desc: '0',
    },
    {
      id: 21,
      title: 'Քարտի գործողության ապակասեցում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)',
      desc: '500 ՀՀ դրամ',
    },
    {
      id: 22,
      title: 'Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում',
      desc: '0',
    },
    {
      id: 23,
      title: 'Քարտի վերաթողարկում կորուստի կամ վնասվելու դեպքում',
      desc: '2,000 ՀՀ դրամ',
    },
    {
      id: 24,
      title: 'Նոր PIN ծածկագրի գեներացում',
      desc: '1,000 ՀՀ դրամ',
    },
    {
      id: 25,
      title: 'Քարտային հաշվի ամսական քաղվածքի տրամադրում',
      desc: '0',
    },
    {
      id: 26,
      title: 'Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար',
      desc: '0',
    },
    {
      id: 27,
      title: 'Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում',
      desc: '• Մինչև 5,000 ՀՀ դրամ գործարքներ՝ 20 ՀՀ դրամ\n• 5,000 ՀՀ դրամը գերազանցող գործարքներ՝ 0',
    },
    {
      id: 28,
      title: 'Կանխիկացման գործարքների քանակի կամ սահմանաչափերի ավելացման միջնորդավճար',
      desc: '0',
    },
    {
      id: 29,
      title: 'Քարտով կատարված գործարքների բողոքարկման հայտ',
      desc: '5,000 ՀՀ դրամ',
    },
    {
      id: 30,
      title: 'Գերծախսի գծով տույժեր',
      desc: '20% տարեկան',
    },
    {
      id: 31,
      title: 'Վարկային սահմանաչափի հնարավորություն',
      desc: 'Առկա է՝ Համաձայն Վարկավորման պայմանների և սակագների',
    },
  ];

  const footnotesData = [
    {
      marker: '[1]',
      text: 'Քարտի 5 տարվա սպասարկման վճարը գանձվում է միանվագ՝ քարտի բացման պահին:',
    },
    {
      marker: '[2]',
      text: 'Տոկոսագումարները տրամադրվում են եռամսյակային:',
    },
    {
      marker: '[3]',
      text: 'Cash back-ը տրամադրվում է մինչև յուրաքանչյուր ամսվա 10-րդ աշխատանքային օրը ներառյալ: Եթե կուտակված Cash back-ի գումարը չի գերազանցում 100 ՀՀ դրամը կամ դրան համարժեք արտարժույթը ապա այն չի վճարվում: Cash back չի տրամադրվում կոմունալ և դրանց հավասարեցված վճարումների, betting/gambling կայքերում, էլեկտրոնային դրամապանակների համալրման և ֆինանսական հաստատություններում կատարված վճարումների գործարքների դիմաց:',
    },
    {
      marker: '[4]',
      text: 'Կանխիկացման սակագները գործում են նաև քարտին կից տրամադրված ցանկացած տեսակի այլ քարտի դեպքում:',
    },
    {
      marker: '[5]',
      text: 'Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ:',
    },
    {
      marker: '',
      text: 'Նվազագույն մնացորդ, որի վրա իրականացվում է %-ների հաշվեգրում՝ 0 ՀՀ դրամ:',
    },
    {
      marker: '[6]',
      text: 'Սակագինը գործում է նաև գործարքի մերժման դեպքում ուղարկված SMS հաղորդագրության համար՝ անկախ գործարքի գումարի չափից:',
    },
    {
      marker: '[7]',
      text: 'Գանձվում է միայն այն դեպքում, երբ բողոքարկման գործընթացի արդյունքում պարզվել է, որ գործարքը կատարվել է հաճախորդի կողմից կամ հաճախորդի կողմից քարտի օգտագործման կանոնների խախտման հետևանքով:',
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
              {t('Միջնորդավճարների սակագները')}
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
                          const isCurrentSub = sub.title === 'Visa Vision քարտեր';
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
                {t('Visa Vision քարտեր')}
              </h2>

              <div className="bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden min-w-0">
                <div className="divide-y divide-purple-50">
                  {paymentCardsData.map((row) => (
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

          {/* ԾԱՆՈԹԱԳՐՈՒԹՅՈՒՆՆԵՐ */}
          <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-8 sm:py-12 text-[#1d2b36] space-y-4 sm:space-y-6 text-xs sm:text-sm md:text-base min-w-0">
            <ol className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed list-none">
              {footnotesData.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                  <span className="text-purple-700 font-bold shrink-0">
                    {item.marker}
                  </span>
                  <span className="text-gray-600 break-words min-w-0">
                    {t(item.text)}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}