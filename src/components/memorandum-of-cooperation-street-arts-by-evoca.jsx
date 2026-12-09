import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function WilcoCardNews() {
  const { t } = useTranslation();

  const galleryImages = [
    {
      src: 'https://www.evoca.am/images-cache/news/1/17812556342662/428x321.jpg',
      alt: 'Նախագծի լուսանկար 1',
    },
    {
      src: 'https://www.evoca.am/images-cache/news/1/17812556342693/428x321.jpg',
      alt: 'Նախագծի լուսանկար 2',
    },
    {
      src: 'https://www.evoca.am/images-cache/news/1/17812556342708/428x321.jpg',
      alt: 'Նախագծի լուսանկար 3',
    },
    {
      src: 'https://www.evoca.am/images-cache/news/1/17812556342722/428x321.jpg',
      alt: 'Նախագծի լուսանկար 4',
    },
    {
      src: 'https://www.evoca.am/images-cache/news/1/17812556342736/428x321.jpg',
      alt: 'Նախագծի լուսանկար 5',
    },
    {
      src: 'https://www.evoca.am/images-cache/news/1/1781255634275/428x321.jpg',
      alt: 'Նախագծի լուսանկար 6',
    },
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Հեդրը (Header) */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
          {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
            <Link
              to="/all-news"
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit shrink-0"
            >
              <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
              <span>{t('Վերադառնալ')}</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 pb-1 sm:pb-0 min-w-0"
            >
              <Link
                to="/"
                aria-label={t('Գլխավոր')}
                className="hover:text-gray-900 transition-colors flex items-center shrink-0"
              >
                <svg className="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </Link>
              <span className="shrink-0">/</span>
              <Link to="/all-news" className="hover:text-gray-900 transition-colors shrink-0">
                {t('Նորություններ')}
              </Link>
              <span className="shrink-0">/</span>
              <Link to="/news/lifestyle" className="text-gray-900 font-medium hover:text-purple-700 transition-colors shrink-0">
                {t('Կենսակերպ')}
              </Link>
              <span className="shrink-0">/</span>
              <span className="text-gray-900 font-medium truncate max-w-[175px] sm:max-w-xs min-w-0">
                {t('Evocabank-ը նոր գույներ է տալիս մեր քաղաքին')}
              </span>
            </nav>
          </div>

          {/* Վերնագրի և բաների հատված */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-gray-100 min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/lifestyle"
                className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer w-fit"
              >
                <span className="w-4 sm:w-5 h-3.5 sm:h-4 bg-lime-400 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Evocabank-ը նոր գույներ է տալիս մեր քաղաքին')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Street art-երը շուտով կհայտնվեն Երևանի ամենատարբեր անկյուններում՝ քաղաքին հաղորդելով նոր շունչ և նոր գույներ:'
                )}
              </p>

              <div className="text-xs sm:text-sm font-semibold text-gray-400">
                12.06.2026
              </div>
            </div>

            {/* Գլխավոր նկարի հատված */}
            <div className="flex justify-center min-w-0 w-full">
              <div className="w-full aspect-[4/3] sm:h-80 bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17812556342544/780x585.png"
                  alt={t('Evocabank & Wilco card')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Հիմնական տեքստային բովանդակություն (Կենտրոնացված) */}
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-lg text-center pt-2 sm:pt-4 min-w-0">
            <p className="break-words">
              {t(
                'Երևանն ունի բազմաթիվ գեղեցիկ, բայց երբեմն աննկատ մնացած անկյուններ, որոնք շուտով բոլորովին նոր շունչ կստանան:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Evocabank-ը և Կենտրոն վարչական շրջանը կնքեցին համագործակցության հուշագիր՝ միավորելով Երևանի հանրային տարածքները վերափոխել և զարգացնելու համար:'
              )}
            </p>

            {/* Օրացույցի գլխավոր նկար */}
            <div className="w-full max-w-[800px] mx-auto rounded-2xl overflow-hidden shadow-md my-4 sm:my-6">
              <img
                src="https://www.evoca.am/file_manager/calendar-cover.png"
                alt={t('Evocabank 2026 Օրացույց')}
                className="w-full h-auto object-cover block"
              />
            </div>

            <p className="break-words">
              {t(
                'Ամեն ինչ սկսվեց Evocabank-ի 2026 թվականի օրացույցից: Չորս տաղանդավոր արտիստներ՝ Ադամ Ադամյանը, Gandz Graffiti-ն, Gareggin-ը և Հարությունը, դեռ 2025 թվականին Հայաստանի տարբեր վայրերից և տարվա եղանակներից ներշնչված ստեղծեցին յուրօրինակ street art-ի կոնցեպտներ, որոնք էլ տեղ գտան Evoca-ի 2026 թվականի օրացույցում:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Այսպիսով, օրացույցի յուրաքանչյուր էջ ներկայացնում է հատուկ արվեստային կոնցեպտներ, որոնք այսօր տեղափոխվում են Երևանի փողոցներ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Հուշագիրը ստորագրեցին Evocabank-ի Վարչության նախագահի տեղակալ Տաթևիկ Խաչատրյանը և Կենտրոն վարչական շրջանի ղեկավար Պետրոս Պետրոսյանը:'
              )}
            </p>

            <blockquote className="border-l-4 border-purple-600 pl-3.5 sm:pl-4 italic text-gray-800 text-left bg-purple-50/50 p-3.5 sm:p-4 rounded-r-2xl my-3 sm:my-4 text-sm sm:text-base break-words">
              {t(
                '«Այս տարի մեր օրացույցը պարզապես ամիսների շարք չէր, այլ Երևանը նորովի տեսնելու և հանրային տարածքները վերիմաստավորելու տեսլական: Ուզում ենք, որ Երևանը լինի ավելի ոգեշնչող, արվեստով լի և մարդկանց միավորող քաղաք», - Տաթևիկ Խաչատրյան, Evocabank-ի Վարչության նախագահի տեղակալ:'
              )}
            </blockquote>

            <blockquote className="border-l-4 border-purple-600 pl-3.5 sm:pl-4 italic text-gray-800 text-left bg-purple-50/50 p-3.5 sm:p-4 rounded-r-2xl my-3 sm:my-4 text-sm sm:text-base break-words">
              {t(
                '«Երևանը գույների քաղաք է, և նոր գույները նրան առանձնահատուկ են սազում: Աշխարհի բազմաթիվ առաջատար քաղաքների փորձը ցույց է տալիս, որ street art-ը վաղուց արդեն դարձել է արդիական քաղաքային ճարտարապետության և մշակութային կյանքի կարևոր բաղադրիչ: Երևանը ևս բացառություն չէ: Այս նախաձեռնության նպատակն է Երևանին հաղորդել նոր շունչ, դարձնել այն ավելի գունավոր, ժամանակակից ու գրավիչ՝ վերածելով քաղաքի փողոցներն ու շենքերը երկնքի տակ գտնվող արվեստի յուրահատուկ հարթակի», - Պետրոս Պետրոսյան, Կենտրոն վարչական շրջանի ղեկավար:'
              )}
            </blockquote>

            <p className="font-semibold text-gray-900 pt-1 sm:pt-2 break-words">
              {t('Շուտով նաև կկիսվենք Բանկի և Կենտրոն շրջանի նոր համատեղ նախագծի մասին:')}
            </p>

            {/* Նկարների ցանց (Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 pt-4 sm:pt-6 min-w-0">
              {galleryImages.map((item, idx) => (
                <div key={idx} className="rounded-xl overflow-hidden shadow-sm aspect-[4/3] bg-gray-100">
                  <img
                    src={item.src}
                    alt={t(item.alt)}
                    className="w-full h-full object-cover block"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Այլ նորություններ բաժին */}
          <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 break-words">
              {t('Այլ նորություններ')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 min-w-0">
              {/* Նորություն 1 */}
              <Link
                to="/life-style/evocabank_as_the_partner_of_fincomm_2026"
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
              >
                <div>
                  <div className="aspect-[4/3] sm:h-48 bg-gray-200 overflow-hidden">
                    <img
                      src="https://www.evoca.am/images-cache/news/1/17915391966329/428x321.png"
                      alt={t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                      {t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                    </h3>
                  </div>
                </div>
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                  08.10.2026
                </div>
              </Link>

              {/* Նորություն 2 */}
              <Link
                to="/life-style/evocabank-as-the-general-partner-of-armenia-uk-business-forum"
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
              >
                <div>
                  <div className="aspect-[4/3] sm:h-48 bg-gray-200 overflow-hidden">
                    <img
                      src="https://www.evoca.am/images-cache/news/1/17913736819959/428x321.jpg"
                      alt={t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                      {t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                    </h3>
                  </div>
                </div>
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                  06.10.2026
                </div>
              </Link>

              {/* Նորություն 3 */}
              <Link
                to="/life-style/evocabank-as-the-financial-partner-of-trf-2026"
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
              >
                <div>
                  <div className="aspect-[4/3] sm:h-48 bg-gray-200 overflow-hidden">
                    <img
                      src="https://www.evoca.am/images-cache/news/1/17912685600228/428x321.png"
                      alt={t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </div>
                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                      {t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                    </h3>
                  </div>
                </div>
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                  06.10.2026
                </div>
              </Link>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերը (Footer) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}