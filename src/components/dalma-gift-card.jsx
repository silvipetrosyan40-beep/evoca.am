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

export default function DalmaGiftCard() {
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
              {t('Dalma Gift Card')}
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed break-words">
              {t('Նվեր ընտրելն այլևս դժվար չէ:')}
            </p>
          </div>
          <div className="w-56 sm:w-72 md:w-80 shrink-0 md:rotate-6 md:hover:rotate-0 transition-transform duration-300">
            <img
              src="https://www.evoca.am/images-cache/cards/1/17404717113297/415x261.png"
              alt={t('Dalma Gift Card')}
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
          <span>{t('Նվեր քարտեր')}</span>
          <span>›</span>
          <span className="text-purple-700 font-medium">{t('Dalma Gift Card')}</span>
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
            {t('Տրամադրման պայմանները')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('service')}
            className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent ${
              activeTab === 'service'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Սպասարկման պայմանները')}
          </button>
        </div>

        {/* 1. Քարտի մասին բովանդակություն */}
        {activeTab === 'about' && (
          <div className="space-y-8 sm:space-y-12 min-w-0">
            <div className="space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-base leading-relaxed break-words min-w-0">
              <p>
                <strong className="text-purple-600 font-medium">{t('Evocabank-')}</strong>
                {t('ը Dalma Garden Mall-ի հետ համատեղ ներկայացնում է')}{' '}
                <span className="text-purple-600 font-medium">{t('Dalma Gift Card-ը։')}</span>
              </p>
              <p>
                {t(
                  '21-րդ դարում տոներին Gift քարտ նվիրելը նորաձև է դարձել։ Դու որոշում՝ որքան գումար տալ, նրանք որոշում՝ որտեղ ծախսել:'
                )}
              </p>
              <p>
                <span className="text-purple-600 font-medium">{t('Dalma Gift Card')}</span>{' '}
                {t(
                  'ը նվերի իդեալական տարբերակ է, որը համապատասխանում է նվեր ընտրելու քո բոլոր պահանջներին։ Ընտրիր միայն քարտի գումարի չափը՝ 10,000-2,000,000 ՀՀ դրամի սահմաններում։'
                )}
              </p>
              <p>
                {t(
                  'Քարտը հնարավորություն է տալիս գնումներ կատարել Dalma Garden Mall-ի խանութ-սրահների, սննդի, սպասարկման և ժամանցի բոլոր կետերում: Այն նախատեսված է բացառապես անկանխիկ տարբերակով գնումներ կատարելու համար քարտի ձեռքբերման օրվանից սկսած՝ 6 ամսվա ընթացքում։'
                )}
              </p>

              <h2 className="text-lg sm:text-xl font-bold text-purple-900 mb-3 sm:mb-4 break-words">
                {t('Ինչպե՞ս ձեռք բերել Dalma Gift Card-ը:')}
              </h2>

              <div className="space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-base leading-relaxed">
                <p>
                  <strong className="text-purple-900">{t('Dalma Gift Card')}</strong>{' '}
                  {t(
                    'կարելի է ձեռք բերել Dalma Garden Mall-ի ինֆոկետից կամ Evocabank-ի մասնաճյուղերից (բացառությամբ՝ Էրեբունի, Հանրապետության և Yerevan Mall մասնաճյուղերի)՝ ներկայացնելով անձնագիր կամ ID քարտ։ Քարտը տրամադրվում է հենց տեղում՝ նորաոճ փաթեթավորմամբ։'
                  )}
                </p>

                <p>
                  {t(
                    'Նվեր քարտը կարող ես պատվիրել նաև օլայն՝ Evocabank-ի կամ Dalma Garden Mall-ի պաշտոնական կայքերի միջոցով՝ մուտքագրելով համապատասխան գումարը քարտին։'
                  )}
                </p>

                <p>
                  {t(
                    'Մենք այն անվճար կմոտեցնենք Evocabank-ի քո նախընտրած մասնաճյուղ կամ կառաքենք քո կողմից նշված հասցեով։ Քարտը օլայն պատվիրելու դեպքում, այն կտրամադրվի հաջորդ աշխատանքային օրը։ Առաքման արժեքը՝ 1,000 ՀՀ դրամ։'
                  )}
                </p>
              </div>

              {/* QR կոդի բաժին */}
              <div className="pt-5 sm:pt-6 border-t border-gray-100 flex flex-col items-center justify-center text-center space-y-3 sm:space-y-4">
                <p className="text-gray-700 text-xs sm:text-base font-medium">
                  {t('Կարող ես քարտը պատվիրել նաև սկանավորելով QR կոդը.')}
                </p>

                <div className="p-3 bg-purple-50/50 rounded-2xl border border-purple-100 inline-block">
                  <img
                    src="https://www.evoca.am/file_manager/Gift%20Card/evoca_dalma_gift_card-1024.jpeg"
                    alt={t('Dalma Gift Card QR Code')}
                    className="w-32 h-32 sm:w-44 sm:h-44 object-contain mx-auto"
                  />
                </div>
              </div>
            </div>

            {/* Նկարը՝ վրայի գրվածքով (իր տեղում՝ տեքստից ներքև, ամբողջ լայնությամբ) */}
            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-md my-4 sm:my-6 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/cards/1/16131362596808/1920x527.jpg"
                alt={t('Dalma Gift Card Packaging')}
                className="w-full h-auto max-h-[400px] object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 bg-black/25">
                <p className="text-white text-center font-bold text-xs sm:text-lg lg:text-xl drop-shadow-md max-w-xl leading-relaxed break-words">
                  {t(
                    'Քարտը տրամադրվում է գեղեցիկ փաթեթավորմամբ` դառնալով ցանկալի նվեր յուրաքանչյուրի համար։'
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. Տրամադրման պայմաններ բովանդակություն (Աղյուսակ) */}
        {activeTab === 'tariffs' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 space-y-6 min-w-0">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse text-xs sm:text-base min-w-[460px]">
                <thead>
                  <tr className="border-b border-gray-200 text-purple-900 bg-purple-50/50">
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold break-words">
                      {t('Քարտի տեսակ')}
                    </th>
                    <th className="py-3 px-3 sm:py-3.5 sm:px-4 font-semibold text-center break-words">
                      {t('Arca Gift card')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի արժույթ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Նվեր քարտի համալրման գումար')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-xs sm:text-sm text-gray-900 space-y-1 break-words">
                      <div>
                        • {t('Նվազագույնը՝')} <strong>{t('10,000 ՀՀ դրամ')}</strong>
                      </div>
                      <div>
                        • {t('Առավելագույնը՝')} <strong>{t('2,000,000 ՀՀ դրամ')}</strong>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության ժամկետ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('Քարտի թողարկման պահից 6 ամիս')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Dalma Gift քարտով կատարվող գործարքներ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-xs sm:text-sm text-gray-900 break-words">
                      {t(
                        '«Դալմա Գարդեն Մոլ» ՍՊԸ կազմակերպության տարածքում տեղադրված POS-տերմինալներով միայն անկանխիկ վճարումներ կատարելու նպատակով: Քարտը համարվում է վավերական Քարտի դիմերեսին նշված ժամկետի սահմաններում:'
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Կանխիկացում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('Չի թույլատրվում')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի չնվազող մնացորդ')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('Չի սահմանվում')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center font-semibold text-gray-900">
                      0%
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Ապրանքների և ծառայությունների դիմաց անկանխիկ վճարման միջնորդավճար')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 font-semibold break-words">
                      {t('Անվճար')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության կասեցում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 font-semibold break-words">
                      {t('Անվճար')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում')}
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('20% տարեկան')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 font-medium text-gray-700 break-words">
                      {t('Ակտիվացված Քարտի գործողության ժամկետի ավարտից հետո ամսական սպասարկման վճար:')}
                      <sup>[1]</sup>
                    </td>
                    <td className="py-3 px-3 sm:py-3.5 sm:px-4 text-center text-gray-900 break-words">
                      {t('10% ժամկետի ավարտի օրվա դրությամբ քարտային հաշվի մնացորդի նկատմամբ')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. Սպասարկման պայմաններ բովանդակություն */}
        {activeTab === 'service' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 space-y-4 sm:space-y-6 min-w-0 break-words">
            <h2 className="text-lg sm:text-xl font-bold text-purple-900 mb-3 sm:mb-6">
              {t('Սպասարկման պայմաններ')}
            </h2>

            <ul className="space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-base list-disc list-inside leading-relaxed">
              <li className="pl-2">{t('Քարտը տրամադրվում է անվճար:')}</li>
              <li className="pl-2">
                {t(
                  'Քարտի լիցքավորումն իրականացվում է Բանկի, ինչպես նաև այլ վճարային տերմինալների միջոցով, ընդ որում՝ Բանկի վճարային տերմինալների միջոցով լիցքավորում իրականացնելիս միջնորդավճար չի գանձվում:'
                )}
              </li>
              <li className="pl-2">
                {t('Քարտի մնացորդի նկատմամբ Բանկի կողմից տոկոսագումար չի վճարվում:')}
              </li>
              <li className="pl-2">
                {t(
                  'Քարտի գործողության ժամկետը նշված է դրա դիմերեսին, այն կարող է օգտագործվել մինչև նշված ամսվա վերջին օրը ներառյալ:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Քարտը նվեր ստացած անձը պարտավոր է Քարտի գործողության ժամկետում ներկայանալ Դալմա Գարդեն Մոլ՝ անձը հաստատող փաստաթղթով և Բանկի հետ կնքել Վճարային քարտի պատվիրման հայտ-պայմանագիր՝ ակտիվացնելով Քարտը:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Քարտի գործողության ժամկետի ընթացքում Նվեր քարտ ստացած անձի կողմից Դալմա Գարդեն Մոլ չներկայանալու և Քարտը չակտիվացնելու դեպքում Քարտի գումարը ենթակա չէ վերադարձման:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Ակտիվացված Քարտի գործողության ժամկետի ավարտից հետո Բանկը սկսում է հաշվարկել ամսական 10% (տասը տոկոս) սպասարկման վճար՝ ժամկետի ավարտի օրվա դրությամբ քարտային հաշվի մնացորդի նկատմամբ:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Մնացորդային գումարը կարող է տրամադրվել բացառապես մնացորդի տեղափոխման միջոցով այլ Նվեր քարտի՝ Հաճախորդի /Նվեր Քարտը ստացած քարտապանի/ դիմումի հիման վրա: Ընդ որում, մնացորդի տեղափոխում այլ Նվեր քարտի կատարվում է բացառապես արդեն իսկ Հաճախորդին կցված և ժամկետանց/կորցրած/վնասված Նվեր քարտերի կամ չկցագրված, սակայն գործողության ժամկետի մեջ գտնվող քարտերի դեպքում, երբ հնարավոր է նույնականացնել գնող հաճախորդին, ով նշված դեպքում իրավասու է ներկայացնել մնացորդի տեղափոխման դիմումը: Գործարքի համար Բանկի կողմից գանձվում է համապատասխան միջնորդավճար:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Բանկը պատասխանատվություն չի կրում այն վնասի համար, որը Դիմումատուն կրել է Քարտը կորցնելու, Դիմումատուի կողմից Քարտն ու PIN կոդն այլ անձին փոխանցելու, ինչպես նաև Քարտի գործողության ժամկետի ավարտի հետևանքով:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Բանկը պատասխանատվություն չի կրում իր հսկողության տիրույթից դուրս տեղի ունեցած իրադարձությունների համար:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Դիմումատուն պարտավոր է նվեր ստացողին պարզաբանել Նվեր քարտի օգտագործման կանոնները և սույն Պայմանները:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Դիմումատուն տալիս է Բանկից գովազդային և տեղեկատվական հաղորդագրություններ ստանալու համաձայնություն:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Բանկը և Դիմումատուն կրում են պատասխանատվություն ՀՀ օրենսդրությամբ սահմանված դեպքերում և կարգով:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Բանկը և Դիմումատուն ժամանակավորապես ազատվում են պարտավորությունների կատարումից՝ ՀՀ օրենսդրությամբ որպես ֆորս-մաժորային ճանաչված իրադարձությունների առաջացման դեպքում և ընթացքում:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Սույն պայմաններով չկարգավորվող հարցերը կարգավորվում են Բանկի ներքին այլ իրավական ակտերով:'
                )}
              </li>
              <li className="pl-2">
                {t(
                  'Դիմում-Պայմանագրի շրջանակներում առաջացած վեճերն ու տարաձայնությունները լուծվում են երկկողմանի համաձայնության սկզբունքով: Համաձայնության չգալու դեպքում, վեճերը լուծվում են ՀՀ օրենսդրությամբ սահմանված կարգով:'
                )}
              </li>
            </ul>
          </div>
        )}

        {/* Այլ քարտեր (Սլայդեր) */}
        <div className="mt-8 sm:mt-10 min-w-0">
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