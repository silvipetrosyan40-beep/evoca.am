import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Header from './header';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/navigation';

export default function ArcaUnionPayCard() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const cards = [
    {
      id: 1,
      title: 'Arca Union Pay Co-badge',
      img: 'https://www.evoca.am/images-cache/cards/1/17881574661708/415x261.png',
      path: '/cards/arca-union-pay',
    },
    {
      id: 2,
      title: 'Evoca Gift Card',
      img: 'https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png',
      path: '/cards/gift-card',
    },
    {
      id: 3,
      title: 'Visa Infinite',
      img: 'https://www.evoca.am/images-cache/cards/1/1772717001933/415x261.png',
      path: '/cards/visa-infinite',
    },
    {
      id: 4,
      title: 'Mastercard World Digital',
      img: 'https://www.evoca.am/images-cache/cards/1/17639683196125/415x261.png',
      path: '/cards/mastercard-world-digital',
    },
    {
      id: 5,
      title: 'Evoca Digital Card',
      img: 'https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg',
      path: '/card',
    },
    {
      id: 6,
      title: 'Visa Classic',
      img: 'https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png',
      path: '/cards/visa-classic',
    },
    {
      id: 7,
      title: 'Mastercard Standard',
      img: 'https://www.evoca.am/images-cache/cards/1/17149866652788/415x261.png',
      path: '/cards/mastercard-standard',
    },
    {
      id: 8,
      title: 'Visa Gold',
      img: 'https://www.evoca.am/images-cache/cards/1/17149865646885/415x261.png',
      path: '/cards/visa-gold',
    },
    {
      id: 9,
      title: 'Mastercard Gold',
      img: 'https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png',
      path: '/cards/mastercard-gold',
    },
    {
      id: 10,
      title: 'MyLer Gift Card',
      img: 'https://www.evoca.am/images-cache/cards/1/17655348192361/415x261.png',
      path: '/cards/myler-gift-card',
    },
    {
      id: 11,
      title: '4U.am Gift card',
      img: 'https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png',
      path: '/cards/4u-gift',
    },
    {
      id: 12,
      title: 'ArCa Classic',
      img: 'https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png',
      path: '/cards/arca-classic',
    },
    {
      id: 13,
      title: 'Wilco Visa Infinite',
      img: 'https://www.evoca.am/images-cache/cards/1/17815131185095/415x261.png',
      path: '/cards/wilco-visa-infinite',
    },
    {
      id: 14,
      title: 'Evoca Visa Platinum',
      img: 'https://www.evoca.am/images-cache/cards/1/17798007931247/415x261.png',
      path: '/cards/visa-platinum-card',
    },
    {
      id: 15,
      title: 'Visa Digital',
      img: 'https://www.evoca.am/images-cache/cards/1/17485025148319/415x261.png',
      path: '/cards/visa-digital-card',
    },
    {
      id: 16,
      title: 'Rio Gift Card',
      img: 'https://www.evoca.am/images-cache/cards/1/17404717289057/415x261.png',
      path: '/cards/rio-gift-card-tariffs',
    },
    {
      id: 17,
      title: 'Dalma Gift Card',
      img: 'https://www.evoca.am/images-cache/cards/1/17404717113297/415x261.png',
      path: '/cards/dalma-gift-card',
    },
    {
      id: 18,
      title: 'UnionPay Gold',
      img: 'https://www.evoca.am/images-cache/cards/1/17262129422977/415x261.png',
      path: '/cards/unionpay-gold',
    },
    {
      id: 19,
      title: 'UnionPay Business Platinum',
      img: 'https://www.evoca.am/images-cache/cards/1/17249401821904/415x261.png',
      path: '/cards/unionpay-platinum',
    },
    {
      id: 20,
      title: 'Visa Business',
      img: 'https://www.evoca.am/images-cache/cards/1/17149865475676/415x261.png',
      path: '/cards/visa-business-card',
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white flex flex-col justify-between font-sans">
      <div className="w-full min-w-0">
        {/* Հեդրը (Header) */}
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-w-0">
            <nav className="flex items-center justify-between gap-2 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-4 sm:gap-8 shrink-0">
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
              </div>
              
            </nav>
          </div>
        </div>

        {/* Հիմնական բովանդակություն */}
        <main className="flex-grow max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-16 w-full min-w-0">
          

          {/* Գլխավոր Banner բաժին */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-10 lg:p-12 border border-gray-100 min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
             
              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight break-normal">
                Arca Union Pay Co-badge
              </h1>
              <p className="text-gray-600 text-xs sm:text-xl leading-relaxed break-normal">
                {t(
                  'Մեկ քարտ, բազմաթիվ հնարավորություններ. Arca՝ ամենօրյա գնումների և Union Pay՝ ճամփորդությունների և միջազգային գնումների համար:'
                )}
              </p>
            </div>

            {/* Քարտերի պատկեր */}
            <div className="w-full flex justify-center relative min-w-0">
              <div className="w-full max-w-xs sm:max-w-md h-48 sm:h-80 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/cards/1/17881574661708/415x261.png"
                  alt="Arca Union Pay Co-badge Card"
                  className="w-full h-full object-contain drop-shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* Ներքին նավիգացիա (Tabs) */}
          <div className="flex border-b border-gray-200 gap-6 sm:gap-8 text-sm sm:text-lg font-medium overflow-x-auto no-scrollbar">
            <button
              type="button"
              className="border-b-2 border-purple-700 text-purple-700 pb-3 -mb-px cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0"
            >
              {t('Քարտի մասին')}
            </button>
            <button
              type="button"
              className="text-gray-400 hover:text-gray-700 pb-3 -mb-px transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap shrink-0"
            >
              {t('Սակագներ և դրույթներ')}
            </button>
          </div>

          {/* Քարտի մասին հիմնական տեքստեր և վիճակագրական բլոկ */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-start min-w-0">
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-xs sm:text-lg break-normal min-w-0">
              <p className="text-sm sm:text-xl font-medium text-gray-900">
                {t('Պետք չէ ընտրություն կատարել լոկալ և միջազգային քարտերի միջև:')}
              </p>

              <p>
                <strong className="text-purple-700">Evoca</strong>
                <span>{t('-ն միավորում է')} </span>
                <strong className="text-gray-900">Arca</strong>{' '}
                <span>{t('ազգային և')} </span>
                <strong className="text-gray-900">Union Pay</strong>{' '}
                <span>
                  {t(
                    'միջազգային վճարային համակարգերի հնարավորությունները մեկ քարտում՝ թողարկելով'
                  )}{' '}
                </span>
                <span className="text-purple-700 font-semibold">
                  Arca Union Pay Co-badge
                </span>{' '}
                <span>{t('քարտը։')}</span>
              </p>

              <p>
                <strong className="text-gray-900">Co-badge</strong>{' '}
                <span>
                  {t(
                    'քարտերի դեպքում նույն քարտը Հայաստանում աշխատում է որպես Arca վճարային քարտ, իսկ Հայաստանի սահմաններից դուրս՝ միջազգային քարտ, որը սպասարկվում է աշխարհի'
                  )}{' '}
                </span>
                <strong className="text-gray-900">
                  {t('ավելի քան 189 երկրում')}
                </strong>
                <span>{t('։')}</span>
              </p>

              <p>
                <span>{t('Ձեռք բերելով')} </span>
                <strong className="text-purple-700">
                  {t('Arca Union Pay Co-badge վճարային քարտ')}
                </strong>
                <span>
                  {t('՝ դու հնարավորություն ես ստանում Հայաստանում օգտվել')}{' '}
                </span>
                <strong className="text-purple-700">2% cashback</strong>
                <span>
                  {t(
                    '-ից և, միևնույն ժամանակ, նույն քարտով ոչ միայն կատարել գործարքներ ՀՀ սահմաններից դուրս, այլ նաև օգտվել Union Pay վճարային համակարգի կողմից տրամադրվող'
                  )}{' '}
                </span>
                <strong className="text-gray-900">
                  {t('զեղչերից և առաջարկներից')}
                </strong>
                <span>{t('։')}</span>
              </p>

              <p className="font-semibold text-purple-700 pt-1 sm:pt-2">
                {t(
                  'Գնումներ Հայաստանում, թե՛ արտերկրում. Arca Union Pay Co-badge քարտը հարմար է երկու դեպքում էլ:'
                )}
              </p>
            </div>

            {/* Աջ կողմի վիճակագրական տուփը (Rates Box) */}
            <div className="lg:col-span-5 w-full min-w-0 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm space-y-4 sm:space-y-6">
              <div className="flex space-x-2.5 sm:space-x-3 pb-1 sm:pb-2">
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                  դ
                </span>
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                  $
                </span>
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                  €
                </span>
              </div>

              <div className="border-b border-gray-100 pb-3 sm:pb-4">
                <p className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider mb-1">
                  {t('Սակագին')}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">
                    2,500֏
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">
                    {t('տարեկան (ամսական՝ 250֏)')}
                  </span>
                </div>
              </div>

              <div className="border-b border-gray-100 pb-3 sm:pb-4">
                <p className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider mb-1">
                  Cashback
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">
                    2%
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">
                    {t('տեղական գործարքներից')}
                  </span>
                </div>
              </div>

              <div className="border-b border-gray-100 pb-3 sm:pb-4">
                <p className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider mb-1">
                  {t('Մինչև')}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xl sm:text-2xl font-extrabold text-purple-700">
                    1,000,000֏
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">
                    {t('անվճար կանխիկացում Բանկի ATM-ով')}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-wider mb-1">
                  {t('Ավելի քան')}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-purple-700">
                    189
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">
                    {t('երկրում քարտով գործարքներ կատարելու հնարավորություն')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Այլ քարտեր բաժին (Swiper Սլայդեր) */}
          <div className="w-full pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
            <div className="relative">
              {/* Վերնագիր և նավիգացիայի կոճակներ */}
              <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
                <h2 className="text-lg sm:text-2xl font-bold text-gray-900">
                  {t('Այլ քարտեր')}
                </h2>

                <div className="flex space-x-2 shrink-0">
                  <button
                    type="button"
                    ref={prevRef}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 transition-all cursor-pointer shadow-xs text-xs sm:text-sm"
                  >
                    ❮
                  </button>
                  <button
                    type="button"
                    ref={nextRef}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 transition-all cursor-pointer shadow-xs text-xs sm:text-sm"
                  >
                    ❯
                  </button>
                </div>
              </div>

              {/* Swiper սլայդեր */}
              <Swiper
                modules={[Navigation]}
                spaceBetween={12}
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
                  640: { slidesPerView: 2, spaceBetween: 16 },
                  768: { slidesPerView: 3, spaceBetween: 20 },
                  1024: { slidesPerView: 4, spaceBetween: 24 },
                }}
                className="pb-4"
              >
                {cards.map((card) => (
                  <SwiperSlide key={card.id}>
                    <Link
                      to={card.path}
                      className="bg-white rounded-2xl p-3.5 sm:p-5 border border-gray-100 shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer h-full no-underline"
                    >
                      <div className="w-full h-32 sm:h-44 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden rounded-xl bg-gray-50 p-2">
                        <img
                          src={card.img}
                          alt={card.title}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="font-bold text-gray-900 text-xs sm:text-base">
                        {card.title}
                      </h3>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերը (Footer) */}
      <Footer />
    </div>
  );
}