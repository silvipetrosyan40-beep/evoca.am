import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Compass } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function VisaInfinite() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('about');
  const [activeCurrency, setActiveCurrency] = useState('AMD');

  const handleNavigation = (path) => {
    navigate(path);
  };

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
          <div className="max-w-2xl mb-2 md:mb-0 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6 min-w-0">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-white hover:bg-gray-200 text-gray-800 px-3.5 sm:px-4 py-2 rounded-full transition-colors shadow-sm cursor-pointer border-none shrink-0"
              >
                <span>←</span>
                <span>{t('Վերադառնալ')}</span>
              </button>

              
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 sm:mb-4 text-gray-900 break-words">
              {t('Visa Infinite')}
            </h1>
            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed break-words">
              {t('Visa Infinite-ը Visa վճարային համակարգի ամենաբարձր դասի քարտն է:')}
            </p>
          </div>

          <div className="w-56 sm:w-72 md:w-80 shrink-0 md:rotate-6 md:hover:rotate-0 transition-transform duration-300">
            <img
              src="https://www.evoca.am/images-cache/cards/1/1772717001933/415x261.png"
              alt={t('Visa Infinite Card')}
              className="w-full h-auto drop-shadow-2xl rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Հիմնական բովանդակություն և ներդիրներ (Tabs) */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0 overflow-x-clip">
        {/* Ներդիրների կոճակներ */}
        <div className="flex border-b border-gray-200 mb-6 sm:mb-8 gap-5 sm:space-x-8 sm:gap-0 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={`pb-3 sm:pb-4 font-semibold text-xs sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent ${
              activeTab === 'about'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Քարտի մասին')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('conditions')}
            className={`pb-3 sm:pb-4 font-semibold text-xs sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent ${
              activeTab === 'conditions'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Սահմանաչափի տրամադրման պայմանները')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('warning')}
            className={`pb-3 sm:pb-4 font-semibold text-xs sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer bg-transparent ${
              activeTab === 'warning'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t('Զգուշացում')}
          </button>
        </div>

        {/* 1. Քարտի մասին բովանդակություն */}
        {activeTab === 'about' && (
          <div className="space-y-10 sm:space-y-12 min-w-0">
            {/* Վերին հատված. նկարագրություն և սակագներ */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 min-w-0">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-base leading-relaxed break-words min-w-0">
                <p>
                  <strong>{t('Visa Infinite')}</strong>{' '}
                  {t(
                    'քարտը տալիս է բազմաթիվ արտոնություններ ոչ միայն Հայաստանում, այլև ամբողջ աշխարհում, ներառյալ՝ քարտատիրոջ և նրա ընտանիքի անդամների ճամփորդական ապահովագրություն, գնումների ապահովագրություն, կոնսիերժ ծառայություն ('
                  )}
                  <span className="text-purple-600 font-medium">{t('Telegram, Viber')}</span>
                  {t(
                    '), անվճար մուտք ավելի քան 1,200 օդանավակայանի բիզնես սպասասրահներ աշխարհի 450-ից ավելի քաղաքներում, Speed Pass ծառայություն, ավելի քան 900 լյուքս դասի շքեղ հյուրանոցներում VIP հյուրի կարգավիճակ և բազմաթիվ այլ արտոնություններ:'
                  )}
                </p>
                <p>
                  {t('Մեր')} <strong>{t('Visa Infinite')}</strong>{' '}
                  {t(
                    'գործընկերները կարող են ստանալ հատուկ արտոնյալ պայմաններով վարկային սահմանաչափ: Սահմանաչափի համար կարելի է դիմել'
                  )}{' '}
                  <span className="text-purple-600 font-bold">{t('EvocaTOUCH')}</span>{' '}
                  {t(
                    'հավելվածի միջոցով, շաբաթվա բոլոր օրերին և ցանկացած ժամի՝ առանց հավելյալ թղթաբանության ու ժամանակ կորցնելու կամ այցելելԲանկի գլխավոր գրասենյակ կամ ցանկացած մասնաճյուղ:'
                  )}
                </p>
              </div>

              {/* Աջ կողմի սակագնային բլոկը */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 min-w-0">
                <div className="flex justify-center gap-2 sm:space-x-2 sm:gap-0 mb-5 sm:mb-6 bg-purple-900 p-2 rounded-xl">
                  {['AMD', 'USD', 'EUR', 'RUB'].map((curr) => {
                    const symbols = { AMD: '֏', USD: '$', EUR: '€', RUB: '₽' };
                    return (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => setActiveCurrency(curr)}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full font-bold flex items-center justify-center transition-all cursor-pointer border-none shrink-0 ${
                          activeCurrency === curr
                            ? 'bg-white text-purple-900 shadow-md'
                            : 'text-white hover:bg-purple-800 bg-transparent'
                        }`}
                      >
                        {symbols[curr]}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
                  <div className="flex justify-between items-center gap-3 py-2.5 sm:py-3 border-b border-gray-100 min-w-0">
                    <span className="text-lg sm:text-2xl font-bold text-purple-700 shrink-0">1%</span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Կանխիկացում բանկի կանխիկացման կետերում')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-2.5 sm:py-3 border-b border-gray-100 min-w-0">
                    <span className="text-lg sm:text-2xl font-bold text-purple-700 shrink-0">
                      1.2%
                    </span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Կանխիկացում ԱրՓա անդամ բանկերի կետերում')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-2.5 sm:py-3 border-b border-gray-100 min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-purple-700 shrink-0">
                      {t('min 2,500 ֏')}
                      <br />
                      <span className="text-lg sm:text-2xl font-bold">1.5%</span>
                    </span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Կանխիկացում ԱրՓա անդամ չհանդիսացող բանկերում')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-2.5 sm:py-3 border-b border-gray-100 min-w-0">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">
                      {t('100,000 ֏')}
                    </span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Տարեկան սպասարկում')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 py-2.5 sm:py-3 min-w-0">
                    <span className="text-base sm:text-xl font-bold text-purple-700 shrink-0">
                      {t('300,000 ֏')}
                    </span>
                    <span className="text-gray-600 text-right break-words min-w-0">
                      {t('Տարեկան սպասարկում օտարերկրյա քաղաքացիների համար')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Առավելությունների բաժին */}
            <div className="mt-10 sm:mt-16 space-y-6 sm:space-y-10 min-w-0">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 border-b pb-3 sm:pb-4 break-words">
                {t('Քարտի առավելությունները')}
              </h2>

              {/* 1. Visa Airport Companion */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16123452035243/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Visa Airport Companion - Անվճար')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    <strong>{t('Visa Airport Companion')}</strong>{' '}
                    {t(
                      'հավելվածում գրանցվելով՝ Դուք ոչ միայն ստանում եք թվային անդամակցություն, այլև հնարավորություն՝ ծանոթանալու բիզնես սրահներին, ստուգելու Ձեզ հասանելի տարեկան մուտքերի քանակը և այլ առավելություններ:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Դուք գտաք օդանավակայաններում հարմարավետության Ձեր բանալին: Պարզություն՝ սկզբից մինչև վերջ. ընդամենը հարկավոր է ներբեռնել Visa Airport Companion հավելվածը, գրանցել Ձեր վավեր Evoca Visa Infinite պրեմիում քարտը և ստանալ Ձեր թվային բաժանորդագրության անցագիրը:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Չմոռանանք, որ կարող եք օգտագործել նաև')}{' '}
                    <strong>{t('Visa Concierge Chatbot')}</strong>
                    {t('-ը՝ Ձեր թվային բաժանորդագրությունը ստանալու համար:')}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-sm">
                    {t(
                      'Իսկ թե ինչպես գրանցվել Visa Airport Companion հավելվածում և մուտք գործել բիզնես սրահներ, ծանոթացեք'
                    )}{' '}
                    <a href="#" className="text-purple-600 font-medium underline">
                      {t('այստեղ')}
                    </a>
                    {t(':')}
                  </p>
                </div>
              </div>

              {/* 2. Մուտք DragonPass բիզնես սրահներ */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/17561928638218/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Մուտք DragonPass բիզնես սրահներ')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Ամբողջ աշխարհում ավելի քան 1,200 օդանավակայանի բիզնես սպասասրահներ սպասում են Ձեզ: Էսկլյուզիվ սպասարկում, նորաճաշակ միջավայր, հատուկ առավելություններ միայն Evoca Visa Infinite գործընկերների համար:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Դուք կարող եք օգտվել օդանավակայանների բիզնես սպասասրահների 20 անվճար մուտքի հնարավորությունից, եթե նախորդ 35 օրվա ընթացքում Ձեր Evoca Visa Infinite քարտով կատարել եք առնվազն 400 ԱՄՆ դոլարի կամ համարժեք արտարժույթի անկանխիկ վճարումներ: Իսկ եթե ոչ, կակտիվանա տարեկան 3 անվճար մուտքի հնարավորությունը:'
                    )}
                  </p>
                </div>
              </div>

              {/* 3. Բժշկական միջազգային ապահովագրություն */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16121914750055/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Բժշկական միջազգային ապահովագրություն')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Բոլոր անկանխատեսելի իրավիճակներում Դուք միշտ ապահով եք ու պաշտպանված, քանի որ մեկ զանգով մենք կտրամադրենք Ձեզ անհրաժեշտ բժշկական և իրավաբանական խորհրդատվություն, տեղեկատվություն բժշկական կենտրոնների մասին, կապ կհաստատենք լավագույն բժիշկների հետ, կկատարենք բուժման համար բոլոր քայլերը, իսկ անհրաժեշտության դեպքում՝ կապահովենք Ձեր և Ձեր ընտանիքի հարմարավետ ու արագ տեղափոխումը տուն՝ վճարելով առաջացած ծախսերը:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Որպես')} <strong>{t('Visa Infinite')}</strong>{' '}
                    {t('քարտի արտոնյալ Գործընկեր՝ Դուք ունեք բժշկական ապահովագրության')}{' '}
                    <span className="text-purple-700 font-bold">
                      {t('2,500,000 ԱՄՆ դոլարի')}
                    </span>{' '}
                    {t(
                      'ծածկույթ: Բժշկական ապահովագրությունը տրամադրվում է անվճար՝ տարեկան 90 օր, ամբողջ ընտանիքի համար և գործում է աշխարհի ցանկացած կետում:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-sm">
                    {t('Ապահովագրությունը տրամադրվում է միջազգային առաջատար')}{' '}
                    <strong>{t('CHUBB')}</strong>{' '}
                    {t('ապահովագրական ընկերության կողմից: Ապահովագրության մանրամասներին կարող եք ծանոթանալ')}{' '}
                    <a href="#" className="text-purple-600 font-medium underline">
                      {t('հետևյալ հղումով')}
                    </a>
                    {t(':')}
                  </p>
                </div>
              </div>

              {/* 4. Ճամփորդական ապահովագրություն */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16121914750013/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Ճամփորդական ապահովագրություն')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Չեղարկվե՞լ կամ փոխվել՞ են ճանապարհորդության սկզբնական պլանները, հետաձգվել՞ է թռիչքը, կորել՞ է ուղեբեռը կամ կանխիկ դրամական միջոցները, մենք կփոխհատուցենք առաջացած ծախսերը:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Վայելեք կյանքի ամեն րոպեն, ստացեք ադրենալինի Ձեր չափաբաժինը էքստրեմալ սպորտից: Մենք ապահովագրել ենք շուրջ 58 սպորտաձևի արդյունքում վնասվածքներ ստանալու դեպքերը: Իսկ եթե ճամփորդության ընթացքում վարձակալել եք մեքենա, կարող եք հանգիստ լինել դրա խափանման դեպքերի համար:'
                    )}
                  </p>
                  <p className="text-purple-700 font-semibold text-xs sm:text-sm">
                    {t(
                      'Visa Infinite գործընկերների համար ճամփորդական ապահովագրությունը տարեկան 90 օր տրամադրվում է անվճար:'
                    )}
                  </p>
                </div>
              </div>

              {/* 5. Visa Concierge Chatbot */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16123452035284/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Visa Concierge Chatbot')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Աշխարհի ցանկացած կետում, օրվա ցանկացած ժամին Ձեր անձնական օգնականը պատրաստ է Ձեզ տեղեկություն տրամադրել ավելի քան 6,000 ծառայությունների մասին և ամրագրել դրանք Ձեզ համար բացարձակապես անվճար:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    <strong>{t('Visa Concierge Chatbot')}</strong>
                    {t('-ը թույլ է տալիս Visa պրեմիում քարտապաններին մեկ տեղից իմանալ ամեն ինչ Ձեր')}{' '}
                    <strong>{t('Visa Infinite')}</strong>{' '}
                    {t('քարտի առավելությունների մասին:')}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Մենք Ձեզ համար կգնենք ինքնաթիռի ու թատրոնի տոմսերը, ընթրիքի համար սեղան կամրագրենք լավագույն ռեստորաններում, կգտնենք լավագույն գոլֆի դաշտը կամ արվեստի յուրօրինակ գործը:'
                    )}
                  </p>
                  <p className="text-purple-700 font-semibold text-xs sm:text-sm">
                    {t('Visa Infinite գործընկերների համար կոնսիերժ ծառայությունն անվճար է:')}
                  </p>
                  <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
                    <span className="px-4 py-2 bg-purple-50 text-purple-700 font-medium rounded-xl text-xs sm:text-sm">
                      {t('Telegram')}
                    </span>
                    <span className="px-4 py-2 bg-purple-50 text-purple-700 font-medium rounded-xl text-xs sm:text-sm">
                      {t('Viber')}
                    </span>
                  </div>
                </div>
              </div>

              {/* 6. Անվտանգ գնումներ */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16121916004099/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Անվտանգ գնումներ')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Ձեր գնումները պաշտպանված են: Մենք կհոգանք Ձեր իրերի ապահովության համար:')}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Գնումների անվտանգության ծրագիրը Ձեր իրերի ապահովությունն է հնարավոր կորուստի, գողության կամ չկանխամտածված վնասի դեպքում՝ գնումից'
                    )}{' '}
                    <span className="text-purple-700 font-bold">{t('90 օրվա')}</span>{' '}
                    {t('ընթացքում:')}
                  </p>
                  <div className="bg-gray-50 p-3.5 sm:p-4 rounded-xl space-y-2">
                    <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                      {t('Վնասված կամ կորցրած գնումների դիմաց փոխհատուցում ստանալու համար.')}
                    </p>
                    <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                      <li>
                        {t(
                          'Վճարումը պետք է 100%-ով կատարված լինի Visa Infinite քարտով (ոչ ապառիկ կամ ապառիկ), իսկ ապրանքի նվազագույն արժեքը պետք է լինի առնվազն 100 ԱՄՆ դոլար:'
                        )}
                      </li>
                      <li>
                        {t(
                          'Պարտադիր է ներկայացնել գնման անդորրագիրը, հաշվից ելքագրումը, երաշխավորման կտրոնը, խանութի կողմից երաշխիքային սպասարկումից հրաժարումը և վերանորոգման վճարման դեպքում անդորրագրերը:'
                        )}
                      </li>
                      <li>
                        {t('Գողության դեպքում պարտադիր է ներկայացնել ոստիկանական ընթացակարգ:')}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 7. Fast Track */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16123452035204/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Fast Track')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Վայելեք Ձեր ճամփորդությունը՝ խուսափելով օդանավակայաններում հերթերից։')}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Visa Infinite քարտապանները կարող են արագ և հարմարավետ անցնել անվտանգության, միգրացիոն և մաքսային ստուգումները ավելի քան 100 միջազգային օդանավակայանում, այդ թվում՝ Զվարթնոցում։'
                    )}
                  </p>
                  <p className="text-purple-700 font-semibold text-xs sm:text-sm">
                    {t('Ինչպե՞ս օգտվել ծառայությունից.')}
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>
                      {t(
                        'Chatbot-ի միջոցով գեներացնել QR-ծածկագիր մեկնելուց ոչ ուշ, քան 24 ժամ առաջ։'
                      )}
                    </li>
                    <li>
                      {t(
                        'Սքանավորել QR-ծածկագիրը՝ Fast Track անցակետերը հասանելի դարձնելու համար։'
                      )}
                    </li>
                  </ul>
                </div>
              </div>

              {/* 8. Անվճար կայանատեղի Զվարթնոց օդանավակայանում */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/17561933972248/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Անվճար կայանատեղի Զվարթնոց օդանավակայանում')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Evocabank-ի Visa Infinite քարտապանները կարող են անվճար կայանել մեքենան «Զվարթնոց» օդանավակայանում տարեկան 3 անգամ Visa Concierge Chatbot-ի միջոցով՝ օգտվելով առկա փաթեթներից`'
                    )}
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>{t('1 ժամ տևողությամբ վաուչեր')}</li>
                    <li>{t('2 ժամ տևողությամբ վաուչեր')}</li>
                  </ul>
                </div>
              </div>

              {/* 9. Ուղեբեռի անվճար փաթեթավորում */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/17561931057039/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Ուղեբեռի անվճար փաթեթավորում')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Որպես Evocabank–ի պրեմիում քարտապան` Դուք կարող եք նաև օգտվել ուղեբեռի անվճար փաթեթավորման հնարավորությունից։'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Ինչպե՞ս օգտվել ծառայությունից․')}
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>
                      {t(
                        'Ցույց տվեք Ձեր Visa Infinite քարտը Զվարթնոց օդանավակայանի ուղեբեռի սպասարկման տարածքում:'
                      )}
                    </li>
                    <li>
                      {t(
                        'Տեղեկացրեք անձնակազմին, որ ցանկանում եք օգտվել Visa-ի կողմից տրամադրվող անվճար փաթեթավորման ծառայությունից:'
                      )}
                    </li>
                  </ul>
                </div>
              </div>

              {/* 10. Ինտերնետ ռոումինգ */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/17561931057059/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Ինտերնետ ռոումինգ')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Որպես Visa Infinite քարտապան՝ Դուք ունեք՝')}
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>{t('3GB անվճար ռոումինգ AIR ALO-ից')}</li>
                    <li>{t('UCOM-ից 500MB')}</li>
                  </ul>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Ակտիվացման համար անհրաժեշտ է`')}
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>{t('Գրանցվել կամ գրանցված լինել Visa Concierge Chatbot-ում:')}</li>
                    <li>{t('Chatbot-ում ընտրել «Ռոումինգ» բաժինը:')}</li>
                    <li>
                      {t(
                        'Ծանոթանալ կանոններին և ստուգել քարտի համապատասխանությունը ծառայությունից օգտվելու համար:'
                      )}
                    </li>
                    <li>
                      {t('Հետևել Chatbot-ի հրահանգներին՝ ակտիվացման QR-կոդ ստանալու համար:')}
                    </li>
                  </ul>
                </div>
              </div>

              {/* 11. Արտոնությունների աշխարհ */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16121914749964/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Արտոնությունների աշխարհ')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Visa Infinte-ը Ձեր բանալին է դեպի արտոնությունների մեծ աշխարհ:')}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Ավելի քան 600 գործընկեր աշխարհի տարբեր կետերում…\n\nՎայելեք շրջապատի ամեն մի մանրուքը՝ ճամփորդելով մեքենայով, իսկ մեքենան վարձակալեք մինչև 35% զեղչով:'
                    )}
                  </p>
                  <p className="text-purple-700 font-semibold text-xs sm:text-sm">
                    {t(
                      'Իսկ աշխարհի ավելի քան 985,000 հյուրանոցներ հատուկ Ձեզ համար կտրամադրվեն մինչև 12% զեղչով:\nVisa-ն միայն Ձեզ համար առանձնացրել է 900 լյուքս դասի շքեղ հյուրանոց, որտեղ Դուք կստանաք՝'
                    )}
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>{t('Տվյալ պահին երաշխավորված ամենացածր գին')}</li>
                    <li>{t('VIP հյուրի կարգավիճակ։')}</li>
                    <li>{t('Սենյակի դասի ավտոմատ բարձրացում ժամանման պահին')}</li>
                    <li>{t('Կոնտինենտալ նախաճաշ')}</li>
                    <li>{t('Անհրաժեշտության դեպքում՝ ուշ դուրսգրում')}</li>
                    <li>{t('Սննդի և խմիչքների վաուչեր')}</li>
                    <li>{t('Visa Infinite գործընկերների համար արտոնությունները տրամադրվում են անվճար')}</li>
                  </ul>
                </div>
              </div>

              {/* 12. Պահատուփ */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/16123452035318/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('Պահատուփ')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Դուք հանգիստ ճամփորդում եք, իսկ մենք 24-ժամյա հսկողության ներքո պահպանում ենք Ձեր արժեքավոր իրերը:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Պահատուփերի պարունակությունը միայն Ձեր գաղտնիքն է: Դրանցում կարող եք պահել Ձեզ համար արժեք ներկայացնող ցանկացած իր՝ դրամ, արժեթղթեր, թանկարժեք մետաղներ ու քարեր, ոսկերչական իրեր, արվեստի գործեր, ֆոտո և տեսաժապավեններ, մագնիսական կրիչներ և այլն:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Visa Infinite գործընկերների համար Evocabank-ում չհրկիզվող պահատուփը տրամադրվում է անվճար:'
                    )}
                  </p>
                </div>
              </div>

              {/* 13. YQnow Group */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/17561931057001/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('YQnow Group')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Մինչև 25% զեղչ օդանավակայններում ուղեկցման ծառայությունների համար։')}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'YQnow Group-ի ծառայությունները հասանելի են ավելի քան 500 միջազգային օդանավակայանում: YQnow Group-ի ծառայությունների օգնությամբ Դուք կարող եք ավելի հեշտ ու արագ անցնել գրանցումներն օդանավակայանում, Ձեզ կօգնեն տեղափոխել Ձեր ուղեբեռը, ժամանելուն պես կազմակերպել տեղափոխում և շատ ավելին:'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Ծառայությունը հասանելի է մինչև 2026թ. դեկտեմբերի 31-ը:')}
                  </p>
                </div>
              </div>

              {/* 14. gg Airport rides */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 flex flex-col md:flex-row gap-5 sm:gap-8 items-start min-w-0">
                <div className="bg-purple-50 p-4 sm:p-6 rounded-2xl shrink-0 flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32">
                  <img
                    src="https://www.evoca.am/images-cache/cards/1/17561933084058/83x111.png"
                    alt={t('DragonPass բիզնես սրահներ')}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-3 sm:space-y-4 flex-grow min-w-0 break-words">
                  <h3 className="text-base sm:text-xl font-bold text-gray-900">
                    {t('gg Airport rides')}
                  </h3>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t(
                      'Visa Infinite քարտապանները կարող են օգտվել gg-ի հատուկ սակագներից՝ «Զվարթնոց» օդանավակայանից ուղևորությունների դեպքում` ստանալով 1,000 դրամ զեղչ։'
                    )}
                  </p>
                  <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                    {t('Ինչպե՞ս օգտվել առաջարկից․')}
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>{t('Ներբեռնեք gg հավելվածը:')}</li>
                    <li>{t('Կցեք Ձեր Visa Infinite քարտը:')}</li>
                    <li>
                      {t(
                        'Պատվիրեք ուղևորություն «Զվարթնոց» օդանավակայանից հավելվածի միջոցով և ստացեք 1,000 դրամ զեղչ օդանավակայանից gg-ով ուղևորությունների դեպքում:'
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. Սահմանաչափի տրամադրման պայմաններ */}
        {activeTab === 'conditions' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 space-y-4 sm:space-y-6 min-w-0 break-words">
            <h2 className="text-lg sm:text-xl font-bold text-purple-900">
              {t('Visa Infinite վճարային քարտերով տրամադրվող վարկային սահմանաչափ')}
            </h2>
            <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
              {t(
                'Մեր Visa Infinite գործընկերները կարող են ստանալ հատուկ արտոնյալ պայմաններով վարկային սահմանաչափ: Սահմանաչափի համար կարելի է դիմել EvocaTOUCH հավելվածի միջոցով, շաբաթվա բոլոր օրերին և ցանկացած ժամի՝ առանց հավելյալ թղթաբանության ու ժամանակ կորցնելու կամ այցելելով մեր ցանկացած գրասենյակ:'
              )}
            </p>
            <p className="text-gray-700 font-medium text-xs sm:text-base leading-relaxed">
              {t(
                'Օնլայն հայտերը հաստատվում են ավտոմատ կերպով, 24/7 ռեժիմում, հայտի հաստատման մասին տեղեկացումը ստացվում է EvocaTouch հավելվածի միջոցով՝ հաշված րոպեների ընթացքում:'
              )}
            </p>

            <div className="overflow-x-auto w-full mt-4 sm:mt-6">
              <table className="w-full text-left border-collapse text-xs sm:text-base min-w-[420px]">
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտի տրամադրում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտի տարեկան սպասարկում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      {t('100,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Շտապ թողարկում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      {t('10,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t(
                        '24.02.2022թ.–ից հետո Բանկի հաճախորդ դարձած օտարերկրյա ոչ ռեզիդենտ քաղաքացիների համար'
                      )}
                      <sup className="text-purple-700 font-bold">[1]</sup>:
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      {t('300,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Կից քարտի տրամադրում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի չնվազող մնացորդ')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի դրական մնացորդի նկատմամբ հաշվարկվող տարեկան %')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold"></td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 pl-5 sm:pl-6 break-words">
                      {t('մինչև 5 մլն. ՀՀ դրամ')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      1.5%
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 pl-5 sm:pl-6 break-words">
                      {t('5 մլն. ՀՀ դրամ և ավել')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      2%
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 pl-5 sm:pl-6 break-words">
                      {t('արտարժույթ')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0%
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t(
                        'Առևտրի կետերում Բանկի և այլ բանկերի POS տերմինալներով անկանխիկ գործարքների իրականացում'
                      )}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտի գործողության կասեցում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t(
                        'Քարտի գործողության ապակասեցում (սխալ PIN ծածկագրի կամ CVV մուտքագրման դեպքում)'
                      )}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում գործողության ժամկետը ավարտվելու դեպքում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտի վերաթողարկում կորստի, վնասելու կամ PIN ծածկագրի կորստի դեպքում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      {t('30,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('PIN ծածկագրի գեներացման հայտ')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      {t('1,000 ՀՀ դրամ')}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Քարտային հաշվի քաղվածքի տրամադրում 1 ամսից ավել ժամանակահատվածի համար')}
                      <sup className="text-purple-700 font-bold">[11]</sup>
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t(
                        'Կանխիկի մուտքագրում «ԱրՔա» համակարգի անդամ հանդիսացող բանկերի ATM-ով (ATM CASH-IN)'
                      )}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      1.2%
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Բանկի վճարային տերմինալներով հաշվի/քարտի համալրում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Գործարքի վերաբերյալ SMS հաղորդագրությունների ստացում')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Գործարքի վերաբերյալ հաղորդագրությունների ստացում Evoca Touch հավելվածով')}
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      0
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Cash back միջազգային գործարքներից')}
                      <sup className="text-purple-700 font-bold">[12]</sup>
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      1%
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 sm:px-3 font-medium text-gray-700 break-words">
                      {t('Բանկի վճարային քարտերին')}
                      <sup className="text-purple-700 font-bold">[13]</sup>
                    </td>
                    <td className="py-3 px-2 sm:px-3 text-gray-900 font-semibold whitespace-nowrap">
                      1%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Ստորև ավելացված ծանոթագրությունները (1-ից 15) */}
            <div className="mt-6 sm:mt-10 pt-4 sm:pt-6 border-t border-gray-200 text-xs text-gray-600 space-y-2.5 sm:space-y-3 break-words">
              <p>
                <sup className="text-purple-700 font-bold">[1]</sup>{' '}
                {t(
                  'Օտարերկրյա քաղաքացիների համար գործում է նշված սակագնի հնգապատիկը, ընդ որում լրացուցիչ քարտերը կտրամադրվեն նախապես երեք տարվա միջնորդավճարը վճարելու պայմանով:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[2]</sup>{' '}
                {t(
                  'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվվերդրաֆտի) առկայությամբ քարտերի համար՝ 1%:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[3]</sup>{' '}
                {t(
                  'Սակագինը գործում է VISA Infinite քարտին կից տրամադրված ցանկացած տեսակի լրացուցիչ քարտերի դեպքում:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[4]</sup>{' '}
                {t(
                  'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվվերդրաֆտի) առկայությամբ քարտերի համար՝ 1.5%:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[5]</sup>{' '}
                {t(
                  'Սակագինը գործում է VISA Infinite քարտին կից տրամադրված ցանկացած տեսակի լրացուցիչ քարտերի դեպքում:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[6]</sup>{' '}
                {t(
                  'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվվերդրաֆտի) առկայությամբ քարտերի համար՝ 1.5% min 2,500 ՀՀ դրամ:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[7]</sup>{' '}
                {t(
                  'Սակագինը գործում է VISA Infinite քարտին կից տրամադրված ցանկացած տեսակի լրացուցիչ քարտերի դեպքում:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[8]</sup>{' '}
                {t(
                  'Սակագինը գործում է նաև VISA Infinite վճարային քարտի քարտային հաշվից փոխանցում իրականացնելու դեպքում:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[9]</sup>{' '}
                {t(
                  'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվվերդրաֆտի) առկայությամբ քարտերի համար՝ ՀՀ դրամ՝ 1%, արտարժույթ՝ 1%: Այս սակագինը գործում է նաև Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվվերդրաֆտի) առկայությամբ քարտի քարտային հաշվից փոխանցում իրականացնելու դեպքում:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[10]</sup>{' '}
                {t(
                  'Սակագինը գործում է նաև VISA Infinite քարտին կից տրամադրված ցանկացած տեսակի լրացուցիչ քարտերի դեպքում:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[11]</sup>{' '}
                {t('Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ:')}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[12]</sup>{' '}
                {t(
                  'Cashback տրամադրվում է, եթե կուտակված cashback-ի գումարը գերազանցում է 5000 ՀՀ դրամը կամ համարժեք արտարժույթը: Cashback առավելագույն սահմանաչափը կազմում է 200 000 ՀՀ դրամ կամ համարժեք արտարժույթ:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[13]</sup>{' '}
                {t(
                  'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվվերդրաֆտի) առկայությամբ քարտերի համար՝ 1%:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[14]</sup>{' '}
                {t(
                  'Հավելյալ ժամկետով (արտոնյալ ժամանակահատվածով) վարկային սահմանաչափի (օվվերդրաֆտի) առկայությամբ քարտերի համար՝ 1.5%:'
                )}
              </p>
              <p>
                <sup className="text-purple-700 font-bold">[15]</sup>{' '}
                {t(
                  'Գանձվում է միայն այն դեպքում, երբ բողոքարկման գործընթացի արդյունքում պարզվել է, որ գործարքը կատարվել է հաճախորդի կողմից կամ հաճախորդի կողմից քարտի օգտագործման կանոնների խախտման հետևանքով:'
                )}
              </p>
            </div>
          </div>
        )}

        {/* 3. Զգուշացում */}
        {activeTab === 'warning' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-8 space-y-4 sm:space-y-6 min-w-0 break-words">
            <div className="flex items-start gap-3 sm:space-x-4 sm:gap-0">
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-600 rounded-full mt-1.5 sm:mt-2 shrink-0"></span>
              <p className="text-gray-800 font-semibold uppercase text-xs sm:text-base leading-relaxed">
                {t(
                  'ՊԱՐՏԱՎՈՐՈՒԹՅԱՆ ՄԱՐՄԱՆ ԳՐԱՖԻԿՈՎ ՍԱՀՄԱՆՎԱԾ ԺԱՄԿԵՏՆԵՐՈՒՄ ՁԵՐ ԿՈՂՄԻՑ ՊԱՐՏԱՎՈՐՈՒԹՅՈՒՆԸ ՉԿԱՏԱՐԵԼՈՒ ԴԵՊՔՈՒՄ ԿԱՄ ԹԵՐԻ ԿԱՏԱՐԵԼՈՒ ԴԵՊՔՈՒՄ ԲԱՆԿԸ 3 ԱՇԽԱՏԱՆՔԱՅԻՆ ՕՐ ՀԵՏՈ ՁԵՐ ՏՎՅԱԼՆԵՐԸ (ՊԱՐՏԱՎՈՐՈՒԹՅԱՆ ՉԿԱՏԱՐՄԱՆ, ԹԵՐԻ ԿԱՏԱՐՄԱՆ ՄԱՍԻՆ ՏԵՂԵԿՈՒԹՅՈՒՆՆԵՐԸ) ՈՒՂԱՐԿՈՒՄ Է ՎԱՐԿԱՅԻՆ ԲՅՈՒՐՈ:'
                )}
              </p>
            </div>
            <div className="flex items-start gap-3 sm:space-x-4 sm:gap-0">
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-600 rounded-full mt-1.5 sm:mt-2 shrink-0"></span>
              <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
                {t(
                  'Վարկային պարտավորությունները չկատարելը կամ ոչ պատշաճ կատարելը կազդի Ձեր վարկային պատմության վրա: Վարկային պատմությունը Ձեր ֆինանսական պարտավորությունների կատարման վերաբերյալ տեղեկությունների այն ամբողջությունն է, որը հավաքվում, կուտակվում և պարբերաբար նորացվում է Ձեզ վարկ տրամադրած կազմակերպությունների և/կամ Վարկային բյուրոյի կողմից:'
                )}
              </p>
            </div>
          </div>
        )}
      </main>

      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}