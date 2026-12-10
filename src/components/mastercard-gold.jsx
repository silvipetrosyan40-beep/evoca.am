import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Header from './header';
import Footer from './footer';

export default function MastercardStandard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCurrency, setActiveCurrency] = useState('amd');
  const [activeTab, setActiveTab] = useState('about');
  const handleNavigation = (path) => {
  navigate(path);
};

  const prevRef = useRef(null);
  const nextRef = useRef(null);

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

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-gray-800 flex flex-col justify-between font-sans">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <div className="w-full max-w-full overflow-x-clip min-w-0">
          <Header />
        </div>

     {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
            <nav className="flex items-center gap-4 sm:gap-8 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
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

        {/* 2. Hero բաժին */}
        <div className="relative bg-gradient-to-tr from-[#6400DC]/10 via-white to-white pt-8 sm:pt-10 pb-6 overflow-hidden w-full max-w-full min-w-0">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center min-w-0">
            <div className="space-y-3 sm:space-y-4 text-center lg:text-left min-w-0">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight break-words">
                {t('Mastercard Gold')}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Ընդգծիր կարգավիճակդ քո Mastercard Gold քարտով։')}
              </p>
            </div>

            <div className="flex justify-center lg:justify-end min-w-0">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png"
                alt={t('Mastercard Standard')}
                className="w-full max-w-xs sm:max-w-md h-auto rounded-2xl shadow-xl object-cover"
              />
            </div>
          </div>

          {/* Վերադառնալ, ընթացիկ էջի ցուցիչ և Հացի փշրանքներ */}
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 mt-6 sm:mt-10 pt-4 border-t border-gray-100 flex flex-col gap-3 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm bg-white border border-gray-200 px-3.5 py-2 rounded-full shadow-sm hover:bg-gray-50 text-gray-700 font-medium cursor-pointer transition-all shrink-0"
              >
                <span>←</span>
                <span>{t('Վերադառնալ')}</span>
              </button>

              
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 break-words min-w-0">
              <span className="text-gray-400 text-sm">🏠</span>
              <span>/</span>
              <span>{t('Անհատ')}</span>
              <span>/</span>
              <span>{t('Քարտեր')}</span>
              <span>/</span>
              <span>{t('Քարտեր')}</span>
              <span>/</span>
              <span>{t('Mastercard')}</span>
              <span>/</span>
              <span className="text-gray-800 font-semibold">{t('Mastercard Standard')}</span>
            </div>
          </div>
        </div>

        {/* 3. Ներդիրներ և բովանդակություն */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 overflow-x-clip min-w-0">
          <div className="flex gap-5 sm:gap-8 border-b border-gray-200 mb-6 sm:mb-8 text-xs sm:text-sm font-medium overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`pb-3 relative cursor-pointer transition-colors whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 ${
                activeTab === 'about'
                  ? 'text-gray-900 font-bold border-b-2 border-[#6400DC]'
                  : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent'
              }`}
            >
              {t('Քարտի մասին')}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tariffs')}
              className={`pb-3 relative cursor-pointer transition-colors whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 ${
                activeTab === 'tariffs'
                  ? 'text-gray-900 font-bold border-b-2 border-[#6400DC]'
                  : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent'
              }`}
            >
              {t('Սակագներ և դրույթներ')}
            </button>
          </div>

          {/* Պայմանական ռենդեր՝ կախված ընտրված ներդիրից */}
          {activeTab === 'about' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-12 items-start min-w-0">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base break-words min-w-0">
                <p>
                  <strong className="text-[#6400DC]">{t('Mastercard Gold քարտը')}</strong>
                  {t(', Mastercard միջազգային վճարահաշվարկային համակարգի')}{' '}
                  <strong className="text-[#6400DC]">{t('պրեմիում դասի չիպային քարտ է,')}</strong>{' '}
                  {t('որն ունի դրամական միջոցների անվտանգության ապահովման բարձր մակարդակ և օժտված է ժամանակակից տեխնոլոգիաներով:')}
                </p>

                <p>
                  <strong className="text-[#6400DC]">{t('Mastercard Gold քարտը')}</strong>{' '}
                  {t('ընդգծի քո կարգավիճակը և անմոռանալի կդարձնի քո բոլոր ճանապարհորդությունները: Հաշված րոպեների ընթացքում դու կկարողանաս')}{' '}
                  <strong className="text-[#6400DC]">
                    {t('նախապես գնել քո ավիատոմսը, ամրագրել հյուրանոցային համար կամ վարձել ավտոմեքենա՝ վճարելով Mastercard Gold քարտով:')}
                  </strong>
                </p>

                <p>
                  {t(
                    'Քո դրամական միջոցներն օրվա բոլոր ժամերին, աշխարհի ցանկացած կետում հասանելի կլինեն քեզ: Դու կկարողանաս բանկոմատի միջոցով քո'
                  )}{' '}
                  <strong className="text-[#6400DC]">{t('Mastercard Gold քարտից ')}</strong>
                  {t(
                    'գումար կանխիկացնել և անկանխիկ վճարումներ կատարել աշխարհի բոլոր այն սպասարկման և առևտրի կետերում, որտեղ փակցված կլինի Mastercard Gold տարբերանշանը:'
                  )}
                </p>

                <p>
                  {t('Քարտը կարող ես պատվիրել և ստանալ առանց Բանկ այցելելու:')}{' '}
                  <strong className="text-[#6400DC]">{t('EvocaTOUCH')}</strong>{' '}
                  {t(
                    'հավելվածի միջոցով պարզ քայլերի հաջորդականությամբ կկարողանաս պատվիրել` նշելով այն հասցեն, որտեղից կցանկանաս ստանալ քարտը: Կարևորելով մեր հաճախորդների ժամանակը` առաքման անվճար ծառայության միջոցով կտրամադրենք քո քարտը Հայաստանի ցանկացած կետում:'
                  )}
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 space-y-5 sm:space-y-6 min-w-0">
                <div className="flex justify-between gap-2 border-b pb-4">
                  {[
                    { id: 'amd', label: '֏' },
                    { id: 'usd', label: '$' },
                    { id: 'eur', label: '€' },
                    { id: 'rub', label: '₽' },
                  ].map((curr) => (
                    <button
                      type="button"
                      key={curr.id}
                      onClick={() => setActiveCurrency(curr.id)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-bold flex items-center justify-center shadow transition-all cursor-pointer text-sm sm:text-base ${
                        activeCurrency === curr.id
                          ? 'bg-[#6400DC] text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {curr.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm break-words">
                  <div className="flex items-center justify-between gap-3 border-b pb-3">
                    <span className="text-lg sm:text-2xl font-bold text-[#6400DC] shrink-0">0%</span>
                    <span className="text-gray-600 text-right">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում մինչև 2 մլն ֏')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b pb-3">
                    <span className="text-lg sm:text-2xl font-bold text-[#6400DC] shrink-0">0.8%</span>
                    <span className="text-gray-600 text-right">
                      {t('Կանխիկացում ԱրՔա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b pb-3">
                    <div className="shrink-0">
                      <span className="text-[10px] text-gray-400 block">{t('min 1,500 ֏')}</span>
                      <span className="text-lg sm:text-2xl font-bold text-[#6400DC]">1%</span>
                    </div>
                    <span className="text-gray-600 text-right">
                      {t('Կանխիկացում ԱրՔա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b pb-3">
                    <span className="text-base sm:text-xl font-bold text-[#6400DC] shrink-0">15․000 ֏</span>
                    <span className="text-gray-600 text-right">{t('Տարեկան սպասարկում ')}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pb-2">
                    <span className="text-base sm:text-xl font-bold text-[#6400DC] shrink-0">45,000 ֏</span>
                    <span className="text-gray-600 text-right">
                      {t('Տարեկան սպասարկում օտարերկրյա քաղաքացիների համար')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Սակագներ և դրույթներ աղյուսակային բաժին */
            <div className="space-y-8 sm:space-y-12 min-w-0">
              {/* 1. Հիմնական վճարային քարտերի սակագներ */}
              <div className="space-y-4 min-w-0">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 border-l-4 border-[#6400DC] pl-3 break-words">
                  {t('Վճարային քարտեր')} <sup>[1]</sup>
                </h2>

                <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[680px]">
                    <thead>
                      <tr className="bg-purple-50 text-gray-900 border-b border-gray-200">
                        <th className="p-3 sm:p-4 font-semibold w-2/5 break-words">
                          {t('Մատուցվող ծառայություններ')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold w-1/5 break-words">
                          {t('MasterCard Standard / Visa Classic')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold w-1/5 break-words">
                          {t('MasterCard Gold / Visa Gold')} <sup>[2]</sup>
                        </th>
                        <th className="p-3 sm:p-4 font-semibold w-1/5 break-words">{t('Visa Business')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի տրամադրում')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի սպասարկում (Տարեկան)')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('5,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('15,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի սպասարկում (Ամսական)')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('MasterCard Standard՝ 500 ՀՀ դրամ')}{' '}
                          <span className="text-xs text-gray-500 block mt-1">
                            {t('(Ամսական սպասարկման վճարով քարտի պատվեր հնարավոր է իրականացնել միայն')}{' '}
                            <strong>{t('Բանկի մասնաճյուղերում')}</strong>
                            {t(')')}
                          </span>
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('MasterCard Gold՝ 1,500 ՀՀ դրամ')}{' '}
                          <span className="text-xs text-gray-500 block mt-1">
                            {t('(Ամսական սպասարկման վճարով քարտի պատվեր հնարավոր է իրականացնել միայն')}{' '}
                            <strong>{t('Բանկի մասնաճյուղերում')}</strong>
                            {t(')')}
                          </span>
                        </td>
                        <td className="p-3 sm:p-4">-</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Շտապ թողարկում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Օտարերկրյա քաղաքացիների / ոչ ռեզիդենտների սպասարկում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('15,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('45,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('30,000 ՀՀ դրամ')}{' '}
                          <span className="text-xs text-gray-500 block mt-1">
                            <sup>[3]</sup>
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Կից քարտի տրամադրում')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Կից քարտի տարեկան սպասարկում')} <sup>[4]</sup>
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('3,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('7,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտային հաշվի չնվազող մնացորդ')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 2. Քարտային հաշվի դրական մնացորդի տոկոսներ */}
              <div className="space-y-4 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                  {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան %')}
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 w-2/5 break-words" rowSpan={3}>
                          {t('Մինչև 5 մլն. ՀՀ դրամ / Արտարժույթ')}
                        </td>
                        <td className="p-3 sm:p-4 w-1/5 break-words">{t('Մինչև 5 մլն. ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 w-1/5">0 %</td>
                        <td className="p-3 sm:p-4 w-1/5">0 %</td>
                        <td className="p-3 sm:p-4 w-1/5">0 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 break-words">{t('5 մլն. ՀՀ դրամ և ավել')}</td>
                        <td className="p-3 sm:p-4">1 %</td>
                        <td className="p-3 sm:p-4">1 %</td>
                        <td className="p-3 sm:p-4">1 %</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 break-words">{t('Արտարժույթ')}</td>
                        <td className="p-3 sm:p-4">0 %</td>
                        <td className="p-3 sm:p-4">0 %</td>
                        <td className="p-3 sm:p-4">0 %</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 3. Կանխիկի տրամադրում (Կանխիկացում) */}
              <div className="space-y-4 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                  {t('Քարտերով կանխիկի տրամադրում')}
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[680px]">
                    <thead>
                      <tr className="bg-purple-50 text-gray-900 border-b border-gray-200">
                        <th className="p-3 sm:p-4 font-semibold w-2/5 break-words">{t('Ծառայություն')}</th>
                        <th className="p-3 sm:p-4 font-semibold w-1/5 break-words">
                          {t('MasterCard Standard / Visa Classic')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold w-1/5 break-words">
                          {t('MasterCard Gold / Visa Gold')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold w-1/5 break-words">{t('Visa Business')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words" rowSpan={3}>
                          {t('Բանկի ATM-ով, քարտային հաշվից և POS տերմինալով')} <sup>[5]</sup>
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          <strong>{t('ՀՀ դրամ՝')}</strong>{' '}
                          {t(
                            'Ամսական մինչև 1,000,000 ՀՀ դրամ (ներառյալ)՝ Անվճար, գերազանցող մասի նկատմամբ՝ 0.2%։ POS տերմինալով՝ 0.2%'
                          )}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t(
                            'Mastercard Gold՝ Ամսական մինչև 2,000,000 ՀՀ դրամ (ներառյալ)՝ Անվճար, գերազանցող մասի նկատմամբ՝ 0.2%: POS տերմինալով՝ 0.2%'
                          )}
                        </td>
                        <td className="p-3 sm:p-4">0.2%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 break-words">{t('ԱՄՆ դոլար և եվրո')}</td>
                        <td className="p-3 sm:p-4" colSpan={2}>
                          0.5%
                        </td>
                        <td className="p-3 sm:p-4">0.5%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 break-words">{t('Այլ արտարժույթ')}</td>
                        <td className="p-3 sm:p-4" colSpan={2}>
                          0.3%
                        </td>
                        <td className="p-3 sm:p-4">0.3%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('«ԱրՔա» համակարգի անդամ բանկերի ATM-ներով և POS-տերմինալներով')} <sup>[6]</sup>
                        </td>
                        <td className="p-3 sm:p-4">0.8%</td>
                        <td className="p-3 sm:p-4">0.8%</td>
                        <td className="p-3 sm:p-4">0.8%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Օտարերկրյա և «ԱրՔա» չհանդիսացող բանկերի ATM-ներով և POS-տերմինալներով')}{' '}
                          <sup>[7]</sup>
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('1% min 1,500 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1% min 1,500 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1% min 1,500 ՀՀ դրամ')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4. Անկանխիկ գործարքներ և սպասարկում */}
              <div className="space-y-4 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                  {t('Անկանխիկ գործարքներ և սպասարկում')}
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 w-2/5 break-words">
                          {t('Առևտրի կետերում անկանխիկ գործարքներ')}
                        </td>
                        <td className="p-3 sm:p-4 w-3/5" colSpan={3}>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի գործողության կասեցում')}
                        </td>
                        <td className="p-3 sm:p-4" colSpan={3}>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Սխալ PIN կամ CVV մուտքագրում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words" colSpan={3}>
                          {t('1,000 ՀՀ դրամ')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Վերաթողարկում ժամկետը լրանալիս')}
                        </td>
                        <td className="p-3 sm:p-4" colSpan={3}>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Վերաթողարկում կորստի, վնասման կամ PIN-ի կորստի դեպքում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('3,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('5,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('PIN կոդի գեներացման հայտ')}
                        </td>
                        <td className="p-3 sm:p-4 break-words" colSpan={3}>
                          {t('1,000 ՀՀ դրամ')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտային հաշվի ամսական քաղվածքի տրամադրում')}
                        </td>
                        <td className="p-3 sm:p-4" colSpan={3}>
                          0
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քաղվածքի տրամադրում 1 ամսից ավելի ժամանակահատվածի համար')} <sup>[8]</sup>
                        </td>
                        <td className="p-3 sm:p-4 break-words" colSpan={3}>
                          {t('1,000 ՀՀ դրամ')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Կանխիկի մուտքագրում ATM-ով (ATM CASH-IN)')}
                        </td>
                        <td className="p-3 sm:p-4" colSpan={3}>
                          0.6%
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('SMS հաղորդագրությունների ստացում')} <sup>[9]</sup>
                        </td>
                        <td className="p-3 sm:p-4 break-words" colSpan={3}>
                          {t('Մինչև 5,000 ՀՀ դրամ գործարքներ՝ 20 ՀՀ դրամ')}
                          <br />
                          {t('5,000 ՀՀ դրամը գերազանցող գործարքներ՝ 0')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Գերածախսի գծով տույժեր')}
                        </td>
                        <td className="p-3 sm:p-4 break-words" colSpan={3}>
                          {t('20% տարեկան')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5. Ծանոթագրություններ */}
              <div className="bg-purple-50/50 border border-purple-100 rounded-2xl p-4 sm:p-6 text-xs sm:text-sm text-gray-600 space-y-2 break-words min-w-0">
                <p>
                  <sup>[1]</sup>{' '}
                  {t(
                    'Mastercard Standard, Visa Classic, Mastercard Gold, Visa Gold և VISA Infinite տեսակի վճարային քարտերը տրամադրվում են ֆիզիկական անձանց, իսկ Visa Business տեսակի վճարային քարտերը՝ իրավաբանական անձանց:'
                  )}
                </p>
                <p>
                  <sup>[2]</sup> {t('Visa Gold քարտերի թողարկումը դադարեցվել է 25.11.2024թ.-ից:')}
                </p>
                <p>
                  <sup>[3]</sup>{' '}
                  {t(
                    'Visa Business քարտի դեպքում օտարերկրյա քաղաքացիություն ունեցող Հայաստանում գրանցված անհատ ձեռնարկատերերի և իրավաբանական անձանց քարտի տարեկան սպասարկում:'
                  )}
                </p>
                <p>
                  <sup>[4]</sup> {t('Քարտի 5 տարվա սպասարկման վճարը գանձվում է միանվագ՝ քարտի բացման պահին:')}
                </p>
                <p>
                  <sup>[5]</sup>{' '}
                  {t(
                    'Օտարերկրյա քաղաքացիների համար գործում է նշված սակագնի հնգապատիկը, ընդ որում լրացուցիչ քարտերը կտրամադրվեն նախապես երեք տարվա միջնորդավճարը վճարելու պայմանով:'
                  )}
                </p>
                <p>
                  <sup>[6]</sup> – <sup>[11]</sup>{' '}
                  {t(
                    'Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ: Սակագործը գործում է նաև գործարքի մերժման դեպքում ուղարկված SMS հաղորդագրության համար՝ անկախ գործարքի գումարի չափից:'
                  )}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 4. ՆՈՐ ԱՎԵԼԱՑՎԱԾ ՈՍԿԵԳՈՒՅՆ ԲԱՆՆԵՐ (Տեղափոխված է սլայդերի վերևը) */}
        <section className="relative bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-400 py-10 sm:py-16 overflow-hidden shadow-inner my-4 sm:my-6 w-full max-w-full min-w-0">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 min-w-0">
            <div className="max-w-2xl text-center md:text-left space-y-4 min-w-0">
              <h2 className="text-lg sm:text-2xl lg:text-4xl font-extrabold text-white drop-shadow-md leading-snug break-words">
                {t('Պատվիրիր քո Mastercard Gold քարտն')}{' '}
                <span className="text-white">{t('EvocaTOUCH')}</span>{' '}
                {t('հավելվածի օգնությամբ և ստացիր այն քո ցանկացած վայրում՝')}{' '}
                <span className="bg-red-500 text-white px-2 py-0.5 rounded-lg shadow inline-block">
                  {t('անվճար')}
                </span>{' '}
                {t('առաքման միջոցով։')}
              </h2>
            </div>
            <div className="mt-2 md:mt-0 shrink-0">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png"
                alt={t('Mastercard Gold Banner')}
                className="w-48 sm:w-72 md:w-80 h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* 5. Այլ քարտեր (Swiper Slider) */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 overflow-x-clip min-w-0">
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 break-words">{t('Այլ քարտեր')}</h3>

            {/* Նավարկության կոճակներ */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                ref={prevRef}
                aria-label={t('Previous')}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#6400DC] hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
              >
                ❮
              </button>
              <button
                type="button"
                ref={nextRef}
                aria-label={t('Next')}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#6400DC] hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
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
            className="pb-4 sm:pb-6 w-full"
          >
            {cards.map((card) => (
              <SwiperSlide key={card.id} className="h-auto">
                <div
                  onClick={() => navigate(card.path)}
                  className="bg-white rounded-2xl p-3.5 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer h-full min-w-0"
                >
                  <div className="w-full h-32 sm:h-44 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden rounded-xl bg-gray-50 p-2">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 text-xs sm:text-base break-words w-full">
                    {card.title}
                  </h4>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      </div>

      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}