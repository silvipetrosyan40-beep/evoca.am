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
    { id: 5, title: 'Evoca Digital Card', img: 'https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg', path: '/card' },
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

  const currencySymbols = { AMD: '֏', USD: '$', EUR: '€' };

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
              {t('Mastercard World Digital')}
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed break-words">
              {t('Mastercard World Digital քարտն արդեն հասանելի է EvocaTOUCH հավելվածում:')}{' '}
              {t('Պատվիրիր թվային քարտը հիմա և այն հասանելի կլինի քո հավելվածում հաշված րոպեների ընթացքում:')}
            </p>
          </div>
          <div className="w-48 sm:w-72 md:w-80 transform md:rotate-6 hover:rotate-0 transition-transform duration-300 shrink-0">
            <img
              src="https://www.evoca.am/images-cache/cards/1/17639683196125/415x261.png"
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
          <span>{t('Mastercard')}</span>
          <span>›</span>
          <span className="text-purple-700 font-medium">{t('Mastercard World Digital')}</span>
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
            {t('Mastercard World քարտի սակագներ')}
          </button>
        </div>

        {/* 1. Քարտի մասին բովանդակություն */}
        {activeTab === 'about' && (
          <div className="space-y-10 sm:space-y-12 min-w-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 min-w-0">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base break-words min-w-0">
                <p>
                  <strong>{t('Mastercard World Digital')}</strong>{' '}
                  {t(
                    'քարտը քեզ հետ կլինի ցանկացած վայրում, ցանկացած ժամի, իսկ օնլայն տիրույթում քո բոլոր վճարումները և գնումները կլինեն անհամեմատ արագ, հարմար և ապահով:'
                  )}
                </p>
                <p>
                  {t('Թվային քարտի միջոցով կարողես իրականացնել քարտային բոլոր տեսակի գործարքներ՝ միայն այն տարբերությամբ, որ քարտը քեզ մոտ կլինի ոչ թե ֆիզիկապես, այլ քո')}{' '}
                  <span className="text-purple-600 font-medium">{t('EvocaTOUCH')}</span>{' '}
                  {t('հավելվածում:')}
                </p>
                <p>
                  {t('Թվային քարտը կարողես կից նաև Apple Pay-ին և Google Pay-ին:')}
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
                    <span className="text-lg sm:text-2xl font-bold text-purple-700 shrink-0">2%</span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">
                      {t('Կանխիկացում բանկի բանկոմատներից')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">2.5%</span>
                    <span className="text-xs sm:text-sm text-gray-600 text-right">
                      {t('Կանխիկացում ԱրՔա համակարգի անդամ հանդիսացող ՀՀ բանկերի բանկոմատներից և POS տերմինալների միջոցով')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">
                      1000 {currencySymbols[activeCurrency]}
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
              {t('Mastercard World Digital քարտեր')}
            </h2>

            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse text-xs sm:text-base min-w-[560px]">
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտի տեսակ')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-purple-700 font-semibold break-words">
                      {t('Mastercard World Digital')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտի արժույթ')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 break-words">
                      {t('ՀՀ դրամ, ԱՄՆ դոլար, Եվրո')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Mastercard World Digital քարտի սպասարկման վճար')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 leading-relaxed break-words">
                      {t(
                        'Տարեկան 1000 (գործող ակցիայի շրջանակներում մինչև 01.02.2027թ. Mastercard World Digital քարտերը տրամադրվում են առանց սպասարկման վճարի՝ գործողության ողջ ժամանակահատվածի համար)'
                      )}
                      <br />
                      <br />
                      {t(
                        '24.02.2022թ.-ից հետո Բանկի հաճախորդ դարձած օտարերկրյա ոչ ռեզիդենտ քաղաքացիների համար՝ միանվագ 50,000 ՀՀ դրամ'
                      )}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի չվազող մնացորդ')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 break-words">
                      {t('Չի սահմանվում')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք')} <sup>[1]</sup>
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('PIN ծածկագրի թողարկում, վերաթողարկում')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 break-words">
                      {t('2,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 align-top break-words">
                      {t('Կանխիկացում')} <sup>[2]</sup>
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 space-y-3 text-gray-900 break-words">
                      <div className="flex justify-between gap-3 border-b border-gray-50 pb-2">
                        <span>
                          {t('Բանկի սպասարկման կետերում՝ անմիջապես քարտային հաշվից (առանց POS տերմինալի կիրառման)')}
                        </span>
                        <span className="font-semibold text-right pl-2 shrink-0 max-w-[45%]">
                          {t('Համաձայն ընթացիկ հաշվի կանխիկացման սակագնի')}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-gray-50 pb-2">
                        <span>{t('Բանկի բանկոմատներից, Բանկի POS տերմինալների միջոցով')}</span>
                        <span className="font-semibold text-right pl-2 shrink-0">
                          {t('ՀՀ դրամ՝ 2%')}
                          <br />
                          {t('ԱՄՆ դոլար՝ 2%')}
                          <br />
                          {t('Եվրո՝ 2%')}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-gray-50 pb-2">
                        <span>
                          {t('ԱրՔա համակարգի անդամ հանդիսացող ՀՀ բանկերի բանկոմատներից և POS տերմինալների միջոցով')}
                        </span>
                        <span className="font-semibold text-right pl-2 shrink-0">2.5%</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span>{t('Այլ բանկերի բանկոմատներից և POS-տերմինալների միջոցով')}</span>
                        <span className="font-semibold text-right pl-2 shrink-0">
                          {t('2.5%, min 1,500 ՀՀ դրամ')}
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 align-top break-words">
                      {t('Կանխիկացման օրական առավելագույն սահմանաչափեր')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 space-y-2 text-gray-900 break-words">
                      <div>
                        <strong>{t('Գումարային:')}</strong> {t('1,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ')}
                      </div>
                      <div>
                        <strong>{t('Քանակային:')}</strong> {t('10 հատ')}
                      </div>
                      <div>
                        <strong>{t('Բանկոմատի միջոցով կանխիկացման մեկ գործարքի առավելագույն գումարային սահմանաչափ:')}</strong>{' '}
                        {t('Նվազագույնը 300,000 ՀՀ դրամ (կախված է ԱԳՄ-ից)')}
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի մուտքագրում Բանկի վճարային տերմինալներով')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի մուտքագրում Բանկի վճարային տերմինալներով կանխիկի մուտքագրման մեկ գործարքի առավելագույն սահմանաչափ')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold break-words">
                      {t('100,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկի մուտքագրում Բանկի և ԱրՔա անդամ այլ բանկերի բանկոմատներով (ATM CASH-IN)')} <sup>[2]</sup>
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0.6%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի համալրում անկանխիկ փոխանցմամբ')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Ապրանքների և ծառայությունների դիմաց անկանխիկ վճարման միջնորդավճար')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 align-top break-words">
                      {t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 space-y-1 text-gray-900 break-words">
                      <div>
                        {t('Նույն արժույթով քարտին՝')} <strong>0%</strong>
                      </div>
                      <div>
                        {t('Տարբեր արժույթով քարտին՝')} <strong>0.3%</strong>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t(
                        'Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով ԱրՔա անդամ հանդիսացող և ԱրՔա համակարգի հետ H2H կապով աշխատող բանկերի վճարային քարտերին'
                      )}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0.5%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության կասեցում')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության ապակասեցում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold break-words">
                      {t('500 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում այլ պատճառներով')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold break-words">
                      {t('2,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի ամսական քաղվածքի տրամադրում')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար')} <sup>[3]</sup>
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold">0</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 align-top break-words">
                      {t('Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 space-y-1 text-gray-900 break-words">
                      <div>
                        {t('Մինչև 5,000 ՀՀ դրամ գործարքներ')} <sup>[4]</sup>՝ <strong>{t('20 ՀՀ դրամ')}</strong>
                      </div>
                      <div>
                        {t('5,000 ՀՀ դրամը գերազանցող գործարքներ՝')} <strong>0</strong>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Քարտով կատարված գործարքների բողոքարկման հայտ')} <sup>[5]</sup>
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold break-words">
                      {t('5,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Գերածախսի գծով տույժեր')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold break-words">
                      {t('20% տարեկան')}
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 pr-3 sm:py-3.5 sm:pr-4 font-medium text-gray-700 break-words">
                      {t('Վարկային սահմանաչափի հնարավորություն')}
                    </td>
                    <td className="py-3 pl-3 sm:py-3.5 sm:pl-4 text-gray-900 font-semibold break-words">
                      {t('Առկա է՝ համաձայն Վարկավորման պայմանների և սակագների')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Ներքևի նշումներ (Footnotes) */}
            <div className="mt-6 text-xs sm:text-sm text-gray-500 space-y-2 pt-4 border-t border-gray-100 break-words">
              <p>{t('[1] Տոկոսագումարները տրամադրվում են եռամսյակային:')}</p>
              <p>
                {t(
                  '[2] Digital քարտից կանխիկացումը կամ կանխիկի մուտքագրումը Բանկի և ԱրՔա անդամ այլ բանկերի բանկոմատներով (ATM CASH-IN) հնարավոր է միայն PIN ծածկագրի առկայության դեպքում:'
                )}
              </p>
              <p>
                {t(
                  '[3] Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ: Նվազագույն մնացորդ, որի վրա իրականացվում է %-ների հաշվեգրում:'
                )}
              </p>
              <p>
                {t(
                  '[4] Սակագինը գործում է նաև գործարքի մերժման դեպքում ուղարկված SMS հաղորդագրության համար՝ անկախ գործարքի գումարի չափից:'
                )}
              </p>
              <p>
                {t(
                  '[5] Գանձվում է միայն այն դեպքում, երբ բողոքարկման գործընթացի արդյունքում պարզվել է, որ գործարքը կատարվել է հաճախորդի կամ հաճախորդի կողմից քարտի օգտագործման կանոնների խախտման հետևանքով:'
                )}
              </p>
            </div>
          </div>
        )}

        {/* Այլ քարտեր (Սլայդեր) */}
        <div className="mt-10 sm:mt-16 w-full max-w-full overflow-x-clip min-w-0">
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