import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home } from 'lucide-react';

export default function RepoReverseRepoPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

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
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
                >
                  {t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/evocalnvest')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('EvocaINVEST')}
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
              {t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
            </span>
          </div>

          {/* Hero Section */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-2 sm:py-6 px-1 sm:px-4 min-w-0">
             
              <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-5 leading-tight break-normal">
                {t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
              </h1>
              <p className="w-full text-gray-700 text-sm sm:text-base leading-relaxed break-normal">
                {t(
                  'Կարճաժամկետ դրամական միջոցներ ներգրավելու և տեղաբաշխելու նպատակով Evocabank-ն իրականացնում է Ռեպո/Հակադարձ Ռեպո գործարքներ։ Ռեպո/Հակադարձ Ռեպո գործարքների շնորհիվ՝ Բանկը կատարում է կարճաժամկետ իրացվելիության կառավարում։'
                )}
              </p>
            </div>
            <div className="w-full h-48 sm:h-72 lg:h-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 flex items-center justify-center min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16783548543339/780x585.jpg"
                alt={t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Main Content Layout with Social Share Sidebar */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 mb-10 sm:mb-16 min-w-0">
            {/* Social Share Icons Sidebar */}
            <div className="lg:col-span-1 flex flex-row lg:flex-col items-center gap-2.5 sm:gap-3">
              <a
                href="#facebook"
                className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors font-bold text-sm no-underline shrink-0"
              >
                f
              </a>
              <a
                href="#linkedin"
                className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors font-bold text-sm no-underline shrink-0"
              >
                in
              </a>
              <a
                href="#share"
                className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors font-bold text-sm no-underline shrink-0"
              >
                ✉
              </a>
            </div>

            {/* Description and Document Links */}
            <div className="lg:col-span-11 w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm border border-gray-100 space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-base leading-relaxed break-normal">
              <p>
                {t(
                  'Բանկը Ռեպո/Հակադարձ Ռեպո գործարքներ է կնքում բացառապես Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից գրանցված և լիցենզավորված, մասնագիտացված ընկերությունների հետ (Բանկեր, Ներդրումային ընկերություններ, Ներդրումային ֆոնդեր, Վարկային կազմակերպություններ, Ապահովագրական ընկերություններ):'
                )}
              </p>
              <p>
                {t(
                  'Գործարքները կնքվում են ՀՀ պետական գանձապետական և ԿԲ-ի կողմից թողարկված պարտատոմսերով, ինչպես նաև ՀՀ առևտրային բանկերի, վարկային կազմակերպությունների կողմից թողարկված և Հայաստանի Ֆոնդային Բորսայում ցուցակված այլ կորպորատիվ պարտատոմսերով:'
                )}
              </p>
              <p>
                {t(
                  'Գործարքի հիմնական պայմանները որոշվում են երկկողմ բանակցությունների արդյունքում:'
                )}
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}