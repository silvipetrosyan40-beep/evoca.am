import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Header from './header';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/navigation';

export default function Giftcard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('about');

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInitialized, setSwiperInitialized] = useState(false);

  useEffect(() => {
    if (prevRef.current && nextRef.current) {
      setSwiperInitialized(true);
    }
  }, []);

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
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12 w-full max-w-full overflow-x-clip min-w-0">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-5 sm:p-12 border border-gray-100 relative overflow-hidden min-w-0">
          <div className="space-y-4 sm:space-y-6 z-10 text-center lg:text-left min-w-0">
            <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 tracking-tight break-words">
              {t('Evoca Gift Card')}
            </h1>
            <p className="text-gray-600 text-sm sm:text-xl leading-relaxed break-words">
              {t('Գնիր Evoca Gift Card, և լավագույն նվերը կլինի քոնը:')}
            </p>
          </div>

          {/* Քարտի պատկերը */}
          <div className="flex justify-center items-center min-w-0 z-10">
            <div className="w-full max-w-[260px] sm:max-w-xs shadow-2xl rounded-xl sm:rounded-2xl overflow-hidden bg-white p-2">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png"
                alt={t('Black Gift Card')}
                className="w-full h-auto object-contain rounded-lg sm:rounded-xl"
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
                ? 'border-b-2 border-[#5b21b6] text-[#5b21b6] font-bold'
                : 'text-gray-400 hover:text-gray-700 border-b-2 border-transparent'
            }`}
          >
            {t('Քարտի մասին')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`pb-3 -mb-px cursor-pointer whitespace-nowrap shrink-0 transition-colors bg-transparent border-t-0 border-x-0 ${
              activeTab === 'terms'
                ? 'border-b-2 border-[#5b21b6] text-[#5b21b6] font-bold'
                : 'text-gray-400 hover:text-gray-700 border-b-2 border-transparent'
            }`}
          >
            {t('Տրամադրման պայմանները')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('service')}
            className={`pb-3 -mb-px cursor-pointer whitespace-nowrap shrink-0 transition-colors bg-transparent border-t-0 border-x-0 ${
              activeTab === 'service'
                ? 'border-b-2 border-[#5b21b6] text-[#5b21b6] font-bold'
                : 'text-gray-400 hover:text-gray-700 border-b-2 border-transparent'
            }`}
          >
            {t('Սպասարկման պայմանները')}
          </button>
        </div>

        {/* ԲԱԺԻՆ 1: Քարտի մասին */}
        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12 text-gray-700 leading-relaxed text-sm sm:text-lg break-words min-w-0">
            <div className="text-center space-y-4">
              <p className="text-base sm:text-2xl font-medium text-gray-900">
                {t('Նվերը դառնում է հատկապես կարևոր, երբ համապատասխանում է նվեր ստացողի ցանկություններին։')}{' '}
                <strong className="text-[#5b21b6]">{t('Evoca Gift Card')}</strong>
                {t('-ը երբեք չի հիասթափեցնի. այն իդեալական նվեր է: Քարտը հարմար է բոլոր առիթների համար՝')}
              </p>

              <div className="flex flex-wrap justify-center gap-2 sm:gap-4 pt-2 sm:pt-4 text-[#5b21b6] font-semibold text-xs sm:text-base">
                <span className="bg-purple-50 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl">{t('Ամանոր')}</span>
                <span className="bg-purple-50 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl">{t('Մարտի 8')}</span>
                <span className="bg-purple-50 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl">{t('Սիրո տոն')}</span>
                <span className="bg-purple-50 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl">{t('Ծննդյան օր')}</span>
                <span className="bg-purple-50 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl">{t('Հարսանիք')}</span>
              </div>
            </div>

            <div className="bg-gray-50 p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-gray-100 text-center space-y-2.5 sm:space-y-3">
              <p className="font-medium text-gray-900 text-sm sm:text-lg">
                {t('Դու պարզապես ընտրում ես գումարի չափը, իսկ ստացողը՝ իր նվերը։')}
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                {t('Քարտը տրամադրվում է տեղում՝ դիմելու պահին, կամ առաքման միջոցով պատվիրելուց հետո 1 աշխատանքային օրվա ընթացքում։')}
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6 pt-4 sm:pt-6">
              <h3 className="text-base sm:text-xl font-bold text-gray-900 text-center break-words">
                {t('Ընտրիր Evoca Gift Card-ի քո սիրելի դիզայնը՝ Violet կամ Black:')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 pt-2 sm:pt-4">
                <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-3 sm:space-y-4 min-w-0">
                  <img
                    src="https://www.evoca.am/file_manager/Gift%20Card/gift22.png"
                    alt={t('Violet Gift Card')}
                    className="w-full max-h-40 sm:max-h-48 object-contain"
                  />
                  <span className="text-[#5b21b6] font-bold text-sm sm:text-base">{t('Violet Gift Card')}</span>
                </div>
                <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-3 sm:space-y-4 min-w-0">
                  <img
                    src="https://www.evoca.am/file_manager/Gift%20Card/gift11.png"
                    alt={t('Black Gift Card')}
                    className="w-full max-h-40 sm:max-h-48 object-contain"
                  />
                  <span className="text-[#5b21b6] font-bold text-sm sm:text-base">{t('Black Gift Card')}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8 pt-6 border-t border-gray-100">
              <div className="text-center space-y-4">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg break-words">
                  {t('Քարտը կարող ես ձեռք բերել հետևյալ փաթեթավորմամբ՝')}
                </h3>
                <div className="flex justify-center">
                  <img
                    src="https://www.evoca.am/file_manager/Gift%20Card/GIFTCARD-WEB2.png"
                    alt={t('Evoca Gift Card Box')}
                    className="w-full max-w-xs sm:max-w-sm max-h-56 sm:max-h-64 object-contain rounded-2xl shadow-sm border border-gray-100 p-2 bg-gray-50"
                    onError={(e) => {
                      e.target.src = 'https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png';
                    }}
                  />
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#5b21b6]">{t('Ի՞նչ առավելություններ կտա քարտը:')}</h3>
                <ul className="space-y-2 sm:space-y-3 list-disc pl-5 text-gray-700 text-xs sm:text-base">
                  <li>{t('Ընտրության ազատություն')}</li>
                  <li>{t('Գեղեցիկ դիզայն և փաթեթավորում')}</li>
                  <li>{t('Ժամանակի խնայողություն')}</li>
                  <li>{t('Սխալ ընտրության բացառում')}</li>
                </ul>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#5b21b6]">{t('Ինչպե՞ս պատվիրել քարտը:')}</h3>
                <p className="leading-relaxed text-xs sm:text-base">
                  <strong className="text-[#5b21b6]">{t('Evoca Gift Card')}</strong>{' '}
                  {t(
                    'կարելի է ձեռք բերել Evocabank-ի մասնաճյուղերից (բացառությամբ՝ Էրեբունի մասնաճյուղի)՝ ներկայացնելով անձնագիր կամ ID քարտ: Քարտը տրամադրվում է հենց տեղում՝ նորաոճ փաթեթավորմամբ:'
                  )}
                </p>
                <p className="leading-relaxed text-xs sm:text-base">
                  {t(
                    'Նվեր քարտը կարողես պատվիրել նաև օնլայն՝ Evocabank-ի պաշտոնական կայքի միջոցով՝ մուտքագրելով համապատասխան գումարը քարտին:'
                  )}
                </p>
                <p className="leading-relaxed text-xs sm:text-base">
                  {t(
                    'Մենք այն անվճար կմոտեցնենք Evocabank-ի քո նախընտրած մասնաճյուղ կամ կառաքենք քո կողմից նշված հասցեով: Քարտը օնլայն պատվիրելու դեպքում, այն կտրամադրվի հաջորդ աշխատանքային օրը: Առաքման արժեքը՝'
                  )}{' '}
                  <span className="font-semibold text-gray-900">{t('1,000 ՀՀ դրամ')}</span>:
                </p>
                <p className="leading-relaxed text-xs sm:text-base">
                  {t('Քարտը կարողես լիցքավորել')}{' '}
                  <span className="font-semibold text-gray-900">{t('10,000 ՀՀ դրամից մինչև 1,000,000 ՀՀ դրամ')}</span>{' '}
                  {t('՝ քո նախընտրած գումարի չափով:')}
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#5b21b6]">{t('Ինչպե՞ս ակտիվացնել քարտը:')}</h3>
                <p className="leading-relaxed text-xs sm:text-base">
                  {t('Evoca Gift Card-ը կարողես ակտիվացնել Evocabank-ի ցանկացած մասնաճյուղում կամ EvocaTOUCH հավելվածի միջոցով:')}
                </p>
                <p className="leading-relaxed text-xs sm:text-base">
                  {t('Քարտի ակտիվացման համար անհրաժեշտ է անձնագիր:')}
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#5b21b6]">{t('Որտե՞ղ կարելի է օգտագործել քարտը:')}</h3>
                <p className="leading-relaxed text-xs sm:text-base">
                  {t(
                    'Evoca Gift Card-ով կարողես վճարել ցանկացած POS և V-POS տերմինալով՝ խանութներում, սրճարաններում, զվարճանքի կենտրոններում, սուպերմարկետներում, օնլայն խանութներում:'
                  )}
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#5b21b6]">
                  {t('Ինչո՞ւ նվիրել Evoca Gift Card, այլ ոչ կանխիկ գումար:')}
                </h3>
                <p className="leading-relaxed text-xs sm:text-base">
                  {t(
                    'Evoca Gift Card-ն ուղղակի իդեալական նվեր է. չէ՞ որ գեղեցիկ փաթեթավորմամբ նվեր քարտն ավելի էսթետիկ է, բրենդային և, իհարկե, ստատուսային, քան ծրարով գումարը: Բացի դրանից, նվեր քարտը հարմար տարբերակ է նույնիսկ եթե լավ ծանոթ չես նվեր ստացողի նախասիրություններին ու ճաշակին:'
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ԲԱԺԻՆ 2: Տրամադրման պայմանները */}
        {activeTab === 'terms' && (
          <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 min-w-0">
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:py-4 border-b border-gray-200">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg">{t('Evoca Gift քարտեր')}</h3>
              </div>

              <div className="divide-y divide-gray-100 text-xs sm:text-base">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Քարտի տեսակ')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('ArCa Gift card')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Քարտի արժույթ')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('ՀՀ դրամ')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Նվեր քարտի համալրման գումար')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">
                    {t('Նվազագույնը՝ 10 000 ՀՀ դրամ')}
                    <br />
                    {t('Առավելագույնը՝ 1 000 000 ՀՀ դրամ')}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Քարտի գործողության ժամկետ')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">
                    {t('Քարտի թողարկման պահից 6 ամիս')}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">
                    {t('Evoca Gift քարտով կատարվող գործարքներ')}
                  </span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">
                    {t('ՀՀ տարածքում գտնվող առևտրային սպասարկման կետեր [1]')}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Կանխիկացում')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('Չի թույլատրվում')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Քարտային հաշվի չվազող մնացորդ')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('Չի սահմանվում')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">
                    {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք')}
                  </span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">0%</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">
                    {t('Ապրանքների և ծառայությունների դիմաց անկանխիկ վճարման միջնորդավճար')}
                  </span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('Անվճար')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Քարտի գործողության կասեցում')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('Անվճար')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Քարտի վերաթողարկում')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('Չի վերաթողարկվում')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">
                    {t('Մնացորդի տեղափոխության միջնորդավճար [2]')}
                  </span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('4 900 ՀՀ դրամ')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('PIN ծածկագրի գեներացման հայտ')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('1 000 ՀՀ դրամ')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">
                    {t('Քարտային հաշվի ամսական քաղվածքի տրամադրում')}
                  </span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('Անվճար')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">
                    {t('Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում')}
                  </span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('Անվճար')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">{t('Գերածախսի գծով տույժեր')}</span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">{t('20% տարեկան')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 p-3.5 sm:p-5 hover:bg-gray-50 min-w-0">
                  <span className="text-gray-600 font-medium break-words">
                    {t('Ակտիվացված քարտի գործողության ժամկետի ավարտից հետո ամսական սպասարկման վճար')}
                  </span>
                  <span className="text-gray-900 font-semibold sm:text-right break-words">
                    {t('Ժամկետի ավարտի օրվա դրությամբ քարտային հաշվի մնացորդի նկատմամբ՝ 10%')}
                  </span>
                </div>
              </div>
            </div>

            {/* Ծանոթագրություններ */}
            <div className="text-xs text-gray-500 space-y-2 bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-100 break-words">
              <p>
                <strong className="text-gray-700">[1]</strong>{' '}
                {t(
                  'Սահմանափակված են հետևյալ գործարքները՝ կանխիկացում, կանխիկի մուտքագրում վճարային տերմինալներով և անկանխիկ փոխանցմամբ, հաշվից հաշիվ փոխանցումներ, կոմունալ վճարումներ, էլեկտրոնային դրամապանակների համալրում, քեբինգ/գեմբլինգ գործարքներ, ինչպես նաև ֆինանսական ծառայությունների վճարման գործարքներ (այդ թվում՝ վարկի մարում, ավանդի համալրում և այլն):'
                )}
              </p>
              <p>
                <strong className="text-gray-700">[2]</strong>{' '}
                {t(
                  'Մնացորդի տեղափոխում այլ Նվեր քարտի կատարվում է բացառությամբ արդեն իսկ Հաճախորդին կցագրված և ժամկետանց/կորցրած/վնասված Նվեր քարտերի կամ չկցագրված, սակայն գործողության ժամկետի մեջ գտնվող քարտերի դեպքում, երբ հնարավոր է նույնականացնել Նվեր քարտը գնող հաճախորդին, ով նշված դեպքում իրավասու է ներկայացնել մնացորդի տեղափոխման դիմումը:'
                )}
              </p>
            </div>
          </div>
        )}

        {/* ԲԱԺԻՆ 3: Սպասարկման պայմանները */}
        {activeTab === 'service' && (
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-xs sm:text-lg bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-gray-200 shadow-sm break-words min-w-0">
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('Սպասարկման հիմնական պայմանները')}
            </h3>
            <ul className="space-y-3 sm:space-y-4 list-disc pl-5">
              <li>{t('Քարտը տրամադրվում է անվճար:')}</li>
              <li>
                {t(
                  'Քարտի լիցքավորումն իրականացվում է Բանկի, ինչպես նաև այլ վճարային տերմինալների միջոցով, ընդ որում՝ Բանկի վճարային տերմինալների միջոցով լիցքավորում իրականացնելիս միջնորդավճար չի գանձվում:'
                )}
              </li>
              <li>{t('Քարտի մնացորդի նկատմամբ Բանկի կողմից տոկոսագումարներ չեն վճարվում:')}</li>
              <li>{t('Քարտը գործում է մինչև Քարտի դիմերեսին նշված ամսվա վերջին օրը ներառյալ:')}</li>
              <li>
                {t(
                  'Քարտը նվեր ստացած անձը պարտավոր է Քարտի գործողության ժամկետում ներկայացվել Բանկ՝ անձը հաստատող փաստաթղթով և Բանկի հետ կնքել Վճարային քարտի պատվիրման հայտ-պայմանագիր՝ ակտիվացնելով Քարտը:'
                )}
              </li>
              <li>
                {t(
                  'Քարտի գործողության ժամկետի ընթացքում նվեր ստացած անձի կողմից Բանկ չներկայանալու և Քարտը չակտիվացնելու դեպքում Քարտի գումարը ենթակա չէ վերադարձման:'
                )}
              </li>
              <li>
                {t(
                  'Ակտիվացված Քարտի գործողության ժամկետի ավարտից հետո Բանկը սկսում է հաշվարկել ամսական 10% (տասը տոկոս) սպասարկման վճար՝ ժամկետի ավարտի օրվա դրությամբ քարտային հաշվի մնացորդի նկատմամբ:'
                )}
              </li>
              <li>
                {t(
                  'Մնացորդային գումարը կարող է տրամադրվել բացառությամբ մնացորդի տեղափոխման միջոցով այլ Նվեր քարտի՝ Հաճախորդի/Նվեր Քարտը ստացած քարտապանի դիմումի հիման վրա:'
                )}
              </li>
              <li>
                {t(
                  'Բանկը պատասխանատվություն չի կրում Դիմումատուին հասցված այն վնասի համար, որը հասցվել է Քարտը կորցնելու, Դիմումատուի կողմից Քարտն ու PIN կոդն այլ անձին փոխանցելու, ինչպես նաև Քարտի գործողության ժամկետի ավարտի հետևանքով:'
                )}
              </li>
              <li>{t('Բանկը պատասխանատվություն չի կրում իր հսկողության տիրույթից դուրս տեղի ունեցած իրադարձությունների համար:')}</li>
            </ul>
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
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#5b21b6] hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
                >
                  ❮
                </button>
                <button
                  type="button"
                  ref={nextRef}
                  aria-label={t('Հաջորդ')}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#5b21b6] hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
                >
                  ❯
                </button>
              </div>
            </div>

            <Swiper
              modules={[Navigation]}
              spaceBetween={14}
              slidesPerView={1}
              observer={true}
              observeParents={true}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              onInit={(swiper) => {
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