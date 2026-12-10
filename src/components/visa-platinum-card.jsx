import React, { useState, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';
import Header from './header';
import Footer from './footer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export default function MastercardWorldDigital() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const [activeTab, setActiveTab] = useState('about');
  const [activeCurrency, setActiveCurrency] = useState('AMD');

  const handleNavigation = (path) => {
    navigate(path);
  };

  const cards = [
    { id: 1, title: 'Arca Union Pay Co-badge', img: 'https://www.evoca.am/images-cache/cards/1/17881574661708/415x261.png', path: '/cards/arca-union-pay' },
    { id: 2, title: 'Evoca Gift Card', img: 'https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png', path: '/cards/gift-card' },
    { id: 3, title: 'Visa Infinite', img: 'https://www.evoca.am/images-cache/cards/1/1772717001933/415x261.png', path: '/cards/visa-infinite' },
    { id: 4, title: 'Mastercard World Digital', img: 'https://www.evoca.am/images-cache/cards/1/17639683196125/415x261.png', path: '/cards/mastercard-world-digital' },
    { id: 5, title: 'Evoca Digital Card', img: 'https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg', path: '/travel-card' },
    { id: 6, title: 'Visa Classic', img: 'https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png', path: '/cards/visa-classic' },
    { id: 7, title: 'Mastercard Standard', img: 'https://www.evoca.am/images-cache/cards/1/17149866652788/415x261.png', path: '/cards/mastercard-standard' },
    { id: 8, title: 'Visa Gold', img: 'https://www.evoca.am/images-cache/cards/1/17149865646885/415x261.png', path: '/cards/visa-gold' },
    { id: 9, title: 'Mastercard Gold', img: 'https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png', path: '/cards/mastercard-gold' },
    { id: 10, title: 'MyLer Gift Card', img: 'https://www.evoca.am/images-cache/cards/1/17655348192361/415x261.png', path: '/cards/myler-gift-card' },
    { id: 11, title: '4U.am Gift card', img: 'https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png', path: '/cards/4u-gift' },
    { id: 12, title: 'ArCa Classic', img: 'https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png', path: '/cards/arca-classic' },
    { id: 13, title: 'Wilco Visa Infinite', img: 'https://www.evoca.am/images-cache/cards/1/17815131185095/415x261.png', path: '/cards/wilco-visa-infinite' },
    { id: 14, title: 'Evoca Visa Platinum', img: 'https://www.evoca.am/images-cache/cards/1/17798007931247/415x261.png', path: '/cards/visa-platinum-card' },
    { id: 15, title: 'Visa Digital', img: 'https://www.evoca.am/images-cache/cards/1/17485025148319/415x261.png', path: '/cards/visa-digital-card' },
    { id: 16, title: 'Rio Gift Card', img: 'https://www.evoca.am/images-cache/cards/1/17404717289057/415x261.png', path: '/cards/rio-gift-card-tariffs' },
    { id: 17, title: 'Dalma Gift Card', img: 'https://www.evoca.am/images-cache/cards/1/17404717113297/415x261.png', path: '/cards/dalma-gift-card' },
    { id: 18, title: 'UnionPay Gold', img: 'https://www.evoca.am/images-cache/cards/1/17262129422977/415x261.png', path: '/cards/unionpay-gold' },
    { id: 19, title: 'UnionPay Business Platinum', img: 'https://www.evoca.am/images-cache/cards/1/17249401821904/415x261.png', path: '/cards/unionpay-platinum' },
    { id: 20, title: 'Visa Business', img: 'https://www.evoca.am/images-cache/cards/1/17149865475676/415x261.png', path: '/cards/visa-business-card' },
  ];

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-gray-50 flex flex-col font-sans">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Header />
      </div>

      {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
      <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
          <nav className="flex items-center gap-4 sm:gap-8 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => handleNavigation('/cards')}
              className="text-white border-b-2 border-white py-3 bg-transparent cursor-pointer border-t-0 border-x-0 whitespace-nowrap shrink-0"
            >
              {t('Քարտեր')}
            </button>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/cards-provision-and-service')}
              className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-3"
            >
              {t('Քարտերի տրամադրում և սպասարկում')}
            </button>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/pension-cards')}
              className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-3"
            >
              {t('Սոցիալական ապահովության վճարային քարտեր')}
            </button>
          </nav>
        </div>
      </div>

      {/* Վերնագրի հատվածը */}
      <div className="bg-gray-100 text-gray-900 py-8 sm:py-12 px-3.5 sm:px-6 lg:px-8 relative overflow-x-clip w-full max-w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
          <div className="max-w-2xl mb-2 md:mb-0 text-center md:text-left min-w-0">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 sm:mb-4 text-gray-900 break-words">
              {t('Evoca Visa Platinum')}
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed break-words">
              {t('Պրեմիում առավելություններ պրեմիում քարտով։')}
            </p>
          </div>
          <div className="w-56 sm:w-72 md:w-80 md:transform md:rotate-6 hover:rotate-0 transition-transform duration-300 shrink-0">
            <img
              src="https://www.evoca.am/images-cache/cards/1/17798007931247/415x261.png"
              alt={t('Mastercard World Digital Card')}
              className="w-full h-auto drop-shadow-2xl rounded-2xl object-contain"
            />
          </div>
        </div>
      </div>

      {/* Ընթացիկ էջի ցուցիչ, Հետադարձ կապ և հղումներ */}
      <div className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-6 min-w-0">
        <div className="mb-3 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t('Mastercard World Digital')}</span>
            <span className="text-purple-600 truncate">{location.pathname}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-xs sm:text-sm bg-white hover:bg-gray-100 text-gray-800 px-3.5 py-2 rounded-full transition-colors shadow-sm border border-gray-200 cursor-pointer shrink-0"
          >
            ← {t('Վերադառնալ')}
          </button>

          <div className="text-xs sm:text-sm text-gray-500 flex items-center gap-1.5 sm:gap-2 overflow-x-auto whitespace-nowrap pb-1 scrollbar-none max-w-full">
            <span>🏠</span>
            <span>›</span>
            <span>{t('Անհատ')}</span>
            <span>›</span>
            <span>{t('Քարտեր')}</span>
            <span>›</span>
            <span className="hidden sm:inline">{t('Քարտեր')}</span>
            <span className="hidden sm:inline">›</span>
            <span>{t('Mastercard')}</span>
            <span>›</span>
            <span className="text-purple-700 font-medium">{t('Mastercard World Digital')}</span>
          </div>
        </div>
      </div>

      {/* Հիմնական բովանդակություն և ներդիրներ */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 overflow-x-clip min-w-0">
        {/* Ներդիրների կոճակներ */}
        <div className="flex border-b border-gray-200 mb-6 sm:mb-8 gap-6 sm:gap-8 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent border-t-0 border-x-0 ${
              activeTab === 'about'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Քարտի մասին')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tariffs')}
            className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent border-t-0 border-x-0 ${
              activeTab === 'tariffs'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Սակագներ և դրույթներ')}
          </button>
        </div>

        {/* 1. Քարտի մասին բովանդակություն */}
        {activeTab === 'about' && (
          <div className="space-y-10 sm:space-y-12 min-w-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 min-w-0">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed break-words min-w-0">
                <p className="text-sm sm:text-base md:text-lg">
                  {t('Evocabank-ի')} <strong className="text-[#6400DC] font-semibold">{t('Visa Platinum')}</strong>{' '}
                  {t(
                    'քարտը ոչ միայն վճարման գործիք է, այլև հասանելիություն դեպի մի շարք արտոնություններ՝ սկսած ճամփորդական ապահովագրությունից մինչև օդանավակայանների բիզնես սրահների հասանելիություն և 24/7 աջակցություն:'
                  )}
                </p>

                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 pt-2 sm:pt-4 break-words">
                  {t('Ինչո՞ւ ընտրել Visa Platinum')}
                </h3>

                <ul className="space-y-3 sm:space-y-4 text-xs sm:text-base text-gray-700 font-medium">
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 mt-1.5 sm:mt-0 bg-[#6400DC] rounded-full inline-block shrink-0"></span>
                    <span className="break-words">{t('Պրեմիում արտոնություններ')}</span>
                  </li>
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 mt-1.5 sm:mt-0 bg-[#6400DC] rounded-full inline-block shrink-0"></span>
                    <span className="break-words">{t('Հարմարավետ ճամփորդություններ')}</span>
                  </li>
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 mt-1.5 sm:mt-0 bg-[#6400DC] rounded-full inline-block shrink-0"></span>
                    <span className="break-words">{t('Միջազգային ապահովագրություն')}</span>
                  </li>
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 mt-1.5 sm:mt-0 bg-[#6400DC] rounded-full inline-block shrink-0"></span>
                    <span className="break-words">{t('Առավելություններ Հայաստանում և ամբողջ աշխարհում')}</span>
                  </li>
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 mt-1.5 sm:mt-0 bg-[#6400DC] rounded-full inline-block shrink-0"></span>
                    <span className="break-words">{t('24/7 Concierge աջակցություն')}</span>
                  </li>
                </ul>
              </div>

              {/* Սակագներ / Ցուցիչներ (Աջ կողմում) */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 h-fit min-w-0">
                <div className="flex justify-center gap-2 mb-5 sm:mb-6 bg-purple-900 p-2 rounded-xl">
                  {['AMD', 'USD', 'EUR'].map((curr) => {
                    const symbols = { AMD: '֏', USD: '$', EUR: '€' };
                    return (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => setActiveCurrency(curr)}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-bold flex items-center justify-center transition-all cursor-pointer text-sm ${
                          activeCurrency === curr
                            ? 'bg-white text-purple-900 shadow-md'
                            : 'text-white hover:bg-purple-800'
                        }`}
                      >
                        {symbols[curr]}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100 gap-3 min-w-0">
                    <span className="text-lg sm:text-2xl font-bold text-purple-700 whitespace-nowrap shrink-0">
                      {t('30.000 ֏')}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right break-words">
                      {t('Սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100 gap-3 min-w-0">
                    <span className="text-base sm:text-xl font-bold text-purple-700 whitespace-nowrap shrink-0">
                      {t('6 մուտք')}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right break-words">
                      {t('Օդանավակայանների բիզնես սրահներ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Սակագներ բովանդակություն (Ամբողջական Աղյուսակ) */}
        {activeTab === 'tariffs' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 space-y-6 min-w-0">
            <h2 className="text-base sm:text-xl font-bold text-purple-900 mb-4 sm:mb-6 break-words">
              {t('Visa Platinum վճարային քարտեր')}
            </h2>

            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse text-xs sm:text-base min-w-[300px]">
                <thead>
                  <tr className="border-b border-gray-200 text-purple-900 bg-purple-50/50">
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold break-words">
                      {t('Մատուցվող ծառայություն')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('Սակագին / Պայմաններ')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի տրամադրում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի տարեկան սպասարկում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 font-semibold whitespace-nowrap">
                      {t('30,000 ֏')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        '24.02.2022թ. -ից հետո Բանկի հաճախորդ դարձած օտարերկրյա ոչ ռեզիդենտ քաղաքացիների համար քարտի տարեկան սպասարկում'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('90,000 ֏')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կից քարտի տրամադրում (Visa Platinum կամ Visa Classic)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Կից քարտի տարեկան սպասարկում [1]')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Visa Platinum:')}</span>
                        <span className="font-semibold whitespace-nowrap">{t('15,000 ֏')}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('Visa Classic:')}</span>
                        <span className="font-semibold whitespace-nowrap">0</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի չվլազող մնացորդ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center font-semibold text-gray-900">
                      {t('չի հաշվարկվում')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t(
                        'Քարտերով կանխիկի տրամադրում Բանկի ATM-ով, Բանկի տարածքում քարտային հաշվից և POS տերմինալով'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('ՀՀ դրամ՝')}</span>
                        <span className="font-semibold whitespace-nowrap">0.5%</span>
                      </div>
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('ԱՄՆ դոլար և եվրո՝')}</span>
                        <span className="font-semibold whitespace-nowrap">1%</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('Այլ արտարժույթ՝')}</span>
                        <span className="font-semibold whitespace-nowrap">1%</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        'Քարտերով կանխիկի տրամադրում «ԱրՔա» համակարգի անդամ հանդիսացող ՀՀ բանկերի ATM-ներով և POS-տերմինալներով'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">1%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        'Քարտերով կանխիկի տրամադրում օտարերկրյա բանկերի և «ԱրՔա» համակարգի անդամ չհանդիսացող ՀՀ բանկերի ATM-ներով և POS-տերմինալներով'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('1.5% min 1,500 ֏')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        'Առևտրի կետերում Բանկի և այլ բանկերի POS տերմինալներով անկանխիկ գործարքների իրականացում'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության կասեցում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության ապակասեցում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('1,000 ֏')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում կորստի, վնասելու կամ PIN ծածկագրի կորստի դեպքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('10,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('PIN ծածկագրի գեներացման հայտ Բանկի տարածքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('PIN ծածկագրի սահմանում Evoca Touch հավելվածով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի ամսական քաղվածքի տրամադրում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի քաղվածքի տրամադրում այլ ժամկետի համար')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի մուտքագրում Բանկի տարածքում գտնվող վճարային տերմինալներով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի մուտքագրում «ԱրՔա» համակարգի անդամ հանդիսացող բանկերի ATM-ով (ATM CASH-IN)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">0.8 %</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Գործարքի վերաբերյալ հաղորդագրությունների ստացում Evoca Touch հավելվածով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Մինչև 5,000 ՀՀ դրամ գործարքներ՝')}</span>
                        <span className="font-semibold whitespace-nowrap">{t('20 ՀՀ դրամ')}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('5,000 ՀՀ դրամը գերազանցող գործարքներ՝')}</span>
                        <span className="font-semibold whitespace-nowrap">0</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Գերածախսի գծով տույժեր')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 font-semibold whitespace-nowrap">
                      {t('20 % տարեկան')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտից քարտ փոխանցումներ բանկոմատների միջոցով (Բանկի վճարային քարտին)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">0.3 %</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտից քարտ փոխանցումներ բանկոմատների միջոցով («ԱրՔա» և H2H բանկերի քարտերին)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">0.5 %</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Նույն արժույթով քարտին՝')}</span>
                        <span className="font-semibold whitespace-nowrap">{t('անվճար')}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('Տարբեր արժույթով քարտերին՝')}</span>
                        <span className="font-semibold whitespace-nowrap">0.3%</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        'Քարտից քարտ փոխանցումների EvocaTouch/EvocaOnline համակարգերի միջոցով «ԱրՔա» համակարգի անդամ հանդիսացող այլ բանկերի և H2H կապուղով աշխատող բանկերի վճարային քարտերին (1 գործարքի առավելագույն սահմանաչափ)'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('700,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        'Քարտից քարտ փոխանցումներ EvocaTOUCH/EvocaONLINE համակարգերի միջոցով «ԱրՔա» համակարգի անդամ հանդիսացող այլ բանկերի և H2H կապուղով աշխատող բանկերի վճարային քարտերին՝'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">0.5 %</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Վարկային սահմանաչափի տրամադրման հայտի ուսումնասիրման միջնորդավճար')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Գործող վարկային սահմանաչափի ավելացման հայտի ուսումնասիրման միջնորդավճար')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի տրամադրման առավելագույն սահմանաչափ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('2,500,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկացման գործարքների օրական առավելագույն քանակ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">10</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Բանկոմատի միջոցով կանխիկացման մեկ գործարքի առավելագույն գումարային սահմանաչափ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('500,000 ֏')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t(
                        'Մեկ օրվա ընթացքում կանխիկացման գործարքների կամ սահմանաչափերի քանակի ավելացման միջնորդավճար քարտի գործողության ամբողջ ընթացքում.'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Մինչև 5 մլն ՀՀ դրամ՝')}</span>
                        <span className="font-semibold whitespace-nowrap">{t('2,900 ՀՀ դրամ')}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('5 մլն ՀՀ դրամից ավել՝')}</span>
                        <span className="font-semibold whitespace-nowrap">{t('4,900 ՀՀ դրամ')}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտով կատարված գործարքների բողոքարկման հայտ [2]')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 whitespace-nowrap">
                      {t('5,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Ժամկետը լրացած վճարային քարտի քարտային հաշվի սպասարկման վճար')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                      {t('Ամսական 2,000 ՀՀ դրամ, իսկ միջոցների անբավարարության դեպքում՝ հաշվի մնացորդի չափով:')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Ներքևի նշումներ */}
            <div className="mt-6 text-xs text-gray-500 space-y-2 pt-4 border-t border-gray-100 break-words">
              <p>
                {t(
                  '[1] Օտարերկրյա քաղաքացիների համար գործում է նշված սակագնի եռապատիկը, իսկ Visa Classic քարտի դեպքում տրամադրման պահին գործող սակագնի եռապատիկը: Լրացուցիչ քարտերը կտրամադրվեն նախապես հինգ տարվա միջնորդավճարը վճարելու պայմանով:'
                )}
              </p>
              <p>
                {t(
                  '[2] Գանձվում է միայն այն դեպքում, երբ բողոքարկման գործընթացի արդյունքում պարզվել է, որ գործարքը կատարվել է հաճախորդի կամ հաճախորդի կողմից քարտի օգտագործման կանոնների խախտման հետևանքով:'
                )}
              </p>
            </div>
          </div>
        )}

        {/* Քարտի առավելությունները */}
        <div className="mt-10 sm:mt-12 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
            {t('Քարտի առավելությունները')}
          </h2>

          {/* 1. Ճամփորդական ապահովագրություն */}
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17798007931404/83x111.png"
                alt={t('Ճամփորդական ապահովագրություն')}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
            </div>
            <div className="space-y-2.5 sm:space-y-3 flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                {t('Ճամփորդական ապահովագրություն')}
              </h3>
              <p className="text-gray-600 text-xs sm:text-base break-words">
                {t('Եթե ճամփորդական ծախսերը (ավիատոմս, հյուրանոց և այլն) կատարվել են Visa Platinum քարտով, դու ապահովագրված ես՝')}
              </p>
              <ul className="space-y-1.5 sm:space-y-2 text-gray-700 text-xs sm:text-base list-disc pl-4 sm:list-inside marker:text-purple-600 break-words">
                <li>{t('թռիչքի ուշացման դեպքում,')}</li>
                <li>{t('ուղեբեռի ուշացման կամ կորստի դեպքում,')}</li>
                <li>{t('բաց թողնված թռիչքների անհարմարություններից,')}</li>
                <li>{t('գնված ապրանքների գողությունից կամ վնասից՝ մինչև 90 օր:')}</li>
              </ul>
            </div>
          </div>

          {/* 2. Օդանավակայանների բիզնես սրահներ */}
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17798007931409/83x111.png"
                alt={t('Օդանավակայանների բիզնես սրահներ')}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
            </div>
            <div className="space-y-2.5 sm:space-y-3 flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                {t('Օդանավակայանների բիզնես սրահներ')}
              </h3>
              <p className="text-gray-600 text-xs sm:text-base break-words">
                {t('Քո Visa Platinum քարտով դու ունես՝')}
              </p>
              <ul className="space-y-1.5 sm:space-y-2 text-gray-700 text-xs sm:text-base list-disc pl-4 sm:list-inside marker:text-purple-600 break-words">
                <li>{t('Տարեկան 6 անվճար մուտք աշխարհի 1200+ միջազգային օդանավակայանների սպասասրահներ:')}</li>
              </ul>
              <p className="text-xs sm:text-sm text-gray-500 italic mt-2 break-words">
                {t(
                  '- Առաջարկից օգտվելու համար անհրաժեշտ է վերջին 35 օրվա ընթացքում կատարել նվազագույնը 400 ԱՄՆ դոլարի կամ համարժեք արտարժույթի անկանխիկ գործարքներ: Առաջարկը գործում է տվյալ օրացուցային տարվա համար:'
                )}
              </p>
            </div>
          </div>

          {/* 3. Concierge ծառայություն */}
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17798007931413/83x111.png"
                alt={t('Concierge ծառայություն')}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
            </div>
            <div className="space-y-2.5 sm:space-y-3 flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                {t('Concierge ծառայություն')}
              </h3>
              <p className="text-gray-600 text-xs sm:text-base font-medium break-words">
                {t('24/7 քո անձնական օգնականը՝ աշխարհի ցանկացած կետում:')}
              </p>
              <p className="text-gray-600 text-xs sm:text-base break-words">
                {t('Visa Platinum քարտով կարող ես օգտվել Telegram և Viber հարթակներում Chat-bot concierge ծառայությունից՝')}
              </p>
              <ul className="space-y-1.5 sm:space-y-2 text-gray-700 text-xs sm:text-base list-disc pl-4 sm:list-inside marker:text-purple-600 break-words">
                <li>{t('ավիատոմսերի պատվիրում')}</li>
                <li>{t('հյուրանոցների ամրագրում')}</li>
                <li>{t('ռեստորանների ամրագրում')}</li>
                <li>{t('ամենօրյա գնումների կազմակերպում')}</li>
                <li>{t('24/7 տեղեկատվական աջակցություն')}</li>
              </ul>
            </div>
          </div>

          {/* 4. Էսկլյուզիվ առաջարկներ Հայաստանում և արտերկրում */}
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17798007931417/83x111.png"
                alt={t('Էսկլյուզիվ առաջարկներ')}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
            </div>
            <div className="space-y-3 sm:space-y-4 flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                {t('Էսկլյուզիվ առաջարկներ Հայաստանում և արտերկրում')}
              </h3>
              <p className="text-gray-600 text-xs sm:text-base break-words">
                {t('Visa Platinum քարտով վճարելու դեպքում կունենաս հատուկ առաջարկներ Հայաստանում և աշխարհի տարբեր երկրներում՝')}
              </p>

              <div className="space-y-2.5 sm:space-y-3 min-w-0">
                <ul className="space-y-1.5 sm:space-y-2 text-gray-700 text-xs sm:text-base list-disc pl-4 sm:list-inside marker:text-purple-600 break-words">
                  <li>
                    {t(
                      'Հայաստանում կարող ես օգտվել Evoca Benefits նախագծից և ստանալ բացառիկ բենեֆիթներ՝ զեղչեր, քեշբեքեր և այլ առավելություններ Evoca Partners Club-ի ավելի քան 100 առաջատար գործընկեր կազմակերպություններից:'
                    )}
                  </li>
                </ul>

                <div className="pt-1">
                  <a
                    href="#evoca-benefits"
                    className="inline-block bg-[#6B21A8] hover:bg-purple-800 text-white text-xs sm:text-sm font-semibold py-2.5 px-5 sm:px-6 rounded-xl transition shadow-sm"
                  >
                    {t('EVOCA BENEFITS')}
                  </a>
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3 pt-2 min-w-0">
                <ul className="space-y-1.5 sm:space-y-2 text-gray-700 text-xs sm:text-base list-disc pl-4 sm:list-inside marker:text-purple-600 break-words">
                  <li>
                    {t(
                      'Ամբողջ աշխարհում կարող ես ստանալ հատուկ զեղչեր և առաջարկներ՝ տարբեր առևտրային կետերից գնումներ կատարելիս և հյուրանոցների համարներ ամրագրելիս:'
                    )}
                  </li>
                </ul>

                <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1">
                  <a
                    href="#visa-offers"
                    className="inline-block bg-[#6B21A8] hover:bg-purple-800 text-white text-xs sm:text-sm font-semibold py-2 px-4 sm:py-2.5 sm:px-5 rounded-xl transition shadow-sm"
                  >
                    {t('VISA OFFERS')}
                  </a>
                  <a
                    href="#visa-luxury-hotels"
                    className="inline-block bg-[#6B21A8] hover:bg-purple-800 text-white text-xs sm:text-sm font-semibold py-2 px-4 sm:py-2.5 sm:px-5 rounded-xl transition shadow-sm"
                  >
                    {t('VISA LUXURY HOTELS')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Այլ քարտեր (Սլայդեր) */}
        <div className="mt-8 sm:mt-10 w-full max-w-full overflow-x-clip min-w-0">
          <div className="relative min-w-0">
            <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">
                {t('Այլ քարտեր')}
              </h2>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  ref={prevRef}
                  aria-label={t('Նախորդ')}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
                >
                  ❮
                </button>
                <button
                  type="button"
                  ref={nextRef}
                  aria-label={t('Հաջորդ')}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
                >
                  ❯
                </button>
              </div>
            </div>

            <Swiper
              modules={[Navigation]}
              spaceBetween={14}
              slidesPerView={1}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 24 },
                1024: { slidesPerView: 4, spaceBetween: 24 },
              }}
              className="pb-4 w-full"
            >
              {cards.map((card) => (
                <SwiperSlide key={card.id} className="h-auto">
                  <Link
                    to={card.path}
                    className="bg-white rounded-2xl p-3.5 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer h-full min-w-0"
                  >
                    <div className="w-full h-32 sm:h-44 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden rounded-xl bg-gray-50 p-2">
                      <img
                        src={card.img}
                        alt={card.title}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xs sm:text-base break-words w-full">
                      {card.title}
                    </h3>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </main>

      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}