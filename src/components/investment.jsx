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
    'Սպառողական վարկեր': true,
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
      name: 'Սպառողական վարկեր',
      subitems: [
        { title: 'Վերանորոգման վարկ EvocaHOME', path: '/hy/about/tariffs' },
        {
          title: 'Անհատական վարկ «Ներդրումային»',
          path: '/hy/about/tariffs/individuals-loans/investment',
        },
        {
          title: 'Գույքի գրավով ապահովված վարկ',
          path: '/hy/about/tariffs/individuals-loans/property-secured',
        },
        {
          title: 'Անգրավ սպառողական վարկ',
          path: '/hy/about/tariffs/individuals-loans/unsecured',
        },
        {
          title: 'Ոսկու գրավով (լոմբարդային) վարկ',
          path: '/hy/about/tariffs/individuals-loans/pawnshop',
        },
        {
          title: 'Վճարային քարտով օվվերդրաֆտ (վարկային քարտ)',
          path: '/hy/about/tariffs/individuals-loans/overdraft',
        },
        {
          title: 'Visa Infinite վճարային քարտերով տրամադրվող վարկային սահմանաչափ',
          path: '/hy/about/tariffs/individuals-loans/visa-infinite',
        },
        {
          title: '«ՈՒՍԱՆՈՂԱԿԱՆ» սպառողական վարկ (ծրագրային)',
          path: '/hy/about/tariffs/individuals-loans/student',
        },
        { title: 'Evolution', path: '/hy/about/tariffs/individuals-loans/evolution' },
        {
          title: 'Evoca աշխատավարձային փաթեթի շրջանակնում տրամադրվող վարկ',
          path: '/hy/about/tariffs/individuals-loans/salary-package',
        },
        {
          title: 'Ավտոկայանատեղիի ձեռքբերման վարկ',
          path: '/hy/about/tariffs/individuals-loans/parking',
        },
        {
          title: 'Արևային կայանների ձեռք բերման վարկ EvocaPOWER',
          path: '/hy/about/tariffs/individuals-loans/evocapower',
        },
        {
          title: 'Հեծանիվի ձեռքբերման վարկ',
          path: '/hy/about/tariffs/individuals-loans/bicycle',
        },
        {
          title: 'Տեղում Ապառիկ',
          path: '/hy/about/tariffs/individuals-loans/teghum-aparik',
        },
        {
          title: 'Դրամական միջոցների գրավով ապահովված անհատական վարկ',
          path: '/hy/about/tariffs/individuals-loans/cash-secured',
        },
      ],
    },
    {
      name: 'Հիփոթեքային վարկեր',
      subitems: [
        {
          title: 'Բնակարանային հիփոթեքային վարկ',
          path: '/hy/about/tariffs/mortgage/apartment',
        },
        {
          title: 'Բնակարանային հիփոթեքային վարկեր լողացող տոկոսադրույքով',
          path: '/hy/about/tariffs/mortgage/floating',
        },
        {
          title: 'Ոչ ռեզիդենտ ֆիզիկական անձանց համար բնակարանային հիփոթեքային վարկեր',
          path: '/hy/about/tariffs/mortgage/non-resident',
        },
        {
          title: 'Առևտրային հիփոթեքային վարկեր',
          path: '/hy/about/tariffs/mortgage/commercial',
        },
        {
          title: 'ԱՀԿ-ի ծրագրով ձեռք բերման վարկ',
          path: '/hy/about/tariffs/mortgage/ahk-acquisition',
        },
        {
          title: 'ԱՀԿ-ի ծրագրով վերանորոգման վարկեր',
          path: '/hy/about/tariffs/mortgage/ahk-renovation',
        },
        {
          title: 'ԱՀԿ-ի ծրագրով կառուցապատման վարկեր',
          path: '/hy/about/tariffs/mortgage/ahk-construction',
        },
        {
          title: 'Հիփոթեքային վարկ «երիտասարդ ընտանիքին՝ մատչելի բնակարան»',
          path: '/hy/about/tariffs/mortgage/youth',
        },
        {
          title: 'Հիփոթեքային վարկ ԼՂ-ից բռնի տեղահանված ընտանիքներին',
          path: '/hy/about/tariffs/mortgage/karabakh',
        },
        {
          title: 'Վերանորոգման հիփոթեքային վարկ Արցախից տեղահանված ընտանիքներին',
          path: '/hy/about/tariffs/mortgage/karabakh-renovation',
        },
        {
          title: 'Հիփոթեքային վարկ Արցախի շրջաններից տեղահանված ընտանիքներին',
          path: '/hy/about/tariffs/mortgage/karabakh-regions',
        },
        {
          title:
            'Հիփոթեքային վարկեր ՀՀ սահմանամերձ և առանձին բնակավայրերում ընտանիքների բնակարանային մատչելիության ապահովման պետական աջակցության ծրագիր',
          path: '/hy/about/tariffs/mortgage/borderline',
        },
        {
          title: 'Հիփոթեքային վարկեր զինծառայողներին',
          path: '/hy/about/tariffs/mortgage/military',
        },
        {
          title: 'Հողամասի ձեռքբերման վարկ',
          path: '/hy/about/tariffs/mortgage/land',
        },
        {
          title: 'Միկրովերանորոգման վարկ Բանկի ռեսուրսներով',
          path: '/hy/about/tariffs/mortgage/micro-renovation',
        },
      ],
    },
    {
      name: 'Ավտովարկեր',
      subitems: [
        {
          title: 'Ավտոմեքենայի ձեռք բերման նպատակով վարկեր',
          path: '/hy/about/tariffs/autoloans/standard',
        },
      ],
    },
    {
      name: 'Լիզինգ',
      subitems: [
        {
          title: 'ֆիզիկական անձանց տրանսպորտային միջոցիների լիզինգ',
          path: '/hy/about/tariffs/leasing/business',
        },
      ],
    },
    {
      name: 'Օնլայն վարկեր',
      subitems: [
        {
          title: 'օնլայն օվերդրաֆտներ վճարային քարտերով (վարկային քարտեր)',
          path: '/hy/about/tariffs/online-loans/instant',
        },
      ],
    },
  ];

  const evocaHomeData = [
    {
      id: 1,
      title: 'Նպատակը',
      desc: 'Վարկը տրամադրվում է.\n• ՀՀ տարածքում կամ ՀՀ տարածքից դուրս գործող իրավաբանական անձանց կանոնադրական կապիտալում մասնակցության կամ բաժնեմասնակցության ձեռքբերման կամ որևէ այլ կերպ ՀՀ օրենսդրությամբ թույլատրելի առևտրային գործունեության մեջ ներդրման նպատակով.\n• ՀՀ տարածքից դուրս եկամուտ ստանալու նպատակով, անշարժ կամ շարժական գույքի ձեռքբերման նպատակով.',
    },
    {
      id: 2,
      title: 'Ովքեր կարող են դիմել',
      desc: '18 - 65 տարեկան ՀՀ ռեզիդենտ և ոչ ռեզիդենտ ֆիզիկական անձինք, ովքեր վարկի սպասարկման ամբողջ ընթացքում չեն բոլորի 65 տարեկանը կամ առկա է վերոշշյալ պահանջներին բավարարող համավարկառու:',
    },
    {
      id: 3,
      title: 'Վարկավորման արժույթ',
      desc: '• ՀՀ դրամ\n• ԱՄՆ դոլար\n• Եվրո',
    },
    {
      id: 4,
      title: 'Վարկավորման գումար',
      desc: '16,000,000 - 350,000,000 ՀՀ դրամ\n40,000 - 700,000 ԱՄՆ դոլար\n40,000 - 700,000 Եվրո',
    },
    {
      id: 5,
      title: 'Սահմանաչափի տեսակ',
      desc: 'Վարկային գիծ | Մարման գրաֆիկով վարկ',
    },
    {
      id: 6,
      title: 'Մարման եղանակ',
      desc: 'Չվերականգնվող վարկային գիծ | Անուիտետային\nՕվվերդրաֆտ | Հավասարաչափ',
    },
    {
      id: 7,
      title: 'Մարման ժամկետը',
      desc: 'Հաստատուն տոկոսադրույքի կիրառման դեպքում՝ 12 - 84 ամիս\nԼողացող տոկոսադրույքի կիրառման դեպքում՝ 60 - 240 ամիս',
    },
    {
      id: 8,
      title: 'Տարեկան տոկոսադրույք (հաստատուն)',
      desc: 'Անվանական / Առավելագույն փաստացի\nՀՀ դրամ՝ 15.0% | 16.56% - 18.72%\nԱՄՆ դոլար՝ 10.0% | 10.92% - 12.95%\nԵվրո՝ 8.5% | 9.27% - 11.27%',
    },
    {
      id: 9,
      title: 'Տարեկան տոկոսադրույք (լողացող)',
      desc: 'Անվանական / Առավելագույն փաստացի\nՀՀ դրամ՝ սկսված 14.0%-ից (հաստատուն բաղադրիչ՝ սկսված 5.0%-ից + փոփոխուն բաղադրիչ) | 15.68% - 16.03%\nԱՄՆ դոլար՝ սկսված 9.2%-ից (հաստատուն բաղադրիչ՝ սկսված 8.2%-ից + փոփոխուն բաղադրիչ) | 10.29% - 10.62%\nԵվրո՝ սկսված 7.5%-ից (հաստատուն բաղադրիչ՝ սկսված 7.5%-ից + փոփոխուն բաղադրիչ) | 8.44% - 8.76%\nԼողացող տոկոսադրույքի տատանման առավելագույն և նվազագույն շեմ՝ ±4%, սակայն ոչ ավել քան 21%',
    },
    {
      id: 10,
      title: 'Տոկոսադրույքի այլ պայմաններ',
      desc: 'Վարկունակության պայմաններից /առանց վարկունակության գնահատման/ կամ այլ շեղումներով հայտերը Բանկի կողմից կարող են տրամադրվել 0.5% - 10%-ով բարձր տոկոսադրույքով:',
    },
    {
      id: 11,
      title:
        'Վարկի գումարը պայմանագրով ամրագրված ժամանակացույցից շուտ մարելու համար վճարվող տուգանք',
      desc: 'ՀՀ տարածքում գործող, ինչպես նաև ոչ ռեզիդենտ այլ բանկերի, վարկային կազմակերպությունների կամ այլ ֆինանսական կառույցների կողմից վարկերի վերաֆինանսավորման դեպքում՝ պայմանագրի գործողության ժամկետի կեսը մայր գումարի վաղաժամկետ ամբողջական կամ մասնակի մարման դեպքում հաճախորդը վճարում է տուգանք՝ վաղաժամկետ մարվող մայր գումարի 3%-ի չափով:',
    },
    {
      id: 12,
      title:
        'Վարկի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր',
      desc: 'Ժամկետանց վարկի համար՝ օրական 0.015%,\nԺամկետանց տոկոսագումարի համար՝ օրական 0.1%:',
    },
    {
      id: 13,
      title: 'Վարկի տրամադրման եղանակը',
      desc: 'Անկանխիկ:\nՕվվերդրաֆտի դեպքում՝ Բանկում գործող վճարային քարտերի միջոցով:',
    },
    {
      id: 14,
      title: 'Վարկի վերադարձվելության ապահովման միջոցները',
      desc: 'ՀՀ տարածքում գտնվող Բանկի համար ընունելի անշարժ գույք, տրանսպորտային միջոց, դրամական միջոցներ, այդ թվում` ավանդ, պարտատոմսեր /«Էվոկաբանկ» ԲԸ-ի կողմից թողարկված Պետական պարտատոմս, որոնց մարման ժամկետները չեն կարող վարկի մարման ժամկետից կարճ լինել/: Բացի անշարժ գույքի գրավդրումից վարկից կարող է պահանջվել նաև առնվազն մեկ ֆիզիկական կամ իրավաբանական անձի երաշխավորություն:',
    },
    {
      id: 15,
      title: 'Վարկ/գրավ հարաբերակցություն',
      desc: 'Բանկի համար ընունելի անշարժ կամ շարժական գույքի ապահովում, որի դեպքում վարկ/գրավ հարաբերակցությունը հաշվարկվում է.\nԱնշարժ գույք - գնահատված արժեքի մինչև 70% /առանց եկամուտների հիմնավորման դեպքում՝ 50%/:\nՏրանսպորտային միջոց - գնահատված արժեքի մինչև 70%, ընդ որում 60 ամսից ավել մարման ժամկետ ունեցող վարկերի դեպքում տրանսպորտային միջոցի գրավով ապահովված մասը վարկ/գրավ ընդհանուր հարաբերակցության մեջ չի կարող գերազանցել 50%-ը:\nԴրամական միջոցների ապահովմամբ վարկ/գրավ հարաբերակցությունը հաշվարկվում է․\nՄիևնույն արժույթներով ներդրված ժամկետային ավանդի պայմանագրի գումարի մինչև 95%;\nԱյլ արժույթներով ներդրված ժամկետային ավանդի պայմանագրի գումարի մինչև 80%;\nՄիևնույն արժույթներով ձեռքբերված պարտատոմսերի անվանական արժեքի մինչև 80%;\nԱյլ արժույթներով ձեռքբերված պարտատոմսերի անվանական արժեքի մինչև 70%:',
    },
    {
      id: 16,
      title: 'Վարկունակության գնահատում',
      desc: 'Վարկունակության գնահատումն իրականացվում է համաձայն Բանկում գործող ֆիզիկական անձանց անհատական վարկավորման կարգի:',
    },
    {
      id: 17,
      title: 'Ապահովագրություն',
      desc: 'Առանձին դեպքերում՝ կախված գրավի տեսակից կարող է պահանջվել գրավ հանդիսացող գույքի ապահովագրություն՝ Յուրաքանչյուր տարի վարկի մնացորդի չափով:',
    },
    {
      id: 18,
      title: 'Գանձվող վճարներ',
      desc: '• Վարկի գումարի 0.5%, բայց ոչ պակաս, քան՝ 50.000 ՀՀ դրամ:\n• Վարկի գումարի կանխիկացման դեպքում գանձվում է կանխիկացման վճար ըստ Բանկում գործող սակագների:',
    },
    {
      id: 19,
      title: 'Վարկի հաստատման կամ մերժման վերաբերյալ որոշումների կայացման ժամկետներ',
      desc: '• Վարկի հաստատման կամ մերժման որոշումը կայացվում է առավելագույնը 10 (տասը) աշխատանքային օրվա ընթացքում, որոշումների կայացման համար Բանկի կողմից պահանջվող նախնական փաստաթղթերը ամբողջությամբ ներկայացնելուց հետո:\n• Վարկը տրամադրվում է Բանկի կողմից դրական որոշման դեպքում, գրավի առարկա հանդիսացող գույքի գրավադրման գործընթացն ավարտելուց հետո առավելագույնը 2 (երկու) աշխատանքային օրվա ընթացքում:',
    },
    {
      id: 20,
      title: 'Այլ պայմաններ',
      desc: '• Վարկի տրամադրումը Բանկի կողմից մերժվում է, եթե ստացվելիք միջոցների նպատակը հակասում է Բանկի ֆհկ քաղաքականությամբ սահմանված նպատակայնությանը կամ պայմաններին:\n• 120 ամսից ավել մարման ժամկետով վարկերը տրամադրվում են արտերկրում անշարժ գույք ձեռք բերելու նպատակով:\n• Առանձին դեպքերում Բանկի որոշմամբ կարող է տրամադրվել Մայր գումարի մարման գծով արտոնյալ ժամանակահատված մինչև 12 ամիս ժամկետով:\n• Վարկային գծի կամ օվվերդրաֆտի դեպքում Բանկի որոշմամբ կարող է սահմանվել վարկի մարման պարտադիր ժամանակացույց, ինչպես նաև մինչև 1.0% տարեկան տոկոսադրույք չօգտագործված մասի վրա:\n• Առանձին դեպքերում Բանկը կարող է պահանջել ձեռք բերվող բաժնեմասը/գույքը, որպես լրացուցիչ ապահովություն ավելացնել վարկի ապահովություններին, ընդ որում ՀՀ տարածքից դուրս գտնվող գրավի առարկաները չեն կարող մասնակցել վարկ/գրավ հարաբերակցության հաշվարկմանը:\n• Եթե ձեռք բերվող բաժնեմասերը ՀՀ-ում գտնվող կազմակերպության բաժնեմասեր են, ապա կարող է պահանջվել տվյալ կազմակերպության համար իրականացնել վարկային պատմության, ինչպես նաև այլ պարտավորությունների /հարկային պարտք, դատական վեճ և այլն/ առկայության ստուգում:\n• Բանկն իրականացնում է նպատակային մոնիտորինգ՝ վարկի նպատակային օգտագործումը ստուգելու նպատակով, որի համար վարկառուն ապահովում է բոլոր անհրաժեշտ փաստաթղթերը և տեղեկատվության ժամանակին ու ճշգրիտ տրամադրումը: Առաջին նպատակային մոնիտորինգն իրականացվում է լիազոր մարմնի կողմից սահմանված ժամկետներում, որից հետո կարող են սահմանվել տարեկան պարբերականության նպատակային մոնիտորինգներ:\n• Վարկառուն Բանկի պահանջով ներկայացնում է վարկի օգտագործման նպատակայնությունը հիմնավորող անհրաժեշտ տեղեկատվություն /պայմանագրեր, համաձայնագրեր կամ այլ հավաստող փաստաթղթեր/: Ոչ նպատակային օգտագործման դեպքում Բանկն իրավունք ունի պահանջել վարկի ամբողջական վաղաժամկետ մարում:',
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
                  onClick={() => handleNavigation('/hy/about/tariffs/individuals-loans')}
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
                    currentPath.includes('/corporate-loans')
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
              {t('Վարկեր ֆիզիկական անձանց')}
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
                            sub.title === 'Անհատական վարկ «Ներդրումային»';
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
                {t('Անհատական վարկ «Ներդրումային»')}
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

          <div className="mt-6 space-y-3 text-xs text-gray-500 leading-relaxed break-words">
            <p>
              <span className="font-bold text-purple-700">[1]</span>{' '}
              {t(
                'Անշարժ և շարժական գույքի նպատակային և գործառնական նշանակության բովանդակությունը որոշվում է այն պետության իրավունքով, որտեղ գտնվում է տվյալ գույքը, ընդ որում ձեռքբերվող անշարժ գույքը չի կարող դառնալ հիմնական բնակության վայր։'
              )}
            </p>
            <p>
              <span className="font-bold text-purple-700">[2]</span>{' '}
              {t(
                'Վճարային քարտերի միջոցով տրամադրվող վարկային գծի և օվվերդրաֆտի առավելագույն ժամկետը չի կարող գերազանցել 60 ամիսը։'
              )}
            </p>
            <p>
              <span className="font-bold text-purple-700">[3]</span>{' '}
              {t(
                'Փաստացի տոկոսադրույքի մեծությունը/արժեքը կարող է նշվածից տարբերվել՝ կախված մարման գրաֆիկից և տոկոսադրույքի շեղումներից։'
              )}
            </p>
            <p>
              <span className="font-bold text-purple-700">[4]</span>{' '}
              {t(
                'Երևան, Լոռի, Շիրակի և Կոտայքի մարզերում գտնվող անշարժ գույք՝ բնակարան, բնակելի տուն, տարածք /բացառությամբ արտադրական և գյուղատնտեսական նշանակության տարածքների/:'
              )}
            </p>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}