import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, Phone, Mail } from 'lucide-react';

export default function EvocaINVESTPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openAccordion, setOpenAccordion] = useState(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneCode: '+374',
    phoneNumber: '',
  });

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const requiredInfoAccordions = [
    {
      title: t('EvocaINVEST օգտակար նյութեր'),
      content: (
        <div className="space-y-4 w-full max-w-md mx-auto">
          {[
            {
              title: 'EvocaINVEST | Order replace',
              embedUrl: 'https://www.youtube.com/embed/5kUF-3KueZ8',
              watchUrl: 'https://youtu.be/5kUF-3KueZ8',
            },
            {
              title: 'EvocaINVEST | Sell with limit',
              embedUrl: 'https://www.youtube.com/embed/wax5BjEOAGQ',
              watchUrl: 'https://youtu.be/wax5BjEOAGQ',
            },
            {
              title: 'EvocaINVEST | Buying with market price',
              embedUrl: 'https://www.youtube.com/embed/oxxOZXf2kPA',
              watchUrl: 'https://youtu.be/oxxOZXf2kPA',
            },
            {
              title: 'EvocaINVEST | Video 4',
              embedUrl: 'https://www.youtube.com/embed/XCz2N5eicHs',
              watchUrl: 'https://youtu.be/XCz2N5eicHs',
            },
            {
              title: 'EvocaINVEST | Video 5',
              embedUrl: 'https://www.youtube.com/embed/8_C9YpvlZAE',
              watchUrl: 'https://youtu.be/8_C9YpvlZAE',
            },
          ].map((video, idx) => (
            <div
              key={idx}
              className="bg-white border border-purple-100 rounded-xl overflow-hidden shadow-sm p-3 space-y-2"
            >
              <div className="relative aspect-video w-full bg-black rounded-lg overflow-hidden">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="flex justify-end">
                <a
                  href={video.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-gray-700 hover:text-purple-700 flex items-center gap-1 transition-colors no-underline"
                >
                  <span>{t('Դիտեք այստեղ՝')}</span>
                  <span className="text-red-600 font-bold">YouTube</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const faqAccordions = [
    {
      title: t('Ի՞նչ է բաժնետոմսը։'),
      content: t(
        'Բաժնետոմսը ընկերության սեփականության մասնաբաժին ներկայացնող արժեթուղթ է։ Բաժնետոմս գնելիս՝ ներդրողը դառնում է տվյալ ընկերության մասնակի սեփականատեր և կարող է շահույթ ստանալ բաժնետոմսի գնի աճից կամ ընկերության կողմից վճարվող դիվիդենտներից։ Բաժնետոմսերի արժեքը կարող է փոփոխվել՝ շուկայական պահանջարկից, ընկերության արդյունքներից և տնտեսական պայմաններից կախված։'
      ),
    },
    {
      title: t('Ի՞նչ է պարտատոմսը։'),
      content: t(
        'Պարտատոմսը պարտքային արժեթուղթ է։ Այն գնելիս` փաստացի գումար ես տրամադրում ընկերությանը կամ պետությանը որոշակի ժամկետով և դրա դիմաց ստանում ես կանխատեսելի տոկոսային եկամուտ։'
      ),
    },
    {
      title: t('Ի՞նչ է ETF-ը։'),
      content: t(
        'ETF-ը (Exchange Traded Fund) ներդրումային ֆոնդ է, որը վաճառվում և գնվում է բորսայում սովորական բաժնետոմսի նման։ Այն սովորաբար միավորում է բազմաթիվ ակտիվներ մեկ գործիքի մեջ, օրինակ՝ բաժնետոմսեր, պարտատոմսեր կամ ամբողջ ինդեքս։'
      ),
    },
    {
      title: t('Ո՞րն է տարբերությունը բաժնետոմսերի, պարտատոմսերի և ETF-ների միջև։'),
      content: t(
        'Բաժնետոմսը կապվում է մեկ ընկերության հետ և սովորաբար ունի ավելի բարձր եկամտաբերության, բայց նաև ավելի բարձր ռիսկի պոտենցիալ։Պարտատոմսը սովորաբար ավելի կայուն գործիք է և կարող է ապահովել կանխատեսելի տոկոսային եկամուտ։ETF-ը թույլ է տալիս մեկ գործիքի միջոցով ներդրում կատարել միանգամից բազմաթիվ ակտիվներում, ինչը հաճախ օգնում է դիվերսիֆիկացնել ռիսկը։'
      ),
    },
    {
      title: t('Կարո՞ղ եմ բրոքերային հաշիվ բացել առանց մասնաճյուղ այցելելու։'),
      content: t(
        'Այո, իհարկե։ Հարկավոր է մուտք գործել EvocaTOUCH հավելված, «Հաշիվներ» բաժնում ընտրել «Բրոքերային հաշիվ» և գրանցվել ամբողջությամբ օնլայն՝ ընդամենը մի քանի քայլով։'
      ),
    },
    {
      title: t('Ո՞ր շուկաներին և գործիքներին է EvocaINVEST-ը ապահովում հասանելիություն։'),
      content: t(
        'Ամերիկյան, եվրոպական և ասիական ֆոնդային բորսաներին, որտեղ հասանելի են բաժնետոմսեր, պարտատոմսեր, եվրապարտատոմսեր և ETF-ներ։'
      ),
    },
    {
      title: t('Կարո՞ղ եմ միաժամանակ ունենալ տարբեր տեսակի արժեթղթեր։'),
      content: t(
        'Այո։ Շատ ներդրողներ հենց այդպես էլ անում են․ իրենց պորտֆելում համատեղում են բաժնետոմսեր, պարտատոմսեր և ETF-ներ՝ ռիսկն ու հնարավոր եկամտաբերությունը հավասարակշռելու համար։'
      ),
    },
    {
      title: t('Ինչպե՞ս գտնել և գնել կոնկրետ արժեթուղթ։'),
      content: t(
        'EvocaINVEST-ի Trade բաժնի որոնման դաշտում մուտքագրիր ընկերության անունը կամ կարճ հապավումը (ticker), ընտրիր արժեթուղթն ու նույն էկրանից տեղադրիր գնման պատվեր։'
      ),
    },
    {
      title: t('Ո՞րն է տարբերությունը լիմիտային և շուկայական պատվերների միջև։'),
      content: t(
        'Լիմիտային պատվերը կատարվում է միայն քո նշած գնով կամ ավելի լավ գնով։ Սա օգնում է վերահսկել գործարքի գինը, բայց պատվերը կարող է չկատարվել, եթե շուկայում այդ գինը հասանելի չլինի։Շուկայական պատվերը կատարվում է տվյալ պահին շուկայում առկա լավագույն հասանելի գնով։ Այն սովորաբար կատարվում է ավելի արագ, բայց վերջնական գինը կարող է տարբերվել քո ակնկալածից՝ հատկապես շուկայի բարձր տատանողականության դեպքում։'
      ),
    },
    {
      title: t('Ի՞նչ է ticker-ը։'),
      content: t(
        'Արժեթղթի կարճ, մի քանի տառանի անվանումն է բորսայում։ Օրինակ՝ Apple-ի ticker-ն է AAPL, իսկ Google-ինը՝ GOOGL։'
      ),
    },
    {
      title: t('Ի՞նչ է շահաբաժինը։'),
      content: t(
        'Դիվիդենտը ընկերության կողմից բաժնետերերին վճարվող շահույթի մասն է։ Ոչ բոլոր բաժնետոմսերն են դիվիդենտ վճարում, և վճարումը կախված է ընկերության քաղաքականությունից։'
      ),
    },
    {
      title: t('Կարո՞ղ եմ պատվերներ տեղադրել բորսայի աշխատանքային ժամերից դուրս։'),
      content: t(
        'Այո։ EvocaINVEST-ը ընդունում է պատվերներ 24/7 ռեժիմով։ Բորսայի ժամերից դուրս տեղադրված պատվերները հերթագրվում և ավտոմատ կատարվում են, երբ բորսան բացվում է։'
      ),
    },
    {
      title: t('Ինչո՞ւ է կարևոր դիվերսիֆիկացիան։'),
      content: t(
        'Դիվերսիֆիկացիան նշանակում է ներդրումներդ բաշխել տարբեր գործիքների, ոլորտների կամ շուկաների միջև, որպեսզի մեկ ակտիվի գնի անկումը հնարավորինս քիչ ազդի ընդհանուր պորտֆելի վրա։'
      ),
    },
    {
      title: t('Կարո՞ղ եմ վաճառել արժեթուղթը ցանկացած պահի։'),
      content: t(
        'Դու կարող ես վաճառքի պատվեր տեղադրել ցանկացած պահի։ Եթե շուկան բաց է, և կա համապատասխան առաջարկ, պատվերը կարող է կատարվել նույն պահին կամ ըստ քո պատվերի պայմանների։'
      ),
    },
    {
      title: t('Ի՞նչ արժույթներով կարող եմ ներդրումներ կատարել։'),
      content: t(
        'Դա կախված է ընտրված շուկայից և գործիքից։ Տարբեր արժեթղթեր կարող են վաճառվել տարբեր արժույթներով, օրինակ՝ ՀՀ դրամ, ԱՄՆ դոլար կամ եվրո։'
      ),
    },
    {
      title: t('Ի՞նչ ռիսկեր ունի ներդրումը։'),
      content: t(
        'Արժեթղթերի գները կարող են աճել կամ նվազել՝ կախված շուկայական պայմաններից։ Ներդրումից առաջ կարևոր է հասկանալ, որ հնարավոր է ոչ միայն շահույթ ստանալ, այլ երբեմն նաև կորուստ ունենալ։'
      ),
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Հեդերի միացումը */}
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto">
              <div className="flex space-x-5 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/securities')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Ներդրումային ծառայություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/bonds')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Պարտատոմսեր')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/repo-services')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('ՀԿԴ ծառայություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/repo-reverse-repo')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/evocalnvest')}
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
                >
                  EvocaINVEST
                </button>
              </div>
             
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
          
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-6">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/individuals')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Անհատ')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/securities')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Արժեթղթեր')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              EvocaINVEST
            </span>
          </div>

          {/* Hero Section */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-2 sm:py-6 px-1 sm:px-4 min-w-0">
             
              <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-5 leading-tight break-normal">
                {t('Կատարիր ներդրումներ և ստացիր եկամուտ EvocaINVEST հավելվածով')}
              </h1>
              <p className="w-full text-gray-700 text-sm sm:text-base leading-relaxed break-normal">
                {t(
                  'EvocaINVEST հավելվածի միջոցով կարող ես կատարել ներդրումներ մի շարք միջազգային ֆինանսական շուկաներում:'
                )}
              </p>
            </div>
            <div className="w-full h-48 sm:h-72 lg:h-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 flex items-center justify-center min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17812682689927/780x585.png"
                alt="EvocaINVEST"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Intro & Assets Description */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm border border-gray-100 space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-base leading-relaxed mb-8 sm:mb-12 break-normal min-w-0">
            <p className="font-semibold text-gray-900">
              {t('Apple, Tesla, Google, Amazon, թե՞ Nike:')}
            </p>
            <p>
              {t(
                'EvocaINVEST-ի միջոցով դու կարող ես ներդրումներ կատարել միջազգային և տեղական կապիտալի շուկաներում: Իսկ բրոքերային հաշիվ կարող ես բացել ընդամենը մի քանի րոպեում՝ անմիջապես EvocaTOUCH հավելվածից:'
              )}
            </p>
            <p>
              {t('Գնիր բաժնետոմսեր, պարտատոմսեր, ETF-ներ և կառավարիր պորտֆոլիոդ մեկ հարթակից:')}
            </p>

            <div className="pt-3 sm:pt-4 border-t border-gray-100">
              <h3 className="text-lg sm:text-xl font-bold text-purple-900 mb-2 sm:mb-3">
                {t('Քո ներդրումային գործիքները')}
              </h3>
              <p className="mb-3">
                {t(
                  'EvocaINVEST-ը հնարավորություն է տալիս ներդրումներ կատարել ամերիկյան, եվրոպական և ասիական ֆոնդային բորսաներում՝ ընտրելով քեզ հարմար ռազմավարությունը:'
                )}
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <strong className="text-gray-900">{t('Բաժնետոմսեր՝')}</strong>{' '}
                  {t('Ներդրումներ համաշխարհային առաջատար ընկերություններում')}
                </li>
                <li>
                  <strong className="text-gray-900">
                    {t('Պարտատոմսեր և Եվրապարտատոմսեր՝')}
                  </strong>{' '}
                  {t('Ավելի կանխատեսելի ներդրումներ և կայուն եկամտի հնարավորություն')}
                </li>
                <li>
                  <strong className="text-gray-900">{t('ETF-ներ՝')}</strong>{' '}
                  {t('Դիվերսիֆիկացված ներդրումներ մեկ գործիքի միջոցով')}
                </li>
              </ul>
            </div>

            <p className="pt-2">
              {t(
                'Անկախ նրանից՝ նո՞ր ես սկսում ներդրում կատարել, թե՞ արդեն ունես փորձ, կատարում ես երկարաժամկետ, թե՞ կարճաժամկետ ներդրումներ, EvocaINVEST-ը տալիս է բոլոր անհրաժեշտ գործիքները քո ներդրումային ռազմավարության համար:'
              )}
            </p>
          </div>

          {/* Բացիր բրոքերային հաշիվ 3 պարզ քայլով */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm border border-gray-100 mb-8 sm:mb-12 space-y-5 sm:space-y-6 break-normal min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900">
              {t('Բացիր բրոքերային հաշիվ 3 պարզ քայլով')}
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-purple-900 text-sm sm:text-lg mb-1">
                  {t('1. Ներբեռնիր EvocaTOUCH հավելվածը')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t(
                    'Բանկային և ներդրումային գործառույթները՝ մեկ հավելվածում: Հասանելի է iOS և Android համակարգերում:'
                  )}
                </p>
                <p className="text-xs sm:text-sm mt-1.5 text-gray-700">
                  <span>{t('Ներբեռնելու համար անցիր')} </span>
                  <a
                    href="#appstore"
                    className="text-purple-700 underline font-medium"
                  >
                    App Store
                  </a>
                  <span> {t('և')} </span>
                  <a
                    href="#googleplay"
                    className="text-purple-700 underline font-medium"
                  >
                    Google Play
                  </a>
                  <span>:</span>
                </p>
              </div>

              <div>
                <h3 className="font-bold text-purple-900 text-sm sm:text-lg mb-1">
                  {t('2. Բացիր բրոքերային հաշիվ')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t(
                    'Մուտք գործիր հավելվածի «Հաշիվներ» բաժին, ընտրիր «Բրոքերային հաշիվ» և ավարտիր գրանցումը մի քանի րոպեում՝ առանց Բանկ այցելելու անհրաժեշտության:'
                  )}
                </p>
              </div>

              <div>
                <h3 className="font-bold text-purple-900 text-sm sm:text-lg mb-1">
                  {t('3. Սկսիր ներդրումներ կատարել')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t(
                    'Ֆիլտրիր ընկերությունն ըստ անվան կամ ticker-ի EvocaINVEST հավելվածում, տեղադրիր լիմիտային կամ շուկայական պատվեր և հետևիր պորտֆոլիոդ:'
                  )}
                </p>
              </div>
            </div>

            {/* Steps Image */}
            <div className="mt-6 flex justify-center bg-purple-950 p-3.5 sm:p-6 rounded-xl sm:rounded-2xl shadow-md overflow-hidden">
              <img
                src="https://www.evoca.am/file_manager/other/invest%20steps%20(1).png"
                alt={t('EvocaINVEST Քայլեր')}
                className="w-full max-w-3xl h-auto object-contain rounded-lg sm:rounded-xl"
              />
            </div>
          </div>

          {/* Ինչո՞ւ ընտրել EvocaINVEST ներդրումային հարթակը */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm border border-gray-100 mb-8 sm:mb-12 space-y-5 sm:space-y-6 break-normal min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900">
              {t('Ինչո՞ւ ընտրել EvocaINVEST ներդրումային հարթակը')}
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-purple-900 text-sm sm:text-base mb-1">
                  {t('24/7 պատվերներ')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t(
                    'Տեղադրիր պատվերդ ցանկացած ժամի, այն կհերթագրվի և կկատարվի ավտոմատ՝ բորսայի բացվելուն պես:'
                  )}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-purple-900 text-sm sm:text-base mb-1">
                  {t('Մրցակցային սակագներ')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t(
                    'Մրցակցային և թափանցիկ միջնորդավճարներ: Ամբողջական սակագներին ծանոթանում ես նախքան գործարքը հաստատելը:'
                  )}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-purple-900 text-sm sm:text-base mb-1">
                  {t('Լիմիտային և շուկայական պատվերներ')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {t(
                    'Պատվերներն ավտոմատ կիրառվում են որպես լիմիտային գնի ճշգրտման համար: Անհրաժեշտության դեպքում կարող ես ակնթարթորեն անցնել շուկայական պատվերի, եթե արագությունն ավելի կարևոր է:'
                  )}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-purple-900 text-sm sm:text-base mb-1">
                  {t('Զարգացրո՛ւ ոչ միայն պորտֆոլիոդ, այլ նաև գիտելիքդ')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 mb-2">
                  {t('Միանալով EvocaINVEST տելեգրամյան ալիքին՝ դու կգտնես.')}
                </p>
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-gray-700">
                  <li>
                    {t('Ներդրումների մասին պարզ և հասկանալի նյութեր,')}
                  </li>
                  <li>{t('Շուկայական հետազոտություններ և վերլուծություններ,')}</li>
                  <li>
                    {t(
                      'Փորձագետների կարծիքներ միջազգային ներդրումային մասնագետների կողմից,'
                    )}
                  </li>
                  <li>
                    {t(
                      'Համաշխարհային ներդրումային շուկաների մասին կարևոր թարմացումներ:'
                    )}
                  </li>
                </ul>
                <p className="text-xs sm:text-sm mt-2 text-gray-700">
                  <span>{t('Միացիր մեր տելեգրամյան ալիքին')} </span>
                  <a
                    href="#telegram"
                    className="text-purple-700 underline font-medium"
                  >
                    {t('այս հղումով')}
                  </a>
                  <span>:</span>
                </p>
              </div>
            </div>
          </div>

          {/* Դեռ չե՞ս օգտվում EvocaINVEST-ից */}
          <div className="w-full bg-purple-50/70 border border-purple-200/80 rounded-2xl p-4 sm:p-8 mb-8 sm:mb-12 shadow-sm break-normal min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2">
              {t('Դեռ չե՞ս օգտվում EvocaINVEST-ից')}
            </h2>
            <p className="text-gray-700 mb-5 sm:mb-6 text-xs sm:text-base leading-relaxed">
              {t(
                'Պատրաստ ե՞ս բացահայտել ներդրումների աշխարհը: Լրացրո՛ւ տվյալները, և մենք կապ կհաստատենք քեզ հետ կամ կարող եք անմիջապես կապ հաստատել մեր ներդրումային բաժնի հետ:'
              )}
            </p>

            {/* Հետադարձ կապի ֆորմա */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-xs sm:text-sm font-semibold text-purple-900 mb-2">
                {t('Անձնական տվյալներ')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder={t('Անուն')}
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full min-w-0 bg-white border border-gray-300 rounded-lg px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-purple-600"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder={t('Ազգանուն')}
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full min-w-0 bg-white border border-gray-300 rounded-lg px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder={t('Էլ. Հասցե')}
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full min-w-0 bg-white border border-gray-300 rounded-lg px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  {t('Հեռախոսահամար')}
                </label>
                <div className="flex flex-col xs:flex-row gap-2">
                  <select
                    name="phoneCode"
                    value={formData.phoneCode}
                    onChange={handleInputChange}
                    className="w-full xs:w-28 shrink-0 bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-purple-600"
                  >
                    <option value="+374">+374</option>
                  </select>
                  <input
                    type="text"
                    name="phoneNumber"
                    placeholder={t('Մուտքագրեք համարը')}
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="w-full min-w-0 bg-white border border-gray-300 rounded-lg px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-purple-600"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-2.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer border-none"
                >
                  {t('Ուղարկել')}
                </button>
              </div>
            </form>

            <div className="mt-6 pt-5 border-t border-purple-200 flex flex-col sm:flex-row gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-purple-900">
              <a
                href="mailto:investsecurities@evoca.am"
                className="flex items-center gap-2 hover:text-purple-700 no-underline text-purple-900 break-all"
              >
                <Mail className="w-4 h-4 text-purple-700 shrink-0" />
                <span>investsecurities@evoca.am</span>
              </a>
              <a
                href="tel:+37433777453"
                className="flex items-center gap-2 hover:text-purple-700 no-underline text-purple-900"
              >
                <Phone className="w-4 h-4 text-purple-700 shrink-0" />
                <span>+37433777453</span>
              </a>
            </div>
          </div>

          {/* Կարևոր ծանուցում */}
          <div className="bg-gray-100 border-l-4 border-purple-800 p-4 sm:p-5 rounded-r-xl mb-8 sm:mb-12 text-xs sm:text-sm text-gray-600 space-y-2 break-normal">
            <h4 className="font-bold text-purple-900 text-xs sm:text-sm">
              {t('Կարևոր')}
            </h4>
            <p className="leading-relaxed">
              {t(
                'EvocaINVEST-ը հնարավորություն է տալիս բացահայտել ներդրումային հնարավորությունները. այս հարթակում և մյուս սոց. հարթակներում ներկայացված նյութերը բացառապես տեղեկատվական նպատակի համար են:'
              )}
            </p>
            <p className="leading-relaxed">
              {t(
                'Յուրաքանչյուր ներդրումային որոշում կայացվում է օգտատիրոջ կողմից՝ սեփական գնահատման հիման վրա: Ներդրումները կապված են ռիսկերի հետ, հետևաբար նախորդ ցուցանիշները չեն կարող դիտվել որպես ապագա արդյունքների երաշխիք:'
              )}
            </p>
          </div>

          {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordions) */}
          <div className="mb-8 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {requiredInfoAccordions.map((sec, idx) => (
                <div
                  key={idx}
                  className="border border-purple-200 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(`req-${idx}`)}
                    className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer hover:bg-purple-50/50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 text-sm sm:text-base min-w-0 break-normal">
                      {sec.title}
                    </span>
                    {openAccordion === `req-${idx}` ? (
                      <ChevronUp className="w-5 h-5 text-purple-700 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-700 shrink-0" />
                    )}
                  </button>
                  {openAccordion === `req-${idx}` && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-purple-100 bg-purple-50/20 text-gray-700 text-xs sm:text-sm break-normal">
                      {sec.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Հաճախ տրվող հարցեր (Accordions) */}
          <div className="mb-8 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('Հաճախ տրվող հարցեր')}
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {faqAccordions.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-purple-200 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(`faq-${idx}`)}
                    className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer hover:bg-purple-50/50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 text-sm sm:text-base min-w-0 break-normal">
                      {faq.title}
                    </span>
                    {openAccordion === `faq-${idx}` ? (
                      <ChevronUp className="w-5 h-5 text-purple-700 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-700 shrink-0" />
                    )}
                  </button>
                  {openAccordion === `faq-${idx}` && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-purple-100 bg-purple-50/20 text-gray-700 text-xs sm:text-sm leading-relaxed break-normal">
                      {faq.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}