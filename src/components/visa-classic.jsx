import React, { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Header from './header';
import Footer from './footer';

export default function VisaClassic() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const [activeCurrency, setActiveCurrency] = useState('AMD');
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
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white flex flex-col">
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

      {/* Տակի հերո բլոկը՝ Բաց մոխրագույն ֆոնով (light gray) */}
      <div className="w-full max-w-full overflow-x-clip bg-[#f4f4f5] py-8 sm:py-12 px-3.5 sm:px-8 relative min-w-0">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
          <div className="max-w-xl mb-2 lg:mb-0 text-center lg:text-left min-w-0">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4 text-gray-900 break-words">
              {t('Visa Classic')}
            </h1>
            <p className="text-xs sm:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Կատարիր մինչև 20,000 ՀՀ դրամի անհպում գործարքներ Visa Classic քարտով՝ առանց PIN կոդի մուտքագրման:'
              )}
            </p>
          </div>
          <div className="w-full max-w-xs sm:max-w-md shrink-0">
            <img
              src="https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png"
              alt={t('Visa Classic')}
              className="w-full h-auto object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* Հիմնական բովանդակություն (Տեքստ/Աղյուսակ + Սակագների աջ բլոկ) */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-8 py-8 sm:py-12 flex flex-col lg:flex-row gap-8 sm:gap-12 w-full min-w-0 overflow-x-clip">
        {/* Ձախ կողմի բովանդակություն */}
        <div className="flex-1 space-y-6 min-w-0">
          {/* Ներքին տաբեր՝ Քարտի մասին / Սակագներ և դրույթներ */}
          <div className="flex gap-5 sm:gap-8 border-b border-gray-200 pb-3 mb-6 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`font-semibold text-sm sm:text-lg pb-1 relative cursor-pointer transition-colors whitespace-nowrap shrink-0 bg-transparent border-none ${
                activeTab === 'about' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              {t('Քարտի մասին')}
              {activeTab === 'about' && (
                <span className="absolute bottom-[-13px] left-0 w-full h-[3px] bg-[#5b06be] rounded-full" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('terms')}
              className={`font-semibold text-sm sm:text-lg pb-1 relative cursor-pointer transition-colors whitespace-nowrap shrink-0 bg-transparent border-none ${
                activeTab === 'terms' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-700'
              }`}
            >
              {t('Սակագներ և դրույթներ')}
              {activeTab === 'terms' && (
                <span className="absolute bottom-[-13px] left-0 w-full h-[3px] bg-[#5b06be] rounded-full" />
              )}
            </button>
          </div>

          {/* Պայմանական ռենդեր ըստ տաբերի */}
          {activeTab === 'about' ? (
            <div className="space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-base leading-relaxed break-words min-w-0">
              <p>
                <strong className="text-gray-900 font-bold">{t('Evoca Visa Classic')}</strong>{' '}
                {t(
                  'քարտն օժտված է դրամական միջոցների անվտանգության ապահովման բարձր մակարդակով։ Այն միջազգային payWave տեխնոլոգիայով աշխատող չիպային քարտ է, որի շնորհիվ սպասարկման կետերում քարտը հատուկ վճարային տերմինալների մեջ տեղադրելու անհրաժեշտություն չի առաջանում։ Սա նվազեցնում է քարտի հնարավոր կեղծման ռիսկը՝ ցանկացած վճարում դարձնելով պարզ, արագ և հեշտ: Պարզապես մոտեցրու քարտը հատուկ վճարային տերմինալներին, և գործարքը կհաստատվի հաշված վայրկյանների ընթացքում։'
                )}
              </p>
              <p>
                {t(
                  'Աշխարհի ցանկացած կետում, որտեղ էլ լինես, քո ֆինանսական միջոցները 24/7 սկզբունքով հասանելի կլինեն։ Դու կկարողանաս բանկոմատի միջոցով Evoca Visa Classic քարտից գումար կանխիկացնել և անկանխիկ վճարումներ կատարել աշխարհի բոլոր այն սպասարկման և առևտրի կետերում, որտեղ փակցված կլինի Visa տարբերանշանը։'
                )}
              </p>
              <p>
                {t(
                  'Քարտը կարող ես պատվիրել և ստանալ առանց բանկ այցելելու։ EvocaTOUCH հավելվածի միջոցով պարզ քայլերի հաջորդականությամբ կկարողանաս պատվիրել այն՝ նշելով այն հասցեն, որտեղից կցանկանաս ստանալ քարտը։ Կարևորելով մեր հաճախորդների ժամանակը՝ առաքման անվճար ծառայության միջոցով Հայաստանի ցանկացած կետում կտրամադրենք քո Evoca Visa Classic քարտը։'
                )}
              </p>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8 min-w-0">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 break-words">
                  {t('Վճարային քարտեր')}
                </h2>
                <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[680px]">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
                        <th className="p-3 sm:p-4 font-semibold break-words">
                          {t('Մատուցվող ծառայություններ')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold break-words">
                          {t('MasterCard Standard / Visa Classic')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold break-words">
                          {t('MasterCard Gold / Visa Gold')}
                        </th>
                        <th className="p-3 sm:p-4 font-semibold break-words">{t('Visa Business')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-700">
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
                          {t('(Ամսական սպասարկման վճարով քարտի պատվեր հնարավոր է իրականացնել միայն')}{' '}
                          <span className="text-purple-700 cursor-pointer underline">
                            {t('Բանկի մասնաճյուղերում')}
                          </span>
                          {t(')')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('MasterCard Gold՝ 1,500 ՀՀ դրամ')}{' '}
                          {t('(Ամսական սպասարկման վճարով քարտի պատվեր հնարավոր է իրականացնել միայն')}{' '}
                          <span className="text-purple-700 cursor-pointer underline">
                            {t('Բանկի մասնաճյուղերում')}
                          </span>
                          {t(')')}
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
                          {t(
                            '24.02.2022թ.-ից հետո Բանկի հաճախորդ դարձած օտարերկրյա ոչ ռեզիդենտ քաղաքացիների համար / Visa Business քարտի դեպքում օտարերկրյա քաղաքացիություն ունեցող Հայաստանում գրանցված անհատ ձեռնարկատերերի և իրավաբանական անձանց քարտի տարեկան սպասարկում'
                          )}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('15,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('45,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('30,000 ՀՀ դրամ')}</td>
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
                          {t('Կից քարտի տարեկան սպասարկում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('3,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('7,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտային հաշվի չվճարվող մնացորդ')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td colSpan={4} className="p-3 sm:p-4 font-bold text-gray-900 break-words">
                          {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան %')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('մինչև 5 մլն. ՀՀ դրամ')}
                        </td>
                        <td className="p-3 sm:p-4">0%</td>
                        <td className="p-3 sm:p-4">0%</td>
                        <td className="p-3 sm:p-4">0%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('5 մլն. ՀՀ դրամ և ավել')}
                        </td>
                        <td className="p-3 sm:p-4">1%</td>
                        <td className="p-3 sm:p-4">1%</td>
                        <td className="p-3 sm:p-4">1%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('արտարժույթ')}
                        </td>
                        <td className="p-3 sm:p-4">0%</td>
                        <td className="p-3 sm:p-4">0%</td>
                        <td className="p-3 sm:p-4">0%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('ԱՄՆ դոլար և եվրո')}
                        </td>
                        <td className="p-3 sm:p-4">0.5%</td>
                        <td className="p-3 sm:p-4">-</td>
                        <td className="p-3 sm:p-4">0.5%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Այլ արտարժույթ')}
                        </td>
                        <td className="p-3 sm:p-4">0.3%</td>
                        <td className="p-3 sm:p-4">-</td>
                        <td className="p-3 sm:p-4">0.3%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտերով կանխիկի տրամադրում Բանկի ATM-ով, քարտային հաշվից և POS տերմինալով (ՀՀ դրամ)')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('Ամսական մինչև 1,000,000 ՀՀ դրամ (ներառյալ)՝ Անվճար,')}
                          <br />
                          {t('1,000,000 ՀՀ դրամը գերազանցող մասի նկատմամբ՝ 0.2%,')}
                          <br />
                          {t('POS տերմինալով՝ 0.2%')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('MasterCard Gold՝ Ամսական մինչև 2,000,000 ՀՀ դրամ (ներառյալ)՝ Անվճար,')}
                          <br />
                          {t('2,000,000 ՀՀ դրամը գերազանցող մասի նկատմամբ՝ 0.2%,')}
                          <br />
                          {t('POS տերմինալով՝ 0.2%')}
                          <br />
                          {t('Visa Gold՝ 0.2%')}
                        </td>
                        <td className="p-3 sm:p-4">0.2%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտերով կանխիկի տրամադրում «Արփա» համակարգի անդամ հանդիսացող ՀՀ բանկերի ATM-ներով և POS-տերմինալներով')}
                        </td>
                        <td className="p-3 sm:p-4">0.8%</td>
                        <td className="p-3 sm:p-4">0.8%</td>
                        <td className="p-3 sm:p-4">0.8%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտերով կանխիկի տրամադրում օտարերկրյա բանկերի և «Արփա» համակարգի անդամ չհանդիսացող ՀՀ բանկերի ATM-ներով և POS-տերմինալներով')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('1% min 1,500 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1% min 1,500 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1% min 1,500 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Առևտրի կետերում Բանկի և այլ բանկերի POS տերմինալներով անկանխիկ գործարքների իրականացում')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի գործողության կասեցում')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի գործողության ապակասեցում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտի վերաթողարկում կորուստի, վնասելու կամ PIN ծածկագրի կորուստի դեպքում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('3,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('10,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('5,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('PIN ծածկագրի գեներացման հայտ')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտային հաշվի ամսական քաղվածքի տրամադրում')}
                        </td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                        <td className="p-3 sm:p-4">0</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Կանխիկի մուտքագրում «Արփա» համակարգի անդամ հանդիսացող բանկերի ATM-ով (ATM CASH-IN)')}
                        </td>
                        <td className="p-3 sm:p-4">0.6%</td>
                        <td className="p-3 sm:p-4">0.6%</td>
                        <td className="p-3 sm:p-4">0.6%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Գործարքի վերաբերյալ SMS հաղորդագրությունների ստացում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('Մինչև 5,000 ՀՀ դրամ գործարքներ՝ 20 ՀՀ դրամ,')}
                          <br />
                          {t('5,000 ՀՀ դրամը գերազանցող գործարքներ՝ 0')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('20 ՀՀ դրամ (մինչև 5,000 AMD) / 0 (ավելին)')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('20 ՀՀ դրամ (մինչև 5,000 AMD) / 0 (ավելին)')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Գերածախսի գծով տույժեր')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('20% տարեկան')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('20% տարեկան')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('20% տարեկան')}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td colSpan={4} className="p-3 sm:p-4 font-bold text-gray-900 break-words">
                          {t('Քարտից քարտ փոխանցումներ')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Բանկոմատների միջոցով՝ Բանկի վճարային քարտին')}
                        </td>
                        <td className="p-3 sm:p-4">0.3%</td>
                        <td className="p-3 sm:p-4">0.3%</td>
                        <td className="p-3 sm:p-4">0.3%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('«Արփա» համակարգի անդամ հանդիսացող այլ բանկերի և Արփա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին')}
                        </td>
                        <td className="p-3 sm:p-4">0.5%</td>
                        <td className="p-3 sm:p-4">0.5%</td>
                        <td className="p-3 sm:p-4">0.5%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('Նույն արժույթով քարտին՝ 0%,')}
                          <br />
                          {t('Տարբեր արժույթով քարտերին՝ 0.3%')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('0% (նույնը) / 0.3% (տարբեր)')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">
                          {t('0% (նույնը) / 0.3% (տարբեր)')}
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով «Արփա» համակարգի անդամ հանդիսացող այլ բանկերի և Արփա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին')}
                        </td>
                        <td className="p-3 sm:p-4">0.5%</td>
                        <td className="p-3 sm:p-4">0.5%</td>
                        <td className="p-3 sm:p-4">0.5%</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Վարկային սահմանաչափի տրամադրման հայտի ուսումնասիրման միջնորդավճար')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('2,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('2,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('2,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Գործող վարկային սահմանաչափի ավելացման հայտի ուսումնասիրման միջնորդավճար')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000 ՀՀ դրամ')}</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                          {t('Կանխիկի տրամադրման առավելագույն սահմանաչափ')}
                        </td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('2,000,000 ՀՀ դրամ')}</td>
                        <td className="p-3 sm:p-4 break-words">{t('1,000,000 ՀՀ դրամ')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Նոր ավելացված բաժիններ՝ ըստ նկարների */}
              <div className="space-y-6 min-w-0">
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 break-words">
                    {t(
                      'Բանկի վիրտուալ տերմինալների միջոցով տեղական՝ լոկալ, քարտից-քարտ (card-to card) փոխանցումների սպասարկման միջնորդավճար'
                    )}
                  </h3>
                  <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm w-full">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
                          <th className="p-3 sm:p-4 font-semibold break-words">
                            {t('Բանկի տերմինալների միջոցով')}
                          </th>
                          <th className="p-3 sm:p-4 font-semibold break-words">{t('Պայմաններ')}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 text-gray-700">
                        <tr>
                          <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                            {t('Բանկի կողմից թողարկված քարտերով իրականացվող գործարքներ')}
                          </td>
                          <td className="p-3 sm:p-4">0</td>
                        </tr>
                        <tr>
                          <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                            {t('Արփա անդամ և H2H միացումով Արփա պրոցեսինգային կենտրոնի հետ աշխատող բանկերի կողմից թողարկված քարտերով')}
                          </td>
                          <td className="p-3 sm:p-4">0.5%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 break-words">
                    {t(
                      'Բանկի վիրտուալ տերմինալների միջոցով Visa Direct և Money Send ծառայության սպասարկման միջնորդավճար'
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-gray-800 mb-2 break-words">
                    {t('Բանկի Arca, Visa և Mastercard քարտերից փոխանցման սակագին')}
                  </p>
                  <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm w-full">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
                          <th className="p-3 sm:p-4 font-semibold break-words">{t('Visa Direct')}</th>
                          <th className="p-3 sm:p-4 font-semibold break-words">
                            {t('Mastercard Money Send')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 text-gray-700">
                        <tr>
                          <td className="p-3 sm:p-4 break-words">
                            {t(
                              '1.0 % (սպասարկման միջնորդավճար) + Բանկի տվյալ քարտի համար գործող card-to card միջնորդավճար նվազագույնը 1,000 ՀՀ դրամ'
                            )}
                          </td>
                          <td className="p-3 sm:p-4 break-words">
                            {t(
                              '1.0% (սպասարկման միջնորդավճար) + Բանկի տվյալ քարտի համար գործող card-to card միջնորդավճար նվազագույնը 1,000 ՀՀ դրամ'
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 break-words">
                    {t('Քարտից մեկ օրվա ընթացքում իրականացվող գործարքների սահմանաչափ և գործարքների քանակ')}
                  </h3>
                  <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm w-full">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px]">
                      <tbody className="divide-y divide-gray-200 text-gray-700">
                        <tr>
                          <td className="p-3 sm:p-4 font-medium text-gray-900 w-1/2 break-words">
                            {t('Մեկ գործարքի առավելագույն սահմանաչափ')}
                          </td>
                          <td className="p-3 sm:p-4 w-1/2 break-words">
                            {t('250,000 ՀՀ դրամ')}
                            <br />
                            {t('500 ԱՄՆ դոլար')}
                            <br />
                            {t('400 Եվրո')}
                            <br />
                            {t('6,000 Ռուբլի')}
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                            {t('Մեկ հաճախորդի՝ տվյալ վճարային համակարգով գործարքների քանակի առավելագույն օրական սահմանաչափ')}
                          </td>
                          <td className="p-3 sm:p-4">5</td>
                        </tr>
                        <tr>
                          <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                            {t('Մեկ հաճախորդի՝ տվյալ վճարային համակարգով գործարքների ծավալի օրական առավելագույն սահմանաչափ')}
                          </td>
                          <td className="p-3 sm:p-4 break-words">
                            {t('1,000,000 ՀՀ դրամ')}
                            <br />
                            {t('2,000 ԱՄՆ դոլար')}
                            <br />
                            {t('1,600 Եվրո')}
                            <br />
                            {t('26,000 Ռուբլի')}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 break-words">
                    {t(
                      'Այլ բանկերի կողմից թողարկված վճարային քարտերի սակագներ (բացառությամբ MIR համակարգի քարտերի)'
                    )}
                  </h3>
                  <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm w-full">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
                          <th className="p-3 sm:p-4 font-semibold break-words">
                            {t('Մատուցվող ծառայություններ')}
                          </th>
                          <th className="p-3 sm:p-4 font-semibold break-words">
                            {t(
                              'Արփա համակարգի անդամ չհանդիսացող, H2H կապուղով Արփա համակարգի հետ չաշխատող բանկերի կողմից թողարկված քարտերով (բացառությամբ MIR համակարգի քարտերի) կանխիկացում'
                            )}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 text-gray-700">
                        <tr>
                          <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                            {t('Բանկի բանկոմատներից կանխիկացում')}
                          </td>
                          <td className="p-3 sm:p-4 break-words">
                            {t('1.5 % min 1,000 ՀՀ սպասարկման միջնորդավճար')}
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3 sm:p-4 font-medium text-gray-900 break-words">
                            {t('Բանկի POS-տերմինալներից կանխիկացում')}
                          </td>
                          <td className="p-3 sm:p-4 break-words">
                            {t('3 %, min 2,000 ՀՀ դրամ սպասարկման միջնորդավճար')}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 sm:space-y-3 text-xs text-gray-600 leading-relaxed break-words min-w-0">
                <p>
                  <sup className="font-semibold text-purple-700">[1]</sup>{' '}
                  {t(
                    'MasterCard Standard, Visa Classic, MasterCard Gold, Visa Gold և VISA Infinite տեսակի վճարային քարտերը տրամադրվում են ֆիզիկական անձանց, իսկ Visa Business տեսակի վճարային քարտերը՝ իրավաբանական անձանց:'
                  )}
                </p>
                <p>
                  {t(
                    'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվերդրաֆտի) առկայությամբ վճարային քարտերի քարտային հաշիվներով (առանց վճարային քարտի առկայության) իրականացվող ցանկացած գործարքի համար գործում է սույն գլխով սահմանված՝ վճարային քարտերի համար սահմանված սակագները (Սակագինը կիրառվում է միայն 01/06/2018թ.-ից ներառյալ տրամադրվող վճարային քարտերի համար):'
                  )}
                </p>
                <p>
                  {t(
                    'Աշխատավարձային վճարային քարտերի տրամադրման և սպասարկման սակագները սահմանվում են քարտապանի գործատուի հետ կնքված պայմանագրով: Բանկի վարչության որոշմամբ կարող են սահմանվել վճարային քարտերի տրամադրման այլ պայմաններ և սակագներ:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[2]</sup>{' '}
                  {t('Visa Gold քարտերի թողարկումը դադարեցվել է 25.11.2024թ.-ից:')}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[3]</sup>{' '}
                  {t('Քարտի 5 տարվա սպասարկման վճարը գանձվում է միանվագ՝ քարտի բացման պահին:')}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[4]</sup>{' '}
                  {t(
                    'Օտարերկրյա քաղաքացիների համար գործում է նշված սակագնի հնգապատիկը, ընդ որում լրացուցիչ քարտերը կտրամադրվեն նախապես երեք տարվա միջնորդավճարը վճարելու պայմանով:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[5]</sup>{' '}
                  {t(
                    'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվերդրաֆտի) առկայությամբ քարտերի համար 1 %:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[6]</sup>{' '}
                  {t(
                    'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվերդրաֆտի) առկայությամբ քարտերի համար 1.5 %:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[7]</sup>{' '}
                  {t(
                    'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվերդրաֆտի) առկայությամբ քարտերի համար 1.5 % min 2,500 ՀՀ դրամ:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[8]</sup>{' '}
                  {t('Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ:')}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[9]</sup>{' '}
                  {t(
                    'Սակագինը գործում է նաև գործարքի մերժման դեպքում ուղարկված SMS հաղորդագրության համար՝ անկախ գործարքի գումարի չափից:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[10]</sup>{' '}
                  {t(
                    'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվերդրաֆտի) առկայությամբ քարտերի համար 1%:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[11]</sup>{' '}
                  {t(
                    'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվերդրաֆտի) առկայությամբ քարտերի համար 1.5%:'
                  )}
                </p>
                <p>
                  <sup className="font-semibold text-purple-700">[12]</sup>{' '}
                  {t(
                    'Գանձվում է միայն այն դեպքում, երբ բողոքարկման գործընթացի արդյունքում պարզվել է, որ գործարքը կատարվել է հաճախորդի կողմից կամ հաճախորդի կողմից քարտի օգտագործման կանոնների խախտման հետևանքով:'
                  )}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Աջ կողմի սակագների բլոկ */}
        <div className="w-full lg:w-[480px] shrink-0 bg-white rounded-2xl border border-gray-100 shadow-lg p-4 sm:p-6 h-fit min-w-0">
          <div className="flex gap-2 mb-5 sm:mb-6 border-b pb-4">
            {['AMD', 'USD', 'EUR', 'RUB'].map((cur) => (
              <button
                type="button"
                key={cur}
                onClick={() => setActiveCurrency(cur)}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-bold flex items-center justify-center transition-all cursor-pointer text-sm sm:text-base ${
                  activeCurrency === cur
                    ? 'bg-[#5b06be] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cur === 'AMD' ? '֏' : cur === 'USD' ? '$' : cur === 'EUR' ? '€' : '₽'}
              </button>
            ))}
          </div>

          <div className="space-y-3 sm:space-y-4 break-words">
            <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100 text-xs sm:text-sm">
              <span className="text-gray-900 font-semibold text-base sm:text-lg shrink-0">0.2%</span>
              <span className="text-gray-600 text-right">
                {t('Կանխիկացում բանկի կանխիկացման կետերում')}
              </span>
            </div>
            <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100 text-xs sm:text-sm">
              <span className="text-gray-900 font-semibold text-base sm:text-lg shrink-0">0.8%</span>
              <span className="text-gray-600 text-right">
                {t('Կանխիկացում Արքա անդամ բանկերի կանխիկացման կետերում')}
              </span>
            </div>
            <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100 text-xs sm:text-sm">
              <div className="shrink-0">
                <span className="text-[10px] sm:text-xs text-purple-600 block">
                  {t('min 1,500 ֏')}
                </span>
                <span className="text-gray-900 font-semibold text-base sm:text-lg">1%</span>
              </div>
              <span className="text-gray-600 text-right">
                {t('Կանխիկացում Արքա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
              </span>
            </div>
            <div className="flex justify-between items-center gap-3 py-3 border-b border-gray-100 text-xs sm:text-sm">
              <span className="text-gray-900 font-semibold text-base sm:text-lg shrink-0">
                5,000 ֏
              </span>
              <span className="text-gray-600 text-right">{t('Տարեկան սպասարկում')}</span>
            </div>
            <div className="flex justify-between items-center gap-3 py-3 text-xs sm:text-sm">
              <span className="text-gray-900 font-semibold text-base sm:text-lg shrink-0">
                15,000 ֏
              </span>
              <span className="text-gray-600 text-right">
                {t('Տարեկան սպասարկում օտարերկրյա քաղաքացիների համար')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Վերադարձման կոճակ, ընթացիկ էջի ցուցիչ և նավիգացիա */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-8 pb-6 sm:pb-8 flex flex-col gap-3 w-full min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all font-medium text-xs sm:text-sm shadow-sm cursor-pointer shrink-0 bg-white"
          >
            <span>←</span>
            <span>{t('Վերադառնալ')}</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t('Visa Classic')}</span>
            <span className="text-purple-600 truncate">{location.pathname}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 break-words min-w-0">
          <span className="cursor-pointer hover:text-gray-800">🏠</span>
          <span>›</span>
          <span className="cursor-pointer hover:text-gray-800">{t('Անհատ')}</span>
          <span>›</span>
          <span className="cursor-pointer hover:text-gray-800">{t('Քարտեր')}</span>
          <span>›</span>
          <span className="cursor-pointer hover:text-gray-800">{t('Քարտեր')}</span>
          <span>›</span>
          <span className="cursor-pointer hover:text-gray-800">{t('Visa')}</span>
          <span>›</span>
          <span className="text-gray-800 font-medium">{t('Visa Classic')}</span>
        </div>
      </div>

      {/* Ներկառուցված Սլայդեր (Այլ քարտեր) */}
      <div className="w-full max-w-full overflow-x-clip bg-gray-50 py-8 sm:py-12 mt-auto min-w-0">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-8 min-w-0">
          <div className="relative min-w-0">
            <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight break-words">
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

      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}