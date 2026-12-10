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

export default function MyLerGiftCardPage() {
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
    { id: 5, title: 'Evoca Digital Card', img: 'https://www.evoca.am/images-cache/cards/1/17479817930565/415x261.jpg', path: '/card' },
    { id: 6, title: 'Visa Classic', img: 'https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png', path: '/cards/visa-classic' },
    { id: 7, title: 'Mastercard Standard', img: 'https://www.evoca.am/images-cache/cards/1/17149866652788/415x261.png', path: '/cards/mastercard-standard' },
    { id: 8, title: 'Visa Gold', img: 'https://www.evoca.am/images-cache/cards/1/17149865646885/415x261.png', path: '/cards/visa-gold' },
    { id: 9, title: 'Mastercard Gold', img: 'https://www.evoca.am/images-cache/cards/1/17149865321136/415x261.png', path: '/cards/mastercard-gold' },
    { id: 10, title: 'MyLer Gift Card', img: 'https://www.evoca.am/images-cache/cards/1/17655348192361/415x261.png', path: '/cards/myler-gift-card' },
    { id: 11, title: '4U.am Gift card', img: 'https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png', path: '/cards/4u-gift' },
    { id: 12, title: 'ArCa Classic', img: 'https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png', path: '/cards/arca-classic' },
  ];

  const termsTableData = [
    { label: t('Քարտի տեսակ'), value: t('Arca Gift card') },
    { label: t('Քարտի արժույթ'), value: t('ՀՀ դրամ') },
    {
      label: t('Նվեր քարտի համալրման գումար'),
      value: `${t('Նվազագույնը` 10 000 ՀՀ դրամ')}\n${t('Առավելագույնը` 1 000 000 ՀՀ դրամ')}`,
    },
    { label: t('Քարտի գործողության ժամկետ'), value: t('Քարտի թողարկման պահից 6 ամիս') },
    {
      label: t('4U.am Gift քարտով կատարվող գործարքներ'),
      value: t('ՀՀ տարածքում գտնվող առևտրային սպասարկման կետեր[1]'),
    },
    { label: t('Կանխիկացում'), value: t('Չի թույլատրվում') },
    { label: t('Քարտային հաշվի չնվազող մնացորդ'), value: t('Չի սահմանվում') },
    {
      label: t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան տոկոսադրույք'),
      value: '0%',
    },
    {
      label: t('Ապրանքների և ծառայությունների դիմաց անկանխիկ վճարման միջնորդավճար'),
      value: t('Անվճար'),
    },
    { label: t('Քարտի գործողության կասեցում'), value: t('Անվճար') },
    { label: t('Քարտի վերաթողարկում'), value: t('Չի վերաթողարկվում') },
    { label: t('Մնացորդի տեղափոխման միջնորդավճար [1]'), value: t('4 900 ՀՀ դրամ') },
    { label: t('PIN ծածկագրի գեներացման հայտ'), value: t('1 000 ՀՀ դրամ') },
    { label: t('Քարտի ապապլեքավորման վճար'), value: t('1 000 ՀՀ դրամ') },
    { label: t('Քարտային հաշվի ամսական քաղվածքի տրամադրում'), value: t('Անվճար') },
    {
      label: t('Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար'),
      value: t('Անվճար'),
    },
    { label: t('Գործարքների վերաբերյալ SMS հաղորդագրությունների ստացում'), value: t('Անվճար') },
    { label: t('Գերծախսի գծով տույժեր'), value: t('20% տարեկան') },
    {
      label: t('Ակտիվացված Քարտի գործողության ժամկետի ավարտից հետո ամսական սպասարկման վճար:'),
      value: t('10% ժամկետի ավարտի օրվա դրությամբ քարտային հաշվի մնացորդի նկատմամբ'),
    },
  ];

  const serviceBulletPoints = [
    t('Քարտը տրամադրվում է անվճար:'),
    t(
      'Քարտի լիցքավորումն իրականացվում է Բանկի, ինչպես նաև այլ վճարային տերմինալների միջոցով, ընդ որում՝ Բանկի վճարային տերմինալների միջոցով լիցքավորում իրականացնելիս միջնորդավճար չի գանձվում:'
    ),
    t('Քարտի մնացորդի նկատմամբ Բանկի կողմից տոկոսագումարներ չեն վճարվում:'),
    t('Քարտը գործում է մինչև Քարտի դիմերեսին նշված ամսի վերջին օրը ներառյալ:'),
    t(
      'Քարտը նվեր ստացած անձը պարտավոր է Քարտի գործողության ժամկետում ներկայանալ Բանկ՝ անձը հաստատող փաստաթղթով և Բանկի հետ կնքել Վճարային քարտի պատվիրման հայտ-պայմանագիր` ակտիվացնելով Քարտը:'
    ),
    t(
      'Քարտի գործողության ժամկետի ընթացքում նվեր ստացած անձի կողմից Բանկ չներկայանալու և Քարտը չակտիվացնելու դեպքում Քարտի գումարը ենթակա չէ վերադարձման:'
    ),
    t(
      'Ակտիվացված Քարտի գործողության ժամկետի ավարտից հետո Բանկը սկսում է հաշվարկել ամսական 10% (տասը տոկոս) սպասարկման վճար` ժամկետի ավարտի օրվա դրությամբ քարտային հաշվի մնացորդի նկատմամբ։'
    ),
    t(
      'Մնացորդային գումարը կարող է տրամադրվել բացառապես մնացորդի տեղափոխման միջոցով այլ Նվեր քարտի` Հաճախորդի /Նվեր Քարտը ստացած քարտապան/ դիմումի հիման վրա: Ընդ որում, մնացորդի տեղափոխում այլ Նվեր քարտի կատարվում է բացառապես արդեն իսկ Հաճախորդին Կցագրված և ժամկետանց/կորցրած/վնասված Նվեր քարտերի դեպքում: Գործարքի համար Բանկի կողմից գանձվում է համապատասխան միջնորդավճար:'
    ),
    t(
      'Բանկը պատասխանատվություն չի կրում Դիմումատուին հասցված այն վնասի համար, որը հասցվել է Քարտը կորցնելու, Դիմումատուի կողմից Քարտն ու PIN կոդն այլ անձին փոխանցելու, ինչպես նաև Քարտի գործողության ժամկետի ավարտի հետևանքով:'
    ),
    t('Բանկը պատասխանատվություն չի կրում իր հսկողության տիրույթից դուրս տեղի ունեցած իրադարձությունների համար:'),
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
        <div className="relative bg-gradient-to-tr from-[#6400DC]/10 via-white to-white pt-8 sm:pt-10 pb-6 overflow-hidden w-full max-w-full min-w-0">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center min-w-0">
            <div className="space-y-3 sm:space-y-4 text-center lg:text-left min-w-0">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight break-words">
                {t('4U.am Gift card')}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Երբ ժամանակակիցն ու կրեատիվը հանդիպում են, ստեղծվում է իդեալական նվեր։')}
              </p>
            </div>

            <div className="flex justify-center lg:justify-end min-w-0">
              <img
                src="https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png"
                alt={t('4U.am Gift Card')}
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
              <span>{t('ArCa')}</span>
              <span>/</span>
              <span className="text-gray-800 font-semibold">{t('4U.am Gift card')}</span>
            </div>
          </div>
        </div>

        {/* 3. Հիմնական բովանդակություն՝ Տաբերով */}
        <main className="flex-grow w-full py-6 sm:py-8 overflow-x-clip min-w-0">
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
                {t('Տրամադրման պայմաններ')}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('service')}
                className={`font-semibold text-sm sm:text-lg pb-2 transition-all cursor-pointer whitespace-nowrap shrink-0 bg-transparent border-t-0 border-x-0 ${
                  activeTab === 'service'
                    ? 'text-[#6400DC] border-b-2 border-[#6400DC]'
                    : 'text-gray-400 hover:text-gray-600 border-b-2 border-transparent'
                }`}
              >
                {t('Սպասարկման պայմաններ')}
              </button>
            </div>

            {/* 4. Բովանդակություն՝ կախված ընտրված թաբից */}
            <div className="mt-4 text-gray-700 leading-relaxed space-y-6 pb-8 sm:pb-12 min-w-0">
              {/* Թաբ 1: Քարտի մասին */}
              {activeTab === 'about' && (
                <div className="space-y-6 min-w-0">
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 break-words min-w-0">
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                      <strong className="text-[#6400DC] font-semibold">{t('Evocabank')}</strong>
                      {t('-ը և')}{' '}
                      <strong className="text-[#6400DC] font-semibold">{t('4u.am')}</strong>
                      {t('-ը համատեղ ներկայացնում են նվեր քարտ, որով կարող ես վճարում կատարել ցանկացած POS և V-POS տերմինալով՝')}
                    </p>

                    <ul className="space-y-2.5 sm:space-y-3 list-disc list-inside marker:text-[#6400DC] text-gray-700 font-medium text-sm sm:text-base">
                      <li className="pl-1">{t('խանութներում,')}</li>
                      <li className="pl-1">{t('սրճարաններում,')}</li>
                      <li className="pl-1">{t('զվարճանքի կենտրոններում,')}</li>
                      <li className="pl-1">{t('սուպերմարկետներում,')}</li>
                      <li className="pl-1">{t('օնլայն հարթակներում,')}</li>
                      <li className="pl-1">
                        {t('և բոլոր այն վայրերում, որտեղ ընդունվում են բանկային քարտերով վճարումներ։')}
                      </li>
                    </ul>

                    <p className="text-gray-800 font-medium text-sm sm:text-base md:text-lg pt-4 border-t border-gray-100">
                      {t('Այս նվեր քարտով դու ես որոշում՝ որքան գումար նվիրել, իսկ նրանք՝ որտեղ և ինչպես ծախսել:')}
                    </p>
                  </div>
                </div>
              )}

              {/* Թաբ 2: Տրամադրման պայմաններ (Աղյուսակը) */}
              {activeTab === 'terms' && (
                <div className="space-y-6 min-w-0">
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
                    {t('Տրամադրման պայմաններ')}
                  </h3>
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-4 min-w-0">
                    {termsTableData.map((item, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 md:grid-cols-3 gap-1.5 sm:gap-4 py-3 border-b border-gray-100 last:border-b-0 break-words"
                      >
                        <div className="md:col-span-1 text-xs sm:text-sm font-medium text-gray-600">
                          {item.label}
                        </div>
                        <div className="md:col-span-2 text-xs sm:text-sm text-gray-900 font-semibold whitespace-pre-line">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Ծանոթագրություն ներքևում */}
                  <div className="text-xs sm:text-sm text-gray-500 pt-4 space-y-2 border-t border-gray-100 break-words">
                    <p>
                      {t(
                        '[1] Սահմանափակված են հետևյալ գործարքները` կանխիկացում, կանխիկի մուտքագրում վճարային տերմինալներով և անկանխիկ փոխանցմամբ,  հաշվից հաշիվ փոխանցումներ, կոմունալ վճարումներ, էլեկտրոնային դրամապանակների համալրում, բեթթինգ/գեմբլինգ գործարքները, ինչպես նաև ֆինանսական ծառայությունների վճարման գործարքները (այդ թվում` վարկի մարում, ավանդի համալրում և այլն):'
                      )}
                    </p>
                    <p>
                      {t(
                        '[2] Մնացորդի տեղափոխում այլ Նվեր քարտի կատարվում է բացառապես արդեն իսկ Հաճախորդին Կցագրված և ժամկետանց/կորցրած/վնասված Նվեր քարտերի կամ չկցագրված, սակայն գործողության ժամկետի մեջ գտնվող քարտերի դեպքում, երբ հնարավոր է նույնականացնել Նվեր քարտը գնող հաճախորդին, ով նշված դեպքում իրավասու է ներկայացնել մնացորդի տեղափոխման դիմումը:'
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* Թաբ 3: Սպասարկման պայմաններ (Կետերը) */}
              {activeTab === 'service' && (
                <div className="space-y-6 min-w-0">
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
                    {t('Սպասարկման պայմաններ')}
                  </h3>
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-4 sm:p-6 md:p-8 min-w-0">
                    <ul className="space-y-3 sm:space-y-4 list-disc list-inside marker:text-[#6400DC] break-words">
                      {serviceBulletPoints.map((point, index) => (
                        <li key={index} className="pl-1 text-xs sm:text-sm leading-relaxed text-gray-700">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* 5. Այլ քարտեր (Swiper Slider) */}
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-12 bg-gray-50 rounded-2xl sm:rounded-3xl my-6 sm:my-12 overflow-x-clip min-w-0">
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">{t('Այլ քարտեր')}</h3>

            {/* Նավարկության կոճակներ */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                ref={prevRef}
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#6400DC] hover:bg-purple-50 transition-all cursor-pointer shadow-sm"
                aria-label={t('Previous')}
              >
                <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 1L1 9L9 17" stroke="#6400DC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                ref={nextRef}
                className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#6400DC] hover:bg-purple-50 transition-all cursor-pointer shadow-sm"
                aria-label={t('Next')}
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
                  <div className="w-full h-32 sm:h-40 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden rounded-2xl bg-gray-50 p-2">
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