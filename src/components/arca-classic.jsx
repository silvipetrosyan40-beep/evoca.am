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
      <div className="bg-gray-100 text-gray-900 py-8 sm:py-12 px-3.5 sm:px-6 lg:px-8 relative overflow-x-clip w-full max-w-full min-w-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
          <div className="max-w-2xl mb-2 md:mb-0 text-center md:text-left min-w-0">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 sm:mb-4 text-gray-900 break-words">
              {t('Arca Classic')}
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed break-words">
              {t('Evocabank-ի հետ ցանկացած գնում և վճարում ապահով է և հուսալի։')}
            </p>
          </div>
          <div className="w-56 sm:w-72 md:w-80 shrink-0 md:rotate-6 md:hover:rotate-0 transition-transform duration-300">
            <img
              src="https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png"
              alt={t('Mastercard World Digital Card')}
              className="w-full h-auto drop-shadow-2xl rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Հետադարձ կապ, ընթացիկ էջի ցուցիչ և հղումներ (Breadcrumbs) */}
      <div className="max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 pt-5 sm:pt-6 flex flex-col gap-3 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-white hover:bg-gray-100 text-gray-800 px-3.5 sm:px-4 py-2 rounded-full transition-colors shadow-sm border border-gray-200 cursor-pointer shrink-0"
          >
            <span>←</span>
            <span>{t('Վերադառնալ')}</span>
          </button>

         
        </div>

        <div className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center gap-1.5 sm:gap-2 break-words min-w-0">
          <span>🏠</span>
          <span>›</span>
          <span>{t('Անհատ')}</span>
          <span>›</span>
          <span>{t('Քարտեր')}</span>
          <span>›</span>
          <span>{t('Քարտեր')}</span>
          <span>›</span>
          <span>{t('Mastercard')}</span>
          <span>›</span>
          <span className="text-purple-700 font-medium">{t('Mastercard World Digital')}</span>
        </div>
      </div>

      {/* Հիմնական բովանդակություն և ներդիրներ (Tabs) */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0 overflow-x-clip">
        {/* Ներդիրների կոճակներ */}
        <div className="flex border-b border-gray-200 mb-6 sm:mb-8 gap-5 sm:space-x-8 sm:gap-0 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent ${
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
            className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent ${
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
          <div className="space-y-8 sm:space-y-12 min-w-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 min-w-0">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-base leading-relaxed break-words min-w-0">
                <p>
                  <strong>{t('ArCa Classic')}</strong>{' '}
                  {t(
                    'քարտը «Արմենիան Քարդ» վճարային համակարգի կողմից թողարկվող լոկալ վճարային քարտ է, որը հնարավոր է օգտագործել միայն ՀՀ տարածքում:'
                  )}
                </p>
                <p>
                  <span className="text-purple-600 font-medium">{t('ArCa Classic')} </span>
                  {t(
                    'վճարային քարտով դու կկարողանաս վճարումներ կատարել ՀՀ տարածքում գործող առևտրի և սպասարկման կետերում, դրամական միջոցներ կանխիկացնել ATM-ից, օնլայն գնումներ և վճարումներ կատարել ArCa տարբերանշանը կրող ինտերնետային կայքերում'
                  )}{' '}
                  <span className="text-purple-600 font-medium">{t('EvocaTOUCH')} </span>
                  {t(
                    'հավելվածի միջոցով իրականացնել կոմունալ վճարումներ, փոխանցումներ և մի շարք այլ վճարումներ։'
                  )}
                </p>
                <p>
                  {t('Պատվիրիր')}{' '}
                  <span className="text-purple-600 font-medium">{t('ArCa Classic')} </span>
                  {t('քարտը')}{' '}
                  <span className="text-purple-600 font-medium">{t('EvocaTOUCH')} </span>
                  {t('հավելվածի միջոցով, և մենք անվճար կառաքենք այն ՀՀ ողջ տարածքում։')}
                </p>
              </div>

              {/* Սակագներ / Ցուցիչներ */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 h-fit min-w-0">
                <div className="flex justify-center gap-2 mb-5 sm:mb-6 bg-purple-900 p-2 rounded-xl">
                  {['AMD', 'USD', 'EUR'].map((curr) => {
                    const symbols = { AMD: '֏', USD: '$', EUR: '€' };
                    return (
                      <button
                        type="button"
                        key={curr}
                        onClick={() => setActiveCurrency(curr)}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-bold flex items-center justify-center transition-all cursor-pointer text-sm sm:text-base ${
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

                <div className="space-y-3 sm:space-y-4 break-words">
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-lg sm:text-2xl font-bold text-purple-700 shrink-0">0.5%</span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">
                      {t('Քարտերով կանխիկի տրամադրում Բանկի ATM-ով')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">0.2%</span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">
                      {t('Քարտերով կանխիկի տրամադրում Բանկի ATM-ով')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">1%</span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">
                      {t('Քարտերով կանխիկի տրամադրում «ԱրՔա» համակարգի այլ բանկերի ATM-ով և POS-ով')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">
                      {t('1500 ֏')}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">
                      {t('Տարեկան սպասարկում')}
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
            <h2 className="text-lg sm:text-xl font-bold text-purple-900 mb-4 sm:mb-6 break-words">
              {t('ArCa Classic վճարային քարտեր')}
            </h2>

            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse text-xs sm:text-base min-w-[680px]">
                <thead>
                  <tr className="border-b border-gray-200 text-purple-900 bg-purple-50/50">
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold break-words">
                      {t('Մատուցվող ծառայություն')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('ArCa AMD')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('ArCa USD')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('ArCa EUR')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('ArCa RUB')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի տրամադրում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի սպասարկում / ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900" colSpan={4}>
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Տարեկան:')}</span>
                        <span className="font-semibold">{t('1,500 ֏')}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('Ամսական:')}</span>
                        <span className="font-semibold">{t('190 ֏')}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կից քարտի տրամադրում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կից քարտի տարեկան սպասարկում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">
                      {t('1,500 ֏')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">
                      {t('1,500 ֏')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">
                      {t('1,500 ֏')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">
                      {t('1,500 ֏')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան %')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center font-semibold text-gray-900">
                      0%
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center font-semibold text-gray-900">
                      0%
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center font-semibold text-gray-900">
                      0%
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center font-semibold text-gray-900">
                      0%
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Քարտերով կանխիկի տրամադրում Բանկի բանկոմատներով, Բանկի դրամարկղերով կամ POS-տերմինալի միջոցով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-xs text-gray-900 space-y-1 break-words">
                      <div>
                        • {t('Ամսական մինչև 300,000 ՀՀ դրամ (ներառյալ)՝')}{' '}
                        <strong>{t('Անվճար')}</strong>
                      </div>
                      <div>
                        • {t('300,000 ՀՀ դրամը գերազանցող մասի նկատմամբ՝')} <strong>0.2%</strong>
                      </div>
                      <div>
                        • {t('POS տերմինալով՝')} <strong>0.2%</strong>
                      </div>
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-xs text-gray-900 break-words">
                      {t('Բանկի դրամարկղերում քարտի կամ առանց քարտի կիրառության - 0.5% min 500 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-xs text-gray-900 break-words">
                      {t('Բանկի դրամարկղերում քարտի կամ առանց քարտի կիրառության - 0.5% min 500 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-xs text-gray-900 break-words">
                      {t('Բանկի դրամարկղերում քարտի կամ առանց քարտի կիրառության - 0.5% min 500 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտերով կանխիկի տրամադրում այլ բանկերի ATM-ով և POS-ով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի մուտքագրում Էվոկաբանկի և ԱրՔա համակարգի անդամ այլ բանկերի Cash-In բանկոմատներում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.6%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.6%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.6%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.6%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Բանկի և այլ բանկերի POS-ով անկանխիկ գործարքների իրականացում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության կասեցում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության ապակասեցում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում կորստի կամ վնասվելու դեպքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,500 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,500 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,500 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,500 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('PIN գաղտնաբառի վերաթողարկում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի ամսական քաղվածքի տրամադրում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար')}{' '}
                      <sup>[1]</sup>
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի տրամադրման առավելագույն սահմանաչափ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկացման գործարքների օրական առավելագույն քանակ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">10</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">10</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">10</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">10</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Բանկոմատի միջոցով կանխիկացման մեկ գործարքի առավելագույն գումարային սահմանաչափ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words" colSpan={4}>
                      {t('Նվազագույնը 300,000 ՀՀ դրամ (կախված է ԱԳՄ-ից)')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Կանխիկացման սահմանաչափի փոփոխություն')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900" colSpan={4}>
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Մինչև 5 մլն ՀՀ դրամի դեպքում՝')}</span>
                        <span className="font-semibold">{t('2,900 ՀՀ դրամ')}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('5 մլն ՀՀ դրամ և ավելի դեպքում՝')}</span>
                        <span className="font-semibold">{t('4,900 ՀՀ դրամ')}</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտից քարտ փոխանցումներ Բանկոմատների միջոցով (Բանկի վճարային քարտերին)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900" colSpan={4}>
                      0.3%
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտից քարտ փոխանցումներ Բանկոմատների միջոցով («ԱրՔա» և H2H բանկերի քարտերին)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900" colSpan={4}>
                      0.5%
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline-ով Բանկի ներսում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words" colSpan={4}>
                      <div>
                        {t('Նույն արժույթով քարտին՝')} <strong>0%</strong>
                      </div>
                      <div>
                        {t('Տարբեր արժույթով քարտին՝')} <strong>0.3%</strong>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900" colSpan={4}>
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>
                          {t('Մինչև 5,000 ՀՀ դրամ գործարքներ')} <sup>[2]</sup>՝
                        </span>
                        <span className="font-semibold">{t('20 ՀՀ դրամ')}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('5,000 ՀՀ դրամը գերազանցող գործարքներ՝')}</span>
                        <span className="font-semibold">0</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Գերածախսի գծով տույժեր')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 font-semibold break-words" colSpan={4}>
                      {t('20% տարեկան')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Ներքևի նշումներ (Footnotes) */}
            <div className="mt-6 text-xs sm:text-sm text-gray-500 space-y-2 pt-4 border-t border-gray-100 break-words">
              <p>{t('[1] Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ:')}</p>
              <p>
                {t('[2] Սակագինը գործում է նաև գործարքի մերժման դեպքում ուղարկված SMS հաղորդագրության համար՝ անկախ գործարքի գումարի չափից:')}
              </p>
            </div>
          </div>
        )}

        {/* Բաններ նկար՝ վրան գրված տեքստով (Տեղադրված է սլայդերի վերևում) */}
        <div className="mt-10 sm:mt-16 mb-8 sm:mb-12 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg min-h-[210px] sm:min-h-[280px] flex items-center">
          <img
            src="https://www.evoca.am/images-cache/cards/1/16131316712977/1920x527.jpg"
            alt={t('Evoca Banner')}
            className="w-full h-full min-h-[210px] sm:min-h-[280px] object-cover max-h-[400px] brightness-90"
          />
          <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-16 py-4 bg-gradient-to-r from-black/70 via-black/45 to-transparent text-white min-w-0">
            <h2 className="text-xl sm:text-4xl font-extrabold tracking-tight mb-2 sm:mb-3 break-words">
              {t('Mastercard World Digital')}
            </h2>
            <p className="text-xs sm:text-lg max-w-xl text-gray-200 leading-relaxed break-words">
              {t('Բացահայտիր թվային քարտերի բոլոր առավելությունները Evocabank-ի հետ։ Արագ, անվտանգ և հարմարավետ վճարումներ ամեն օր:')}
            </p>
          </div>
        </div>

        {/* Այլ քարտեր (Սլայդեր) */}
        <div className="mt-6 sm:mt-8 min-w-0">
          <div className="relative min-w-0">
            <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">
                {t('Այլ քարտեր')}
              </h2>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  ref={prevRef}
                  aria-label={t('Previous')}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
                >
                  ❮
                </button>
                <button
                  type="button"
                  ref={nextRef}
                  aria-label={t('Next')}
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