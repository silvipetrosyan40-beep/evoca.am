import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function AdidasNews() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Հեդրը (Header) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* Վերադառնալ կոճակ և Հացի փշրանքներ (Breadcrumbs) */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
          <Link
            to="/all-news"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 sm:px-4 py-2 rounded-xl transition-colors font-medium text-xs sm:text-sm w-fit shrink-0"
          >
            <svg className="w-4 h-4 rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
          >
            <Link to="/" aria-label={t('Գլխավոր')} className="hover:text-gray-900 transition-colors shrink-0">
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
            <span className="text-gray-900 font-medium shrink-0">{t('Պրոդուկտներ')}</span>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium break-words min-w-0">
              {t('Վայելիր հանգիստդ և խնայիր գումար Evoca Visa քարտի միջոցով')}
            </span>
          </nav>
        </div>

        {/* Վերնագրի և բաների հատված */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-gray-100 min-w-0">
          <div className="space-y-4 sm:space-y-6 min-w-0">
            <Link
              to="/news/products"
              className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
            >
              <span className="w-4 sm:w-5 h-3.5 sm:h-4 bg-fuchsia-500 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
              <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                {t('Պրոդուկտներ')}
              </span>
            </Link>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Վայելիր հանգիստդ և խնայիր գումար Evoca Visa քարտի միջոցով')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t(
                'Շտապիր ամրագրել քո հաջորդ ճամփորդությունը․ վճարիր քո Evoca Visa քարտով և ստացիր մինչև 7% cashback Booking.com-ի Wallet Credit հաշվիդ։'
              )}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">04.06.2025</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17490227658695/780x585.jpg"
                alt={t('Վայելիր հանգիստդ և խնայիր գումար Evoca Visa քարտի միջոցով')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('Առաջարկի մասին')}
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2.5 sm:space-y-3 text-gray-700 break-words">
            <li>
              {t(
                'Առաջարկը հասանելի է բոլոր Evoca Visa քարտապանների համար, ովքեր ամրագրում են և վճարում 2025թ. հունիսի 3-ից մինչև նոյեմբերի 30-ը ներառյալ (ակցիայի ժամկետ) և ճամփորդում 2025թ. հունիսի 3-ից մինչև 2026թ. հունիսի 30-ը ներառյալ (ճամփորդության ժամկետ),'
              )}
            </li>
            <li>
              {t(
                'Առաջարկը չի գործում Booking.com-ի հավելվածով կամ կայքի միջոցով ուղղակի կատարված ամրագրումների դեպքում,'
              )}
            </li>
            <li>
              {t('«Վճարել տեղում» տարբերակն ընտրած հաճախորդները չեն կարող օգտվել առաջարկից,')}
            </li>
            <li>
              {t('Չեղարկված կամ չներկայացված ամրագրումների դեպքում առաջարկը չի գործում,')}
            </li>
            <li>
              {t('Առաջարկը հասանելի է ոչ բոլոր հյուրանոցների և կացարանների համար,')}
            </li>
            <li>
              {t(
                'Wallet Credit-ը կփոխանցի cashback-ը Booking.com-ի էլեկտրոնային դրամապանակին կացարանում մնալու ավարտից 64 օր հետո։'
              )}
            </li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Cashback-ի մասին')}
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2.5 sm:space-y-3 text-gray-700 break-words">
            <li>{t('Cashback-ի առավելագույն չափը՝ 200 եվրո մեկ ամրագրման համար,')}</li>
            <li>{t('Cashback-ը կարելի է ստանալ մի քանի անգամ՝ յուրաքանչյուր նոր ամրագրման դեպքում,')}</li>
            <li>
              {t(
                'Cashback-ը տրամադրվում է միայն կացության համար՝ չի ներառում ավիատոմսեր, տրանսպորտ, հարկեր և լրացուցիչ ծառայություններ,'
              )}
            </li>
            <li>{t('Cashback-ի վավերականության ժամկետը՝ 24 ամիս։')}</li>
          </ul>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('Կարևոր է իմանալ')}
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2.5 sm:space-y-3 text-gray-700 break-words">
            <li>
              {t('Cashback-ը տրամադրվում է ')}
              <strong className="font-bold text-gray-900">{t('միայն')}</strong>
              {t(' այն դեպքում, երբ ամրագրումը կատարվում է ')}
              <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
                {t('հատուկ հղումով')}
              </a>
              {t(',')}
            </li>
            <li>
              {t('Առանց հատուկ հղման կայք մուտք գործելու դեպքում՝ հնարավոր չի լինի օգտվել առաջարկից,')}
            </li>
            <li>
              {t(
                'Ամրագրումը կարելի է կատարել նաև Booking.com-ի հավելվածի միջոցոց, սակայն մինչ այդ անհրաժեշտ է անցնել հատուկ հղումով։'
              )}
            </li>
          </ul>

          <p className="pt-2 break-words">
            {t('Առաջարկի մանրամասներին կարող ես ծանոթանալ ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('այստեղ')}
            </a>
            {t('։')}
          </p>

          <p className="break-words">
            {t('Իսկ եթե դեռ չունես ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-900 transition-colors">
              {t('Evoca Visa քարտ')}
            </a>
            {t('՝ շտապիր պատվիրել քո նախընտրած քարտը հենց հիմա և ճամփորդել ավելի մատչելի ու հարմար։')}
          </p>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/products/evocabank-introduced-the-arca-unionpay-co-badged-card"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17901528701371/428x321.png"
                  alt={t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">23.09.2026</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17901523859882/428x321.png"
                  alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">21.09.2026</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/news/back-to-school-cashback"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17873217684586/428x321.png"
                  alt={t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Դեպի նոր ուսումնական տարի՝ մինչև 23% cashback-ով')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">21.08.2026</span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Ֆութերը (Footer) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}