import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home } from 'lucide-react';

export default function RepoServicesPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const newsItems = [
    {
      path: '/life-style/evocabank_as_the_partner_of_fincomm_2026',
      image: 'https://www.evoca.am/images-cache/news/1/17915391966329/439x320.png',
      category: t('Կենսակերպ'),
      title: t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր'),
      date: '08.10.2026',
    },
    {
      path: '/life-style/evocabank-as-the-financial-partner-of-trf-2026',
      image: 'https://www.evoca.am/images-cache/news/1/17912685600228/439x320.png',
      category: t('Կենսակերպ'),
      title: t('Evocabank-ը TRF 2026-ի ֆինանսական գործընկեր'),
      date: '06.10.2026',
    },
    {
      path: '/life-style/evocabank-as-the-general-partner-of-armenia-uk-business-forum',
      image: 'https://www.evoca.am/images-cache/news/1/17913736819959/439x320.jpg',
      category: t('Կենսակերպ'),
      title: t('Evocabank-ը Armenia-UK Business Forum-ի գլխավոր գործընկեր'),
      date: '06.10.2026',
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
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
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
              {t('ՀԿԴ ծառայություններ')}
            </span>
          </div>

          {/* Hero Section */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-2 sm:py-6 px-1 sm:px-4 min-w-0">
              
              <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-5 leading-tight break-normal">
                {t('Հայաստանի կենտրոնական դեպոզիտարիայի (ՀԿԴ)')}
              </h1>
              <p className="w-full text-gray-700 text-sm sm:text-base leading-relaxed break-normal">
                {t(
                  'Evocabank-ը հանդիսանում է ՀՀ Կենտրոնական Դեպոզիտարիայի Հաշվի Օպերատոր՝ միջնորդավորելով ՀՀ Կենտրոնական Դեպոզիտարիայի կողմից մատուցվող ռեեստրավարման և արժեթղթերի պահառության հետ կապված բոլոր ծառայությունները:'
                )}
              </p>
            </div>
            <div className="w-full h-48 sm:h-72 lg:h-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 flex items-center justify-center min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16783548543339/780x585.jpg"
                alt={t('Հայաստանի կենտրոնական դեպոզիտարիա')}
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
                  'ՀՀ Կենտրոնական Դեպոզիտարիան հաճախորդների սպասարկումը իրականացնում է բացառապես Հաշվի Օպերատորների միջնորդությամբ:'
                )}
              </p>
              <p>
                {t(
                  'Հաշվի Օպերատորը ՀՀ Կենտրոնական Դեպոզիտարիայի հետ կնքած պայմանագրի հիման վրա միջնորդավորում է ՀՀ Կենտրոնական Դեպոզիտարիայի կողմից մատուցվող ծառայությունները:'
                )}
              </p>
              <p>
                {t(
                  'Evocabank-ը, որպես ՀՀ Կենտրոնական Դեպոզիտարիայի Հաշվի Օպերատոր և կարգավորվող շուկայի հաշվարկային համակարգի անդամ (ԿՀՀԿԱ), մատուցում է ռեեստրավարման և պահառության ծառայություններ՝ ապահովելով դրանց մատուցումը ինչպես Բանկի Գլխամասային գրասենյակում, այնպես էլ մասնաճյուղերում:'
                )}
              </p>

              <div className="pt-4 border-t border-gray-100 space-y-3 sm:space-y-4">
                <div>
                  <a
                    href="#tariffs"
                    className="text-purple-700 hover:text-purple-900 underline font-semibold text-xs sm:text-base block break-normal"
                  >
                    {t(
                      'Հայաստանի կենտրոնական դեպոզիտարիայի կողմից մատուցվող ծառայությունների միջնորդավորման գործունեության սակագները'
                    )}
                  </a>
                </div>
                <div>
                  <a
                    href="#rules"
                    className="text-purple-700 hover:text-purple-900 underline font-semibold text-xs sm:text-base block break-normal"
                  >
                    {t(
                      'Հայաստանի կենտրոնական դեպոզիտարիայի կողմից մատուցվող ծառայությունների միջնորդավորման գործունեության կանոններ'
                    )}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4. ՎԵՐՋԻՆ ՆՈՐՈՒԹՅՈՒՆՆԵՐԸ */}
          <div className="w-full py-4 sm:py-6 space-y-6 sm:space-y-8 border-t border-gray-200 min-w-0">
            {/* Վերնագիր և "Բոլոր նորությունները" կոճակ */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <h2 className="text-xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                {t('Վերջին նորությունները')}
              </h2>
              <button
                type="button"
                onClick={() => handleNavigation('/all-news')}
                className="inline-flex items-center px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-800 text-xs sm:text-sm font-semibold rounded-full transition-colors group border-none cursor-pointer shrink-0"
              >
                <span>{t('Բոլոր նորությունները')}</span>
                <span className="ml-1 transition-transform group-hover:translate-x-1">
                  ›
                </span>
              </button>
            </div>

            {/* Նորությունների քարտերի ցանց (Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
              {newsItems.map((news, index) => (
                <div
                  key={index}
                  onClick={() => news.path && handleNavigation(news.path)}
                  className="w-full min-w-0 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer"
                >
                  <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3 min-w-0">
                    <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-md w-fit">
                      {news.category}
                    </span>
                    <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-normal">
                      {news.title}
                    </h3>
                    <span className="text-xs text-gray-400 mt-auto pt-2">
                      {news.date}
                    </span>
                  </div>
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