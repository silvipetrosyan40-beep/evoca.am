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

  // Թիմակցի հատկանիշները
  const teammateTraits = [
    {
      img: 'https://www.evoca.am/images-cache/applicant_features/1/16194199747856/120x120.png',
      label: t('Մոտիվացված'),
      spanTwoCols: false,
    },
    {
      img: 'https://www.evoca.am/images-cache/applicant_features/1/16194205883017/120x120.png',
      label: t('Նպատակասլաց'),
      spanTwoCols: false,
    },
    {
      img: 'https://www.evoca.am/images-cache/applicant_features/1/16194206332591/120x120.png',
      label: t('Արագ և ճկուն'),
      spanTwoCols: false,
    },
    {
      img: 'https://www.evoca.am/images-cache/applicant_features/1/16194207496218/120x120.png',
      label: t('Իր աշխատանքը շա~տ սիրող'),
      spanTwoCols: false,
    },
    {
      img: 'https://www.evoca.am/images-cache/applicant_features/1/16194208269015/120x120.png',
      label: t('Նորարարական և կրեատիվ լուծումներ գտնող'),
      spanTwoCols: true,
    },
  ];

  // Աշխատատեղերի ցանկը
  const jobs = [
    {
      id: 1,
      title: t('Մանրածախ վարկային պրոդուկտների մշակման մասնագետ'),
      deadline: '20.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 2,
      title: t('ՓՄՁ վարկավորման ավագ վարկային մասնագետ'),
      deadline: '20.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 3,
      title: t('Վարկերի հաստատման մասնագետ (Իրավաբանական անձանց)'),
      deadline: '02.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 4,
      title: t('Համապատասխանության ապահովման մասնագետ'),
      deadline: '28.10.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 5,
      title: t('Ավագ Հաշվապահ'),
      deadline: '02.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 6,
      title: t('Կորպորատիվ վարկային պրոդուկտների զարգացման մասնագետ'),
      deadline: '27.11.2026',
      location: t('Երևան, Գլխամասային գրասենակ'),
    },
    {
      id: 7,
      title: t('Թվային զարգացման մասնագետ (արժեթղթային և ներդրումային պրոդուկտներ)'),
      deadline: '02.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ, Սեբաստիա 108/3'),
    },
    {
      id: 8,
      title: t('Համակարգերի ադմինիստրատոր'),
      deadline: '20.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ, Սեբաստիա 108/3'),
    },
    {
      id: 9,
      title: t('Պայմանագրային ապահովման ավագ մասնագետ'),
      deadline: '28.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 10,
      title: t('Կառավարչի տեղակալ – ավագ վարկային մասնագետ «Դիլիջան» մասնաճյուղում'),
      deadline: '28.10.2026',
      location: t('ք. Դիլիջան'),
    },
    {
      id: 11,
      title: t('Բիզնեսի միջազգային ընդլայնման բաժնի պետ'),
      deadline: '10.12.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 12,
      title: t('Խոշոր կորպորատիվ բիզնեսի զարգացման ավագ մասնագետ'),
      deadline: '23.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 13,
      title: t('Խոշոր կորպորատիվ բիզնեսի զարգացման գլխավոր մասնագետ'),
      deadline: '23.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 14,
      title: t('Պրոդուկտ մարքեթինգ մենեջեր'),
      deadline: '23.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 15,
      title: t('Ֆինանսական շուկաների կառավարման մասնագետ'),
      deadline: '20.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 16,
      title: t('Կրտսեր գրաֆիկ դիզայներ'),
      deadline: '23.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 17,
      title: t('Սոցիալական մեդիայի մասնագետ'),
      deadline: '23.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 18,
      title: t('Mulberry մասնագետ'),
      deadline: '02.12.2026',
      location: t('Մալաթիա Սեբաստիա 108/3'),
    },
    {
      id: 19,
      title: t('Վարկային փաստաթղթավորման գլխավոր մասնագետ'),
      deadline: '09.12.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 20,
      title: t('Հաճախորդների բողոքների մասնագետ'),
      deadline: '09.12.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
    {
      id: 21,
      title: t('Գրասենյակի ադմինիստրատոր'),
      deadline: '10.12.2026',
      location: t('Երևան, Արամի 74'),
    },
    {
      id: 22,
      title: t('Ակտիվների, պարտավորությունների և կապիտալի կառավարման բաժնի ղեկավար'),
      deadline: '27.11.2026',
      location: t('Երևան, Գլխամասային գրասենյակ'),
    },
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
              {t('Աշխատանք Evoca-ում')}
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
                  onClick={() => handleNavigation('/hy/career')}
                  className="text-gray-700 bg-transparent border-none cursor-pointer hover:text-purple-700 transition-colors whitespace-nowrap"
                >
                  {t('Evoca Լայֆ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/work-at-evoca')}
                  className="text-purple-700 bg-transparent border-none cursor-pointer hover:text-purple-900 transition-colors truncate max-w-[150px] sm:max-w-none"
                >
                  {t('Աշխատանք Evoca-ում')}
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
              src="https://www.evoca.am/images-cache/menu/1/16194611253542/1920x634.jpg"
              alt={t('Աշխատանք Evoca-ում')}
              className="w-full h-52 sm:h-80 lg:h-[390px] object-cover block"
            />

            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:left-8 max-w-full sm:max-w-md bg-white/95 backdrop-blur-sm p-5 sm:p-7 rounded-2xl sm:rounded-3xl shadow-xl space-y-2 border border-purple-100 min-w-0">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Աշխատանք Evoca-ում')}
              </h2>
            </div>
          </div>
        </div>

        {/* Ինչպիսի՞ թիմակից ենք մենք փնտրում */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-10 sm:py-16 font-sans min-w-0">
          <div className="space-y-8 sm:space-y-12 min-w-0">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight break-words">
                {t('Ինչպիսի՞ թիմակից ենք մենք փնտրում')}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
              {teammateTraits.map((trait, index) => (
                <div
                  key={index}
                  className={`bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm flex flex-col items-center text-center space-y-4 sm:space-y-6 hover:shadow-md transition-shadow min-w-0 ${
                    trait.spanTwoCols ? 'lg:col-span-2 justify-self-center w-full max-w-md' : ''
                  }`}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-purple-50 flex items-center justify-center overflow-hidden shrink-0">
                    <img
                      src={trait.img}
                      alt={trait.label}
                      className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                    />
                  </div>
                  <p className="font-bold text-gray-900 text-base sm:text-lg leading-snug break-words">
                    {trait.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Բաց մի թող քո նոր հնարավորությունը (Աշխատատեղեր) */}
        <section className="max-w-5xl mx-auto px-3.5 sm:px-6 py-10 sm:py-16 font-sans space-y-6 sm:space-y-8 min-w-0">
          <div className="space-y-2 min-w-0">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight break-words">
              {t('Բաց մի թող քո նոր հնարավորությունը')}
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm font-medium break-words">
              {jobs.length} {t('աշխատատեղ')}
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6 min-w-0">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow min-w-0"
              >
                <div className="p-5 sm:p-8 space-y-4 sm:space-y-6 min-w-0">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900 leading-snug break-words">
                    {job.title}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 text-xs sm:text-sm">
                    <div className="space-y-1 min-w-0">
                      <span className="text-gray-400 block text-xs">
                        {t('Փաստաթղթերի ներկայացման վերջնաժամկետ')}
                      </span>
                      <span className="font-bold text-gray-900 break-words">
                        {job.deadline}
                      </span>
                    </div>
                    <div className="space-y-1 min-w-0">
                      <span className="text-gray-400 block text-xs">
                        {t('Աշխատանքի վայր')}
                      </span>
                      <span className="font-bold text-gray-900 break-words">
                        {job.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-3.5 sm:py-4 flex justify-end border-t border-purple-50/70">
                  <button
                    type="button"
                    onClick={() => navigate(`/hy/career/job${job.id}`)}
                    className="w-full sm:w-auto px-5 sm:px-6 py-2.5 bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold rounded-full transition-colors cursor-pointer border-none shadow-sm text-center"
                  >
                    {t('Տեսնել մանրամասն և դիմել')}
                  </button>
                </div>
              </div>
            ))}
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