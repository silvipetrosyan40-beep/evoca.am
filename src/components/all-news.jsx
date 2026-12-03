import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import Header from './header';
import Footer from './footer';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export default function NewsHeaderSection() {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langMenuRef = useRef(null);

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'hy').slice(0, 2);
  const currentPath = location.pathname;

  const categories = [
    { name: 'Գլխավոր', path: '/news/general' },
    { name: 'Բանկային', path: '/news/banking' },
    { name: 'Հարցազրույցներ', path: '/news/interviews' },
    { name: 'Պրոդուկտներ', path: '/news/products' },
    { name: 'Նորարարություններ', path: '/news/innovations' },
    { name: 'Կենսակերպ', path: '/news/lifestyle' },
    { name: 'Մրցանակներ', path: '/news/awards' },
    { name: 'CSR', path: '/news/csr' },
    { name: 'Այլ', path: '/news/other' },
  ];

  const isAllActive =
    currentPath === '/news' ||
    currentPath === '/news/all' ||
    currentPath === '/all-news';

  const isAnyNewsSectionActive =
    isAllActive ||
    currentPath.startsWith('/news') ||
    currentPath.startsWith('/prizes') ||
    currentPath.startsWith('/interviews') ||
    currentPath.startsWith('/life-style');

  const activeCategory = categories.find((cat) => currentPath === cat.path);
  const currentSectionLabel = activeCategory
    ? t(activeCategory.name)
    : isAllActive
      ? t('Բոլորը')
      : t('Նորություններ');

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  const handleSelectLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('i18nextLng', langCode);
    document.documentElement.lang = langCode;
    setIsLangOpen(false);
  };

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      <div className="w-full min-w-0">
        {/* Վերևի հատված՝ Header */}
        <div className="w-full max-w-full overflow-x-clip">
          <Header />
        </div>

        {/* Գլոբուսի լեզվի ընտրության բացվող ցուցակ */}
        <div
          ref={langMenuRef}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)]"
        >
          {isLangOpen && (
            <div
              role="menu"
              aria-label={t('Լեզու')}
              className="mb-2 w-40 sm:w-44 max-w-full bg-white rounded-2xl shadow-2xl border border-purple-100 py-1.5 overflow-hidden"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isSelected = currentLang === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectLanguage(option.code)}
                    className={`w-full text-left px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm transition-colors flex items-center justify-between cursor-pointer bg-transparent border-none ${
                      isSelected
                        ? 'bg-purple-700 text-white font-bold'
                        : 'text-gray-800 hover:bg-purple-50 hover:text-purple-800 font-medium'
                    }`}
                  >
                    <span className="truncate">{option.label}</span>
                    <span className="text-[10px] sm:text-xs uppercase opacity-80 ml-2 shrink-0">
                      {option.code}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsLangOpen((prev) => !prev)}
            aria-label={t('Լեզու')}
            aria-expanded={isLangOpen}
            className="flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-purple-700 hover:bg-purple-800 active:scale-95 text-white shadow-lg shadow-purple-900/20 transition-all cursor-pointer border-none"
          >
            <Globe className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wide">
              {currentLang}
            </span>
          </button>
        </div>

        {/* Հիմնական բովանդակություն */}
        <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
          {/* 1. Breadcrumbs և ընթացիկ էջի ցուցիչ */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
            >
              <Link
                to="/"
                aria-label={t('Գլխավոր')}
                className="hover:text-purple-700 transition-colors flex items-center shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </Link>
              <span className="text-gray-300 shrink-0">›</span>
              <Link
                to="/news"
                className={`transition-colors shrink-0 ${
                  isAnyNewsSectionActive && !activeCategory
                    ? 'text-purple-700 font-bold'
                    : 'text-gray-600 hover:text-purple-700'
                }`}
              >
                {t('Նորություններ')}
              </Link>
              {activeCategory && (
                <>
                  <span className="text-gray-300 shrink-0">›</span>
                  <span className="text-purple-700 font-bold break-words">
                    {t(activeCategory.name)}
                  </span>
                </>
              )}
            </nav>

            <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-semibold max-w-full">
              <span className="w-2 h-2 rounded-full bg-purple-700 inline-block shrink-0"></span>
              <span className="shrink-0">{t('Ակտիվ էջ')}:</span>
              <span className="font-bold truncate">{currentSectionLabel}</span>
            </div>
          </div>

          {/* 2. Մեծ Վերնագիր */}
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-1.5 sm:w-2 h-8 sm:h-11 rounded-full shrink-0 ${
                isAnyNewsSectionActive ? 'bg-purple-700' : 'bg-gray-300'
              }`}
            ></span>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight break-words min-w-0">
              {t('Նորություններ')}
            </h1>
          </div>

          {/* 3. Զտման կոճակներ */}
          <div className="w-full flex flex-wrap items-center gap-2 sm:gap-3 pt-1 min-w-0">
            {categories.map((cat) => {
              const isActive = currentPath === cat.path;
              return (
                <Link
                  key={cat.name}
                  to={cat.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-semibold transition-all cursor-pointer shadow-xs max-w-full break-words leading-tight ${
                    isActive
                      ? 'bg-purple-700 text-white shadow-md shadow-purple-200 ring-2 ring-purple-300'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200/60'
                  }`}
                >
                  {t(cat.name)}
                </Link>
              );
            })}

            {/* «Բոլորը >» կոճակը */}
            <Link
              to="/news"
              aria-current={isAllActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-6 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-bold transition-all cursor-pointer shadow-xs shrink-0 leading-tight ${
                isAllActive
                  ? 'bg-purple-700 text-white shadow-md shadow-purple-200 ring-2 ring-purple-300'
                  : 'bg-purple-100 hover:bg-purple-200 text-purple-900'
              }`}
            >
              <span>{t('Բոլորը')}</span>
              <span className="text-xs sm:text-base leading-none">›</span>
            </Link>
          </div>

          {/* 4. Առաջին նորության բլոկ (Դիլիջան) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pt-2 sm:pt-4 min-w-0">
            <div className="lg:col-span-6 space-y-3.5 sm:space-y-6 min-w-0">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-lime-400 inline-block rounded-sm shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide uppercase break-words">
                  {t('Կենսակերպ')}
                </span>
              </div>
              <h2 className="text-xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Դիլիջա՛ն, մենք գալիս ենք')}
              </h2>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t(
                  'Սեպտեմբերի 18-ին Evocabank-ը նշում է իր նոր «Դիլիջան» մասնաճյուղի բացումը մեծ բացօթյա համերգով՝ DJ Jokey-ի և Ռեհինկարնացիայի մասնակցությամբ։'
                )}
              </p>
              <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1 sm:pt-2">
                11.09.2026
              </div>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17891134831451/780x585.png"
                  alt={t('Դիլիջա՛ն, մենք գալիս ենք')}
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>
          </div>

          {/* 5. Երկրորդ բլոկ՝ AMX Awards և 4 փոքր քարտերը */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-6 sm:pt-12 items-start min-w-0">
            {/* Մեծ ձախ քարտը */}
            <Link
              to="/news/amx-awards"
              className="lg:col-span-7 space-y-4 sm:space-y-6 group cursor-pointer block min-w-0"
            >
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-md bg-gray-100">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17815943976247/616x462.png"
                  alt={t('Evocabank-ը՝ AMX AWARDS 2026-ի մրցանակակիր')}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>

              <div className="space-y-3 sm:space-y-4 min-w-0">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-yellow-400 inline-block rounded-sm shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs sm:text-sm tracking-wide uppercase">
                    {t('Մրցանակներ')}
                  </span>
                </div>
                <h3 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-gray-950 tracking-tight group-hover:text-purple-700 transition-colors break-words">
                  {t('Evocabank-ը՝ AMX AWARDS 2026-ի մրցանակակիր')}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed break-words">
                  {t(
                    'Evocabank-ը AMX AWARDS 2026-ի ընթացքում արժանացել է «Դեպոզիտարիայի ավտոմատացված համակարգերի կիրառման լավագույն գործընկեր» մրցանակին:'
                  )}
                </p>
                <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1">
                  16.06.2026
                </div>
              </div>
            </Link>

            {/* Աջի 4 փոքր քարտերը */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 min-w-0">
              <Link
                to="/prizes/new-award-best-sme-bank-by-digital-banker-2026"
                className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
              >
                <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17784860353078/450x295.png"
                    alt={t('Մրցանակներ')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-yellow-400 rounded-xs shrink-0"></span>
                    <span className="text-purple-900 font-bold text-xs uppercase">
                      {t('Մրցանակներ')}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                    {t('Evocabank. Լավագույն ՓՄՁ բանկը Հայաստանում՝ երկրորդ...')}
                  </h4>
                  <div className="text-xs text-gray-400 font-medium">08.05.2026</div>
                </div>
              </Link>

              <Link
                to="/news/allpage2/now-in-evocatouch"
                className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
              >
                <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17722002491716/450x295.png"
                    alt={t('Պրոդուկտներ')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-purple-600 rounded-xs shrink-0"></span>
                    <span className="text-purple-900 font-bold text-xs uppercase">
                      {t('Պրոդուկտներ')}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                    {t('Քո Crypto հաշիվն արդեն EvocaTOUCH-ում')}
                  </h4>
                  <div className="text-xs text-gray-400 font-medium">27.02.2026</div>
                </div>
              </Link>

              <Link
                to="/interviews/interview-of-karen-yeghiazaryan-with-los-angeles-times-magazine"
                className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
              >
                <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17720089281517/450x295.png"
                    alt={t('Հարցազրույցներ')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-purple-600 rounded-xs shrink-0"></span>
                    <span className="text-purple-900 font-bold text-xs uppercase">
                      {t('Հարցազրույցներ')}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                    {t('Կարեն Եղիազարյանի հարցազրույցը Los Angeles Times...')}
                  </h4>
                  <div className="text-xs text-gray-400 font-medium">25.02.2026</div>
                </div>
              </Link>

              <Link
                to="/news/allpage2/ajapnyak-is-now-open"
                className="flex flex-col space-y-2.5 sm:space-y-3 bg-white group cursor-pointer min-w-0"
              >
                <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17683825017248/450x295.jpg"
                    alt={t('Բանկային')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-purple-600 rounded-xs shrink-0"></span>
                    <span className="text-purple-900 font-bold text-xs uppercase">
                      {t('Բանկային')}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors text-sm sm:text-base leading-snug break-words">
                    {t('Evocabank-ի «Աջափնյակ» մասնաճյուղն արդեն բաց է')}
                  </h4>
                  <div className="text-xs text-gray-400 font-medium">12.01.2026</div>
                </div>
              </Link>
            </div>
          </div>

          {/* 6. Երրորդ բլոկ՝ «Կարևոր» */}
          <div className="pt-8 sm:pt-16 min-w-0">
            <div className="w-full bg-purple-50/60 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 space-y-6 sm:space-y-8 min-w-0">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight break-words">
                {t('Կարևոր')}
              </h2>

              <Link
                to="/news/block-transactions"
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center group cursor-pointer block min-w-0"
              >
                <div className="lg:col-span-6 min-w-0">
                  <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900">
                    <img
                      src="https://www.evoca.am/images-cache/news/1/17852444643548/780x585.png"
                      alt={t('Գործարքների արգելափակում 1 կոճակով')}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3.5 sm:space-y-6 min-w-0">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-purple-700 inline-block rounded-sm shrink-0"></span>
                    <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide uppercase">
                      {t('Բանկային')}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-2xl lg:text-4xl font-extrabold text-gray-950 tracking-tight leading-tight group-hover:text-purple-700 transition-colors break-words">
                    {t('Գործարքների արգելափակում 1 կոճակով')}
                  </h3>

                  <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                    {t(
                      'Հուլիսի 1-ից EvocaTOUCH հավելվածում ու EvocaONLINE համակարգում հասանելի կլինի նոր՝ «Գործարքների արգելափակում» ֆունկցիոնալը։'
                    )}
                  </p>

                  <div className="text-gray-400 font-medium text-xs sm:text-sm pt-1 sm:pt-2">
                    01.06.2026
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* 7. Չորրորդ բլոկ՝ 3 հատանի նորությունների շարք */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-6 sm:pt-12 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/life-style/memorandum-of-cooperation-street-arts-by-evoca"
              className="flex flex-col space-y-3 sm:space-y-4 bg-white group cursor-pointer min-w-0"
            >
              <div className="w-full aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-100 shadow-xs">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17812556342544/438x328.png"
                  alt={t('Կենսակերպ')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="space-y-1.5 sm:space-y-2 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-lime-400 rounded-xs shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs uppercase">
                    {t('Կենսակերպ')}
                  </span>
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-snug break-words">
                  {t('Evocabank-ը նոր գույներ է տալիս մեր քաղաքին')}
                </h3>
                <div className="text-xs text-gray-400 font-medium">12.06.2026</div>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/news/allpage2/coordinator-at-evocabank"
              className="flex flex-col space-y-3 sm:space-y-4 bg-white group cursor-pointer min-w-0"
            >
              <div className="w-full aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-100 shadow-xs">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17757342882486/438x328.png"
                  alt={t('Բանկային')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="space-y-1.5 sm:space-y-2 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-purple-600 rounded-xs shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs uppercase">
                    {t('Բանկային')}
                  </span>
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-snug break-words">
                  {t('ESG կառավարման համակարգը Evocabank-ում')}
                </h3>
                <div className="text-xs text-gray-400 font-medium">31.03.2026</div>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/news/allpage2/amcham-armenia"
              className="flex flex-col space-y-3 sm:space-y-4 bg-white group cursor-pointer min-w-0"
            >
              <div className="w-full aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-100 shadow-xs">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17707319421286/438x328.png"
                  alt={t('Բանկային')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="space-y-1.5 sm:space-y-2 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-purple-600 rounded-xs shrink-0"></span>
                  <span className="text-purple-900 font-bold text-xs uppercase">
                    {t('Բանկային')}
                  </span>
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-snug break-words">
                  {t('Evocabank-ը միացել է AmCham Armenia-ին')}
                </h3>
                <div className="text-xs text-gray-400 font-medium">10.02.2026</div>
              </div>
            </Link>
          </div>
        </main>
      </div>

      {/* Ներքևի հատված՝ Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}