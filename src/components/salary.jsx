import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function EvocaSalary() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const faqs = [
    {
      question: t('Ո՞վ կարող է միանալ Evoca աշխատավարձային նախագծին:'),
      answer: t(
        'Evoca աշխատավարձային նախագծին կարող է միանալ յուրաքանչյուր ֆիզիկական անձ, ով ցանկանում է իր աշխատավարձը ստանալ Evocabank-ի քարտով՝ անկախ գործունեության ոլորտից կամ զբաղվածությունից:'
      ),
    },
    {
      question: t('Կարո՞ղ եմ օգտվել միայն նոր գործատու ունենալու դեպքում:'),
      answer: t(
        'Ո՛չ: Բավական է ձեր գործատուին ներկայացնել Evoca քարտի տվյալները, և աշխատավարձը կփոխանցվի արդեն Evoca-ում բացված հաշվին:'
      ),
    },
    {
      question: t('Կարո՞ղ եմ դիմել, եթե դեռ Evoca-ի հաճախորդ չեմ:'),
      answer: t(
        'Իհարկե: Եթե դեռ Evoca-ի հաճախորդ չես, դու նույնպես կարողես միանալ Evoca աշխատավարձային նախագծին:'
      ),
    },
    {
      question: t('Ե՞րբ կսկսեմ օգտվել արտոնություններից:'),
      answer: t(
        'Արտոնություններից կարողես օգտվել այն պահից, երբ առաջին աշխատավարձը փոխանցվի Evocabank-ի քարտին։\n\nՔարտերի առավելությունները գործում են անմիջապես, իսկ վարկային առավելություններից կարողես օգտվել աշխատավարձը Բանկի քարտին մեկ անգամ ստանալուց հետո:'
      ),
    },
    {
      question: t('Կարո՞ղ եմ ունենալ մի քանի քարտ աշխատավարձային նախագծի շրջանակում:'),
      answer: t(
        'Այ՛ո, կարողես ունենալ Բանկի կողմից թողարկված մի քանի գործող քարտ, սակայն աշխատավարձային նախագծի շրջանակում կարողես ընտրել նշված քարտերից մեկը, որի վրա էլ կստանաս աշխատավարձդ, իսկ Evoca Travel Card-ը կարողես ձեռք բերել 50% զեղչով:'
      ),
    },
    {
      question: t('Ինչպե՞ս կարող եմ դիմել աշխատավարձային նախագծին միանալու համար:'),
      answer: t(
        'Միանալու համար կարողես՝\n• Զանգահարել +37410605555 | 8444 հեռախոսահամարներով\n• Այցելել Evocabank-ի ցանկացած մասնաճյուղ և ստանալ խորհրդատվություն'
      ),
    },
  ];

  const newsCards = [
    {
      href: '/dilijan-we-are-coming',
      image: 'https://www.evoca.am/images-cache/news/1/17891134831451/439x320.png',
      alt: t('Դիլիջան, մենք գալիս ենք'),
      badge: t('Մնացել է 1'),
      category: t('Կենսակերպ'),
      title: t('Դիլիջան, մենք գալիս ենք'),
      date: '11.09.2026',
    },
    {
      href: '/news/evocabank-retro-fest-partner',
      image: 'https://www.evoca.am/images-cache/news/1/17884237814941/439x320.png',
      alt: t('Evocabank-ը՝ Retro Fest-ի ֆինանսական գործընկեր'),
      badge: null,
      category: t('Կենսակերպ'),
      title: t('Evocabank-ը՝ Retro Fest-ի ֆինանսական գործընկեր'),
      date: '03.09.2026',
    },
    {
      href: '/news/back-to-school-cashback',
      image: 'https://www.evoca.am/images-cache/news/1/17873217684586/439x320.png',
      alt: t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով'),
      badge: null,
      category: t('Պրոդուկտներ'),
      title: t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով'),
      date: '21.08.2026',
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Գլխավոր հեդրը */}
      <Header />

      {/* 1. Վերևի մեծ բաց բլոկը (Hero section) */}
      <div className="w-full bg-gradient-to-b from-purple-50/75 to-white py-7 sm:py-12 lg:py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 min-w-0">
          {/* Ձախ կողմի վերնագիր և նկարագրություն */}
          <div className="w-full max-w-xl space-y-3 sm:space-y-4 text-center lg:text-left min-w-0">
           
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-normal">
              {t('EVOCA ԱՇԽԱՏԱՎԱՐՁԱՅԻՆ ՆԱԽԱԳԻԾ')}
            </h1>
            <p className="text-gray-600 text-xs sm:text-base lg:text-lg leading-relaxed break-normal">
              {t('Քո աշխատավարձը կարող է քեզ տալ շատ ավելին։ Պարզապես պետք է ընտրել Evocabank-ը։')}
            </p>
          </div>

          {/* Աջ կողմի նկարը */}
          <div className="w-full lg:w-auto flex justify-center min-w-0">
            <div className="w-full max-w-xs sm:max-w-md rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-gray-100 bg-white p-2">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17738355890361/780x585.png"
                alt={t('Evoca Աշխատավարձային նախագիծ')}
                className="w-full h-auto object-contain rounded-xl sm:rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Ընթացիկ էջի ցուցիչ և Հացի փշրանքներ (Breadcrumbs) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full pt-4 sm:pt-6 min-w-0">
       

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 text-xs sm:text-sm text-gray-500 pb-2">
          <button
            type="button"
            onClick={() => handleNavigation('/')}
            className="flex items-center gap-1 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-medium transition-all cursor-pointer shadow-xs shrink-0"
          >
            <span>← {t('Վերադառնալ')}</span>
          </button>
          <span className="text-gray-300">/</span>
          <button
            type="button"
            onClick={() => handleNavigation('/hy/individuals')}
            className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0 text-gray-500"
          >
            {t('Անհատներ')}
          </button>
          <span className="text-gray-300">/</span>
          <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
            EvocaSALARY
          </span>
        </div>
      </div>

      {/* 3. Հիմնական բովանդակություն */}
      <main className="flex-grow w-full py-6 sm:py-12 min-w-0">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-6 sm:space-y-10 min-w-0">
          {/* Ներածական նկարագրություն */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 break-normal min-w-0">
            <p className="text-gray-700 text-xs sm:text-lg leading-relaxed">
              <span>
                {t(
                  'Evoca աշխատավարձային նախագիծը մեկնարկել է նրանց համար, ովքեր, իրենց աշխատավարձը քարտին ստանալուից բացի, ցանկանում են նաև ստանալ'
                )}{' '}
              </span>
              <span className="text-purple-700 font-semibold">
                {t('նոր հնարավորություններ ու առավելություններ')}
              </span>
              <span>:</span>
            </p>
          </div>

          {/* Բլոկ 1. Mastercard Gold */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 space-y-3 sm:space-y-4 break-normal min-w-0">
            <h2 className="text-base sm:text-2xl font-bold text-purple-700 leading-snug">
              <span>{t('Բեր աշխատավարձդ Evoca, տար անվճար')} </span>
              <span className="underline decoration-purple-400 cursor-pointer hover:text-purple-900">
                Mastercard Gold
              </span>
            </h2>
            <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-base pt-1 sm:pt-2 list-none p-0 m-0">
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>{t('Պրեմիում դասի քարտ')}</span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>{t('Հասանելի ամբողջ աշխարհում')}</span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>{t('Գումարի անվտանգության բարձր մակարդակ')}</span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>
                  <span>{t('Դրական մնացորդի նկատմամբ')} </span>
                  <strong className="text-purple-700">
                    {t('2% տարեկան տոկոսադրույք')}
                  </strong>
                </span>
              </li>
            </ul>
          </div>

          {/* Բլոկ 2. Evoca Travel Card */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 space-y-3 sm:space-y-4 break-normal min-w-0">
            <h2 className="text-base sm:text-2xl font-bold text-purple-700 leading-snug">
              <span>{t('Բեր աշխատավարձդ Evoca, տար 50% զեղչով')} </span>
              <span className="underline decoration-purple-400 cursor-pointer hover:text-purple-900">
                Evoca Travel Card
              </span>
            </h2>
            <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-base pt-1 sm:pt-2 list-none p-0 m-0">
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>
                  <span>{t('Մինչև')} </span>
                  <strong className="text-purple-700">1.5% cashback</strong>{' '}
                  {t('արտասահմանում իրականացրած վճարումների համար')}
                </span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>
                  <span>{t('Անվճար')} </span>
                  <strong className="text-purple-700">{t('6 մուտք')}</strong>{' '}
                  {t('Lounge Key սրահներ քեզ և հյուրերիդ համար')}
                </span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>
                  <span>{t('Անվճար')} </span>
                  <strong className="text-purple-700">{t('6 անգամ')}</strong>{' '}
                  {t('Fast track-ից օգտվելու հնարավորություն քեզ և հյուրերիդ համար')}
                </span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>{t('Այլ ճամփորդական առավելություններ')}</span>
              </li>
            </ul>
          </div>

          {/* Բլոկ 3. Evoca Benefits */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 space-y-3 sm:space-y-4 break-normal min-w-0">
            <h2 className="text-base sm:text-2xl font-bold text-purple-700 leading-snug">
              <span>{t('Բեր աշխատավարձդ Evoca, տար մի շարք')} </span>
              <span className="underline decoration-purple-400 cursor-pointer hover:text-purple-900">
                {t('բենեֆիթներ')}
              </span>
            </h2>
            <p className="text-gray-700 text-xs sm:text-base leading-relaxed">
              <span>
                {t(
                  'Դառնալով Evoca քարտապան՝ կունենաս հնարավորություն օգտվելու'
                )}{' '}
              </span>
              <strong className="text-purple-700">Evoca Benefits</strong>{' '}
              {t('նախագծից և մեր 100-ից ավել գործընկերների մոտ կստանաս՝')}
            </p>
            <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-base pt-1 sm:pt-2 list-none p-0 m-0">
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>
                  <span>{t('Մինչև')} </span>
                  <strong className="text-purple-700">{t('25% զեղչ')}</strong>
                </span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>
                  <span>{t('Մինչև')} </span>
                  <strong className="text-purple-700">25% cashback</strong>
                </span>
              </li>
              <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                <span>{t('Նվեր քարտեր')}</span>
              </li>
            </ul>
          </div>

          {/* Բլոկ 4. Վարկեր և Օվերդրաֆտ */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm border border-gray-100 space-y-5 sm:space-y-6 break-normal min-w-0">
            <h2 className="text-base sm:text-2xl font-bold text-purple-700 leading-snug">
              {t('Բեր աշխատավարձդ Evoca, տար ավելի ցածր տոկոսադրույքով վարկեր')}
            </h2>

            {/* Ենթաբաժին - Օվերդրաֆտ */}
            <div className="space-y-2.5 sm:space-y-3 pt-3 border-t border-gray-100">
              <h3 className="text-sm sm:text-xl font-bold text-purple-700 underline decoration-purple-300 cursor-pointer">
                {t('Օվերդրաֆտ կամ Մարման գրաֆիկով վարկ')}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-base pt-1 list-none p-0 m-0">
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <span>{t('Մինչև աշխատավարձի')} </span>
                    <strong className="text-purple-700">
                      {t('15-ապատիկի չափով')}
                    </strong>
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <span>{t('Մինչև')} </span>
                    <strong className="text-purple-700">
                      {t('10 մլն դրամ')}
                    </strong>{' '}
                    {t('գումար')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <span>{t('Մինչև')} </span>
                    <strong className="text-purple-700">{t('60 ամիս')}</strong>{' '}
                    {t('մարման ժամկետ')}
                  </span>
                </li>
              </ul>
            </div>

            {/* Ենթաբաժին - Ավտովարկ */}
            <div className="space-y-2.5 sm:space-y-3 pt-4 border-t border-gray-100">
              <h3 className="text-sm sm:text-xl font-bold text-purple-700">
                {t('Ավտովարկ')}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-base pt-1 list-none p-0 m-0">
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <strong className="text-purple-700">
                      {t('0.5-ով ցածր')}
                    </strong>{' '}
                    {t('տոկոսադրույք')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <span>{t('Մինչև')} </span>
                    <strong className="text-purple-700">
                      {t('50 մլն դրամ')}
                    </strong>{' '}
                    {t('գումար')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <span>{t('Մինչև')} </span>
                    <strong className="text-purple-700">{t('84 ամիս')}</strong>{' '}
                    {t('մարման ժամկետ')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    {t(
                      'Նախընտրած մեքենայի ձեռքբերում՝ ինչպես առաջնային, այնպես էլ երկրորդային շուկայից'
                    )}
                  </span>
                </li>
              </ul>
            </div>

            {/* Ենթաբաժին - Անշարժ գույքի գրավով սպառողական վարկ */}
            <div className="space-y-2.5 sm:space-y-3 pt-4 border-t border-gray-100">
              <h3 className="text-sm sm:text-xl font-bold text-purple-700">
                {t('Անշարժ գույքի գրավով սպառողական վարկ')}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-base pt-1 list-none p-0 m-0">
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <strong className="text-purple-700">
                      {t('0.5-ով ցածր')}
                    </strong>{' '}
                    {t('տոկոսադրույք')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <span>{t('Մինչև')} </span>
                    <strong className="text-purple-700">
                      {t('100 մլն դրամ')}
                    </strong>{' '}
                    {t('գումար')}
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <span className="w-2 h-2 bg-purple-600 rounded-full shrink-0 mt-1.5 sm:mt-0" />
                  <span>
                    <span>{t('Մինչև')} </span>
                    <strong className="text-purple-700">{t('120 ամիս')}</strong>{' '}
                    {t('մարման ժամկետ')}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 5. Վերջին նորությունները բլոկ */}
          <div className="w-full space-y-6 sm:space-y-8 pt-2 sm:pt-4 min-w-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-950 tracking-tight">
                {t('Վերջին նորությունները')}
              </h2>

              <a
                href="/all-news"
                className="inline-flex items-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-800 font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-full transition-all cursor-pointer shadow-xs text-xs sm:text-base group no-underline shrink-0"
              >
                <span>{t('Բոլոր նորությունները')}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">
                  ›
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 min-w-0">
              {newsCards.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col cursor-pointer group no-underline"
                >
                  <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.badge && (
                      <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full">
                        {item.badge}
                      </div>
                    )}
                  </div>

                  <div className="p-4 sm:p-6 flex flex-col flex-grow justify-between space-y-3 sm:space-y-4 min-w-0">
                    <div className="space-y-1.5 sm:space-y-2">
                      <span className="inline-block text-xs font-bold text-purple-700 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <h3 className="text-base sm:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors leading-snug break-normal">
                        {item.title}
                      </h3>
                    </div>
                    <div className="text-xs text-gray-400 font-medium">
                      {item.date}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* 6. Հաճախ տրվող հարցեր (FAQ Accordion) */}
          <div className="w-full space-y-4 sm:space-y-6 pt-2 sm:pt-4 min-w-0">
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-950 tracking-tight">
              {t('Հաճախ տրվող հարցեր')}
            </h2>

            <div className="space-y-3 sm:space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className={`transition-all duration-300 rounded-xl sm:rounded-2xl border ${
                      isOpen
                        ? 'border-purple-600 shadow-md bg-white'
                        : 'border-purple-200/60 bg-white hover:border-purple-400 shadow-xs'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between gap-3 p-4 sm:p-6 text-left cursor-pointer focus:outline-none bg-transparent border-none"
                    >
                      <span
                        className={`text-sm sm:text-lg font-bold transition-colors min-w-0 break-normal ${
                          isOpen ? 'text-purple-700' : 'text-gray-900'
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm transition-transform duration-300 ${
                          isOpen
                            ? 'bg-purple-100 text-purple-700 rotate-180'
                            : 'bg-purple-50 text-purple-600'
                        }`}
                      >
                        {isOpen ? 'ᐱ' : 'ᐯ'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-6 sm:pb-6 text-gray-700 text-xs sm:text-base leading-relaxed border-t border-gray-100 pt-3 sm:pt-4 whitespace-pre-line break-normal">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Ֆուտերը */}
      <Footer />
    </div>
  );
}