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

  const partnerUniversities = [
    {
      img: 'https://www.evoca.am/images-cache/partner_universities/1/16192503158745/120x120.jpg',
      name: t('Երևանի պետական համալսարան'),
    },
    {
      img: 'https://www.evoca.am/images-cache/partner_universities/1/16192501535211/120x120.jpg',
      name: t('Հայաստանի ամերիկյան համալսարան'),
    },
    {
      img: 'https://www.evoca.am/images-cache/partner_universities/1/16192504505443/120x120.jpg',
      name: t('Հայաստանի պետական տնտեսագիտական համալսարան'),
    },
    {
      img: 'https://www.evoca.am/images-cache/partner_universities/1/16192505629164/120x120.jpg',
      name: t('Հայ-Ռուսական Համալսարան'),
    },
  ];

  const faqList = [
    {
      question: t('1.Առաջին փուլ Համագործակցություն'),
      answer: t(
        'Բարձրագույն ուսումնական հաստատության և Evocabank-ի միջև կնքվում է ուսումնական պրակտիկայի վերաբերյալ պայմանագիր համաձայն ուսումնական պլանի'
      ),
    },
    {
      question: t('2.Երկրորդ փուլ Դիմում հայտ'),
      answer: t(
        'Ուսանողը, ով ցանկանում է անցնել պրակտիկա, պետք է լրացնի դիմում-հայտ՝ կցելով ինքնակենսագրականը'
      ),
    },
    {
      question: t('3.Երրորդ փուլ Թեստավորում'),
      answer: t(
        'Դիմորդներն անցնում են թեստավորում, որն իրականացվում է երկու փուլով Առաջին փուլը գրավոր թեստ է ընդհանուր զարգացվածության վերաբերյալ ստուգում է hard skills Բավարար արդյունքներ ունենալու դեպքում թեկնածուն տեղափոխվում է երկրորդ փուլ, որը թիմային առաջադրանք է, ստուգում է soft skills'
      ),
    },
    {
      question: t('4.Չորրորդ փուլ ՈՒսումնական պրակտիկա'),
      answer: t(
        'Նախորդ փուլում լավագույն արդյունք ցուցաբերած դիմորդներն սկսում են պրակտիկան Ուսանողները, ներածական դասընթաց անցնելուց և կազմակերպությանը ծանոթանալուց հետո, անմիջապես ներգրավվում են ամենօրյա աշխատանքներում կիրառելով համալսարանական գիտելիքները և հմտությունները Պրակտիկայի ավարտին ուսանողներն ստանում են մեծ փորձ, պրակտիկ գիտելիքներ և մոտիվացիա Եվ իհարկե, պրակտիկայի մասնակցության հավաստագիր'
      ),
    },
    {
      question: t('5.Հինգերորդ փուլ աշխատանքի առաջարկ'),
      answer: t(
        'Ստուգումների դրական արդյունքներ ստանալուց հետո մեր թիմը կապ կհաստատի Ձեզ հետ և կներկայացնի աշխատանքի առաջարկ Ձեր կողմից այն ընդունվելուց հետո կիրականացվեն փաստաթղթային ձևակերպումները և կամփոփվեն այլ մանրամասներ Բարի գալուստ Evocabank'
      ),
    },
  ];

  // Դիմումի ֆորմայի վիճակներ
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    facebook: '',
    linkedin: '',
    coverLetter: '',
    cvFile: null,
    captchaInput: '',
  });

  const [captchaCode, setCaptchaCode] = useState('4L2LUD');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const refreshCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.cvFile) {
      setError(t('Խնդրում ենք լրացնել պարտադիր դաշտերը և կցել ռեզյումեն'));
      return;
    }

    if (formData.captchaInput !== captchaCode) {
      setError(t('Ստուգման ծածկագիրը (Captcha) սխալ է'));
      return;
    }

    setSubmitted(true);
  };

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
              {t('Ուսումնական պրակտիկա')}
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
                  className="text-white font-semibold border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0"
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
              src="https://www.evoca.am/images-cache/menu/1/1619460987097/1920x634.jpg"
              alt={t('Ուսումնական պրակտիկա')}
              className="w-full h-52 sm:h-80 lg:h-[390px] object-cover block"
            />

            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:left-8 max-w-full sm:max-w-md bg-white/95 backdrop-blur-sm p-5 sm:p-7 rounded-2xl sm:rounded-3xl shadow-xl space-y-2 border border-purple-100 min-w-0">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Ուսումնական պրակտիկա')}
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed break-words">
                {t(
                  'Evocabank-ն, առանձնահատուկ ուշադրություն դարձնելով երիտասարդության զարգացմանը և նրանց համար հնարավորություններ ստեղծելուն, պարբերաբար կազմակերպում է ուսումնական պրակտիկաներ համագործակցելով հայաստանյան առաջատար բուհերի հետ'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Հարցերի ցանկ և ԲՈՒՀ-եր (Accordion FAQ Բաժին) */}
        <section className="max-w-4xl mx-auto px-3.5 sm:px-6 py-8 sm:py-12 w-full font-sans min-w-0">
          <div className="space-y-8 min-w-0">
            <div className="py-8 sm:py-12 bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm min-w-0">
              <div className="max-w-7xl mx-auto px-4 sm:px-8">
                <h2 className="text-lg sm:text-2xl font-extrabold text-purple-900 tracking-tight mb-6 sm:mb-8 break-words">
                  {t('Համալսարանական պրակտիկայի շրջանակում մենք համագործակցում ենք հետևյալ ԲՈՒՀ-երի հետ')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                  {partnerUniversities.map((uni, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow min-w-0"
                    >
                      <div className="w-20 h-20 sm:w-24 sm:h-24 mb-3 sm:mb-4 flex items-center justify-center bg-white rounded-lg border border-dashed border-gray-300 p-2 shrink-0">
                        <img
                          src={uni.img}
                          alt={uni.name}
                          className="max-w-full max-h-12 object-contain"
                        />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-gray-800 break-words">
                        {uni.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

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
          </div>
        </section>

        {/* Դառնալ թիմի անդամ ինտերակտիվ ֆորմա */}
        <section className="max-w-3xl mx-auto px-3.5 sm:px-6 py-8 sm:py-16 w-full min-w-0">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-12 shadow-sm border border-purple-100 space-y-6 sm:space-y-8 min-w-0">
            <div className="text-center space-y-2 min-w-0">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-purple-900 tracking-tight break-words">
                {t('Դառնալ թիմի անդամ')}
              </h2>
              <p className="text-gray-600 text-xs sm:text-base break-words">
                {t('Եթե ցանկանում ես միանալ')}{' '}
                <span className="text-purple-700 font-bold">EvocaTEAM</span>
                {t('-ին, կարող ես ուղարկել դիմում՝ կցելով ինքնակենսագրականը')}
              </p>
            </div>

            {submitted ? (
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6 sm:p-8 text-center space-y-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-purple-700 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-purple-900 break-words">
                  {t('Շնորհակալություն դիմելու համար')}
                </h3>
                <p className="text-gray-600 text-xs sm:text-base break-words">
                  {t(
                    'Ձեր հայտը հաջողությամբ ուղարկվել է Evocabank-ի թիմին: Մենք շուտով կկապնվենք ձեզ հետ'
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      firstName: '',
                      lastName: '',
                      phone: '',
                      email: '',
                      facebook: '',
                      linkedin: '',
                      coverLetter: '',
                      cvFile: null,
                      captchaInput: '',
                    });
                  }}
                  className="mt-4 px-6 py-2.5 bg-purple-800 text-white font-bold rounded-full hover:bg-purple-900 transition-colors cursor-pointer border-none"
                >
                  {t('Ուղարկել նոր հայտ')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5 sm:space-y-6 min-w-0">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm p-4 rounded-xl break-words">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2 min-w-0">
                    <label className="block text-xs sm:text-sm font-bold text-gray-900">
                      {t('Անուն')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleFormChange}
                      placeholder={t('Անուն')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-700 focus:ring-2 focus:ring-purple-100 outline-none transition-all text-sm min-w-0"
                      required
                    />
                  </div>

                  <div className="space-y-2 min-w-0">
                    <label className="block text-xs sm:text-sm font-bold text-gray-900">
                      {t('Ազգանուն')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleFormChange}
                      placeholder={t('Ազգանուն')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-700 focus:ring-2 focus:ring-purple-100 outline-none transition-all text-sm min-w-0"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2 min-w-0">
                    <label className="block text-xs sm:text-sm font-bold text-gray-900">
                      {t('Հեռախոսահամար')} <span className="text-red-500">*</span>
                    </label>
                    <div className="flex rounded-xl border border-gray-200 overflow-hidden focus-within:border-purple-700 focus-within:ring-2 focus-within:ring-purple-100 transition-all min-w-0">
                      <div className="flex items-center space-x-1 bg-gray-50 px-3 py-3 border-r border-gray-200 text-xs sm:text-sm text-gray-700 shrink-0">
                        <span>🇦🇲</span>
                        <span className="font-medium">+374</span>
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        placeholder="XX XXXXXX"
                        className="w-full px-4 py-3 outline-none text-sm bg-transparent min-w-0"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2 min-w-0">
                    <label className="block text-xs sm:text-sm font-bold text-gray-900">
                      {t('Էլ. հասցե')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="example@domain.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-700 focus:ring-2 focus:ring-purple-100 outline-none transition-all text-sm min-w-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2 min-w-0">
                    <label className="block text-xs sm:text-sm font-bold text-gray-900">
                      {t('Facebook սոց. կայքում անձնական էջի հղում')}
                    </label>
                    <input
                      type="url"
                      name="facebook"
                      value={formData.facebook}
                      onChange={handleFormChange}
                      placeholder="https://facebook.com/..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-700 focus:ring-2 focus:ring-purple-100 outline-none transition-all text-sm min-w-0"
                    />
                  </div>

                  <div className="space-y-2 min-w-0">
                    <label className="block text-xs sm:text-sm font-bold text-gray-900">
                      {t('LinkedIn սոց. կայքում անձնական էջի հղում')}
                    </label>
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleFormChange}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-700 focus:ring-2 focus:ring-purple-100 outline-none transition-all text-sm min-w-0"
                    />
                  </div>
                </div>

                <div className="space-y-2 min-w-0">
                  <label className="block text-xs sm:text-sm font-bold text-gray-900">
                    {t('Ուղեկցող նամակ')}
                  </label>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleFormChange}
                    rows="4"
                    placeholder={t('Գրեք կարճ ուղեկցող նամակ ձեր մասին')}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-700 focus:ring-2 focus:ring-purple-100 outline-none transition-all text-sm resize-none min-w-0"
                  />
                </div>

                <div className="space-y-2 min-w-0">
                  <label className="block text-xs sm:text-sm font-bold text-gray-900">
                    {t('Վերբեռնեք Ձեր ռեզյումեն')} <span className="text-red-500">*</span>
                  </label>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 hover:border-purple-700 rounded-2xl p-5 sm:p-6 cursor-pointer bg-gray-50/50 hover:bg-purple-50/30 transition-all min-w-0">
                    <div className="flex items-center gap-2 text-gray-600 text-xs sm:text-sm font-medium min-w-0">
                      <span className="shrink-0">📄</span>
                      <span className="truncate">
                        {formData.cvFile ? formData.cvFile.name : t('Կցել ֆայլը / ֆայլերը')}
                      </span>
                    </div>
                    <input
                      type="file"
                      name="cvFile"
                      onChange={handleFormChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                      required
                    />
                  </label>
                </div>

                <div className="space-y-3 pt-2 min-w-0">
                  <label className="block text-xs sm:text-sm font-bold text-gray-900">
                    {t('Ստուգման ծածկագիր')} <span className="text-red-500">*</span>
                  </label>
                  <div className="p-4 border border-gray-200 rounded-2xl bg-gray-50/50 space-y-4 w-full max-w-sm min-w-0">
                    <div className="relative bg-white border border-gray-200 rounded-xl overflow-hidden py-3.5 sm:py-4 px-4 sm:px-6 flex items-center justify-between shadow-inner">
                      <span className="font-mono text-xl sm:text-2xl font-black tracking-widest text-gray-900 select-none italic">
                        {captchaCode}
                      </span>
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        className="text-gray-500 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer text-lg shrink-0"
                        title={t('Թարմացնել ծածկագիրը')}
                      >
                        🔄
                      </button>
                    </div>
                    <input
                      type="text"
                      name="captchaInput"
                      value={formData.captchaInput}
                      onChange={handleFormChange}
                      placeholder={t('Մուտքագրեք ծածկագիրը')}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-purple-700 focus:ring-2 focus:ring-purple-100 outline-none text-sm bg-white min-w-0"
                      required
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-purple-800 hover:bg-purple-900 text-white font-bold rounded-full transition-colors shadow-lg cursor-pointer border-none text-sm sm:text-base tracking-wide text-center"
                  >
                    {t('Ես ուզում եմ աշխատել Evoca-ում')}
                  </button>
                </div>
              </form>
            )}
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