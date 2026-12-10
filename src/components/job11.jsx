import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import {
  ChevronDown,
  MapPin,
  HelpCircle,
  Globe,
  Search,
  Menu,
  X,
} from 'lucide-react';

export default function GeneralInformationPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  const isIndividualPage = pathname === '/' || pathname.startsWith('/hy/loans');
  const isNewsPage = pathname.startsWith('/all-news') || pathname.startsWith('/news');
  const isCareerPage =
    pathname.startsWith('/hy/career') || pathname.startsWith('/hy/work-at-evoca');

  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'hy').toLowerCase();

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng);
    setIsLangOpen(false);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsOnlineAppsOpen(false);
    setIsContactOpen(false);
    setIsLangOpen(false);
    setIsMobileMenuOpen(false);
  };

  const benefitsList = [
    t('բժշկական ապահովագրություն'),
    t('ճամփորդական ապահովագրություն'),
    t('Evoca-ի պրոդուկտների և ծառայությունների արտոնյալ պայմաններ'),
    t('տոնական և տարեվերջյան բոնուսներ'),
    t('բոնուսներ ամուսնության կամ երեխայի ծննդյան առթիվ'),
    t('վճարվող հանգստյան օրեր'),
    t('սպորտ փաթեթ'),
    t('անգլերեն լեզվի դասընթացներ'),
    t(
      'շարունակական կրթության և զարգացման լայն հնարավորություններ (մասնակցություն միջազգային կոնֆերանսներին, գործուղումներ արտերկիր, հնարավորություն ստանալու միջազգային հավաստագրեր և սովորելու աշխարհի լավագույն համալսարաններում)'
    ),
  ];

  const responsibilitiesList = [
    t('նոր միջազգային շուկաների և բիզնես հնարավորությունների ուսումնասիրում և գնահատում՝ Բանկի ռազմավարական նպատակներին համապատասխան'),
    t(
      'բանկի բիզնեսի միջազգային ընդլայնման նախագծերի և նոր շուկաներ մուտք գործելու նախաձեռնությունների համակարգում՝ նախնական գնահատումից մինչև իրականացում'
    ),
    t(
      'նոր միջազգային պրոդուկտների, ծառայությունների և բիզնես մոդելների մշակման և ներդրման հնարավորությունների բացահայտում և գնահատում'
    ),
    t(
      'միջազգային նախաձեռնությունների ֆինանսական, առևտրային և իրագործելիության վերլուծությունների ու գնահատումների իրականացում'
    ),
    t(
      'բիզնես-քեյսերի, ֆինանսական գնահատումների, վերլուծական հաշվետվությունների, ներկայացումների և առաջարկությունների պատրաստում՝ ղեկավարության կողմից որոշումների կայացմանն աջակցելու նպատակով'
    ),
    t(
      'միջազգային նախագծերում ներգրավված Բանկի ներքին ստորաբաժանումների և այլ շահագրգիռ կողմերի աշխատանքների համակարգում՝ ապահովելով համաձայնեցված գործողությունների ժամանակին և արդյունավետ իրականացումը'
    ),
    t('հնարավոր միջազգային գործընկերների և համագործակցության հնարավորությունների բացահայտում և գնահատում'),
    t(
      'միջազգային շուկաների, ոլորտային միտումների, մրցակցային միջավայրի և համապատասխան կարգավորող փոփոխությունների մշտադիտարկում'
    ),
    t(
      'բանկի բիզնեսի միջազգային ընդլայնման նախաձեռնությունների հետ կապված հնարավորությունների ու ռիսկերի գնահատում և համապատասխան առաջարկությունների ներկայացում'
    ),
    t(
      'միջազգային նախագծերի և նախաձեռնությունների իրականացման ընթացքին ու արդյունքներին հետևում և ղեկավարությանը պարբերաբար համապատասխան տեղեկատվության ներկայացում'
    ),
    t(
      'աջակցում Բանկի բիզնեսի միջազգային ընդլայնման ռազմավարությանը և համապատասխան ռազմավարական նախաձեռնությունների մշակմանն ու իրականացմանը'
    ),
    t(
      'անհրաժեշտության դեպքում բաժնի ներկայացում Բանկի բիզնեսի միջազգային ընդլայնման նախաձեռնություններին առնչվող ներքին և արտաքին հանդիպումների ու քննարկումների ընթացքում'
    ),
    t(
      'բանկի բիզնեսի միջազգային զարգացմանն ու ընդլայնմանն առնչվող այլ աշխատանքների կատարում՝ ղեկավարի հանձնարարությամբ'
    ),
  ];

  const requirementsList = [
    t('բարձրագույն կրթություն ֆինանսների, տնտեսագիտության, բիզնես կառավարման, միջազգային բիզնեսի կամ հարակից ոլորտում'),
    t(
      'ֆինանսական վերլուծությունների, բիզնես-քեյսերի կազմման, ինչպես նաև ներդրումային ու ռազմավարական նախագծերի գնահատման փորձ'
    ),
    t('միջազգային շուկաների, հիմնական ֆինանսական համակարգի և բանկային բիզնես մոդելների խորը իմացություն'),
    t('շուկայական միջավայրի, մրցակցային իրավիճակի և օրենսդրական/կարգավորող պահանջների վերլուծության հմտություններ'),
    t(
      'ռազմավարական և վերլուծական մտածողություն, մեծծավալ տեղեկատվություն համակարգելու և հստակ առաջարկություններ ձևակերպելու ունակություն'
    ),
    t(
      'միաժամանակ մի քանի նախագիծ ղեկավարելու և տարբեր ստորաբաժանումների աշխատանքներն արդյունավետ համակարգելու կարողություն'
    ),
    t('բարձր մակարդակի հաղորդակցման, բանակցությունների վարման և շնորհանդեսների (ներկայացումների) պատրաստման հմտություններ'),
    t('MS Excel և PowerPoint ծրագրերի վստահ տիրապետում, ֆինանսական մոդելավորման փորձ'),
    t('անգլերենի գերազանց իմացություն (այդ թվում՝ բանավոր բանակցությունների և գործարար գրառության մակարդակով)'),
    t(
      'նախաձեռնողականություն, պատասխանատվության բարձր զգացում, ինքնուրույն աշխատելու և ղեկավարության որոշումների կայացման համար անհրաժեշտ նյութեր պատրաստելու կարողություն'
    ),
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between text-gray-900">
      <div className="w-full max-w-full min-w-0">
        {/* Վերին բար (Top Bar) */}
        <div className="w-full bg-white">
          <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-10 text-xs sm:text-sm border-b border-gray-100">
              {/* Ձախ կողմի հղումներ */}
              <nav className="flex space-x-5 xl:space-x-6 items-center">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className={`pb-1 transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                    isIndividualPage
                      ? 'font-semibold text-purple-700 hover:text-purple-900 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('header.individual')}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className={`pb-1 transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer ${
                    pathname.startsWith('/hy/business')
                      ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('header.business')}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                  className={`pb-1 transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer ${
                    pathname.startsWith('/hy/akntartayinvcharumner')
                      ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('header.instantPayments')}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className={`pb-1 transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer ${
                    pathname.startsWith('/hy/about')
                      ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('header.about')}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/all-news')}
                  className={`pb-1 transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer ${
                    isNewsPage
                      ? 'font-semibold text-purple-700 hover:text-purple-900 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('header.news')}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/blog')}
                  className={`pb-1 transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer ${
                    pathname.startsWith('/hy/blog')
                      ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('header.blog')}
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/career')}
                  className={`pb-1 transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer ${
                    isCareerPage
                      ? 'font-semibold text-purple-700 border-b-2 border-purple-700'
                      : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
                  }`}
                >
                  {t('header.career')}
                </button>

                {/* Առցանց հայտեր Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOnlineAppsOpen(!isOnlineAppsOpen);
                      setIsContactOpen(false);
                      setIsLangOpen(false);
                    }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none"
                  >
                    <span>{t('header.onlineApps')}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isOnlineAppsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOnlineAppsOpen && (
                    <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                      <button
                        type="button"
                        onClick={() => handleNavigation('/online-apps/sme-lending')}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('header.smeLending')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigation('/cards/visa-infinite')}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('header.visaInfinite')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigation('/cards/mastercard-gold')}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('header.mastercardGold')}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigation('/cards/visa-gold')}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('header.visaGold')}
                      </button>
                    </div>
                  )}
                </div>

                {/* Հետադարձ կապ Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setIsContactOpen(!isContactOpen);
                      setIsOnlineAppsOpen(false);
                      setIsLangOpen(false);
                    }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none"
                  >
                    <span>{t('header.contactUs')}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isContactOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isContactOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-50 space-y-2 text-sm">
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
                        onClick={() => handleNavigation('/callback-order')}
                        className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('header.orderCallback')}
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              {/* Աջ կողմի գործիքներ և իկոնկեք */}
              <div className="flex items-center space-x-5 text-gray-700">
                <button
                  type="button"
                  onClick={() => handleNavigation('/branches')}
                  aria-label={t('header.branches')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/help')}
                  aria-label={t('header.help')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>

                {/* Լեզվի բացվող մենյու (Գլոբուս - Desktop) */}
                <div className="relative flex items-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLangOpen(!isLangOpen);
                      setIsOnlineAppsOpen(false);
                      setIsContactOpen(false);
                    }}
                    aria-label={t('header.language')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer flex items-center justify-center"
                  >
                    <Globe className="w-4 h-4" />
                  </button>

                  {isLangOpen && (
                    <div className="absolute right-0 top-full mt-3 w-20 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100 py-1.5 z-50 flex flex-col items-center">
                      {[
                        { code: 'hy', label: 'ՀԱՅ', border: true },
                        { code: 'en', label: 'ENG', border: true },
                        { code: 'ru', label: 'РУС', border: false },
                      ].map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleLanguageChange(lang.code)}
                          className={`w-12 py-2.5 text-center text-xs tracking-wide transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                            lang.border ? 'border-b border-[#6400DC]' : 'border-b-0'
                          } ${
                            currentLang.startsWith(lang.code)
                              ? 'font-extrabold text-gray-950'
                              : 'font-medium text-gray-700 hover:text-[#6400DC]'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigation('/search')}
                  aria-label={t('header.search')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleNavigation('/menu')}
                  aria-label={t('header.mainMenu')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Հեռախոսի/պլանշետի վերին բար (< lg) */}
          <div className="flex lg:hidden items-center justify-between px-3.5 py-2.5 border-b border-gray-100 gap-2">
            <span className="font-semibold text-xs text-purple-700 border-b-2 border-purple-700 pb-0.5 truncate">
              {t('Բիզնեսի միջազգային ընդլայնման բաժնի պետ')}
            </span>

            <div className="flex items-center gap-3 text-gray-700 shrink-0">
              <button
                type="button"
                onClick={() => handleNavigation('/branches')}
                aria-label={t('header.branches')}
                className="p-1 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  aria-label={t('header.language')}
                  className="flex items-center gap-1 p-1 text-xs font-bold hover:text-purple-700 bg-transparent border-none cursor-pointer"
                >
                  <Globe className="w-4 h-4" />
                  <span>{currentLang.slice(0, 2).toUpperCase()}</span>
                </button>

                {isLangOpen && (
                  <div className="absolute right-0 top-full mt-2 w-20 bg-white shadow-lg border border-gray-100 py-1.5 z-50 flex flex-col items-center rounded-xl">
                    {[
                      { code: 'hy', label: 'ՀԱՅ', border: true },
                      { code: 'en', label: 'ENG', border: true },
                      { code: 'ru', label: 'РУС', border: false },
                    ].map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-12 py-2 text-center text-xs tracking-wide transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                          lang.border ? 'border-b border-[#6400DC]' : 'border-b-0'
                        } ${
                          currentLang.startsWith(lang.code)
                            ? 'font-extrabold text-gray-950'
                            : 'font-medium text-gray-700 hover:text-[#6400DC]'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleNavigation('/search')}
                aria-label={t('header.search')}
                className="p-1 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={t('header.mainMenu')}
                className="p-1 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Բացվող մենյու (Համբուրգեր կոճակից - Mobile) */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-b border-gray-100 px-4 py-4 space-y-2 text-sm shadow-md">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/loans')}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {t('header.individual')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/business')}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {t('header.business')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {t('header.instantPayments')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/about')}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {t('header.about')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/all-news')}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {t('header.news')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/blog')}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {t('header.blog')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/career')}
                className="block w-full text-left py-2 font-semibold text-purple-700 bg-transparent border-none cursor-pointer"
              >
                {t('header.career')}
              </button>
            </div>
          )}
        </div>

        {/* ԱԲՈՒԹԻ ՀԵԴԵՐ (Լոգո, Մենյու, Երկրորդային մանուշակագույն բար) */}
        <header className="w-full max-w-full bg-white shadow-sm font-sans min-w-0">
          {/* Վերին սպիտակ հեդերի հատված */}
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-3 min-w-0">
            <div className="flex items-center gap-3 sm:gap-12 min-w-0">
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                className="bg-transparent border-none cursor-pointer flex items-center shrink-0"
              >
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-600">
                  evoca
                </span>
              </button>

              <nav className="flex items-center gap-3 sm:gap-8 text-xs sm:text-sm font-semibold min-w-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/culture')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap"
                >
                  {t('Evoca Լայֆ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/work-at-evoca')}
                  className="text-purple-700 bg-transparent border-none cursor-pointer hover:text-purple-900 transition-colors truncate max-w-[155px] sm:max-w-none"
                >
                  {t('Աշխատանք և պրակտիկա')}
                </button>
              </nav>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/evocaonline')}
                className="px-3.5 sm:px-6 py-2 sm:py-2.5 bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold rounded-full transition-colors shadow-sm cursor-pointer border-none whitespace-nowrap"
              >
                {t('EvocaONLINE')}
              </button>
            </div>
          </div>

          {/* Ներքին մանուշակագույն երկրորդային ենթաբաժինների բար */}
          <div className="bg-purple-800 text-white shadow-sm overflow-x-auto max-w-full">
            <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
              <nav className="flex gap-5 sm:gap-8 h-12 items-center text-xs sm:text-sm font-medium whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/work-at-evoca')}
                  className="text-white font-semibold border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0"
                >
                  {t('Աշխատանք Evoca-ում')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/career/internship')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0"
                >
                  {t('Ուսումնական պրակտիկա')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/career/evocabridge')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0"
                >
                  {t('EvocaBRIDGE')}
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* Բաներ բաժին */}
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 my-6 sm:my-8 min-w-0">
          <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-100 min-w-0">
            <img
              src="https://www.evoca.am/images-cache/vacancies/1/17743508238696/1920x634.jpg"
              alt={t('Բիզնեսի միջազգային ընդլայնման բաժնի պետ')}
              className="w-full h-52 sm:h-80 lg:h-[390px] object-cover block"
            />

            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:left-8 max-w-full sm:max-w-md bg-white/95 backdrop-blur-sm p-5 sm:p-7 rounded-2xl sm:rounded-3xl shadow-xl space-y-2 border border-purple-100 min-w-0">
              <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Բիզնեսի միջազգային ընդլայնման բաժնի պետ')}
              </h2>
            </div>
          </div>
        </div>

        {/* Աշխատատեղի մանրամասների բաժին */}
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-8 sm:py-12 font-sans space-y-6 sm:space-y-10 w-full min-w-0">
          {/* Աղյուսակային տեսքով վերին տեղեկատվական բլոկ */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm overflow-hidden min-w-0">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-purple-100">
              <div className="p-4 sm:p-6 flex flex-col justify-center space-y-1 bg-purple-50/30 min-w-0">
                <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider break-words">
                  {t('Փաստաթղթերի ներկայացման վերջնաժամկետ')}
                </span>
                <span className="font-bold text-gray-900 text-sm sm:text-base break-words">
                  10.12.2026
                </span>
              </div>

              <div className="p-4 sm:p-6 flex flex-col justify-center space-y-1 bg-purple-50/30 min-w-0">
                <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider break-words">
                  {t('Աշխատանքի վայր')}
                </span>
                <span className="font-bold text-gray-900 text-sm sm:text-base break-words">
                  {t('Երևան, Գլխամասային գրասենյակ')}
                </span>
              </div>
            </div>
          </div>

          {/* Հիմնական բովանդակության քարտ */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm p-5 sm:p-12 space-y-8 sm:space-y-10 min-w-0">
            {/* Աշխատատեղի նկարագրություն */}
            <div className="space-y-3 sm:space-y-4 min-w-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Աշխատատեղի նկարագրություն')}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed break-words">
                {t(
                  'Evoca-ն փնտրում է Բիզնեսի միջազգային ընդլայնման բաժնի պետ, ով պատասխանատու կլինի բանկի բիզնեսի միջազգային ընդլայնման, նոր շուկաների, բիզնես հնարավորությունների, ինչպես նաև նոր պրոդուկտների ու ծառայությունների զարգացման հեռանկարների ուսումնասիրման և գնահատման, նոր շուկաներ մուտք գործելու նախաձեռնությունների համակարգման, ղեկավարության որոշումների կայացմանն աջակցող վերլուծական ու ֆինանսական գնահատումների իրականացման, միջազգային նախագծերում ներգրավված ներքին ստորաբաժանումների աշխատանքների կոորդինացման, ինչպես նաև միջազգային շուկաների, մրցակցային միջավայրի և կարգավորող փոփոխությունների մշտադիտարկման համար'
                )}
              </p>
            </div>

            {/* Ի՞նչ արտոնություններ կստանաք Դուք */}
            <div className="space-y-3 sm:space-y-4 min-w-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Ի՞նչ արտոնություններ կստանաք Դուք')}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed break-words">
                {t(
                  'Մենք ձգտում ենք ստեղծել այնպիսի աշխատանքային միջավայր, որը նպաստում է աշխատակիցների աճին և զարգացմանը: Միանալով Evoca-ի թիմին, Դուք կստանաք'
                )}
              </p>
              <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2 text-gray-700 text-sm sm:text-base">
                {benefitsList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 shrink-0" />
                    <span className="break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Աշխատանքային պարտականություններ */}
            <div className="space-y-3 sm:space-y-4 min-w-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Աշխատանքային պարտականություններ')}
              </h2>
              <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2 text-gray-700 text-sm sm:text-base">
                {responsibilitiesList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 shrink-0" />
                    <span className="break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ներկայացվող պահանջներ */}
            <div className="space-y-3 sm:space-y-4 min-w-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Ներկայացվող պահանջներ')}
              </h2>
              <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2 text-gray-700 text-sm sm:text-base">
                {requirementsList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-purple-600 mt-2 shrink-0" />
                    <span className="break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ինչպե՞ս դիմել */}
            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-100 min-w-0">
              <h2 className="text-xl sm:text-2xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Ինչպե՞ս դիմել')}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed break-words">
                {t('Խնդրում ենք ուղարկել ինքնակենսագրականը (CV)')}{' '}
                <a
                  href="mailto:cv@evoca.am"
                  className="text-purple-700 font-bold hover:underline break-all"
                >
                  cv@evoca.am
                </a>{' '}
                {t('էլեկտրոնային հասցեին՝ վերնագրում նշելով')}{' '}
                <span className="font-bold text-gray-900">
                  «{t('Բիզնեսի միջազգային ընդլայնման բաժնի պետ')}»
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ֆութերի միացումը */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}