import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const relatedNews = [
    {
      id: 1,
      title: 'Evocabank-ը ներգրավել է $10 մլն ստորադաս փոխառություն FIM-ից',
      date: '05.10.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17908437653512/428x321.png',
      alt: 'Armenia-UK Business Forum',
      path: '/banking/usd-10-million-subordinated-deft-financing-from-finance-in-motion-to-evocabank',
    },
    {
      id: 2,
      title: 'Գործարքների արգելափակում 1 կոճակով',
      date: '01.06.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17852444643548/428x321.png',
      alt: 'TRF 2026',
      path: '/news/block-transactions',
    },
    {
      id: 3,
      title: 'Ba3 վարկանիշ Moody’s-ից Evocabank-ին',
      date: '18.08.2026',
      image: 'https://www.evoca.am/images-cache/news/1/17870544210976/428x321.png',
      alt: 'AUA 35',
      path: '/news/moodys-rating',
    },
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Header */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* 1. Վերադարձի կոճակ և Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-gray-100 pb-4 sm:pb-6 min-w-0">
          {/* «Վերադառնալ» կոճակ */}
          <Link
            to="/news/all"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base leading-none">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
          >
            <Link
              to="/"
              aria-label={t('Գլխավոր')}
              className="hover:text-purple-700 transition-colors flex items-center shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/all" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/lifestyle" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Բանկային')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold break-words min-w-0">
              {t('Evoca-ի ղեկավարները հաջողությամբ ավարտեցին Generative AI դասընթացը')}
            </span>
          </nav>
        </div>

        {/* 2. Վերնագրի և մեծ նկարի բլոկ */}
        <div className="relative min-w-0">
          {/* Ձախ կողմի սոցիալական կոճակներ (Desktop-ի համար) */}
          <div className="hidden xl:flex flex-col space-y-2 absolute -left-14 top-0">
            <a
              href="#facebook"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">f</span>
            </a>
            <a
              href="#linkedin"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">in</span>
            </a>
            <a
              href="#instagram"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">ig</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center min-w-0">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/banking"
                className="inline-flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-700 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                  {t('Բանկային')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Evoca-ի ղեկավարները հաջողությամբ ավարտեցին Generative AI դասընթացը')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t(
                  'Evocabank-ը տարածաշրջանում առաջին ընկերությունն է, որի ղեկավարները հաջողությամբ ավարտել են MIT-ի Generative AI դասընթացը։'
                )}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">17.07.2026</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0 w-full">
              <div className="w-full max-w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3] sm:aspect-[3/2]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17842875742396/780x585.png"
                  alt={t('Evoca-ի ղեկավարները հաջողությամբ ավարտեցին Generative AI դասընթացը')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի մանրամասն տեքստեր */}
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed pt-2 sm:pt-4 min-w-0 break-words">
          <p>
            <strong>Evocabank</strong>
            {t('-ի ավելի քան')} <strong>{t('70 ղեկավար')}</strong>{' '}
            {t('մասնակցեց և հաջողությամբ ավարտեց')}{' '}
            <strong>Massachusetts Institute of Technology (MIT) Open Learning</strong>
            {t('-ի երեքշաբաթյա')}{' '}
            <strong>{t('"Understanding and Using Generative AI" դասընթացը')}</strong>:
          </p>

          <p>
            {t(
              'Օնլայն դասընթացներին զուգահեռ ծրագիրը ներառում էր նաև real-time վիդեո հանդիպումներ, որոնց ընթացքում MIT Open Learning-ի AI Education & Innovation-ի ղեկավար'
            )}{' '}
            <strong>Dr. David Dixon</strong>
            {t(
              '-ը ներկայացնում էր Generative AI-ի կիրառման գործնական հնարավորություններն ու ազդեցությունը բիզնեսի վրա, ինչպես նաև քննարկվում էին Բանկի թիմի կողմից բարձրացված հարցերը:'
            )}
          </p>

          {/* Նկար (Կենտրոնացված) */}
          <div className="w-full max-w-[800px] mx-auto rounded-2xl overflow-hidden shadow-md my-4 sm:my-6">
            <img
              src="https://www.evoca.am/file_manager/IMG_0069.PNG"
              alt={t('MIT Open Learning դասընթացի մասնակիցները')}
              className="w-full h-auto object-cover block"
            />
          </div>

          <blockquote className="border-l-4 border-purple-700 pl-3.5 sm:pl-4 py-2.5 sm:py-3 italic text-gray-800 bg-purple-50/50 rounded-r-xl break-words">
            {t(
              '«Evocabank-ում միշտ բարձր է գնահատվել շարունակական զարգացումն ու ինքնակրթությունը, իսկ արհեստական բանականության հմտություններ սովորելն այսօրվա, ես կասեի անգամ երեկվա պահանջն է: Սա մեր թիմի՝ նոր հմտություններով վերազինման սկիզբն է: Պետք է այնպես անենք, որ AI-ը դառնա մեր թիմի superpower-ը», - նշել է'
            )}{' '}
            <strong>Evocabank</strong>
            {t('-ի')} <strong>{t('Վարչության նախագահ Կարեն Եղիազարյանը')}</strong>:
          </blockquote>

          <p>
            {t('Ի դեպ, Բանկի ամբողջ թիմն ամիսներ առաջ մասնակցեց')}{' '}
            <strong>
              {t('«AI գրագիտության դասընթաց Evocabank-ի համար» 14-ժամյա ծրագրին')}
            </strong>
            {t(', որը հատուկ Բանկի աշխատակիցների համար մշակվել էր')}{' '}
            <strong>{t('reArmenia ակադեմիայի')}</strong> {t('կողմից:')}{' '}
            <strong>Evoca</strong>
            {t('-նում նաև խրախուսվում են նեղ մասնագիտական AI դասընթացներն ու թրեյնինգները:')}
          </p>
        </div>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[4/3] w-full bg-gray-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={t(item.alt)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t(item.title)}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">{item.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}