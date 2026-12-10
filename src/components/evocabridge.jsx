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

  // FAQ բացվող-փակվող վիճակ
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqList = [
    {
      question: t('1.Առաջին փուլ Դիմում'),
      answer: t(
        'Evocabank-ում աշխատանքի դիմելիս թեկնածուի ճանապարհը սկսվում է հայտի ներկայացումից, որն իրականացվում է կամ ներքոնշյալ հայտը լրացնելով կամ cv@evocabank.am էլ. հասցեին Ձեր ինքնակենսագրականն ուղարկելով'
      ),
    },
    {
      question: t('2.Երկրորդ փուլ Թեստավորում և ամփոփում'),
      answer: t(
        'Եթե ինքնակենսագրականում նշված Ձեր փորձը համապատասխանել է պահանջներին, ապա Evocabank-ի հարցազրուցավարը կապ կհաստատի Ձեզ հետ Սովորաբար, Evoca-ում հարցազրույցների գործընթացն անցնում է երեք փուլով Առաջին փուլը հեռախոսային հարցազրույց է Այս փուլում Դուք կստանաք ավելի մանրամասն ինֆորմացիա այն աշխատանքի մասին, որի համար դիմել եք Կներկայացնենք Ձեզ Evocabank-ը, և, թե ինչպիսին է աշխատանքը մեր թիմում Նաև մի քանի հարցեր կլինեն Ձեր մասնագիտական փորձի վերաբերյալ Երկրորդ փուլը առերես հարցազրույց է հարցազրուցավարի և հավաքագրման ղեկավարի հետ Այս փուլի նպատակն է գնահատել Ձեր հետաքրքրվածությունը և կարողությունները իրականացնելու ամենօրյա աշխատանքն ու պարտականությունները Երրորդ փուլը հարցազրույց է թիմի անդամների, ղեկավարների և բոլոր այն մարդկանց հետ, ում հետ Դուք հնարավոր է հետագայում աշխատեք'
      ),
    },
    {
      question: t('3.Երրորդ փուլ Թեստավորում և ամփոփում'),
      answer: t(
        'Թեստավորումից և հարցազրույցների ավարտից հետո այն մարդիկ, ում հետ զրուցել եք, իրենց կարծիքն են հայտնում Ձեր հետ ունեցած հարցազրույցի արդյունքների վերաբերյալ, և մենք գնահատում ենք, թե արդյոք հաջողակ կլինեք տվյալ դերում'
      ),
    },
    {
      question: t('4.Չորրորդ փուլ ստուգումներ'),
      answer: t(
        'Աշխատանքի պայմանական առաջարկ կատարելուց հետո, Evoca-ն իրականացնում է դիմորդի վերաբերյալ պարտադիր ստուգումներ Կատարվում են 4 հիմնական տեսակների ստուգումներ քրեական պատմության, կրթության, աշխատանքային պատմության և referral ստուգումներ'
      ),
    },
    {
      question: t('5.Հինգերորդ փուլ աշխատանի առաջարկ'),
      answer: t(
        'Ստուգումների դրական արդյունքներ ստանալուց հետո մեր թիմը կապ կհաստատի Ձեզ հետ և կներկայացնի աշխատանքի առաջարկ Ձեր կողմից այն ընդունվելուց հետո կիրականացվեն փաստաթղթային ձևակերպումները և կամփոփվեն այլ մանրամասներ Բարի գալուստ Evocabank'
      ),
    },
  ];

  const programHighlights = [
    t('երկամսյա խորացված ուսումնական ծրագիր'),
    t('ծանոթացում նորարար բանկային միջավայրին ներսից'),
    t('գործնական կապերի հաստատում'),
    t('ամսական 180.000 ՀՀ դրամ վարձատրություն՝ ներառյալ հարկերը և այլ պարտադիր վճարումները'),
    t('անմիջապես ծրագրի ավարտից հետո աշխատանքի անցնելու հնարավորություն'),
  ];

  const eligibilityCriteria = [
    t(
      'սովորում ես համալսարանի 4-րդ կուրսում, մագիստրատուրայում կամ մինչև 1 տարի է՝ ինչ ավարտել ես համալսարանը'
    ),
    t('ունես բարձր առաջադիմություն'),
    t('հետաքրքրասեր ես, ակտիվ ու նպատակասլաց'),
    t('սիրում ես բացահայտել նորը, սովորել և զարգանալ'),
  ];

  const requiredDocuments = [
    t('ինքնակենսագրական'),
    t('ՄՈԳ-ի ցուցանիշը հաստատող տեղեկանք'),
    t('«Նամակ ապագայից» այն մասին, թե ինչպես ես ամենամեծ 2 նպատակներդ դարձրել հաջողված նախագծեր'),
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
              {t('EvocaBRIDGE')}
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
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0"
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
                  className="text-white font-semibold border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0"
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
              src="https://www.evoca.am/images-cache/menu/1/17377293888049/1920x634.jpg"
              alt={t('EvocaBRIDGE')}
              className="w-full h-52 sm:h-80 lg:h-[390px] object-cover block"
            />

            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:left-8 max-w-full sm:max-w-md bg-white/95 backdrop-blur-sm p-5 sm:p-7 rounded-2xl sm:rounded-3xl shadow-xl space-y-2 border border-purple-100 min-w-0">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight break-words">
                {t('EvocaBRIDGE')}
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed break-words">
                {t('EvocaBRIDGE: Bridging Ideas, Shaping The Future')}
              </p>
            </div>
          </div>
        </div>

        {/* Ծրագրի նկարագրություն և մանրամասներ */}
        <div className="py-8 sm:py-12 bg-white w-full min-w-0">
          <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 min-w-0">
            <h2 className="text-xl sm:text-2xl font-extrabold text-purple-900 tracking-tight break-words">
              {t(
                'Չունե՞ս աշխատանքային փորձ, բայց փնտրում ես աշխատանք, ուրեմն EvocaBRIDGE ծրագիրը քեզ համար է'
              )}
            </h2>

            <ul className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base">
              {programHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 min-w-0">
                  <span className="text-purple-600 font-bold mt-0.5 shrink-0">✔</span>
                  <span className="break-words">{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
              <h3 className="text-lg sm:text-xl font-extrabold text-purple-900 tracking-tight break-words">
                💼 {t('EvocaBRIDGE-ին կարողես մասնակցել, եթե')}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-sm sm:text-base">
                {eligibilityCriteria.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 min-w-0">
                    <span className="text-purple-600 font-bold mt-0.5 shrink-0">✔</span>
                    <span className="break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
              <h3 className="text-lg sm:text-xl font-extrabold text-purple-900 tracking-tight break-words">
                💼 {t('EvocaBRIDGE-ին մասնակցելու համար')}{' '}
                <a
                  href="mailto:evocabridge@evoca.am"
                  className="text-purple-700 font-bold hover:underline break-all"
                >
                  evocabridge@evoca.am
                </a>{' '}
                {t('էլեկտրոնային հասցեին ուղարկիր')}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-sm sm:text-base">
                {requiredDocuments.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 min-w-0">
                    <span className="text-purple-600 font-bold mt-0.5 shrink-0">✔</span>
                    <span className="break-words">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-2 break-words">
                {t(
                  'Նախնական ընտրություն անցած թեկնածուների հետ կիրականացվեն անհատական հարցազրույցներ, որի արդյունքում կընտրվեն ծրագրի մասնակիցները'
                )}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-100 min-w-0">
              <h3 className="text-lg sm:text-xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Ծրագրի մանրամասներ')}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed break-words">
                {t('EvocaBRIDGE-ը իրականացվում է 3 փուլով')}
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed break-words">
                <span className="font-bold text-purple-900">{t('Փուլ 1')}:</span>{' '}
                {t(
                  'Տեսական ուսուցման ընթացքում մասնակիցներն ունենում են հանդիպումներ Բանկի մի շարք ստորաբաժանումների ղեկավարների հետ, ստանում խորացված գիտելիքներ բանկային պրոդուկտների, ծառայությունների և մի շարք գործընթացների վերաբերյալ'
                )}
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed break-words">
                <span className="font-bold text-purple-900">{t('Փուլ 2')}:</span>{' '}
                {t(
                  'Գործնական փուլի շրջանակում մասնակիցները հնարավորություն են ունենում տեսական և գործնական գիտելիքները կիրառել պրակտիկ միջավայրում Այս փուլի ընթացքում մասնակիցները նաև ներգրավվում են նախագծերի մշակման և ներկայացման հետաքրքիր գործընթացում'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Հարցերի ցանկ (Accordion FAQ Բաժին) */}
        <section className="max-w-4xl mx-auto px-3.5 sm:px-6 py-8 sm:py-12 w-full font-sans min-w-0">
          <div className="space-y-3 sm:space-y-4 min-w-0">
            {faqList.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-purple-200/80 shadow-sm overflow-hidden transition-all min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 text-left bg-transparent border-none cursor-pointer group min-w-0"
                  >
                    <span className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors break-words">
                      {item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-700 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-purple-100' : ''
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-2 text-gray-600 text-xs sm:text-base leading-relaxed border-t border-purple-50 break-words">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Ֆութերի միացումը */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}