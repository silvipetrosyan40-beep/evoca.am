import React, { useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Header from './header';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/navigation';

export default function VisaVisionCard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const [activeTab, setActiveTab] = useState('about');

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

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white flex flex-col justify-between font-sans">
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

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10 sm:space-y-14 w-full max-w-full overflow-x-clip min-w-0">
        {/* Ընթացիկ էջի ցուցիչ և Վերադառնալ կոճակ */}
        <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm bg-gray-50 hover:bg-gray-100 text-gray-800 px-3.5 py-2 rounded-full transition-colors shadow-sm border border-gray-200 cursor-pointer shrink-0"
          >
            ← {t('Վերադառնալ')}
          </button>

          
        </div>

        {/* Գլխավոր Banner բաժին */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-5 sm:p-12 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 text-center lg:text-left min-w-0">
            <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 tracking-tight break-words">
              {t('Visa Vision')}
            </h1>
            <p className="text-gray-600 text-sm sm:text-xl leading-relaxed break-words">
              {t('Կյանքին նայիր մանուշակագույն ակնոցով ու տես Visa Vision քարտի բազմաթիվ առավելությունները։')}
            </p>
            <div className="pt-1 sm:pt-2">
             
            </div>
          </div>

          {/* Քարտերի պատկեր */}
          <div className="flex justify-center relative min-w-0">
            <div className="w-full max-w-[260px] sm:max-w-md h-48 sm:h-80 flex items-center justify-center">
              <img
                src="https://www.evoca.am/images-cache/cards/1/1714986482757/415x261.png"
                alt={t('Visa Vision Cards')}
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Ներքին նավիգացիա (Tabs) */}
        <div className="flex border-b border-gray-200 gap-5 sm:gap-8 text-sm sm:text-lg font-medium overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={`pb-3 -mb-px cursor-pointer whitespace-nowrap shrink-0 transition-colors bg-transparent border-t-0 border-x-0 ${
              activeTab === 'about'
                ? 'border-b-2 border-purple-700 text-purple-700 font-semibold'
                : 'text-gray-400 hover:text-gray-700 border-b-2 border-transparent'
            }`}
          >
            {t('Քարտի մասին')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tariffs')}
            className={`pb-3 -mb-px cursor-pointer whitespace-nowrap shrink-0 transition-colors bg-transparent border-t-0 border-x-0 ${
              activeTab === 'tariffs'
                ? 'border-b-2 border-purple-700 text-purple-700 font-semibold'
                : 'text-gray-400 hover:text-gray-700 border-b-2 border-transparent'
            }`}
          >
            {t('Visa Vision քարտի սակագներ')}
          </button>
        </div>

        {/* ԹԱԲ 1: Քարտի մասին */}
        {activeTab === 'about' && (
          <div className="space-y-10 sm:space-y-16 min-w-0">
            {/* Քարտի մասին հիմնական տեքստեր և առավելություններ */}
            <div className="max-w-4xl space-y-6 sm:space-y-8 text-gray-700 leading-relaxed text-sm sm:text-lg break-words min-w-0">
              <p className="text-base sm:text-xl">
                <strong className="text-purple-700 font-semibold">{t('Evocabank')}</strong>
                {t('-ը ներկայացնում է իր նոր')}{' '}
                <span className="text-purple-700 font-semibold">{t('Visa Vision')}</span>{' '}
                {t('քարտը, որի հետ դու կստանա՝')}
              </p>

              <ul className="space-y-3 sm:space-y-4 pl-1 sm:pl-2">
                <li className="flex items-start sm:items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-purple-700 rounded-full inline-block shrink-0 mt-1.5 sm:mt-0"></span>
                  <span className="text-gray-900 font-medium break-words">
                    {t('0% կանխիկացում Evoca-ի բոլոր բանկոմատներից')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-purple-700 rounded-full inline-block shrink-0 mt-1.5 sm:mt-0"></span>
                  <span className="text-gray-900 font-medium break-words">
                    {t('Cashback բոլոր անկանխիկ վճարումներից')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-purple-700 rounded-full inline-block shrink-0 mt-1.5 sm:mt-0"></span>
                  <span className="text-gray-900 font-medium break-words">
                    {t('Դրական մնացորդի վրա գումարի կուտակում')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-purple-700 rounded-full inline-block shrink-0 mt-1.5 sm:mt-0"></span>
                  <span className="text-gray-900 font-medium break-words">
                    {t('Վարկային սահմանաչափ՝ քո ցանկությամբ')}
                  </span>
                </li>
              </ul>

              <p className="pt-2 sm:pt-4 font-medium text-gray-800">
                {t('Ի դեպ, քո քարտի դիզայնը դու ես ընտրում՝ մինիմալիստական սպիտա՞կ, թե՞ ոճային սև:')}
              </p>

              {/* Քարտերի դիզայնի ցուցադրություն */}
              <div className="py-3 sm:py-6 flex justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/1714986482757/415x261.png"
                  alt={t('Visa Vision Black and White designs')}
                  className="max-w-[260px] sm:max-w-md w-full object-contain rounded-2xl shadow-sm"
                />
              </div>

              <p>
                {t('Դե կարող էդ ընտրել գույնն ու պատվիրել քո')}{' '}
                <span className="font-semibold text-gray-900">{t('Visa Vision')}</span> {t('քարտը։')}
              </p>

              <p className="font-semibold text-gray-900 text-lg sm:text-xl pt-1 sm:pt-2">
                {t('Այո, այս ամենն իրական է!')}
              </p>

              <p>
                <span className="text-purple-700 font-semibold">{t('Vision')}</span> {t('քարտը')}{' '}
                <strong className="text-gray-900">{t('Visa Rewards')}</strong>{' '}
                {t('տեսակի քարտ է։ Անկախ մնացորդի չափից՝ դրամական քարտի վրա դու կուտակում ես տարեկան')}{' '}
                <strong className="text-purple-700">4%</strong> {t('գումար, դոլարային քարտերի դեպքում՝')}{' '}
                <strong className="text-purple-700">1%</strong>, {t('իսկ եվրոյով՝')}{' '}
                <strong className="text-purple-700">0.5%</strong>:
              </p>

              <p className="font-medium text-gray-900">
                {t('Բայց այսքանով քարտի առավելությունները չեն ավարտվում։')}
              </p>

              <p>
                {t('Կատարիր անկանխիկ գնումներ ու վճարումներ քո')}{' '}
                <span className="font-semibold text-gray-900">{t('Visa Vision')}</span>{' '}
                {t('քարտով և ստացիր')}{' '}
                <strong className="text-purple-700">{t('0.25% cashback')}</strong>{' '}
                {t('տեղական գործարքների համար, և')}{' '}
                <strong className="text-purple-700">{t('0.5% cashback')}</strong>{' '}
                {t('արտասահմանյան գործարքների համար։')}
              </p>

              <p>
                <span className="text-purple-700 font-semibold">{t('Visa Vision')}</span>{' '}
                {t('քարտը գործում է ամենուր, որտեղ կարելի է վճարել Visa տեսակի քարտերով՝')}{' '}
                <strong className="text-gray-900">
                  {t('թե՛ Հայաստանում, թե՛ Հայաստանից դուրս՝ 200-ից ավել երկրներում')}
                </strong>
                :
              </p>
            </div>

            {/* Evoca Vision քարտով կարելի է կատարել (3 բլոկ) */}
            <div className="space-y-6 sm:space-y-8 pt-4 sm:pt-6 min-w-0">
              <h2 className="text-xl sm:text-3xl font-bold text-gray-900 break-words">
                <span className="text-purple-700">{t('Evoca Vision')}</span> {t('քարտով կարելի է կատարել՝')}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
                <div className="bg-gray-50 border border-gray-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-sm min-w-0">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 break-words">
                    {t('Օնլայն գնումներ')}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">
                    {t('պարզ, անվտանգ և արագ վճարման միջոց')}
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-sm min-w-0">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 break-words">
                    {t('Բանկոմատով կանխիկացում')}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">
                    {t('0% կանխիկացում Evoca բանկոմատներով')}
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-3 sm:space-y-4 shadow-sm min-w-0">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 break-words">
                    {t('Գնումներ և cashback ողջ աշխարհում')}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed break-words">
                    {t('մինչև 0.5% cashback բոլոր անկանխիկ գնումներից')}
                  </p>
                </div>
              </div>
            </div>

            {/* Ինչպես պատվիրել քարտը & Որտեղ կարելի է օգտագործել */}
            <div className="max-w-4xl space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-lg break-words min-w-0">
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-xl sm:text-3xl font-bold text-purple-700 break-words">
                  {t('Ինչպե՞ս պատվիրել քարտը:')}
                </h2>
                <p>
                  <strong className="text-gray-900">{t('Evoca Vision')}</strong> {t('քարտը կարող եես պատվիրել՝')}
                </p>
                <ul className="space-y-2.5 sm:space-y-3 pl-1 sm:pl-2">
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2.5 h-2.5 bg-purple-700 rounded-full inline-block shrink-0 mt-1.5 sm:mt-0"></span>
                    <span className="text-gray-900 font-medium break-words">
                      {t('Evocabank-ի ցանկացած մասնաճյուղում')}
                    </span>
                  </li>
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2.5 h-2.5 bg-purple-700 rounded-full inline-block shrink-0 mt-1.5 sm:mt-0"></span>
                    <span className="text-gray-900 font-medium break-words">
                      {t('EvocaTOUCH հավելվածի միջոցով')}
                    </span>
                  </li>
                  <li className="flex items-start sm:items-center gap-3">
                    <span className="w-2.5 h-2.5 bg-purple-700 rounded-full inline-block shrink-0 mt-1.5 sm:mt-0"></span>
                    <span className="text-gray-900 font-medium break-words">
                      {t('evoca.am կայքում')}
                    </span>
                  </li>
                </ul>
                <p className="text-xs sm:text-sm text-gray-500 pt-1 sm:pt-2">
                  {t('Քարտը ստանալու համար անհրաժեշտ է անձնագիր ու սոց. քարտ կամ նույնականացման քարտ:')}
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-xl sm:text-3xl font-bold text-purple-700 break-words">
                  {t('Որտե՞ղ կարելի է օգտագործել քարտը:')}
                </h2>
                <p>
                  <strong className="text-gray-900">{t('Evoca Vision')}</strong>{' '}
                  {t(
                    'քարտով կարող ես վճարել խանութներում, սրճարաններում, զվարճանքի կենտրոններում, սուպերմարկետներում՝ ինչպես ՀՀ տարածքում, այնպես էլ ՀՀ տարածքից դուրս: Այս քարտով կարելի է նաև կատարել օնլայն գնումներ՝ աշխարհի ցանկացած կետից:'
                  )}
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-xl sm:text-3xl font-bold text-purple-700 break-words">
                  {t('Որքա՞ն է քարտի սպասարկման վճարը:')}
                </h2>
                <p>
                  {t('Քարտի ամսական սպասարկման վճարը կազմում է')}{' '}
                  <strong className="text-gray-900">{t('600 ՀՀ դրամ')}</strong>:
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ԹԱԲ 2: Visa Vision քարտի սակագներ */}
        {activeTab === 'tariffs' && (
          <div className="space-y-6 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden min-w-0">
              <div className="bg-gray-50 px-4 py-3.5 sm:px-6 sm:py-4 border-b border-gray-200 text-center">
                <h2 className="text-base sm:text-xl font-bold text-purple-900 break-words">
                  {t('Visa Vision քարտեր')}
                </h2>
              </div>

              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
                  <tbody className="divide-y divide-gray-200">
                    {/* Քարտի տեսակ */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 w-1/3 border-r border-gray-100 break-words">
                        {t('Քարտի տեսակ')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('Visa Rewards')}
                      </td>
                    </tr>

                    {/* Քարտի արժույթ */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտի արժույթ')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('ՀՀ դրամ, ԱՄՆ դոլար, Եվրո')}
                      </td>
                    </tr>

                    {/* Visa Vision քարտի սպասարկման վճար */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top border-r border-gray-100 break-words">
                        {t('Visa Vision քարտի սպասարկման վճար')}
                      </td>
                      <td colSpan={2} className="p-0">
                        <div className="divide-y divide-gray-100">
                          <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                            {t('Տարեկան 6500 ՀՀ դրամ')}
                          </div>
                          <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                            {t('Ամսական 600 ՀՀ դրամ (Ամսական սպասարկման վճարով քարտի պատվեր հնարավոր է իրականացնել միայն')}{' '}
                            <a href="#branches" className="text-purple-700 underline font-medium">
                              {t('Բանկի մասնաճյուղերում')}
                            </a>
                            {t('):')}
                          </div>
                          <div className="grid grid-cols-3">
                            <div className="col-span-2 py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t(
                                '24.02.2022թ.-ից հետո Բանկի հաճախորդ դարձած օտարերկրյա ոչ ռեզիդենտ քաղաքացիների համար'
                              )}
                            </div>
                            <div className="col-span-1 py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('45,000 ՀՀ դրամ[1]')}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>

                    {/* Քարտապանին այլ արժույթով Visa Classic քարտ */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t(
                          'Քարտապանին այլ արժույթով Visa Classic քարտ՝ նվեր ցանկության դեպքում/Լրացուցիչ քարտ/'
                        )}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('Անվճար, առանց տարեկան սպասարկման վճարի:')}
                      </td>
                    </tr>

                    {/* Նույն հաշվեհամարին կից քարտ Visa Vision քարտի սպասարկման վճար */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Նույն հաշվեհամարին կից քարտ Visa Vision քարտի սպասարկման վճար')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('Ամսական 300 ՀՀ դրամ: Օտարերկրյա անձանց համար գործում է միանվագ 225,000 ՀՀ դրամ սակագինը:')}
                      </td>
                    </tr>

                    {/* Visa Classic քարտի տրամադրում Visa Vision քարտապանի ընկերոջը */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Visa Classic քարտի տրամադրում Visa Vision քարտապանի ընկերոջը՝ նվեր ցանկության դեպքում')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('Անվճար, իսկ օտարերկրյա անձանց համար՝ 75,000 ՀՀ դրամ միանվագ')}
                      </td>
                    </tr>

                    {/* Քարտային հաշվի չնվազող մնացորդ */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտային հաշվի չնվազող մնացորդ')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('չի սահմանվում')}
                      </td>
                    </tr>

                    {/* Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք [2] */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք[2]')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('ՀՀ դրամ՝ 4%, ԱՄՆ դոլար՝ 1%, Եվրո՝ 0.5%')}
                      </td>
                    </tr>

                    {/* Քարտով կատարվող գործարքների դիմաց տրամադրվող cash back [3] */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top border-r border-gray-100 break-words">
                        {t('Քարտով կատարվող գործարքների դիմաց տրամադրվող cash back[3]')}
                      </td>
                      <td colSpan={2} className="p-0">
                        <div className="divide-y divide-gray-100">
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('ԱրՔա համակարգի բանկերի POS և vPOS տերմինալներով կատարված գործարքների դեպքում')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('0.25 %, առավելագույնը՝ 5,000 ՀՀ դրամ')}
                            </div>
                          </div>
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('Ոչ ԱրՔա համակարգի բանկերի (արտերկրյա) POS և vPOS տերմինալներով կատարված գործարքների դեպքում')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('0.5 %, առավելագույնը՝ 5,000 ՀՀ դրամ')}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>

                    {/* Կանխիկացում [4] */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top border-r border-gray-100 break-words">
                        {t('Կանխիկացում[4]')}
                      </td>
                      <td colSpan={2} className="p-0">
                        <div className="divide-y divide-gray-100">
                          {/* Բանկի բանկոմատներից... */}
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('Բանկի բանկոմատներից, քարտային հաշվից, Բանկի POS տերմինալների միջոցով')}
                            </div>
                            <div className="p-0 divide-y divide-gray-100">
                              <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 space-y-1.5 break-words">
                                <div className="font-medium">{t('ՀՀ դրամ՝')}</div>
                                <ul className="list-disc pl-5 space-y-1 text-gray-800">
                                  <li>{t('Ամսական մինչև 2,000,000 ՀՀ դրամ (ներառյալ)՝ Անվճար,')}</li>
                                  <li>{t('2,000,000 ՀՀ դրամը գերազանցող մասի նկատմամբ՝ 0.2 %,')}</li>
                                  <li>{t('POS տերմինալների միջոցով՝ 0.2 %')}</li>
                                </ul>
                              </div>
                              <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                                {t('ԱՄՆ դոլար՝ 0.5 %')}
                              </div>
                              <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                                {t('Եվրո՝ 0.5 %')}
                              </div>
                            </div>
                          </div>

                          {/* ԱրՔա համակարգի... */}
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('ԱրՔա համակարգի անդամ հանդիսացող ՀՀ բանկերի բանկոմատներից և POS տերմինալների միջոցով')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              1 %
                            </div>
                          </div>

                          {/* Այլ բանկերի... */}
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('Այլ բանկերի բանկոմատներից և POS-տերմինալների միջոցով')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('1.5 %, min 1,500 ՀՀ դրամ')}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>

                    {/* Կանխիկացման օրական առավելագույն սահմանաչափեր */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top border-r border-gray-100 break-words">
                        {t('Կանխիկացման օրական առավելագույն սահմանաչափեր')}
                      </td>
                      <td colSpan={2} className="p-0">
                        <div className="divide-y divide-gray-100">
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('Գումարային')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('1,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ')}
                            </div>
                          </div>
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('Քանակային')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('10 հատ')}
                            </div>
                          </div>
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('Բանկոմատի միջոցով կանխիկացման մեկ գործարքի առավելագույն գումարային սահմանաչափ')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('Նվազագույնը 300,000 ՀՀ դրամ (կախված է ԱԳՄ-ից)')}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>

                    {/* Կանխիկի մուտքագրում Բանկի վճարային տերմինալներով */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Կանխիկի մուտքագրում Բանկի վճարային տերմինալներով')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Բանկի վճարային տերմինալներով կանխիկի մուտքագրման մեկ գործարքի */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Բանկի վճարային տերմինալներով կանխիկի մուտքագրման մեկ գործարքի')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('100,000 ՀՀ դրամ')}
                      </td>
                    </tr>

                    {/* Կանխիկի մուտքագրում Բանկի և ԱրՔա անդամ այլ բանկերի բանկոմատներով (ATM CASH-IN) */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Կանխիկի մուտքագրում Բանկի և ԱրՔա անդամ այլ բանկերի բանկոմատներով (ATM CASH-IN)')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0.6 %
                      </td>
                    </tr>

                    {/* Քարտային հաշվի համալրում անկանխիկ փոխանցմամբ */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտային հաշվի համալրում անկանխիկ փոխանցմամբ')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Ապրանքների և ծառայությունների դիմաց անկանխիկ վճարման միջնորդավճար */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Ապրանքների և ծառայությունների դիմաց անկանխիկ վճարման միջնորդավճար')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Քարտից քարտ փոխանցումներ բանկոմատների միջոցով */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտից քարտ փոխանցումներ բանկոմատների միջոցով')}
                      </td>
                      <td colSpan={2} className="p-0 divide-y divide-gray-100">
                        <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                          {t('Բանկի հաճախորդների օգտին՝ 0.3 %')}
                        </div>
                        <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                          {t(
                            '«ԱրՔա» համակարգի անդամ հանդիսացող այլ բանկերի և ԱրՔա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին՝ 0.5%'
                          )}
                        </div>
                      </td>
                    </tr>

                    {/* Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում')}
                      </td>
                      <td colSpan={2} className="p-0 divide-y divide-gray-100">
                        <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                          {t('Նույն արժույթով քարտին՝ 0%')}
                        </div>
                        <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                          {t('Տարբեր արժույթով քարտին՝ 0.3%')}
                        </div>
                      </td>
                    </tr>

                    {/* Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով «ԱրՔա» համակարգի անդամ... */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t(
                          'Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով «ԱրՔա» համակարգի անդամ հանդիսացող այլ բանկերի և ԱրՔա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին՝'
                        )}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0.5%
                      </td>
                    </tr>

                    {/* Քարտի գործողության կասեցում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտի գործողության կասեցում')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Քարտի գործողության ապակասեցում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտի գործողության ապակասեցում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('500 ՀՀ դրամ')}
                      </td>
                    </tr>

                    {/* Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Քարտի վերաթողարկում կորստի կամ վնասվելու դեպքում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտի վերաթողարկում կորստի կամ վնասվելու դեպքում')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('2,000 ՀՀ դրամ')}
                      </td>
                    </tr>

                    {/* Նոր PIN ծածկագրի գեներացում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Նոր PIN ծածկագրի գեներացում')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('1,000 ՀՀ դրամ')}
                      </td>
                    </tr>

                    {/* Քարտային հաշվի ամսական քաղվածքի տրամադրում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտային հաշվի ամսական քաղվածքի տրամադրում')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար [5] */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար[5]')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 align-top border-r border-gray-100 break-words">
                        {t('Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում')}
                      </td>
                      <td colSpan={2} className="p-0">
                        <div className="divide-y divide-gray-100">
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('Մինչև 5,000 ՀՀ դրամ գործարքներ[6]')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                              {t('20 ՀՀ դրամ')}
                            </div>
                          </div>
                          <div className="grid grid-cols-2">
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 border-r border-gray-100 break-words">
                              {t('5,000 ՀՀ դրամը գերազանցող գործարքներ')}
                            </div>
                            <div className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                              0
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>

                    {/* Կանխիկացման գործարքների քանակի կամ սահմանաչափերի ավելացման միջնորդավճար */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Կանխիկացման գործարքների քանակի կամ սահմանաչափերի ավելացման միջնորդավճար')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900">
                        0
                      </td>
                    </tr>

                    {/* Քարտով կատարված գործարքների բողոքարկման հայտ [7] */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Քարտով կատարված գործարքների բողոքարկման հայտ[7]')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('5,000 ՀՀ դրամ')}
                      </td>
                    </tr>

                    {/* Գերածախսի գծով տույժեր */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Գերածախսի գծով տույժեր')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('20% տարեկան')}
                      </td>
                    </tr>

                    {/* Վարկային սահմանաչափի հնարավորություն */}
                    <tr>
                      <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 border-r border-gray-100 break-words">
                        {t('Վարկային սահմանաչափի հնարավորություն')}
                      </td>
                      <td colSpan={2} className="py-3 px-3 sm:py-3.5 sm:px-4 text-gray-900 break-words">
                        {t('Առկա է՝ Համաձայն Վարկավորման պայմանների և սակագների')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ծանոթագրություններ [1] - [7] */}
            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-4 sm:p-6 space-y-3 text-xs text-gray-600 leading-relaxed break-words min-w-0">
              <p>
                <strong className="text-purple-800">[1]</strong>{' '}
                {t('Քարտի 5 տարվա սպասարկման վճարը գանձվում է միանվագ՝ քարտի բացման պահին:')}
              </p>
              <p>
                <strong className="text-purple-800">[2]</strong>{' '}
                {t('Տոկոսագումարները տրամադրվում են եռամսյակային:')}
              </p>
              <p>
                <strong className="text-purple-800">[3]</strong>{' '}
                {t(
                  'Cash back-ը տրամադրվում է մինչև յուրաքանչյուր ամսվա 10-րդ աշխատանքային օրը ներառյալ: Եթե կուտակված Cash back-ի գումարը չի գերազանցում 100 ՀՀ դրամը կամ դրան համարժեք արտարժույթը ապա այն չի վճարվում: Cash back չի տրամադրվում կոմունալ և դրանց հավասարեցված վճարումների, betting/gambling կայքերում, էլեկտրոնային դրամապանակների համալրման և ֆինանսական հաստատություններում կատարված վճարումների գործարքների դիմաց:'
                )}
              </p>
              <p>
                <strong className="text-purple-800">[4]</strong>{' '}
                {t('Կանխիկացման սակագները գործում են նաև քարտին կից տրամադրված ցանկացած տեսակի այլ քարտի դեպքում:')}
              </p>
              <p className="space-y-1">
                <div>
                  <strong className="text-purple-800">[5]</strong>{' '}
                  {t('Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ:')}
                </div>
                <div className="pl-3 sm:pl-4">
                  {t('Նվազագույն մնացորդ, որի վրա իրականացվում է %-ների հաշվեգրում՝ 0 ՀՀ դրամ')}
                </div>
              </p>
              <p>
                <strong className="text-purple-800">[6]</strong>{' '}
                {t('Սակագինը գործում է նաև գործարքի մերժման դեպքում ուղարկված SMS հաղորդագրության համար՝ անկախ գործարքի գումարի չափից:')}
              </p>
              <p>
                <strong className="text-purple-800">[7]</strong>{' '}
                {t(
                  'Գանձվում է միայն այն դեպքում, երբ բողոքարկման գործընթացի արդյունքում պարզվել է, որ գործարքը կատարվել է հաճախորդի կամ հաճախորդի կողմից քարտի օգտագործման կանոնների խախտման հետևանքով:'
                )}
              </p>
            </div>
          </div>
        )}

        {/* Այլ քարտեր բաժին (Swiper Սլայդեր) */}
        <div className="pt-8 sm:pt-12 border-t border-gray-100 w-full max-w-full overflow-x-clip min-w-0">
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

      {/* Ֆութերը */}
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}