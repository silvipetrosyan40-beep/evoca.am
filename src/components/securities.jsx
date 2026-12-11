import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, Phone, Mail, MapPin } from 'lucide-react';

export default function InvestmentServicesPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const accordionItems = [
    {
      title: t('Ներդրումային ծառայությունների մատուցման կանոններ'),
      content: (
        <div className="space-y-4 sm:space-y-6 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <div>
            <a
              href="#brokerage-rules"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-2 break-normal"
            >
              {t('Արժեթղթերի շուկայում Բրոքերային ծառայությունների մատուցման կանոններ')}
            </a>
            <p className="break-normal">
              {t(
                'Այս կանոնները սահմանում են մեր հաճախորդների կողմից մեզ ներկայացված արժեթղթերով գործարքների կնքման պատվերների ընդունման/հաղորդման, հաճախորդների հետ կապի իրականացման, հաճախորդների հաշվին արժեթղթերով գործարքների կատարման կարգն ու պայմանները, ինչպես նաև տրամադրում գործառնությունների իրականացման հետ կապված հնարավոր ռիսկերի վերաբերյալ ընդհանրական տեղեկություններ: Կանոնները մշակված են Հայաստանի քաղաքացիական օրենսգրքին, «Արժեթղթերի շուկայի մասին» ՀՀ օրենքին, ՀՀ Կենտրոնական բանկի նորմատիվ և այլ իրավական ակտերին համապատասխան:'
              )}
            </p>
          </div>

          <div>
            <a
              href="#custody-rules"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-2 break-normal"
            >
              {t('Արժեթղթերի Պահառության գործունեության կանոններ')}
            </a>
            <p className="break-normal">
              {t(
                'Այս կանոնները սահմանում են արժեթղթերի հաշիվների հետ կատարվող գործառնությունների ցանկը, ծառայությունների մատուցման/կատարման կարգն ու պայմանները, պահառության հետ կապված հարաբերությունները, ինչպես նաև պահառուի աշխատանքների կանոնները: Կանոնները մշակված են Հայաստանի քաղաքացիական օրենսգրքին, «Արժեթղթերի շուկայի մասին» ՀՀ օրենքին և պահառության գործունեությունը կանոնակարգող իրավական այլ ակտերին (այդ թվում՝ Հայաստանի կենտրոնական դեպոզիտարիայի կանոնների պահանջներին) համապատասխան:'
              )}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: t('Ծառայությունների մատուցման սակագներ'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <div>
            <a
              href="#local-tariffs"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-1 break-normal"
            >
              {t('Տեղական և Ռուսական շուկաներում ծառայությունների մատուցման սակագներ')}
            </a>
          </div>

          <div>
            <a
              href="#international-tariffs"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-1 break-normal"
            >
              {t('Միջազգային շուկաներում ծառայությունների մատուցման սակագներ')}
            </a>
          </div>
        </div>
      ),
    },
    {
      title: t('Լրացուցիչ տեղեկատվություն'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <div>
            <a
              href="#orders-procedure"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-1 break-normal"
            >
              {t('«Արժեթղթերով գործարքներ կնքելու նպատակով պատվերների ընդունման և կատարման» ընթացակարգ')}
            </a>
          </div>

          <div>
            <a
              href="#conflict-of-interest"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-1 break-normal"
            >
              {t('«Շահերի բախման սահմանափակման» ընթացակարգ')}
            </a>
          </div>

          <div>
            <a
              href="#stock-exchanges"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-1 break-normal"
            >
              {t('Ֆոնդային բորսաներ')}
            </a>
          </div>

          <div>
            <a
              href="#risk-notifications"
              className="text-purple-700 underline font-semibold text-sm sm:text-base block mb-1 break-normal"
            >
              {t('Տեղեկացումներ հնարավոր ռիսկերի վերաբերյալ')}
            </a>
          </div>
        </div>
      ),
    },
  ];

  const newsItems = [
    {
      path: '/news/fincomm-2026',
      image: 'https://www.evoca.am/images-cache/news/1/17915391966329/439x320.png',
      category: t('Կենսակերպ'),
      title: t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր'),
      date: '08.10.2026',
    },
    {
      path: null,
      image: 'https://www.evoca.am/images-cache/news/1/17912685600228/439x320.png',
      category: t('Կենսակերպ'),
      title: t('Evocabank-ը TRF 2026-ի ֆինանսական գործընկեր'),
      date: '06.10.2026',
    },
    {
      path: null,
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
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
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
              {t('Ներդրումային ծառայություններ')}
            </span>
          </div>

          <div className="space-y-5 sm:space-y-6 min-w-0">
            {/* 1. ՀԵՐՈ ԲԼՈԿ (ՆԿԱՐ ԵՎ ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ) */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
              <div className="w-full flex-1 min-w-0">
               
                <h1 className="w-full text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-6 leading-tight break-normal">
                  {t('Ներդրումային ծառայություններ')}
                </h1>
                <p className="w-full text-gray-600 text-sm sm:text-lg leading-relaxed break-normal">
                  {t(
                    'Evocabank-ն առաջարկում է ներդրումային ծառայություններ և տալիս եկամտի նոր աղբյուրների հնարավորություն՝ ձեր պահանջներին և ցանկություններին համապատասխան:'
                  )}
                </p>
              </div>
              <div className="w-full lg:w-[480px] h-48 sm:h-72 lg:h-80 rounded-xl sm:rounded-2xl overflow-hidden shrink-0 flex items-center justify-center bg-purple-50">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16781890566687/780x585.jpg"
                  alt={t('Ներդրումային ծառայություններ')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 2. ԸՆԴՀԱՆՈՒՐ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ ԵՎ ԿՈՆՏԱԿՏՆԵՐ */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 space-y-4 sm:space-y-6 text-gray-800 min-w-0">
              <p className="text-xs sm:text-base leading-relaxed break-normal">
                {t(
                  'Բանկն իր հաճախորդներին ներդրումային ծառայություններ է մատուցում ինչպես տեղական, այնպես էլ՝ միջազգային շուկաներում: Բանկի կողմից առաջարկվող ծառայությունները հասանելի են իրավաբանական և ֆիզիկական անձ հանդիսացող հաճախորդներին:'
                )}
              </p>

              <div className="pt-4 border-t border-gray-100 space-y-2.5 sm:space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-purple-900 break-normal">
                  {t('Ինչպե՞ս դառնալ հաճախորդ.')}
                </h3>
                <p className="text-xs sm:text-base leading-relaxed text-gray-600 break-normal">
                  {t(
                    'Ներդրումային ծառայություններից օգտվելու համար անհրաժեշտ է Բանկում ունենալ ընթացիկ բանկային հաշիվ, որի բացման համար պահանջվող փաստաթղթերին կարող եք ծանոթանալ '
                  )}
                  <a
                    href="#account-docs"
                    className="text-purple-700 underline font-semibold"
                  >
                    {t('այստեղ')}
                  </a>
                  {t(':')}
                </p>
                <p className="text-xs sm:text-base leading-relaxed text-gray-600 break-normal">
                  {t(
                    'Բրոքերային հաշվի բացման համար անհրաժեշտ է այցելել Բանկի գլխամասային գրասենյակ:'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6 border-t border-gray-100 min-w-0">
                <div className="w-full min-w-0 bg-gray-50 p-4 sm:p-6 rounded-2xl border border-purple-100 space-y-2.5 sm:space-y-3">
                  <div className="flex items-center gap-2 text-purple-900 font-bold text-base sm:text-lg">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700 shrink-0" />
                    <span>{t('Հասցե')}</span>
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm break-normal">
                    {t('Երևան, Հանրապետության 44/2')}
                  </p>
                </div>

                <div className="w-full min-w-0 bg-gray-50 p-4 sm:p-6 rounded-2xl border border-purple-100 space-y-2.5 sm:space-y-3">
                  <div className="flex items-center gap-2 text-purple-900 font-bold text-base sm:text-lg">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700 shrink-0" />
                    <span>{t('Հետադարձ կապ')}</span>
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm break-normal">
                    <strong>{t('Հեռ.՝')}</strong> 374 33 777 453, 374 33 603 055
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-1 rounded-md">
                      WhatsApp
                    </span>
                    <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-1 rounded-md">
                      Telegram
                    </span>
                    <span className="text-xs bg-purple-100 text-purple-700 font-semibold px-2 py-1 rounded-md">
                      Viber
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs sm:text-sm text-gray-600 flex flex-wrap items-center gap-2 break-all sm:break-normal">
                  <Mail className="w-4 h-4 text-purple-700 shrink-0" />
                  <span>{t('Էլ. հասցե՝ ')}</span>
                  <a
                    href="mailto:Investsecurities@evoca.am"
                    className="text-purple-700 underline font-semibold"
                  >
                    Investsecurities@evoca.am
                  </a>
                </p>
              </div>

              {/* ՈՒՇԱԴՐՈՒԹՅՈՒՆ ԲԼՈԿ */}
              <div className="mt-4 sm:mt-6 p-4 sm:p-6 bg-purple-50 rounded-2xl border border-purple-200 space-y-2 break-normal">
                <h4 className="font-extrabold text-purple-900 text-xs sm:text-sm tracking-wide uppercase">
                  {t('ՈՒՇԱԴՐՈՒԹՅՈՒՆ')}
                </h4>
                <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                  {t(
                    'Ֆինանսական շուկաներում գործարքների իրականացման հետ կապված ՌԻՍԿԸ ԿՐՈՒՄ Է ՀԱՃԱԽՈՐԴԸ: Բանկը ՉԻ ՓՈԽՀԱՏՈՒՑԵԼՈՒ հաճախորդի վնասները, եթե դրանք չեն պատճառվել Բանկի կողմից անբարեխիղճ վարքագծի արդյունքում:'
                  )}
                </p>
              </div>
            </div>

            {/* 3. ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (ԱԿՈՐԴԵՈՆՆԵՐ) */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 min-w-0">
              <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {accordionItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-xl sm:rounded-2xl border border-purple-100 shadow-sm overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(idx)}
                      className="w-full px-4 sm:px-6 py-3.5 sm:py-4 text-left font-semibold text-sm sm:text-base text-gray-800 flex items-center justify-between gap-3 bg-transparent cursor-pointer hover:bg-purple-50/50 transition-colors"
                    >
                      <span className="min-w-0 break-normal">{item.title}</span>
                      <span className="text-purple-700 shrink-0">
                        {openAccordion === idx ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </span>
                    </button>
                    {openAccordion === idx && (
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100 pt-3 sm:pt-4 break-normal">
                        {item.content}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 4. ՎԵՐՋԻՆ ՆՈՐՈՒԹՅՈՒՆՆԵՐԸ */}
            <div className="w-full py-4 sm:py-6 space-y-6 sm:space-y-8 min-w-0">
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
                    onClick={() => news.path && navigate(news.path)}
                    className={`w-full min-w-0 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group ${
                      news.path ? 'cursor-pointer' : 'cursor-default'
                    }`}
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
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}