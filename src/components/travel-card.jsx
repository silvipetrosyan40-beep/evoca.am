import React, { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Compass } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function TravelCard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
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
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-gray-50 flex flex-col font-sans">
      {/* Գլխավոր հեդրը */}
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Header />
      </div>

      {/* Երկրորդային մանուշակագույն մենյու */}
      <div className="bg-[#6b21a8] text-white w-full max-w-full overflow-x-clip">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center gap-5 sm:gap-8 text-xs sm:text-sm overflow-x-auto py-3 scrollbar-none min-w-0">
          <button
            type="button"
            onClick={() => handleNavigation('/cards')}
            className="border-b-2 border-white pb-1 font-semibold cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 text-white"
          >
            {t('Քարտեր')}
          </button>
          <button
            type="button"
            onClick={() => handleNavigation('/hy/cards-provision-and-service')}
            className="opacity-80 hover:opacity-100 cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-none text-white"
          >
            {t('Քարտերի տրամադրում և սպասարկում')}
          </button>
          <button
            type="button"
            onClick={() => handleNavigation('/hy/pension-cards')}
            className="opacity-80 hover:opacity-100 cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-none text-white"
          >
            {t('Սոցիալական ապահովության վճարային քարտեր')}
          </button>
        </div>
      </div>

      {/* 1. Վերևի մեծ բաց բլոկը (Hero section) */}
      <div className="w-full max-w-full overflow-x-clip bg-gradient-to-b from-purple-50/70 to-white py-7 sm:py-12 lg:py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
          {/* Ձախ կողմի վերնագիր և կարճ տեքստ */}
          <div className="max-w-xl space-y-3 sm:space-y-4 text-center lg:text-left min-w-0">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight break-words">
              {t('Evoca Travel Card')}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
              {t(
                'Սիրո՞ւմ ես ճամփորդել. ուրեմն ժամանակն է ձեռք բերելու Evoca Mastercard Travel Card, որը կդառնա քո ճամփորդական անբաժան ընկերը:'
              )}
            </p>
          </div>

          {/* Աջ կողմի քարտի նկարը */}
          <div className="w-full lg:w-auto flex justify-center min-w-0">
            <div className="w-full max-w-[260px] sm:max-w-sm rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-white p-2">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg"
                alt={t('Evoca Travel Card')}
                className="w-full h-auto object-contain rounded-xl sm:rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 w-full pt-4 sm:pt-6 min-w-0">
    

        <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-500 overflow-x-auto whitespace-nowrap pb-2 scrollbar-none">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-medium transition-all cursor-pointer shadow-sm shrink-0"
          >
            <span>← {t('Վերադառնալ')}</span>
          </button>
          <span className="text-gray-300">/</span>
          <span>{t('Անհատներ')}</span>
          <span className="text-gray-300">/</span>
          <span>{t('Քարտեր')}</span>
          <span className="text-gray-300">/</span>
          <span className="hidden sm:inline">{t('Քարտեր')}</span>
          <span className="text-gray-300 hidden sm:inline">/</span>
          <span>{t('Mastercard')}</span>
          <span className="text-gray-300">/</span>
          <span className="text-purple-700 font-semibold">{t('Evoca Travel Card')}</span>
        </div>
      </div>

      {/* 3. Հիմնական բովանդակություն՝ Տաբերով */}
      <main className="flex-grow w-full max-w-full overflow-x-clip py-5 sm:py-8 min-w-0">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
          {/* Ներդիրների կոճակներ */}
          <div className="flex items-center gap-5 sm:gap-8 border-b border-gray-200 pb-3 sm:pb-4 mb-6 sm:mb-8 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`font-semibold text-sm sm:text-lg pb-2 transition-all cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 ${
                activeTab === 'about'
                  ? 'text-purple-700 border-b-2 border-purple-700'
                  : 'text-gray-400 hover:text-gray-600 border-b-2 border-transparent'
              }`}
            >
              {t('Քարտի մասին')}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('tariffs')}
              className={`font-semibold text-sm sm:text-lg pb-2 transition-all cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 ${
                activeTab === 'tariffs'
                  ? 'text-purple-700 border-b-2 border-purple-700'
                  : 'text-gray-400 hover:text-gray-600 border-b-2 border-transparent'
              }`}
            >
              {t('Սակագներ և դրույթներ')}
            </button>
          </div>

          {/* Պայմանական ցուցադրություն ըստ ընտրված տաբի */}
          {activeTab === 'about' ? (
            <div className="space-y-10 sm:space-y-16 min-w-0">
              {/* Վերևի հատված՝ Նկարագրություն և կարճ տուփեր */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start min-w-0">
                {/* Ձախ կողմի մանրամասն տեքստեր */}
                <div className="space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed break-words min-w-0">
                  <p>
                    {t('Որտե՞ղ ես ուզում լինել վաղը. Փարիզում, Դուբայում, թե՞ քեզ համար նոր, արկածներով լի վայրում:')}
                  </p>
                  <p>
                    <span className="font-semibold text-purple-800">{t('Evocabank')}</span>-ը{' '}
                    {t('ներկայացնում է')}{' '}
                    <span className="font-semibold text-gray-900">{t('Evoca Travel Card')}</span>{' '}
                    {t(
                      'ճամփորդական քարտը, որը կդառնա քո անփոխարինելի ուղեկիցը յուրաքանչյուր ճամփորդության ժամանակ:'
                    )}
                  </p>
                  <p>
                    {t(
                      'Ձեռք բերելով Evoca Travel Card՝ դու դառնում ես Evocabank-ի պրեմիում քարտապան և ստանում մի շարք արտոնություններ ոչ միայն Հայաստանում, այլև ամբողջ աշխարհում՝ միջազգային ճամփորդական ապահովագրություն, կոնսիերժ ծառայություն, անվճար մուտք օդանավակայանների բիզնես սպասասրահներ, Fast track, արտարժույթի արտոնյալ կուրս և այլն:'
                    )}
                  </p>
                </div>

                {/* Աջ կողմի առավելությունների տուփերը */}
                <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl border border-gray-100 space-y-3 sm:space-y-4 min-w-0">
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                      ֏
                    </span>
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                      $
                    </span>
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                      €
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-100 gap-3 min-w-0">
                    <div className="shrink-0">
                      <span className="text-[11px] sm:text-xs text-gray-400 block">{t('Մինչև')}</span>
                      <span className="text-lg sm:text-2xl font-extrabold text-purple-800">1.5%</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 text-right break-words max-w-[185px] sm:max-w-[220px]">
                      {t('Cashback արտասահմանում իրականացված վճարումների համար')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-100 gap-3 min-w-0">
                    <div className="shrink-0">
                      <span className="text-[11px] sm:text-xs text-gray-400 block">{t('Անվճար')}</span>
                      <span className="text-lg sm:text-2xl font-extrabold text-purple-800">{t('6 մուտք')}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 text-right break-words max-w-[185px] sm:max-w-[220px]">
                      {t('Lounge Key սրահներ քեզ և հյուրերիդ համար')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-100 gap-3 min-w-0">
                    <div className="shrink-0">
                      <span className="text-[11px] sm:text-xs text-gray-400 block">{t('Անվճար')}</span>
                      <span className="text-lg sm:text-2xl font-extrabold text-purple-800">{t('6 անգամ')}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 text-right break-words max-w-[185px] sm:max-w-[220px]">
                      {t('Fast track-ից օգտվելու հնարավորություն քեզ և հյուրերիդ համար')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 gap-3 min-w-0">
                    <span className="text-lg sm:text-2xl font-extrabold text-purple-800 whitespace-nowrap shrink-0">
                      {t('16.000 ֏')}
                    </span>
                    <p className="text-xs sm:text-sm text-gray-700 text-right break-words max-w-[185px] sm:max-w-[220px]">
                      {t('Քարտի տարեկան սպասարկում')}
                    </p>
                  </div>
                </div>
              </div>

              {/* ՔԱՐՏԻ ԱՌԱՎԵԼՈՒԹՅՈՒՆՆԵՐԸ */}
              <div className="pt-6 sm:pt-10 border-t border-gray-200 min-w-0">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 mb-6 sm:mb-10 break-words">
                  {t('Քարտի առավելությունները')}
                </h2>

                <div className="space-y-4 sm:space-y-8 min-w-0">
                  {/* 1. Lounge Key */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406727/83x111.png"
                        alt={t('Lounge Key')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Անվճար մուտք Lounge Key սրահներ')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 space-y-2.5 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>
                        {t('Տարեկան 6 անվճար մուտք ավելի քան 1,200 օդանավակայանի Lounge Key սրահներ քեզ և հյուրերիդ համար: Մանրամասներին կարող եք ծանոթանալ')}{' '}
                        <a href="#" className="text-purple-700 underline font-medium">
                          {t('այստեղ')}
                        </a>
                        :
                      </p>
                      <p className="font-medium text-gray-900">{t('Օգտվելու համար անհրաժեշտ է`')}</p>
                      <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2 text-gray-600">
                        <li>
                          {t('Գտնել բիզնես սրահը, մուտք գործելիս նշել, որ օգտվում եք')}{' '}
                          <strong>{t('Lounge Key')}</strong> {t('սրահների ծառայություններից,')}
                        </li>
                        <li>
                          {t('Տեղադրել քարտը սարքում կամ հավելվածում և գեներացված QR կոդի միջոցով անցնել նույնականացում,')}
                        </li>
                        <li>{t('Վայելել բիզնես սրահի առավելությունները,')}</li>
                        <li>{t('Քարտին անհրաժեշտ է ունենալ դրական մնացորդ,')}</li>
                        <li>{t('Բիզնես սրահի մուտք այցելությունը տրամադրվում է հաշվետու տարվա համար:')}</li>
                      </ul>
                    </div>
                  </div>

                  {/* 2. Fast track */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406752/83x111.png"
                        alt={t('Fast track')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Fast track')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 space-y-2.5 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>
                        {t(
                          'Հնարավորություն անցնելու անվտանգության, միգրացիոն, մաքսային ստուգման գործընթացները 100-ից ավելի միջազգային օդանավակայանում, այդ թվում` Զվարթնոցում տարեկան 6 անգամ քեզ և հյուրերիդ համար:'
                        )}
                      </p>
                      <p className="font-medium text-gray-900">{t('Օգտվելու համար անհրաժեշտ է`')}</p>
                      <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2 text-gray-600">
                        <li>
                          {t(
                            'Անհրաժեշտ է Mastercard Travel Pass (MTP) հավելվածի միջոցով (iOS, Android) գեներացնել Fast Track անցաթուղթ` պարզապես ընտրելով օդանավակայանը, ճամփորդողների թիվը և ցանկալի ժամանակահատվածը,'
                          )}
                        </li>
                        <li>
                          {t(
                            'Fast Track անցաթուղթը գեներացվում է հավելվածում կամ էլ. փոստի միջոցով, որից հետո անհրաժեշտ է մոտենալ տերմինալի Fast Track գոտի,'
                          )}
                        </li>
                        <li>{t('Մուտք գործելու համար` անհրաժեշտ է ներկայացնել Fast Track անցաթուղթը,')}</li>
                        <li>{t('Fast Track ծառայության հասանելիությունը տրամադրվում է հաշվետու տարվա համար,')}</li>
                        <li>{t('Քարտին անհրաժեշտ է ունենալ դրական մնացորդ,')}</li>
                        <li>{t('Fast Track անցաթուղթը հարկավոր է ակտիվացնել օգտվելուց առնվազն 1 ժամ առաջ:')}</li>
                      </ul>
                    </div>
                  </div>

                  {/* 3. Միջազգային ապահովագրություն */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/1748007440678/83x111.png"
                        alt={t('Միջազգային ապահովագրություն')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Միջազգային ապահովագրություն')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 space-y-2.5 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>{t('30 օր 1 տարվա ընթացքում, բազմաթիվ ուղևորությունների համար:')}</p>
                      <p>
                        {t(
                          'Քարտապանի էլ. հասցեին ուղարկվելու է պրոմո կոդ Նաիրի Ինշուրանս ԱՄՊԸ-ի կայքում կամ հավելվածում` պայմանագիրն անվճար ձևակերպելու համար:'
                        )}
                      </p>
                      <p className="font-medium text-gray-900">{t('Ապահովագրությունը հատուցելու է`')}</p>
                      <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2 text-gray-600">
                        <li>{t('Անհետաձգելի (շտապ) բժշկական ծառայության ծախսերը,')}</li>
                        <li>{t('Դժբախտ պատահարներից ապահովագրություն,')}</li>
                        <li>{t('Ապահովագրական պատահարի ժամանակ առաջացած բուժտրանսպորտային ծառայությունների ծախսերը,')}</li>
                        <li>{t('Հայրենադարձության (այդ թվում` մահվան դեպքում) հետ կապված ծախսերը,')}</li>
                        <li>{t('Ապահովագրական պատահարի մասին Աջակցող ընկերությանը տեղեկացնելիս իրականացված ծախսեր,')}</li>
                        <li>{t('Իրավաբանական խորհրդատվության ծախսեր:')}</li>
                      </ul>
                    </div>
                  </div>

                  {/* 4. Կոնսիերժ ծառայություն */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406803/83x111.png"
                        alt={t('Կոնսիերժ ծառայություն')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Կոնսիերժ ծառայություն')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>
                        {t(
                          'Անձնական օգնական, որն աշխարհի որ կետում էլ լինեք, օրվա որ ժամին էլ անհրաժեշտ լինի, պատրաստ է 24/7 տեղեկություն տրամադրել մի շարք ծառայությունների մասին և նույնիսկ ամրագրել դրանք: Եվ այդ ամենն` անվճար: Մանրամասներին կարող եք ծանոթանալ'
                        )}{' '}
                        <a href="#" className="text-purple-700 underline font-medium">
                          {t('այստեղ')}
                        </a>
                        :
                      </p>
                    </div>
                  </div>

                  {/* 5. Ինտերնետ ռոումինգ */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406826/83x111.png"
                        alt={t('Ինտերնետ ռոումինգ')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Ինտերնետ ռոումինգ')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 space-y-2.5 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>{t('1 GB անվճար ինտերնետ, ինչպես նաև 15% զեղչ տրամադրած ծավալը սպառելուց հետո:')}</p>
                      <p className="font-medium text-gray-900">{t('Անհրաժեշտ է`')}</p>
                      <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2 text-gray-600">
                        <li>{t('Ներբեռնել Flexiroam հավելվածը,')}</li>
                        <li>{t('Ընտրել քարտի, մուտքագրել քարտի 16 նիշանոց համարը և էլ. հասցեն` հաշիվ ստեղծելու համար,')}</li>
                        <li>{t('Սեղմել «Redeem Starter Plan» և ակտիվացնել էլեկտրոնային SIM քարտը,')}</li>
                        <li>{t('Հեռախոսի կարգավորումներ բաժնում ակտիվացնել Flexiroam Data Roaming-ը:')}</li>
                      </ul>
                    </div>
                  </div>

                  {/* 6. Արտարժույթի արտոնյալ կուրս */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406847/83x111.png"
                        alt={t('Արտարժույթի արտոնյալ կուրս')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Արտարժույթի արտոնյալ կուրս')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>
                        {t(
                          'ԱՄՆ Դոլար (USD) և Եվրո (EURO) արժույթների համար արտոնյալ փոխարժեքի տրամադրում: Մինչև 5 մլն ՀՀ դրամին համարժեք գործարքների դեպքում` գործող փոխարժեքից 0.5 դրամ արտոնյալ պայմաններ:'
                        )}
                      </p>
                    </div>
                  </div>

                  {/* 7. Պահատուփեր */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406871/83x111.png"
                        alt={t('Պահատուփեր')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Պահատուփեր')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>{t('50% զեղչ Evocabank-ում չհրկիզվող պահատուփերի համար:')}</p>
                    </div>
                  </div>

                  {/* 8. Cashback */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406895/83x111.png"
                        alt={t('Cashback')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Cashback')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 space-y-2.5 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2 text-gray-600">
                        <li>
                          {t(
                            '1.5% cashback արտասահմանում հյուրանոց, ավիատոմս, զբոսաշրջային գործակալություններ, ավտովարձույթ իրականացնելու, գնացքի տոմսեր գնելու համար,'
                          )}
                        </li>
                        <li>{t('0.5% cashback արտասահմանում իրականացրած անկանխիկ գործարքների համար,')}</li>
                        <li>{t('ամսական առավելագույնը 20,000 դրամի չափով,')}</li>
                        <li>
                          {t(
                            'Cashback-ը փոխանցվում է յուրաքանչյուր ամսվա մինչև 20-ը, նախորդ ամսվա ընթացքում կատարված և հաշվառված գործարքների համար:'
                          )}
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* 9. Հատուկ առաջարկ */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm min-w-0">
                    <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4 min-w-0">
                      <img
                        src="https://www.evoca.am/images-cache/cards/1/17480074406912/83x111.png"
                        alt={t('Հատուկ առաջարկ')}
                        className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0"
                      />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg break-words">
                        {t('Հատուկ առաջարկ')}
                      </h3>
                    </div>
                    <div className="lg:col-span-9 space-y-2.5 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
                      <p>{t('Պարբերաբար թարմացվող զեղչեր, ակցիաներ և այլ արտոնություններ Evocabank-ի և Mastercard-ի կողմից:')}</p>
                      <p>{t('Առաջարկների կարող եք ծանոթանալ հղումով`')}</p>
                      <p>
                        <a
                          href="https://benefits.evoca.am"
                          target="_blank"
                          rel="noreferrer"
                          className="text-purple-700 underline font-medium break-all"
                        >
                          benefits.evoca.am
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ներկառուցված Սլայդեր (Այլ քարտեր) */}
              <div className="w-full max-w-full overflow-x-clip py-6 sm:py-12 min-w-0">
                <div className="relative min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
                    <h2 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight break-words">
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
                        <div
                          onClick={() => handleNavigation(card.path)}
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
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          ) : (
            /* Սակագներ և դրույթներ աղյուսակ */
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden min-w-0">
              <div className="bg-gray-50 py-3 sm:py-4 px-4 sm:px-6 text-center font-bold text-gray-800 border-b border-gray-200 text-sm sm:text-lg break-words">
                {t('Evoca Master Card Travel')}
              </div>

              <div className="divide-y divide-gray-200 text-xs sm:text-sm min-w-0">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">{t('Քարտի տրամադրում')}</span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">0</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">{t('Քարտի տարեկան սպասարկում')}</span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">{t('16,000 ՀՀ դրամ')}</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">
                    {t('Քարտի տարեկան սպասարկում օտարերկրյա քաղաքացիների համար')}
                  </span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">{t('45,000 ՀՀ դրամ')}</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">{t('Կից քարտի տրամադրում')}</span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">0</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">
                    {t('Կից քարտի տարեկան սպասարկում (որպես կից քարտ տրամադրվում է Mastercard Gold)')}
                  </span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">{t('10,000 ՀՀ դրամ')}</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">{t('Քարտային հաշվի չվնազող մնացորդ')}</span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">0</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">
                    {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք')}
                  </span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">0</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">
                    {t('Քարտերով կանխիկի տրամադրում Բանկի ATM-ով և POS-ով')}
                  </span>
                  <div className="text-left sm:text-right font-semibold text-gray-900 space-y-0.5 shrink-0">
                    <div>{t('ՀՀ դրամ՝ 0.5%')}</div>
                    <div>{t('ԱՄՆ դոլար և եվրո՝ 1%')}</div>
                    <div>{t('Այլ արտարժույթ՝ 1%')}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">
                    {t('Քարտով կատարված գործարքների բողոքարկման հայտ')}
                  </span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">{t('5,000 ՀՀ դրամ')}</span>
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-3 sm:p-4 hover:bg-gray-50 gap-1 sm:gap-4 min-w-0">
                  <span className="text-gray-700 font-medium break-words">{t('Գերածախսի գծով տույժեր')}</span>
                  <span className="font-semibold text-gray-900 sm:text-right shrink-0">{t('20 % տարեկան')}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Ֆուտերը */}
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}