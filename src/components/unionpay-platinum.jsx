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

export default function UnionPayBusinessPlatinum() {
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

  const currencySymbols = { AMD: 'Դ', USD: '$', EUR: '€' };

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
      <div className="bg-gray-100 text-gray-900 py-8 sm:py-12 px-3.5 sm:px-6 lg:px-8 relative overflow-hidden w-full max-w-full min-w-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
          <div className="max-w-2xl text-center md:text-left min-w-0">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 sm:mb-4 text-gray-900 break-words">
              {t('UnionPay Business Platinum')}
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed break-words">
              {t('Այս պրեմիում դասի քարտը կդառնա Ձեր գործընկերը հաջողության ճանապարհին:')}
            </p>
          </div>
          <div className="w-48 sm:w-72 md:w-80 transform md:rotate-6 hover:rotate-0 transition-transform duration-300 shrink-0">
            <img
              src="https://www.evoca.am/images-cache/cards/1/17249401821904/415x261.png"
              alt={t('UnionPay Business Platinum Card')}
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
            className="inline-flex items-center gap-2 text-xs sm:text-sm bg-white hover:bg-gray-100 text-gray-800 px-3.5 py-2 rounded-full transition-colors shadow-sm border border-gray-200 cursor-pointer shrink-0"
          >
            ← {t('Վերադառնալ')}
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
          <span>{t('UnionPay')}</span>
          <span>›</span>
          <span className="text-purple-700 font-medium">{t('UnionPay Business Platinum')}</span>
        </div>
      </div>

      {/* Հիմնական բովանդակություն և ներդիրներ (Tabs) */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 overflow-x-clip min-w-0">
        {/* Ներդիրների կոճակներ */}
        <div className="flex border-b border-gray-200 mb-6 sm:mb-8 gap-5 sm:gap-8 overflow-x-auto scrollbar-none">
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
              <div className="lg:col-span-2 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base break-words min-w-0">
                <p>
                  {t(
                    'Բիզնեսների համար կարևոր է ունենալ ժամանակակից լուծումով ֆինանսական գործիք, որի միջոցով Ձեր բոլոր վճարումները կլինեն ակնթարթորեն՝ միաժամանակ ապահովելով դրամական միջոցների անվտանգության ապահովման բարձր մակարդակ:'
                  )}
                </p>
                <p>
                  {t('Այս ամենն իրականացնելու համար Ձեզ միայն պակասում է Evocabank-ի նոր')}{' '}
                  <span className="text-purple-600 font-medium">{t('UnionPay Business Platinum')}</span>{' '}
                  {t('քարտը:')}
                </p>
                <p>
                  {t('Իրավաբանական անձ և անհատ ձեռնարկատեր հաճախորդներն իրենց')}{' '}
                  <span className="text-purple-600 font-medium">{t('EvocaTOUCH')}</span>{' '}
                  {t(
                    'հավելվածով կարող են 24/7 հասանելիությամբ կառավարել կազմակերպության դրամական միջոցները՝ առանց Բանկ այցելելու անհրաժեշտության: Քարտերով հնարավոր է կատարել անհպում վճարումներ աշխարհի ցանկացած կետում:'
                  )}
                </p>
                <p className="italic text-gray-600">
                  {t('Բացահայտիր քո քարտի բենեֆիթները՝ բացառիկ զեղչեր և առաջարկներ աշխարհի տարբեր կետերում: Մանրամասներին ծանոթացիր')}{' '}
                  <a href="#benefits" className="text-purple-600 underline font-medium">
                    {t('այստեղ')}
                  </a>
                  {t(':')}
                </p>
              </div>

              {/* Սակագներ / Ցուցիչներ */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 min-w-0">
                <div className="flex justify-center gap-2 mb-5 sm:mb-6 bg-purple-900 p-2 rounded-xl">
                  {['AMD', 'USD', 'EUR'].map((curr) => (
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
                      {currencySymbols[curr]}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 sm:space-y-4 break-words">
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-lg sm:text-2xl font-bold text-purple-700 shrink-0">0.5%</span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">{t('Կանխիկացում')}</span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">
                      {t('5 տարի')}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">{t('Քարտի ժամկետ')}</span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">
                      15000 {currencySymbols[activeCurrency]}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">
                      {t('Տարեկան սպասարկման վճար')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">
                      {t('Ամենուր')}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">{t('Կիրառություն')}</span>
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
              {t('Union Pay International վճարային համակարգի թողարկման և սպասարկման սակագներ')}
            </h2>

            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse text-xs sm:text-base min-w-[620px]">
                <thead>
                  <tr className="border-b border-gray-200 text-purple-900 bg-purple-50/50">
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold break-words">
                      {t('Մատուցվող ծառայություններ')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('UPI GOLD')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('UPI BUSINESS PLATINUM')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի արժույթ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('ՀՀ դրամ, ԱՄՆ դոլար, Եվրո')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('ՀՀ դրամ, ԱՄՆ դոլար, Եվրո')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության ժամկետ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('5 տարի')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('5 տարի')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի տրամադրում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի տարեկան սպասարկում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('15,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('15,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        '24.02.2022թ.-ից հետո Բանկի հաճախորդ դարձած օտարերկրյա ոչ ռեզիդենտ քաղաքացիների համար'
                      )}
                      <br />
                      {t(
                        'UPI Business Platinum քարտի դեպքում` օտարերկրյա քաղաքացիություն ունեցող Հայաստանում գրանցված անհատ ձեռնարկատերի և իրավաբանական անձանց քարտի տարեկան սպասարկում:'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('30,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('30,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կից քարտի տրամադրում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կից քարտի տարեկան սպասարկում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('7,500 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('7,500 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի չնվազող մնացորդ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('Չի կիրառվում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('Չի կիրառվում')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան %')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Քարտերով կանխիկի տրամադրում Բանկի ATM-ով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 space-y-1 text-xs break-words">
                      <div>
                        • {t('ՀՀ դրամ` Ամսական մինչև 2,000,000 ՀՀ դրամ (ներառյալ)՝')}{' '}
                        <strong>{t('Անվճար')}</strong>
                      </div>
                      <div>
                        • {t('ՀՀ դրամ` 2,000,000 ՀՀ դրամը գերազանցող մասի նկատմամբ՝')} <strong>0.2%</strong>
                      </div>
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">
                      <strong>0.5%</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտերով կանխիկի տրամադրում Բանկի POS-տերմինալներով և քարտային հաշվից')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտերով կանխիկի տրամադրում «ԱրՔա» համակարգի անդամ հանդիսացող ՀՀ բանկերի ATM-ներով և POS-տերմինալներով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">1%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտերով կանխիկի տրամադրում օտարերկրյա բանկերի ATM-ներով և POS-տերմինալներով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1.5% min 2,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1.5% min 2,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի տրամադրման առավելագույն սահմանաչափ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('2,000,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('1,000,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկացման գործարքների օրական առավելագույն քանակ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('10 հատ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('10 հատ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Բանկոմատի միջոցով կանխիկացման մեկ գործարքի առավելագույն գումարային սահմանաչափ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words" colSpan={2}>
                      {t('Նվազագույնը 300,000 ՀՀ դրամ (կախված է ԱԳՄ-ից)')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Առևտրի կետերում Բանկի և այլ բանկերի POS տերմինալներով անկանխիկ գործարքների իրականացում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության կասեցում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության ապակասեցում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)')}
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
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում կորստի, վնասվելու կամ PIN ծածկագրի կորստի դեպքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('7,500 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('7,500 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('PIN ծածկագրի գեներացման հայտ')}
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
                      {t('Կանխիկի մուտքագրում «ԱրՔա» համակարգի անդամ հանդիսացող բանկերի ATM-ով (ATM CASH-In)')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.70%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.70%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top break-words">
                      {t('Գործարքի վերաբերյալ SMS հաղորդագրությունների ստացում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 space-y-1 break-words">
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Մինչև 5,000 ՀՀ դրամ գործարքներ՝')}</span> <strong>{t('20 ՀՀ դրամ')}</strong>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('5,000 ՀՀ դրամը գերազանցող գործարքներ՝')}</span> <strong>0</strong>
                      </div>
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 space-y-1 break-words">
                      <div className="flex justify-between gap-2 border-b border-gray-100 pb-1 mb-1">
                        <span>{t('Մինչև 5,000 ՀՀ դրամ գործարքներ՝')}</span> <strong>{t('20 ՀՀ դրամ')}</strong>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>{t('5,000 ՀՀ դրամը գերազանցող գործարքներ՝')}</span> <strong>0</strong>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words" colSpan={3}>
                      <strong>{t('Քարտից քարտ փոխանցումներ')}</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտից քարտ փոխանցումներ բանկոմատների միջոցով')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 text-xs space-y-1 break-words">
                      <div>
                        • {t('Բանկի հաճախորդների օգտին՝')} <strong>0.3%</strong>
                      </div>
                      <div>
                        •{' '}
                        {t(
                          '«ԱրՔա» համակարգի անդամ հանդիսացող այլ բանկերի և ԱրՔա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին՝'
                        )}{' '}
                        <strong>0.5%</strong>
                      </div>
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 text-xs space-y-1 break-words">
                      <div>
                        • {t('Բանկի հաճախորդների օգտին՝')} <strong>0.3%</strong>
                      </div>
                      <div>
                        •{' '}
                        {t(
                          '«ԱրՔա» համակարգի անդամ հանդիսացող այլ բանկերի և ԱրՔա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին՝'
                        )}{' '}
                        <strong>0.5%</strong>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 text-xs space-y-1 break-words">
                      <div>
                        • {t('Նույն արժույթով քարտին՝')} <strong>0%</strong>
                      </div>
                      <div>
                        • {t('Տարբեր արժույթով քարտին՝')} <strong>0.3%</strong>
                      </div>
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 text-xs space-y-1 break-words">
                      <div>
                        • {t('Նույն արժույթով քարտին՝')} <strong>0%</strong>
                      </div>
                      <div>
                        • {t('Տարբեր արժույթով քարտին՝')} <strong>0.3%</strong>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t(
                        'Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով ԱրՔա անդամ հանդիսացող Բանկերի և ԱրՔա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին'
                      )}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900" colSpan={2}>
                      <strong>0.5%</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('ՀՀ այլ բանկերի վճարային քարտերին')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.50%</td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900">0.50%</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկացման սահմանաչափի փոփոխություն մինչև 5 մլն ՀՀ դրամի դեպքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('2,900 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('2,900 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկացման սահմանաչափի փոփոխություն 5 մլն ՀՀ դրամ և ավելի դեպքում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('4,900 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('4,900 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտով կատարված գործարքների բողոքարկման հայտ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('5,000 ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('5,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Ժամկետը լրացած վճարային քարտի քարտային հաշվի սպասարկման վճար')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('Ամսական 2,000 ՀՀ դրամ, իսկ միջոցների անբավարարության դեպքում՝ հաշվի մնացորդի չափով:')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('Ամսական 2,000 ՀՀ դրամ, իսկ միջոցների անբավարարության դեպքում՝ հաշվի մնացորդի չափով:')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Այլ քարտեր (Սլայդեր) */}
        <div className="mt-8 sm:mt-12 w-full max-w-full overflow-x-clip min-w-0">
          <div className="relative min-w-0">
            <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">{t('Այլ քարտեր')}</h2>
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