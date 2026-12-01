import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown, MapPin, HelpCircle, Search, Menu } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const [showPassword, setShowPassword] = useState(false);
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

  return (
    <div className="w-full max-w-full overflow-x-hidden min-h-screen bg-gray-50 flex flex-col justify-between font-sans">
      {/* ԱՄԵՆԱՎԵՐԻՆ ՀԵԴԵՐ՝ ԼԵԶՈՒՆԵՐԻ ԳԼՈԲՈՒՍՈՎ */}
      <header className="w-full bg-white shadow-sm relative z-50">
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
                className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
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
      </header>

      {/* ԿԵՆՏՐՈՆԱԿԱՆ ՄՈՒՏՔԻ ՖՈՐՄԱ */}
      <div className="flex-1 flex flex-col justify-center py-8 sm:py-12 px-3 sm:px-6 lg:px-8 min-w-0">
        <div className="w-full max-w-md mx-auto min-w-0">
          {/* ԸՆԹԱՑԻԿ ԷՋԻ ՑՈՒՑԻՉ */}
          <div className="mb-3 sm:mb-4 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold bg-purple-50 text-purple-700 border border-purple-200">
              <span className="w-2 h-2 rounded-full bg-purple-700"></span>
              <span>{t('Մուտք համակարգ')}</span>
            </span>
          </div>

          <div className="bg-white py-7 px-5 sm:py-10 sm:px-10 shadow-sm rounded-2xl sm:rounded-3xl border border-gray-100 space-y-6 sm:space-y-8 min-w-0">
            {/* Վերնագիր */}
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight break-words">
              {t('Մուտք համակարգ')}
            </h2>

            {/* Մուտքի ֆորմա */}
            <form className="space-y-4 sm:space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* Մուտքանուն */}
              <div>
                <input
                  type="text"
                  placeholder={t('Մուտքանուն')}
                  className="w-full min-w-0 border border-gray-200 rounded-xl p-3 sm:p-3.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-purple-600 transition-colors text-xs sm:text-sm"
                />
              </div>

              {/* Գաղտնաբառ */}
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('Գաղտնաբառ')}
                  className="w-full min-w-0 border border-gray-200 rounded-xl p-3 sm:p-3.5 pr-11 sm:pr-12 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-purple-600 transition-colors text-xs sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={t('Ցույց տալ կամ թաքցնել գաղտնաբառը')}
                  className="absolute right-3.5 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none bg-transparent border-none cursor-pointer"
                >
                  {/* Աչքի իկոն (Password hide/show) */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    />
                  </svg>
                </button>
              </div>

              {/* Մուտք կոճակ */}
              <button
                type="submit"
                className="w-full bg-purple-700 hover:bg-purple-800 text-white font-bold py-3 sm:py-3.5 px-4 rounded-xl shadow-md transition-all duration-200 border-none cursor-pointer text-sm sm:text-base"
              >
                {t('Մուտք')}
              </button>

              {/* Մոռացել եք */}
              <div className="text-center pt-1 sm:pt-2">
                <a
                  href="#forgot"
                  className="text-xs sm:text-sm font-medium text-gray-700 hover:text-purple-700 transition-colors no-underline break-words"
                >
                  {t('Մոռաց՞ել եք մուտքանունը կամ գաղտնաբառը')}
                </a>
              </div>
            </form>
          </div>

          {/* Մուտք QR կոդով */}
          <div className="mt-4 sm:mt-6 bg-white py-4 px-5 sm:py-6 sm:px-10 shadow-sm rounded-2xl sm:rounded-3xl border border-gray-100 text-center min-w-0">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2.5 sm:gap-3 bg-transparent hover:bg-purple-50/50 border border-transparent hover:border-purple-100 rounded-xl py-2.5 sm:py-3 transition-all cursor-pointer"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-purple-700 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                ></path>
              </svg>
              <span className="font-semibold text-purple-900 text-sm sm:text-base break-words">
                {t('Մուտք QR կոդով')}
              </span>
            </button>
          </div>

          {/* Կայքի հին տարբերակ */}
          <div className="mt-6 sm:mt-8 text-center">
            <a
              href="#old-version"
              className="text-xs sm:text-sm font-semibold text-gray-800 hover:text-purple-700 transition-colors no-underline break-words"
            >
              {t('Կայքի հին տարբերակ')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}