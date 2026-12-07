import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function WilcoCardNews() {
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
            <Link
              to="/"
              aria-label={t('Գլխավոր')}
              className="hover:text-gray-900 transition-colors shrink-0"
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
            <span className="text-gray-900 font-medium shrink-0">{t('Պրոդուկտներ')}</span>
            <span className="shrink-0">/</span>
            <span className="text-gray-900 font-medium break-words min-w-0">
              {t('Evocabank-ն ու Wilco-ն ներկայացնում են բացառիկ համատեղ քարտ')}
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
              {t('Evocabank-ն ու Wilco-ն ներկայացնում են բացառիկ համատեղ քարտ')}
            </h1>

            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
              {t(
                'Նոր քարտը համատեղում է Evoca Visa Infinite-ի արտոնություններն ու Wilco-ի անհատականացված ֆինանսական փորձագիտությունը:'
              )}
            </p>

            <div className="text-xs sm:text-sm font-semibold text-gray-400">15.06.2026</div>
          </div>

          {/* Գլխավոր նկարի հատված */}
          <div className="flex justify-center w-full min-w-0">
            <div className="w-full aspect-[4/3] bg-purple-100 rounded-2xl overflow-hidden shadow-sm">
              <img
                src="https://www.evoca.am/images-cache/news/1/17815163976713/780x585.png"
                alt={t('Evocabank-ն ու Wilco-ն ներկայացնում են բացառիկ համատեղ քարտ')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>

        {/* Հիմնական տեքստային բովանդակություն (Կենտրոնացված) */}
        <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-lg text-center pt-2 sm:pt-4 min-w-0">
          <p className="break-words">
            {t(
              'Evocabank-ը և Wilco կապիտալի կառավարման ընկերությունը հայտարարում են Visa Infinite դասի հատուկ թողարկման համատեղ քարտի ստեղծման մասին: Evocabank-ի կողմից սահմանափակ քանակով թողարկված այս քարտը համատեղում է բանկի արտոնություններն ու Wilco-ի կապիտալի կառավարման բարձրակարգ փորձառությունը՝ դարձնելով այն հաճախորդների առօրյա կյանքի անբաժանելի մասը: Քարտը կարող են ստանալ ինչպես Wilco-ի այն հաճախորդները, որոնք արդեն ունեն կամ կբացեն հաշիվ Evocabank-ում, այնպես էլ Evocabank-ի այն հաճախորդները, որոնք կբացեն ներդրումային հաշիվ Wilco-ում:'
            )}
          </p>

          <p className="break-words">
            {t(
              'Այս քարտը նախատեսված է միջազգային կենսակերպ վարող հաճախորդների համար, ովքեր գնահատում են անհատականացված մոտեցումը և ցանկանում են ստանալ բանկային սպասարկումն ու կապիտալի կառավարումը՝ որպես մեկ անթերի փորձ:'
            )}
          </p>

          <p className="break-words">
            {t(
              'Քարտապաններին հասանելի կլինի Evocabank-ի և Visa Infinite-ի արտոնությունների ողջ փաթեթը՝ առաջնահերթ մուտք աշխարհի տարբեր օդանավակայանների VIP սրահներ, ճամփորդական ընդլայնված ապահովագրություն, շուրջօրյա կոնսիերժ ծառայություն և պրեմիում բրենդների հատուկ առաջարկներ: Բացի այդ, այս բացառիկ թողարկման շրջանակում քարտապանները կստանան հնարավորություն Երևանի կենտրոնում գործնական և անձնական հանդիպումների համար օգտվելու Wilco-ի պրեմիում գրասենյակի հանդիպումների տարածքներից, ինչպես նաև կստանան lifestyle և ֆինանսական ոլորտների էքսկլյուզիվ միջոցառումների հրավերներ:'
            )}
          </p>

          <p className="break-words">
            {t(
              'Որպես բացառիկ առավելություն՝ հաճախորդներին կտրամադրվի անվճար «wealth check»՝ Wilco-ի առաջատար փորձագետների կողմից ներդրումային պորտֆելի և ընդհանուր ֆինանսական վիճակի անհատական, խորքային գնահատում: Այն թույլ է տալիս բացահայտել արտաքուստ կայուն պորտֆելի թաքնված խոցելի կետերն ու չբացահայտված հնարավորությունները, որոնք առանցքային են կապիտալի երկարաժամկետ զարգացման համար: Ինչպես կանխարգելիչ բժշկական զննումը, այնպես էլ այս գնահատումն առավել արդյունավետ է վաղ փուլում իրականացնելիս: Ժամանակին արված դիագնոստիկան տալիս է գլխավոր առավելությունը՝ ռազմավարական քայլեր ձեռնարկելու հնարավորություն:'
            )}
          </p>

          <blockquote className="border-l-4 border-purple-600 pl-3.5 sm:pl-4 italic text-gray-800 text-left bg-purple-50/50 p-3.5 sm:p-4 rounded-r-2xl my-4 text-sm sm:text-base lg:text-lg break-words">
            {t(
              '«Կապիտալի կառավարումը միայն ակտիվների հետ աշխատանքը չէ, այն ընդհանուր պատկերը հասկանալու մասին է: Մենք հաճախորդի ֆինանսական կյանքին նայում ենք համապարփակ՝ ուշադրություն դարձնելով այն բանին, թե ինչպես է նա ապրում, ծախսում, ճամփորդում ու կայացնում որոշումներ: Քանի որ առօրյա բանկինգն այս իրականության անբաժանելի մասն է, այս քարտը դարձավ մեր մոտեցման բնական արտացոլումը: Հայաստանի առաջատար բանկերից մեկի՝ Evocabank-ի հետ գործընկերությունը, որի հետ մեզ միավորում է ընդհանուր արժեքները, հրաշալի հնարավորություն տվեց այս փիլիսոփայությունը մարմնավորել շոշափելի, գործնական մակարդակում: Ունենալով միաժամանակյա հասանելիություն թե՛ պրեմիում բանկինգին և թե՛ կապիտալի պրոֆեսիոնալ կառավարմանը՝ հաճախորդն իր համար բացահայտում է սպասարկման սկզբունքորեն այլ մակարդակ», - նշել է Wilco-ի գլխավոր գործադիր տնօրեն Իրինա Բելիչկան:'
            )}
          </blockquote>

          <blockquote className="border-l-4 border-purple-600 pl-3.5 sm:pl-4 italic text-gray-800 text-left bg-purple-50/50 p-3.5 sm:p-4 rounded-r-2xl my-4 text-sm sm:text-base lg:text-lg break-words">
            {t(
              '«Evocabank-ում մենք հավատում ենք, որ ժամանակակից ֆինանսական լուծումները պետք է լինեն հարմար՝ միևնույն ժամանակ համապատասխանելով հաճախորդների կենսակերպին և երկարաժամկետ նպատակներին: Այս նախագիծը միավորում է Evocabank-ի պրեմիում բանկային փորձառությունն ու Wilco-ի կապիտալի կառավարման պրոֆեսիոնալ փորձագիտությունը՝ ստեղծելով առաջարկ, որն արտացոլում է մեր հաճախորդների սպասումներն ու կարիքները»,- նշել է Evocabank-ի Վարչության նախագահ Կարեն Եղիազարյանը:'
            )}
          </blockquote>

          <p className="pt-2 break-words">
            {t(
              'Քարտի գործողության ժամկետն է 5 տարի, իսկ սպասարկման միանվագ վճարը՝ գործողության ամբողջ ժամկետի համար 300,000 ՀՀ դրամ:'
            )}
          </p>

          <p className="break-words">
            {t(
              'Քարտի սահմանափակ թողարկմանը միանալու պայմանները, մանրամասն տեղեկատվությունը և հայտի ձևը հասանելի են Wilco-ի պաշտոնական կայքում՝ '
            )}
            <a
              href="https://wilco.am/am/card"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline font-bold hover:text-purple-900 break-all"
            >
              https://wilco.am/am/card
            </a>
            {t(':')}
          </p>

          {/* Ընկերությունների մասին բլոկ */}
          <div className="pt-6 sm:pt-8 border-t border-gray-200 text-center space-y-4 sm:space-y-6 min-w-0">
            <h3 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">
              {t('Ընկերությունների մասին')}
            </h3>

            <div className="space-y-2 sm:space-y-3">
              <h4 className="text-base sm:text-lg font-bold text-gray-900">{t('Wilco')}</h4>
              <p className="break-words">
                {t(
                  'Wilco-ն կապիտալի կառավարման ընկերություն է, որը ներդրումային ծառայություններ է մատուցում բարձր զուտ կարողություն ունեցող անհատներին (HNWI), ընտանեկան գրասենյակներին և կորպորատիվ հաճախորդներին: Wilco-ն վերահսկվում է ՀՀ Կենտրոնական բանկի կողմից:'
                )}
              </p>
            </div>

            <div className="space-y-2 sm:space-y-3 pt-2">
              <h4 className="text-base sm:text-lg font-bold text-purple-900">{t('Evocabank')}</h4>
              <p className="break-words">
                {t(
                  'Որպես Հայաստանում գրանցված առաջին առևտրային Բանկ՝ Evocabank-ը ոչ միայն մատուցում է արագ, հարմար և նորարարական բանկային ծառայություններ, այլ նաև խթանում է ժամանակակից բանկային մշակույթը:'
                )}
              </p>
              <p className="break-words">
                {t(
                  'Բանկը հատուկ ուշադրություն է դարձնում թվային պրոդուկտների և ծառայությունների զարգացմանը՝ ստեղծելով մի միջավայր, որտեղ ցանկացած ֆինանսական գործարք կարող է իրականացվել առանց Բանկ այցելելու՝ անմիջապես EvocaTOUCH հավելվածի միջոցով:'
                )}
              </p>
              <p className="break-words">
                {t(
                  'Բանկը կարևորում է փոքր և միջին ձեռնարկությունների (ՓՄՁ) դերը Հայաստանում և ֆիզիկական անձանց ու ՓՄՁ-ներին տրամադրում է ժամանակակից թվային գործիքներ, գերարագ և ճկուն ֆինանսական լուծումներ, ինչպես նաև ոլորտի առաջատար մասնագետների կողմից անհատականացված աջակցություն:'
                )}
              </p>
              <p className="break-words">
                {t(
                  'Դրա մասին են վկայում հեղինակավոր միջազգային ամսագրերի և կազմակերպությունների կողմից ստացած բազմաթիվ մրցանակները, ինչպիսիք են՝ «Լավագույն բանկը Հայաստանում», «Լավագույն թվային բանկը Հայաստանում», «Լավագույն ՓՄՁ բանկը Հայաստանում», «Լավագույն ՓՄՁ բանկը Հայաստանում», «Լավագույն բանկային հավելվածը Հայաստանում» և այլն:'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Այլ նորություններ բաժին */}
        <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 break-words">
            {t('Այլ նորություններ')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 min-w-0">
            {/* Նորություն 1 */}
            <Link
              to="/products/evocabank-introduced-the-arca-unionpay-co-badged-card"
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
            >
              <div>
                <div className="aspect-[439/320] w-full bg-gray-200 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901528701371/428x321.png"
                    alt={t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                    {t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                  </h3>
                </div>
              </div>
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                23.09.2026
              </div>
            </Link>

            {/* Նորություն 2 */}
            <Link
              to="/products/evocabank-participates-in-autoshow-2026"
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
            >
              <div>
                <div className="aspect-[439/320] w-full bg-gray-200 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17902383376936/428x321.png"
                    alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                    {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                  </h3>
                </div>
              </div>
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                22.09.2026
              </div>
            </Link>

            {/* Նորություն 3 */}
            <Link
              to="/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback"
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group min-w-0"
            >
              <div>
                <div className="aspect-[439/320] w-full bg-gray-200 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901523859882/428x321.png"
                    alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-6 space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-purple-700 transition-colors break-words">
                    {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  </h3>
                </div>
              </div>
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-gray-400 font-medium">
                21.09.2026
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