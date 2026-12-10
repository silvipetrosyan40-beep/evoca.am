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

  // Սլայդերի նավարկության համար հղումներ (Refs)
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const handleNavigation = (path) => {
    navigate(path);
  };

  // Քարտերի ցանկը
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
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-gray-800 flex flex-col justify-between">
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
        <div className="relative bg-gradient-to-tr from-[#6400DC]/10 via-white to-white pt-6 sm:pt-10 pb-6 overflow-x-clip w-full max-w-full min-w-0">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center min-w-0">
            <div className="space-y-3 sm:space-y-4 text-center lg:text-left min-w-0">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight break-words">
                {t('Visa Gold')}
              </h1>
              <p className="text-gray-600 text-xs sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Նոր քարտերի թողարկումը դադարեցված է 25.11.2024 թվականից:')}
              </p>
            </div>

            <div className="flex justify-center lg:justify-end min-w-0">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17149865646885/415x261.png"
                alt={t('Visa Gold')}
                className="w-56 sm:w-72 md:max-w-md h-auto rounded-2xl shadow-xl object-cover"
              />
            </div>
          </div>

          {/* Վերադառնալ, ընթացիկ էջի ցուցիչ և Հացի փշրանքներ */}
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 mt-6 sm:mt-10 pt-4 border-t border-gray-100 flex flex-col gap-3 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2 bg-white border border-gray-200 px-3.5 sm:px-4 py-2 rounded-full shadow-sm hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-medium cursor-pointer transition-all shrink-0"
              >
                <span>←</span>
                <span>{t('Վերադառնալ')}</span>
              </button>

              
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-gray-500 break-words min-w-0">
              <span className="text-gray-400 text-sm">🏠</span>
              <span>/</span>
              <span>{t('Անհատ')}</span>
              <span>/</span>
              <span>{t('Քարտեր')}</span>
              <span>/</span>
              <span>{t('Քարտեր')}</span>
              <span>/</span>
              <span>{t('Visa')}</span>
              <span>/</span>
              <span className="text-gray-800 font-semibold">{t('Visa Gold')}</span>
            </div>
          </div>
        </div>

        {/* 3. Ներդիրներ և բովանդակություն */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0 overflow-x-clip">
          <div className="flex gap-5 sm:space-x-8 sm:gap-0 border-b border-gray-200 mb-6 sm:mb-8 text-xs sm:text-sm font-medium overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`pb-3 relative whitespace-nowrap shrink-0 cursor-pointer transition-colors bg-transparent ${
                activeTab === 'about'
                  ? 'text-gray-900 font-bold border-b-2 border-[#6400DC]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t('Քարտի մասին')}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tariffs')}
              className={`pb-3 relative whitespace-nowrap shrink-0 cursor-pointer transition-colors bg-transparent ${
                activeTab === 'tariffs'
                  ? 'text-gray-900 font-bold border-b-2 border-[#6400DC]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t('Սակագներ և դրույթներ')}
            </button>
          </div>

          {/* Պայմանական ռենդեր՝ կախված ընտրված ներդիրից */}
          {activeTab === 'about' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-12 items-start min-w-0">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-base leading-relaxed break-words min-w-0">
                <p>
                  <strong className="text-[#6400DC]">{t('Visa Gold քարտ')}</strong>
                  {t(
                    '-ը, Visa International միջազգային վճարահաշվարկային համակարգի պրեմիում դասի չիպային քարտ է, որն ապահովում է Ձեր հարմարավետությունն ու ընդգծում Ձեր կարգավիճակը։'
                  )}
                </p>

                <p>
                  <strong className="text-[#6400DC]">
                    {t('Աշխարհի ցանկացած կետում Ձեր ֆինանսական միջոցները 24/7 սկզբունքով հասանելի կլինեն։')}
                  </strong>{' '}
                  {t(
                    'Դուք կկարողանաք բանկոմատի միջոցով Evoca Visa Gold քարտից գումար կանխիկացնել և անկանխիկ վճարումներ կատարել'
                  )}{' '}
                  <strong className="text-[#6400DC]">
                    {t(
                      'աշխարհի բոլոր այն սպասարկման և առևտրի կետերում, որտեղ փակցված կլինի Visa տարբերանշանը։'
                    )}
                  </strong>
                </p>

                <p>
                  <strong className="text-[#6400DC]">{t('Evoca Visa Gold')}</strong>{' '}
                  {t(
                    'քարտն օժտված է դրամական միջոցների անվտանգության ապահովման բարձր մակարդակով։ Այն միջազգային payWave տեխնոլոգիայով աշխատող չիպային քարտ է, որի շնորհիվ սպասարկման կետերում անկանխիկ վճարումներ կատարելիս քարտը հատուկ վճարային տերմինալների մեջ տեղադրելու անհրաժեշտություն չի առաջանում:'
                  )}
                </p>

                <p>
                  {t(
                    'Սա նվազեցնում է քարտի հնարավոր կեղծման ռիսկը՝ ցանկացած վճարում դարձնելով պարզ, արագ և հեշտ: Պարզապես մոտեցրե՛ք քարտը հատուկ վճարային տերմինալներին, և գործարքը կհաստատվի հաշված վայրկյանների ընթացքում:'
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
                      key={curr.id}
                      type="button"
                      onClick={() => setActiveCurrency(curr.id)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-bold flex items-center justify-center shadow transition-all cursor-pointer shrink-0 ${
                        activeCurrency === curr.id
                          ? 'bg-[#6400DC] text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {curr.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-3 border-b pb-3 min-w-0">
                    <span className="text-lg sm:text-2xl font-bold text-[#6400DC] shrink-0">0.2%</span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b pb-3 min-w-0">
                    <span className="text-lg sm:text-2xl font-bold text-[#6400DC] shrink-0">0.8%</span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Կանխիկացում ԱրՔա անդամ բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b pb-3 min-w-0">
                    <div className="shrink-0">
                      <span className="text-[10px] text-gray-400 block">
                        {t('min 1,500 ֏1%')}
                      </span>
                      <span className="text-lg sm:text-2xl font-bold text-[#6400DC]">1%</span>
                    </div>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Կանխիկացում ԱրՔա անդամ չհանդիսացող բանկերի կանխիկացման կետերում')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-b pb-3 min-w-0">
                    <span className="text-base sm:text-xl font-bold text-[#6400DC] shrink-0">
                      {t('15,000 ֏')}
                    </span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pb-2 min-w-0">
                    <span className="text-base sm:text-xl font-bold text-[#6400DC] shrink-0">
                      {t('75,000 ֏')}
                    </span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Տարեկան սպասարկում օտարերկրյա քաղաքացիների համար')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Սակագներ և դրույթներ ներդիր (դատարկված) */
            <div className="py-10 sm:py-12 text-center text-gray-500 text-xs sm:text-base break-words">
              <p>{t('Սակագներ և դրույթներ բաժինը ժամանակավորապես դատարկ է:')}</p>
            </div>
          )}
        </section>

        {/* 4. Նոր Բաններ բաժին (համաձայն սքրինշոթի) */}
        <section className="bg-[#7800F0] py-12 sm:py-20 text-white text-center relative overflow-x-clip mt-8 sm:mt-12 shadow-inner w-full max-w-full min-w-0">
          {/* Ֆոնային երկրաչափական տարրեր և դեղին գնդեր */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute top-4 left-6 sm:left-12 w-10 h-10 sm:w-12 sm:h-12 bg-yellow-300 rounded-full shadow-lg pointer-events-none"></div>
          <div className="absolute bottom-6 right-8 sm:right-16 w-12 h-12 sm:w-16 sm:h-16 bg-yellow-300 rounded-full shadow-lg pointer-events-none"></div>

          <div className="max-w-4xl mx-auto px-3.5 sm:px-6 relative z-10 min-w-0">
            <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-wide leading-snug break-words">
              {t(
                'Evoca Visa Gold քարտը ճամփորդության ողջ ընթացքում կլինի Ձեր հուսալի ուղեկիցը և կընդգծի Ձեր յուրահատուկ կարգավիճակը։'
              )}
            </h2>
          </div>
        </section>

        {/* 5. Այլ քարտեր (Swiper Slider) */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 min-w-0 overflow-x-clip">
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 break-words">
              {t('Այլ քարտեր')}
            </h3>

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
            className="pb-6 w-full"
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