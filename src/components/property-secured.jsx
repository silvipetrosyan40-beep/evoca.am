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
      title: 'Վարկի տրամադրման նպատակը',
      desc: 'Վարկը տրամադրվում է անձնական, ընտանեկան, տնային կամ այլ օգտագործման համար նախատեսված, ձեռնարկատիրական գործունեության հետ չկապված, ապրանքների (աշխատանքների, ծառայությունների) պատվիրման կամ ձեռքբերման նպատակով:',
    },
    {
      id: 2,
      title: 'Ովքեր կարող են դիմել',
      desc: '18-65 տարեկան ՀՀ ռեզիդենտ ֆիզիկական անձինք, ովքեր վարկի սպասարկման ամբողջ ընթացքում չեն բոլորի 65 տարեկանը կամ առկա է վերոշշյալ պահանջներին բավարարող համավարկառու:',
    },
    {
      id: 3,
      title: 'Վարկավորման գումար',
      desc: 'Վարկունակության գնահատմամբ.\n• Անշարժ գույքի գրավադրմամբ՝ 3,000,000 - 150,000,000 ՀՀ դրամ\n• Տրանսպորտային միջոցի գրավադրմամբ՝ 5,000,000 - 50,000,000 ՀՀ դրամ\nԱռանց վարկունակության գնահատման.\n• Անշարժ գույքի գրավադրմամբ՝ 3,000,000 - 100,000,000 ՀՀ դրամ',
    },
    {
      id: 4,
      title: 'Վարկավորման արժույթ',
      desc: 'ՀՀ դրամ',
    },
    {
      id: 5,
      title: 'Մարման ժամկետ',
      desc: 'Հաստատուն տոկոսադրույքի դեպքում.\n• Անշարժ գույքի գրավադրմամբ՝ 24 - 84 ամիս\n• Տրանսպորտային միջոցի գրավադրմամբ՝ 60 ամիս\nԼողացող տոկոսադրույքի դեպքում (անշարժ գույքի դեպքում)՝ 36 - 180 ամիս',
    },
    {
      id: 6,
      title: 'Տարեկան անվանական տոկոսադրույք',
      desc: 'Վարկունակության գնահատմամբ.\n• Անշարժ գույքի գրավադրմամբ՝ 14% - 17%\n• Տրանսպորտային միջոցի գրավադրմամբ՝ 18%\nԱռանց վարկունակության գնահատման.\n• Անշարժ գույքի գրավադրմամբ՝ 15% - 18%',
    },
    {
      id: 7,
      title: 'Տարեկան փաստացի տոկոսադրույք',
      desc: 'Վարկունակության գնահատմամբ.\n• Անշարժ գույքի գրավադրմամբ՝ 15.23% - 21.98%\n• Տրանսպորտային միջոցի գրավադրմամբ՝ 17.38% - 20.95%\nԱռանց վարկունակության գնահատման.\n• Անշարժ գույքի գրավադրմամբ՝ 16.38% - 23.20%',
    },
    {
      id: 8,
      title: 'Տարեկան լողացող տոկոսադրույքի կիրառման պայմաններ',
      desc: '• Լողացող տոկոսադրույքի մեծությունը սահմանվում է հաստատուն բաղադրիչ՝ սկսված 5%-ից + փոփոխուն բաղադրիչ:\n• Լողացող տոկոսադրույքի տատանման առավելագույն և նվազագույն շեմ՝ հաստատված տարեկոսադրույքը ±4%, սակայն ոչ ավել քան 21%:\n• Լողացող տոկոսադրույքի փոփոխուն բաղադրիչը կսկսի վերանայվել վարկի տրամադրման պահից 36 ամիս ժամանակաշրջանին հաջորդող առաջին մարման ամսվաթվից սկսած և յուրաքանչյուր 6 ամիսը մեկ՝ կիրառելով վերանայման պահին Բանկում գործող Կյանքում փաստացի հրապարակված տոկոսադրույքը:',
    },
    {
      id: 9,
      title: 'Վարկ/գրավ հարաբերակցություն',
      desc: 'Վարկունակության գնահատմամբ.\n• Անշարժ գույքի գրավադրման դեպքում՝ գնահատված արժեքի մինչև 80%\n• Տրանսպորտային միջոցի գրավադրման դեպքում՝ գնահատված արժեքի մինչև 60%\nԱռանց վարկունակության գնահատման.\n• Անշարժ գույքի գրավադրման դեպքում՝ գնահատված արժեքի մինչև 60%',
    },
    {
      id: 10,
      title: 'Վարկի վերադարձելիության ապահովման միջոցները',
      desc: '• Անշարժ գույք (բացառությամբ արտադրական տարածքների):\n• Ռուսական արտադրության՝ մինչև 3 տարվա վաղեմության տրանսպորտային միջոց.\n• Ոչ ռուսական արտադրության՝ մինչև 7 տարվա վաղեմության տրանսպորտային միջոց.\n• Կարող է պահանջվել ֆիզիկական կամ իրավաբանական անձի երաշխավորություն:',
    },
    {
      id: 11,
      title: 'Ապահովագրություն',
      desc: 'Միայն տրանսպորտային միջոցի գրավադրման դեպքում գրավ հանդիսացող տրանսպորտային միջոցի ապահովագրություն յուրաքանչյուր տարի առնվազն վարկի մնացորդի չափով:',
    },
    {
      id: 12,
      title: 'Վարկի մարման ժամանակացույց',
      desc: '• Անուիտետային (ամսական)\n• Հավասարաչափ (ամսական)\n• Ճկուն գրաֆիկ (տոկոսների վճարում առավելագույնը 36 ամիս)\n• Վարկային գիծ (սահմանաչափը տրամադրվում է տարեկան հաստատուն տոկոսադրույքով, կարող է սահմանվել 0.5%-1% տոկոսադրույք չօգտագործվող մասի համար)',
    },
    {
      id: 13,
      title:
        'Վարկի գումարը պայմանագրով ամրագրված ժամանակացույցից շուտ մարելու համար վճարվող տուգանք',
      desc: 'Սպառողական կրեդիտավորման մասին ՀՀ օրենքով կարգավորվող վարկերի դեպքում՝ Տուգանք չի կիրառվում:\nՍպառողական կրեդիտավորման մասին ՀՀ օրենքով չկարգավորվող վարկերի դեպքում՝ Այլ բանկերի կամ վարկային կազմակերպությունների կողմից վարկերի վերաֆինանսավորման դեպքում, մինչև պայմանագրի գործողության ժամկետի կեսը մայր գումարի վաղաժամկետ ամբողջական կամ մասնակի մարման դեպքում հաճախորդը վճարում է տուգանք՝ վաղաժամկետ մարվող մայր գումարի 1%-ի չափով:',
    },
    {
      id: 14,
      title:
        'Վարկի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր',
      desc: '• Ժամկետանց վարկի համար՝ օրական 0.015%\n• Ժամկետանց տոկոսագումարի համար՝ օրական 0.1%',
    },
    {
      id: 15,
      title: 'Վարկի տրամադրման եղանակ',
      desc: 'Անկանխիկ (վարկի գումարը մուտքագրվում է հաճախորդի բանկային հաշվին):',
    },
    {
      id: 16,
      title: 'Գանձվող վճարներ',
      desc: '• Տրամադրման միանվագ գանձվող միջնորդավճար՝ պայմանագրային գումարի 0.3% չափով (15,000,000 ՀՀ դրամ պայմանագրային գումարը գերազանցող վարկերի դեպքում՝ ոչ ավել քան 100,000 ՀՀ դրամ):\n• Վարկի գումարի կանխիկացման դեպքում գանձվում է կանխիկացման վճար ըստ Բանկում գործող սակագների:',
    },
    {
      id: 17,
      title: 'Վերաֆինանսավորման դեպքում',
      desc: '• Վերաֆինանսավորվող վարկի նվազագույն գումարը՝ սկսված 10,000,000 ՀՀ դրամից:\n• Վերաֆինանսավորվող վարկը պետք է սպասարկված լինի առնվազն 12 ամիս:\n• Գործող վարկային պայմանագրի տարեկան տոկոսադրույքի նվազեցում՝ մինչև 3%-ով, ոչ պակաս քան 14%:\n• Վերաֆինանսավորման հետ կապված ծախսերն իրականացվում է Բանկի հաշվին (15,000,000 ՀՀ դրամ պայմանագրային գումարը գերազանցող վարկային պայմանագրերի դեպքում, պայմանագրի կնքումից սկսած առաջին 36 ամիսների ընթացքում վարկի ամբողջական վաղաժամկետ մարման դեպքում Վարկառուն պարտավորվում է կատարել Բանկի կողմից իրականացված ծախսերի փոխհատուցում):\n• Վերաֆինանսավորման դեպքում միանվագ միջնորդավճար չի գանձվում:\n• Վարկառուն և գրավատուն պարտադիր չէ, որ լինեն նույն անձը:\n• Մնացած դրույթները կարգավորվում են ստանդարտ ընթացակարգով:',
    },
    {
      id: 18,
      title: 'Այլ պայմաններ',
      desc: '• Եթե վարկի գումարը գերազանցում է գրավի արժեքի 30%-ը և Վարկառուի/երաշխավորի Fico Սքորը պետք է լինի 510 և բարձր, միևնույն ժամանակ Հաճախորդը չպետք է ունենա վերջին 1 տարվա ընթացքում վարկային պարտավորությունների գծով դասակարգումներ և մարումների գծով ուշացման օրերի հանրագումարը չպետք է գերազանցի 30 օրը:\n• Առանց վարկունակության գնահատման հայտերի դեպքում վարկառուն և գրավատուն պետք է լինեն նույն անձը, իսկ տարբեր անձանց դեպքում՝ պետք է լինեն համատեղ տնտեսություն վարող անձինք (նույն հարկի տակ բնակվող անձինք):\n• *Վարկային գծի սահմանաչափը վերականգնվող է, ամսական նվազագույն մարման պահանջով /առանց արտոնյալ սահմանաչափի/: Վարկային սահմանաչափը տրամադրվում է Բանկի վճարային քարտերի միջոցով: Քարտապանը պարտավորվում է վճարել նախորդ ամսվա ընթացքում օգտագործված սահմանաչափի 5%-ը /նվազագույնը՝ 5,000 ՀՀ դրամ/ և կուտակված տոկոսագումարները մինչև քաղվածքում նշված վերջնաժամկետը: Ամիս է սահմանվում յուրաքանչյուր ամսվա 1-ից մինչև հաջորդ ամսվա 1-ը ընկած ժամանակահատվածը: Քաղվածքի օրն է մինչև յուրաքանչյուր ամսվա 10-ը: Վճարման վերջնաժամկետն է յուրաքանչյուր ամսվա 16-ը (եթե տվյալ ամսվա 16-ը հանդիսանում է ոչ աշխատանքային օր, ապա վերջնաժամկետ է համարվում հաջորդ աշխատանքային օրը): Վարկային գծի գծայնության ժամկետն առավելագույնը կարող է սահմանվել 60 ամիս:',
    },
    {
      id: 19,
      title: 'Վարկի տրամադրման կամ մերժման վերաբերյալ որոշումների կայացման ժամկետներ',
      desc: '• Վարկի տրամադրման կամ մերժման որոշումը կայացվում է առավելագույնը 10 (տասը) աշխատանքային օրվա ընթացքում, որոշումների կայացման համար Բանկի կողմից պահանջվող նախնական փաստաթղթերը ամբողջությամբ ներկայացնելուց հետո:\n• Վարկը տրամադրվում է Բանկի կողմից դրական որոշման դեպքում, գրավի առարկա հանդիսացող գույքի գրավադրման գործընթացն ավարտելուց հետո առավելագույնը 2 (երկու) աշխատանքային օրվա ընթացքում:',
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
                            sub.title === 'Գույքի գրավով ապահովված վարկ';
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
                {t('Գույքի գրավով ապահովված վարկ')}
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
                'Նշված տոկոսադրույքները կիրառվում են, եթե գրավադրվող տրանսպորտային միջոցի ապահովագրության կնքումը ապահովվում է Բանկի կողմից և Բանկի հաշվին: Ապահովագրությունը վարկառուի կողմից և վարկառուի հաշվին կատարվելու դեպքում կարող է կիրառվել նշված տոկոսադրույքից 1% ցածր տոկոսադրույք:'
              )}
            </p>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}