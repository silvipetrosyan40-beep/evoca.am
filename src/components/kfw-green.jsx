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
      title: 'Վարկատեսակ',
      desc: 'Առևտրային վարկ, լիզինգ',
    },
    {
      id: 2,
      title: 'Նպատակային ուղղություն',
      desc: '• Վերականգնվող էներգիայի հիման վրա էլեկտրակայանների կառուցում/վերակառուցում/ընդլայնում՝ ՎԷԿ\n• Էներգաարդյունավետ/էներգախնայող ներդրումների իրականացում՝ ԷԱՆ',
    },
    {
      id: 3,
      title: 'Արժույթ',
      desc: 'ՀՀ դրամ',
    },
    {
      id: 4,
      title: 'Վարկառու',
      desc: 'ՀՀ ռեզիդենտ իրավաբանական անձ և անհատ ձեռնարկատեր',
    },
    {
      id: 5,
      title: 'Նպատակ',
      desc: '• Հիմնական միջոցների ձեռքբերում/կապիտալ ներդրում\n• Շրջանառու միջոցների համալրում\n• Այլ ներդրումներ, որոնք համապատասխանում են ծրագրի պահանջներին.',
    },
    {
      id: 6,
      title: 'Մարման ժամկետը',
      desc: '• Մինչև 120 ամիս՝ ՎԷԿ-ի դեպքում\n• Մինչև 60 ամիս՝ ԷԱՆ-ի դեպքում',
    },
    {
      id: 7,
      title: 'Վարկի/լիզինգի մայր գումարի արտոնյալ ժամանակահատված (ոչ պարտադիր)',
      desc: 'Մինչև 6 ամիս',
    },
    {
      id: 8,
      title: 'Տարեկան անվանական տոկոսադրույքը',
      desc: '• ՎԷԿ-ի դեպքում՝ 9% - 9.5% (Ընդ որում՝ ՎԷԿ-ի ՖԿ-150 վարկի/լիզինգի դեպքում՝ 9.5%, մնացած ՎԷԿ-ի դեպքերում՝ 9%)\n• ԷԱՆ-ի դեպքում՝ 10.25% - 10.50%',
    },
    {
      id: 9,
      title: 'Տարեկան փաստացի տոկոսադրույք',
      desc: '• Մինչև 10%՝ ՎԷԿ-ի դեպքում\n• Մինչև 10.75%՝ ԷԱՆ-ի դեպքում',
    },
    {
      id: 10,
      title: 'Վարկի/լիզինգի տրամադրման եղանակ',
      desc: '• ՎԷԿ-ի դեպքում՝ միանվագ կամ փուլային, ընդ որում փուլային տրամադրման դեպքում վերջին փուլի տրամադրման ենթակա գումարը չի կարող գերազանցել վարկի պայմանագրային գումարի 20%-ը՝ համաձայն Ծրագրի պահանջների.\n• ԷԱՆ-ի դեպքում՝ միանվագ.\nՎարկի յուրաքանչյուր մասնաբաժնի տրամադրումն իրականացվում է անկանխիկ՝ Վարկառուի բանկային հաշվին։ Լիզինգի դեպքում յուրաքանչյուր մասնաբաժնի տրամադրումն իրականացվում է մատակարարի բանկային հաշվին.',
    },
    {
      id: 11,
      title: 'Վարկի/լիզինգի օգտագործման եղանակ',
      desc: 'Վարկի դեպքում՝ անկանխիկ/կանխիկ, լիզինգի դեպքում՝ միայն անկանխիկ',
    },
    {
      id: 12,
      title: 'Մարման եղանակ',
      desc: '• Անուիտետային\n• Հավասարաչափ',
    },
    {
      id: 13,
      title: 'Ուլտրային սահմանափակումներ',
      desc: 'https://www.ifc.org/en/what-we-do/sector-expertise/sustainability/ifc-exclusion-list-2007',
    },
    {
      id: 14,
      title: 'Գրավ',
      desc: '• Անշարժ և շարժական գույք.\n• Ավանդային կամ ընթացիկ հաշիվների դրամական միջոցներ.\n• Ոսկու ստանդարտացված ձուլակտորներ կամ զարդեր.\n• Պետական կարճաժամկետ պարտատոմսեր կամ այլ արժեթղթեր.\nԱնհրաժեշտության դեպքում՝ այլ գրավների առկայության պարագայում կարող են գրավ ընդունվել նաև շրջանառու միջոցները և պատրաստի արտադրանքը (հաշվի առնելով այլ գրավների իրացվելիության աստիճանը կամ վարկ/գրավ հարաբերակցության չափը, վարկավորման ժամկետը, հաճախորդի բնութագիրը և այլն։\nԼրացուցիչ պայման - Բիզնեսի հիմնադիրների/իրական շահառուների անձնական երաշխավորությունների առկայությունը պարտադիր է, ինչպես նաև որպես լրացուցիչ ապահովում Բանկը կարող է պահանջել նաև այլ ֆիզիկական և/կամ իրավաբանական անձանց երաշխավորություն.',
    },
    {
      id: 15,
      title: 'Վարկ/գրավ ընդունելի սահմանաչափերը',
      desc: '• Անշարժ գույքի և այլ հիմնական միջոցների դեպքում՝ գնահատված արժեքի մինչև 70%-ի չափով.\n• Պետական կարճաժամկետ պարտատոմսերի դեպքում՝ անվանական արժեքի մինչև 95%-ի չափով.\n• Այլ արժեթղթերի դեպքում՝ գնահատված արժեքի մինչև 70%-ի չափով.\n• Ոսկու ստանդարտացված ձուլակտորների և թանկարժեք մետաղների զարդերի դեպքում՝ գնահատված արժեքի մինչև 95%-ի չափով.\n• Դրամական միջոցների (ավանդային և ընթացիկ հաշվի դեպքում)՝ մինչև 90%-ի չափով.\n• Շրջանառու միջոցների դեպքում՝ գնահատված արժեքի մինչև 50%-ի չափով.',
    },
    {
      id: 16,
      title: 'Ապահովում',
      desc: 'Վարկի դեպքում՝\n• Իրավաբանական անձի կամ ֆիզիկական անձի երաշխավորություն՝ մինչև 10 մլն ՀՀ դրամ վարկերի դեպքում.\n• Գրավ՝ 10,000,001 և ավել վարկերի դեպքում.\nԼիզինգի դեպքում՝\n• Լիզինգի առարկայից բացի ապահովություն կարող է լինել իրավաբանական անձի, ֆիզիկական անձի երաշխավորություն, այլ գրավ.',
    },
    {
      id: 17,
      title: 'Երաշխավոր',
      desc: 'ՀՀ ռեզիդենտ իրավաբանական անձ (ներառյալ անհատ ձեռնարկատեր), ֆիզիկական անձ',
    },
    {
      id: 18,
      title: 'Երաշխավորի գործունեության նկատմամբ պահանջ (միայն վարկի դեպքում)',
      desc: '• Իրավաբանական անձ երաշխավորի դեպքում՝ նվազագույնը 6 ամիս գրանցված բիզնես գործունեություն.\n• Ֆիզիկական անձ երաշխավորի դեպքում՝ կայուն եկամտի աղբյուրներ (աշխատավարձ, վարձակալությամբ հանձնված գույք, շահաբաժին և այլն) և/կամ հանդիսանում է անշարժ գույքի սեփականատեր.',
    },
    {
      id: 19,
      title: 'Երաշխավորի վարկային պատմության նկատմամբ պահանջ (միայն վարկի դեպքում)',
      desc: 'Ֆիզիկական անձ երաշխավորի դեպքում՝\n• դրական վարկային պատմություն (վերջին 12 ամսվա ընթացքում հանրագումարային ուշացումների քանակը չի գերազանցում 30 օրը և միանվագ ուշացումը չի գերազանցում 15 օրը).\n• հարցման օրվա դրությամբ գործող դասակարգման և գործող ժամկետանց վարկերի և/կամ երաշխավորության և/կամ 100,000 ՀՀ դրամը գերազանցող ԴԱՀԿ արգելանքի բացակայություն (100,000 ՀՀ դրամը գերազանցող արգելանքների առկայության պարագայում հաճախորդը կարող է ներկայացնել համապատասխան վճարումները հիմնավորող փաստաթղթեր).\nԻրավաբանական անձ երաշխավորի դեպքում՝\n• դրական վարկային պատմություն (վերջին 12 ամսվա ընթացքում հանրագումարային ուշացումների քանակը չի գերազանցում 30 օրը և միանվագ ուշացումը չի գերազանցում 15 օրը).\n• վերջին 6 ամիսներին հարկային հաշվետվություններով ներկայացված հասույթը պետք է գերազանցի 100,000 ՀՀ դրամը.\n• հարցման օրվա դրությամբ գործող դասակարգման և գործող ժամկետանց վարկերի և/կամ երաշխավորության և/կամ 100,000 ՀՀ դրամը գերազանցող ԴԱՀԿ արգելանքի բացակայություն.',
    },
    {
      id: 20,
      title: 'Վարկառուի գործունեության և վարկային պատմության նկատմամբ պահանջ',
      desc: '• Վարկառուի նվազագույնը 6 ամիս գրանցված բիզնես գործունեություն.\n• Նախորդ 12 ամիսների ընթացքում վարկային պարտավորությունների գծով դասակարգումների բացակայություն, իսկ մարումների գծով ուշացման օրերի հանրագումարը չպետք է գերազանցի 30 օրը և միանվագ ժամկետանց օրերը չպետք է գերազանցեն 15 օրը.\n• Գործող ժամկետանց և/կամ դասակարգված վարկային պարտավորությունների բացակայություն (ներառյալ տրամադրված երաշխավորությունների գծով).\n• Վերջին 36 ամիսների ընթացքում ոչ ստանդարտ և ավելի խիստ դասով դասակարգված վարկային պարտավորության բացակայություն.\n• Միայն երաշխավորությամբ տրամադրվող վարկերի դեպքում՝ Վարկառուի գրավով չապահովված վարկերի/բանկային քարտերի քանակը պետք է լինի ոչ ավելի 5-ից, և դրանց մնացորդի հանրագումարը չպետք է գերազանցի 10,000,000 ՀՀ դրամը կամ համարժեք արտարժույթը, ընդ որում վարկային գծերը և օվերդրաֆտները հաշվարկին մասնակցում են պայմանագրային գումարի չափով՝ ենթակա չէ հրապարակման.',
    },
    {
      id: 21,
      title: 'Գանձվող վճարներ',
      desc: '• Վարկային/լիզինգի հայտի ուսումնասիրման վճար - 0 ՀՀ դրամ.\n• Վարկային հաշվի սպասարկման վճար - 0 ՀՀ դրամ.\n• Վարկի գումարը կանխիկ ստանալու դեպքում - գանձում ենք բանկային հաշվից կանխիկացման վճար՝ ըստ Բանկի գործող սակագների.',
    },
    {
      id: 22,
      title: 'Ապահովագրություն',
      desc: 'Վարկերի դեպքում՝ ըստ անհրաժեշտության։ Լիզինգի դեպքում՝ համաձայն Բանկի դիրքորոշման.',
    },
    {
      id: 23,
      title: 'Վարկի/լիզինգի գումարը պայմանագրով ամրագրված ժամանակացույցից շուտ մարելու համար վճարվող տուգանք',
      desc: 'Տուգանք չի կիրառվում',
    },
    {
      id: 24,
      title: 'Ժամկետանց պարտավորությունների մարման տույժեր',
      desc: 'Յուրաքանչյուր ժամկետանց օրվա համար Բանկն իրավունք ունի հաշվարկել տույժ՝ սկսված ուշացման առաջին օրվանից՝\n• ժամկետանց մայր գումարի համար՝ օրական 0.015%,\n• ժամկետանց տոկոսագումարի համար՝ օրական 0.1%.',
    },
    {
      id: 25,
      title: 'Պետական տուրքեր և այլ ծախսեր',
      desc: '• ՀՀ պետական իրավասու մարմիններում վճարվող պետտուրք՝ գրավի պայմանագրի վավերացման և գրանցման համար.\n• Գրավադրվող արժեքների գնահատման ծառայության արժեքը՝ Բանկի հետ համագործակցող անկախ գնահատող կազմակերպությունների սահմանած սակագների համաձայն.',
    },
    {
      id: 26,
      title: 'Այլ դրույթներ',
      desc: 'Վարկային հայտերը ենթակա են մերժման, եթե չեն բավարարում Ծրագրի պահանջներին.',
    },
    {
      id: 27,
      title: 'Վարկերի/լիզինգի տրամադրման համար իրականացվում է նվազագույնը նախորդ 6 ամիսների գործունեության ֆինանսական վերլուծություն',
      desc: '—',
    },
    {
      id: 28,
      title: 'Վարկի/լիզինգի գումարի օգտագործումը պետք է լինի 100% փաստաթղթավորված',
      desc: '—',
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
                            sub.title === 'KFW ծրագիր՝ Բիզնեսի կանաչ ֆինանսավորում';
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
                {t('KFW ծրագիր՝ Բիզնեսի կանաչ ֆինանսավորում')}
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