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
              {t('Evoca Visa պրեմիում քարտեր. ճամփորդիր առանց սահմանների')}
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
              {t('Evoca Visa պրեմիում քարտեր. ճամփորդիր առանց սահմանների')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t(
                'Անվճար բիզնես սրահներ, Fast Track, զեղչեր հյուրանոցներում, անվճար կայանատեղի, ինտերնետ-ռոումինգ․ քո լավագույն ճամփորդությունը Evoca-ի հետ։'
              )}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">12.02.2025</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17393570102872/780x585.png"
                alt={t('Evoca Visa պրեմիում քարտեր. ճամփորդիր առանց սահմանների')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <p className="break-words">
            {t('Վճարիր Evoca Visa պրեմիում քարտերով և ունեցիր ավելի հարմարավետ, արագ ու շքեղ ճանապարհորդություն:')}
          </p>

          <p className="break-words">
            {t(
              'Ճամփորդելիս կարևորը ոչ միայն ուղղությունն է, այլև ընթացքը: Իսկ եթե այդ ընթացքը կարող է լինել առանց հերթերի, առանց անհանգստության և լի արտոնություններով, ինչո՞ւ չօգտվել այդ հնարավորությունից: Մեր նոր առաջարկը Evoca Visa պրեմիում քարտապաններին կտա բացառիկ ճանապարհորդական առավելություններ:'
            )}
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-2 break-words">
            {t('Ի՞նչ առավելություններ են սպասում Evoca Visa Premium քարտապաններին')}
          </h3>

          <div className="space-y-3 sm:space-y-4 pt-2 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('✈️ Fast Track ծառայություն Zvartnots օդանավակայանում')}
            </h4>
            <p className="break-words">
              {t(
                '➡️ Հերթերը թողե՛ք անցյալում: Ծառայությունից օգտվելու համար մուտք գործեք Visa Concierge չատբոտ, սեղմեք Fast Track Zvartnots կոճակը: Այնուհետև լրացրեք անհրաժեշտ մանրամասները և ստացեք PDF ֆայլ QR կոդով:'
              )}
            </p>
            <p className="break-words">{t('Առաջարկը հասանելի է՝')}</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
              <li>{t('Evoca Visa Infinite քարտապանի համար՝ տարեկան 6 անգամ')}</li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 31.12.2025-ը:')}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('🧳 Անվճար մուտք 1200+ բիզնես սրահներ ամբողջ աշխարհում')}
            </h4>
            <p className="break-words">
              {t('➡️ Վայելե՛ք հանգիստ միջավայր, անվճար Wi-Fi և հարմարավետ սպասարկում մինչև թռիչքը:')}
            </p>
            <p className="break-words">{t('Առաջարկը հասանելի է՝')}</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
              <li>{t('Evoca Visa Infinite քարտապանի համար՝ տարեկան 6 անվճար այցելություն')}</li>
            </ul>
            <p className="break-words">
              {t(
                'Իսկ անսահմանափակ անվճար մուտք ունենալու համար հարկավոր է նախորդ 12 ամսվա ընթացքում կատարել առնվազն $400 կամ համարժեք արտարժույթի անկանխիկ վճարումներ:'
              )}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 31.12.2025-ը:')}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('🚗 Անվճար կայանատեղի Zvartnots օդանավակայանում')}
            </h4>
            <p className="break-words">{t('➡️ Կայանե՛ք մեքենան անվճար Visa Concierge չատբոտի միջոցով:')}</p>
            <p className="break-words">{t('Առաջարկը հասանելի է՝')}</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
              <li>{t('Evoca Visa Infinite քարտապանի համար՝ ցանկացած փաթեթ տարվա ընթացքում 3 անգամ')}</li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 31.12.2025-ը:')}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('🎁 Մինչև 12% զեղչ Agoda.com-ում և 8% զեղչ Booking.com-ում')}
            </h4>
            <p className="break-words">{t('➡️ Ամրագրե՛ք լավագույն հյուրանոցներն ու բնակարանները՝ խնայելով գումար:')}</p>
            <p className="font-semibold text-gray-800 break-words">{t('Ինչպես՝')}</p>
            <p className="break-words">
              {t(
                'Ամրագրեք հյուրանոցի համար կամ վարձակալեք բնակարան Agoda.com կայքում, վճարեք Visa պրեմիում քարտով և ստացեք մինչև 12% զեղչ:'
              )}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 14.06.2025-ը:')}
            </p>
            <p className="break-words">
              {t(
                'Կատարեք սենյակի ամրագրում Booking.com կայքում Visa պրեմիում քարտերով և ստացեք մինչև 8% զեղչ: Անհրաժեշտ է այցելել Booking.com կայք, ընտրել «Instant Reward» նշանով հյուրանոցը և օգտագործել VISABKNG պրոմոկոդը:'
              )}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 31.03.2025-ը:')}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('🚗 Մինչև 15% զեղչ SIXT մեքենաների վարձույթի համար')}
            </h4>
            <p className="break-words">
              {t('➡️ Ճամփորդեք ձեր նախընտրած մեքենայով ավելի հարմարավետ ու շահավետ պայմաններով:')}
            </p>
            <p className="break-words">{t('Առաջարկից օգտվելու համար՝')}</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-gray-700 break-words">
              <li>{t('Մուտք գործեք SIXT ծառայության համապատասխան էջ')}</li>
              <li>{t('Ընտրեք ձեր նախընտրած մեքենան')}</li>
              <li>{t('Զեղչը կկիրառվի ավտոմատ կերպով')}</li>
            </ul>
            <p className="break-words">
              {t(
                'Առաջարկը հասանելի է՝ Evoca Visa Infinite (Consumer & Business) քարտապանի համար՝ մինչև 15% զեղչ, SIXT պլատինե կարգավիճակ, 10% զեղչ՝ նախապես ամրագրված ուղղությունների համար:'
              )}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 25.10.2025-ը:')}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('📶 Անվճար 500 MB ռոումինգ Ucom և Team Telecom-ից')}
            </h4>
            <p className="break-words">{t('➡️ Մնացեք կապի մեջ՝ անկախ գտնվելու վայրից:')}</p>
            <p className="break-words">
              {t(
                'Ucom ինտերնետ-ռոումինգ փաթեթն ակտիվացնելու համար անհրաժեշտ է 1080 կարճ համարին ուղարկել SMS հաղորդագրություն՝ նշելով պրոմոկոդը, որը ստացել եք Visa Concierge չատբոտի միջոցով:'
              )}
            </p>
            <p className="break-words">
              {t(
                'Team Telecom ինտերնետ-ռոումինգ փաթեթն ակտիվացնելու համար անհրաժեշտ է գրանցվել Visa Concierge չատբոտում, սեղմել Visa Roaming կոճակը, հետևել հրահանգներին և ստանալ պրոմոկոդ:'
              )}
            </p>
            <p className="break-words">
              {t('Առաջարկը հասանելի է՝ Evoca Visa Infinite քարտապանի համար՝ տարեկան 6 անգամ:')}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 30.09.2025-ը:')}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('🚖 1,000 դրամ զեղչ gg-ի միջոցով Zvartnots-Երևան ուղևորությունների համար')}
            </h4>
            <p className="break-words">{t('➡️ Ուղևորվեք օդանավակայանից Երևան ավելի մատչելի:')}</p>
            <p className="break-words">
              {t(
                'Վճարեք gg հավելվածում Evoca Visa պրեմիում քարտերով և ստացեք 1,000 դրամ զեղչ Zvartnots օդանավակայանից դեպի Երևան ցանկացած ուղևորության համար:'
              )}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 31.03.2025-ը:')}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 min-w-0">
            <h4 className="font-bold text-purple-700 text-base sm:text-lg break-words">
              {t('📦 Ուղեբեռի անվճար փաթեթավորում')}
            </h4>
            <p className="break-words">{t('➡️ Ձեր ուղեբեռը ապահով կերպով պատրաստ կլինի թռիչքին:')}</p>
            <p className="break-words">
              {t(
                'Ներկայացրեք ձեր Visa Infinite քարտը Zvartnots միջազգային օդանավակայանում և ստացեք ուղեբեռի անվճար փաթեթավորում:'
              )}
            </p>
            <p className="break-words">
              {t('Առաջարկը հասանելի է՝ Evoca Visa Infinite քարտապանի համար՝ 10 անգամ:')}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 break-words">
              {t('Առաջարկը գործում է մինչև 31.12.2025-ը:')}
            </p>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-purple-700 pt-3 sm:pt-4 break-words">
            {t('🛈 Ինչպե՞ս օգտվել այս արտոնություններից')}
          </h3>

          <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-gray-700 break-words">
            <li>
              {t('✔️ Ներբեռնեք և ակտիվացրեք ')}
              <a href="#" className="text-purple-700 font-bold underline hover:text-purple-950 transition-colors">
                {t('Visa Airport Companion')}
              </a>
              {t(' հավելվածը')}
            </li>
            <li>{t('✔️ Կատարեք վճարումներ Evoca Visa Premium քարտերով')}</li>
            <li>{t('✔️ Ստացեք VIP ծառայությունների հասանելիություն և վայելեք Ձեր անմոռանալի ճանապարհորդությունը')}</li>
          </ul>

          <p className="pt-2 break-words">
            {t('Եթե դեռ չունեք ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-950 transition-colors">
              {t('Evoca Visa պրեմիում քարտ')}
            </a>
            {t(', սա հիանալի առիթ է ձեռք բերելու համար:')}
          </p>

          <p className="pt-2 break-words">
            {t('📍 Այցելեք ')}
            <a href="#" className="text-purple-700 font-bold underline hover:text-purple-950 transition-colors">
              {t('Evocabank-ի ցանկացած մասնաճյուղ')}
            </a>
            {t(' կամ դիմեք օնլայն՝ պրեմիում քարտապան դառնալու համար:')}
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