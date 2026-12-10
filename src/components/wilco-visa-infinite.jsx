import React, { useState, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Header from './header';
import Footer from './footer';

export default function WilcoVisaInfinitePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState('about');

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const otherCards = [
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

  const termsTableData = [
    { label: t('Քարտի տրամադրում'), value: '0' },
    { label: t('Քարտի արժույթ'), value: t('AMD, USD, EURO') },
    { label: t('Քարտ գործողության ժամկետ'), value: t('5 տարի') },
    { label: t('Քարտի սպասարկման միանվագ վճար քարտի գործողության ժամկետի համար'), value: t('300 000 AMD') },
    { label: t('Կից քարտի տրամադրում'), value: '0' },
    { label: t('Կից քարտի միանվագ վճար քարտի գործողության ժամկետի համար'), value: t('200 000 AMD') },
    { label: t('Հաշվի չնվազող մնացորդ'), value: '0' },
    {
      label: t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան %'),
      value: t('մինչև 5 մլն. ՀՀ դրամ՝ 1.50%\n5 մլն. ՀՀ դրամ և ավել՝ 2%\nարտարժույթ՝ 0%'),
    },
    { label: t('Քարտերով կանխիկի տրամադրում Բանկի ATM-ով, քարտային հաշվից և POS տերմինալով'), value: '1,2%' },
    {
      label: t('Քարտերով կանխիկի տրամադրում «Արփա» համակարգի անդամ հանդիսացող ՀՀ բանկերի ATM-ներով և POS-տերմինալներով[1]'),
      value: '1,5%',
    },
    { label: t('Քարտերով կանխիկի տրամադրում Բանկի մասնաճյուղերում POS տերմինալով USD կամ EURO'), value: t('2% min 2,500AMD') },
    { label: t('Քարտերով կանխիկի տրամադրում Բանկի մասնաճյուղերում քարտային հաշվից (AMD, USD. EURO)'), value: '1,2%' },
    { label: t('Քարտերով կանխիկի տրամադրում օտարերկրյա բանկերի ATM-ներով և POS-տերմինալներով'), value: t('2% min 2,500 AMD') },
    { label: t('Առևտրի կետերում Բանկի և այլ բանկերի POS տերմինալներով անկանխիկ գործարքների իրականացում'), value: '0' },
    { label: t('Քարտի արգելափակում'), value: '0' },
    { label: t('Քարտի գործողության ապաարգելափակում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)'), value: t('1,000 AMD') },
    { label: t('Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում'), value: '0' },
    { label: t('Քարտի վերաթողարկում կորուստի, վնասելու կամ PIN ծածկագրի կորուստի դեպքում'), value: t('30,000 AMD') },
    { label: t('PIN ծածկագրի գեներացում Արփա անդամ բանկերի բանկոմատների կամ Evoca Touch/Evoca Online միջոցով'), value: t('0 AMD') },
    { label: t('PIN ծածկագրի գեներացման հայտի ներկայացում Բանկի մասնաճյուղերում'), value: t('1, 000 AMD') },
    { label: t('Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար'), value: '0' },
    { label: t('Կանխիկի մուտքագրում «Արփա» համակարգի անդամ հանդիսացող բանկերի ATM-ով (ATM CASH-IN)'), value: '1%' },
    {
      label: t('Գործարքի վերաբերյալ SMS հաղորդագրությունների ստացում հայկական հեռախոսահամարներին'),
      value: t('գործարքներ մինչև 5,000 AMD՝ 20 AMD\nգործարքներ ավել 5,000 AMD՝ 0'),
    },
    {
      label: t('Գործարքի վերաբերյալ SMS հաղորդագրությունների ստացում միջազգային հեռախոսահամարներին'),
      value: t('գործարքներ մինչև 5,000 AMD՝ 200 AMD\nգործարքներ ավել 5,000 AMD՝ 0'),
    },
    { label: t('Գերծախսի գծով տույժեր'), value: t('20 % Տարեկան') },
    { label: t('Քարտերի առաքում ՀՀ տարածքում'), value: t('0 AMD') },
    { label: t('Վճարային քարտերի միջազգային առաքում'), value: t('0 AMD') },
    { label: t('Քարտից քարտ փոխանցումներ Բանկի ATM-ների միջոցով'), value: '1%' },
    {
      label: t('«Արփա» համակարգի անդամ հանդիսացող այլ բանկերի և Արփա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին'),
      value: '1.20%',
    },
    { label: t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով Բանկի ներսում'), value: '0.5%' },
    {
      label: t('Քարտից քարտ փոխանցումներ EvocaTouch/EvocaOnline համակարգերի միջոցով «Արփա» համակարգի անդամ հանդիսացող այլ բանկերի և Արփա համակարգի հետ H2H կապուղով աշխատող բանկերի վճարային քարտերին'),
      value: '1.20%',
    },
    { label: t('Կանխիկի տրամադրման առավելագույն սահմանաչափ'), value: t('5,000,000 AMD, 12,000 USD, 10,000 Euro') },
    { label: t('Կանխիկացման գործարքների օրական առավելագույն քանակ'), value: '20' },
    { label: t('Կանխիկացման սահմանաչափի փոփոխություն 5 մլն ՀՀ դրամ և ավելի դեպքում'), value: t('4,900 AMD') },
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

        {/* 2. Hero բաժին */}
        <div className="relative bg-gradient-to-tr from-[#6400DC]/10 via-white to-white pt-7 sm:pt-10 pb-5 sm:pb-6 overflow-x-clip w-full max-w-full">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center min-w-0">
            <div className="space-y-3 sm:space-y-4 text-center lg:text-left min-w-0">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight break-words">
                {t('Wilco Visa Infinite')}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Բացահայտեք պրեմիում բանկինգի և անհատականացված ֆինանսական փորձառությունը Wilco Visa Infinite քարտի հետ։')}
              </p>
            </div>

            <div className="flex justify-center lg:justify-end min-w-0">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17815131185095/415x261.png"
                alt={t('Wilco Visa Infinite')}
                className="w-full max-w-[260px] sm:max-w-md h-auto rounded-2xl shadow-xl object-contain"
              />
            </div>
          </div>

          {/* Ընթացիկ էջի ցուցիչ, Վերադառնալ և Հացի փշրանքներ */}
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 mt-6 sm:mt-10 pt-4 border-t border-gray-100 space-y-3 min-w-0">
           
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 min-w-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 bg-white border border-gray-200 px-3.5 py-2 rounded-full shadow-sm hover:bg-gray-50 text-gray-700 font-medium cursor-pointer transition-all text-xs sm:text-sm shrink-0"
              >
                <span>←</span>
                <span>{t('Վերադառնալ')}</span>
              </button>

              <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-gray-500 overflow-x-auto whitespace-nowrap pb-1 scrollbar-none max-w-full">
                <span className="text-gray-400 text-sm">🏠</span>
                <span>/</span>
                <span>{t('Անհատ')}</span>
                <span>/</span>
                <span>{t('Քարտեր')}</span>
                <span>/</span>
                <span className="hidden sm:inline">{t('Քարտեր')}</span>
                <span className="hidden sm:inline">/</span>
                <span className="text-gray-800 font-semibold">{t('Wilco Visa Infinite')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հիմնական բովանդակություն՝ Տաբերով */}
        <main className="flex-grow w-full max-w-full overflow-x-clip py-5 sm:py-8 min-w-0">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
            {/* Ներդիրների կոճակներ */}
            <div className="flex gap-5 sm:gap-8 border-b border-gray-200 pb-3 sm:pb-4 mb-6 sm:mb-8 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => setActiveTab('about')}
                className={`font-semibold text-sm sm:text-lg pb-2 transition-all cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 ${
                  activeTab === 'about'
                    ? 'text-[#6400DC] border-b-2 border-[#6400DC]'
                    : 'text-gray-400 hover:text-gray-600 border-b-2 border-transparent'
                }`}
              >
                {t('Քարտի մասին')}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('terms')}
                className={`font-semibold text-sm sm:text-lg pb-2 transition-all cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 ${
                  activeTab === 'terms'
                    ? 'text-[#6400DC] border-b-2 border-[#6400DC]'
                    : 'text-gray-400 hover:text-gray-600 border-b-2 border-transparent'
                }`}
              >
                {t('Սակագներ և դրույթներ')}
              </button>
            </div>

            {/* 4. Բովանդակություն՝ կախված ընտրված թաբից */}
            <div className="mt-4 text-gray-700 leading-relaxed space-y-6 pb-8 sm:pb-12 min-w-0">
              {/* Թաբ 1: Քարտի մասին */}
              {activeTab === 'about' && (
                <div className="space-y-6 min-w-0">
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 break-words min-w-0">
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                      <strong className="text-[#6400DC] font-semibold">{t('Wilco Visa Infinite')}</strong>-ը{' '}
                      <strong className="text-[#6400DC] font-semibold">{t('Evocabank')}</strong>-ի{' '}
                      {t(
                        'և Wilco-ի համատեղ թողարկված բացառիկ քարտ է, որը միավորում է պրեմիում բանկային սպասարկումն ու անհատականացված կապիտալի կառավարման միջազգային փորձը:'
                      )}
                    </p>

                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                      {t('Քարտը հնարավորություն է տալիս օգտվել')}{' '}
                      <strong className="text-[#6400DC] font-semibold">{t('Evoca Visa Infinite')}</strong>-ի{' '}
                      {t(
                        'բենեֆիթներից և Wilco-ի կողմից տրամադրվող հատուկ առավելություններից. Wilco-ի փորձագետները կիրականացնեն՝'
                      )}
                    </p>

                    <ul className="space-y-2.5 sm:space-y-3 list-disc pl-4 sm:list-inside marker:text-[#6400DC] text-xs sm:text-base text-gray-700 font-medium">
                      <li className="pl-1">
                        {t('Ձեր ֆինանսական կառուցվածքի և ներդրումային պորտֆելի անհատական գնահատում')}
                      </li>
                      <li className="pl-1">
                        {t('Ձեր կապիտալի երկարաժամկետ զարգացման ռազմավարության մշակում')}
                      </li>
                      <li className="pl-1">
                        {t('Wilco-ի մասնավոր հանդիպումների տարածքներից օգտվելու հնարավորության տրամադրում')}
                      </li>
                      <li className="pl-1">
                        {t(
                          'Ներդրումներին, կապիտալի կառավարմանը, գլոբալ միտումներին և բարձրակարգ կենսակերպին նվիրված բացառիկ միջոցառումներին մասնակցելու հնարավորության տրամադրում'
                        )}
                      </li>
                    </ul>

                    <p className="text-gray-800 font-medium text-xs sm:text-base md:text-lg pt-4 border-t border-gray-100">
                      {t('Wilco Visa Infinite քարտ կարող են ձեռք բերել բացառապես Wilco-ի հաճախորդները։ Դառնալով Wilco Visa Infinite քարտապան՝ Դուք կարող եք օգտվել պրեմիում քարտի բացառիկ արտոնություններից, որոնց կարող եք ծանոթանալ')}{' '}
                      <a href="#" className="text-[#6400DC] underline font-semibold">
                        {t('այստեղ')}
                      </a>
                      :
                    </p>
                  </div>
                </div>
              )}

              {/* Թաբ 2: Սակագներ և դրույթներ (Աղյուսակը) */}
              {activeTab === 'terms' && (
                <div className="space-y-4 sm:space-y-6 min-w-0">
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
                    {t('Սակագներ և դրույթներ')}
                  </h3>
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-4 min-w-0">
                    {termsTableData.map((item, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 md:grid-cols-3 gap-1.5 sm:gap-4 py-3 border-b border-gray-100 last:border-b-0 min-w-0"
                      >
                        <div className="md:col-span-1 text-xs sm:text-sm font-medium text-gray-600 break-words">
                          {item.label}
                        </div>
                        <div className="md:col-span-2 text-xs sm:text-sm text-gray-900 font-semibold whitespace-pre-line break-words md:text-right">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* 5. Այլ քարտեր (Swiper Slider) */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 py-8 sm:py-12 bg-gray-50 rounded-2xl sm:rounded-3xl my-6 sm:my-12 w-full overflow-x-clip min-w-0">
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">
              {t('Այլ քարտեր')}
            </h3>

            {/* Նավարկության կոճակներ */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                ref={prevRef}
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#6400DC] hover:bg-purple-50 transition-all cursor-pointer shadow-sm"
                aria-label={t('Նախորդ')}
              >
                <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 1L1 9L9 17" stroke="#6400DC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                ref={nextRef}
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#6400DC] hover:bg-purple-50 transition-all cursor-pointer shadow-sm"
                aria-label={t('Հաջորդ')}
              >
                <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 17L9 9L1 1" stroke="#6400DC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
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
            {otherCards.map((card, index) => (
              <SwiperSlide key={index} className="h-auto">
                <Link
                  to={card.path}
                  className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer h-full min-w-0"
                >
                  <div className="w-full h-32 sm:h-40 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 p-2">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 text-xs sm:text-base leading-tight group-hover:text-[#6400DC] transition-colors break-words w-full">
                    {card.title}
                  </h4>
                </Link>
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