import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Home, ArrowLeft } from 'lucide-react';

export default function EvocaDigitalCardsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Հեդեր */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 min-w-0">
          {/* Վերադարձ և Հացի փշրանքներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit shrink-0 cursor-pointer font-medium text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t('Վերադառնալ')}</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
            >
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                aria-label={t('Գլխավոր')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0 p-0"
              >
                <Home className="w-4 h-4" />
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Նորություններ')}
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news/products')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Պրոդուկտներ')}
              </button>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium break-words min-w-0">
                {t('Նոր համագործակցություն IFC-ի հետ')}
              </span>
            </nav>
          </div>

          {/* Վերնագրային բլոկ (Hero Section) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <Link to="/news/products" className="flex items-center space-x-2 group w-fit no-underline">
                <span className="w-3 h-3 bg-pink-500 rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Պրոդուկտներ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Նոր համագործակցություն IFC-ի հետ')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Նոր համագործակցություն՝ աջակցելու փոքր բիզնեսներին, խթանելու դրանց դիմակայունությունը և վերականգնումը:'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                03.06.2021
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16226194646898/780x585.png"
                alt={t('Նոր համագործակցություն IFC-ի հետ')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              {t(
                'Նոր ֆինանսավորումը կօգնի ընդլայնել ֆինանսական միջոցների հասանելիությունը գերփոքր, փոքր և միջին ձեռնարկությունների (ԳՓՄՁ-ներ) համար: '
              )}
              <strong className="text-purple-800">IFC</strong>
              {t('-ն՝ Միջազգային ֆինանսական կորպորացիան, և ')}{' '}
              <strong className="text-purple-800">Evocabank</strong>
              {t(
                '-ը համախմբում են իրենց ուժերը, որպեսզի աջակցեն բիզնեսին, պահպանեն աշխատատեղերը և արագացնեն Հայաստանի տնտեսության վերականգնումը:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Նույնիսկ մինչև COVID-19-ի ճգնաժամը, ֆինանսական միջոցների հասանելիությունը ամենամեծ խոչընդոտն էր Հայաստանում գործարարությամբ զբաղվելու համար: ԳՓՄՁ ֆինանսավորման բացը երկրում գնահատվում է մոտավորապես 1.2 միլիարդ դոլարի կամ համախառն ներքին արդյունքի (ՀՆԱ) 10.8 տոկոսի չափով: Վերջին զարգացումների ֆոնին ակնկալվում է, որ այս բացն էլ ավելի կմեծանա:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Այս համատեքստում կարևորվում է աջակցությունը ԳՓՄՁ-ներին, որոնք Հայաստանի տնտեսության կենսական բաղադրիչն են և ապահովում են երկրի ՀՆԱ-ի և զբաղվածության, համապատասխանաբար, մոտ 40 և 30 տոկոսը: IFC-ի տրամադրած 15 միլիոն դոլար վարկավորումը '
              )}
              <strong className="text-purple-800">Evocabank</strong>
              {t(
                '-ին (որի առանցքում թվային բանկինգն է) թույլ կտա տրամադրել շրջանառու կապիտալ ու առևտրային վարկեր ԳՓՄՁ-ներին, հատկապես, տնտեսության կրիտիկական ոլորտներում, այդ թվում՝ առողջապահություն, թեթև արտադրություն, փաթեթավորում, էլեկտրոնային առևտուր և լոգիստիկա:'
              )}
            </p>

            <p className="break-words">
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ի Վարչության Նախագահ ')}{' '}
              <strong className="text-purple-800 font-bold">{t('Կարեն Եղիազարյանը')}</strong>{' '}
              {t(
                'նշել է. «Հաշվի առնելով գլոբալ համավարակի առաջացրած աննախադեպ մարտահրավերները՝ մենք ողջունում ենք IFC-ի աջակցությունը, որը '
              )}
              <strong className="text-purple-800">Evocabank</strong>
              {t(
                '-ին թույլ կտա օժանդակել համավարակից տուժած փոքր բիզնեսներին: Դա կօգնի նրանց կայունացնել իրենց գործունեությունը, կանխել կրճատումները ու նպաստել հայաստանյան շուկայի զարգացմանը»:'
              )}
            </p>

            <p className="break-words">
              <strong className="text-purple-800">Evocabank</strong>
              {t(
                '-ը նպատակ ունի իր վարկային պորտֆելը մեծացնել տեխնոլոգիական նորարարությունների միջոցով, կիրառելով թվային նոր հարթակներ և իր բանկային բջջային հավելվածը՝ '
              )}
              <strong className="text-purple-800 font-bold">EvocaTOUCH</strong>
              {t('-ը, ինչը հատկապես արդիական է հետհամավարակային իրականությունում:')}
            </p>

            <p className="break-words">
              {t('IFC-ի Հարավային Կովկասի տարածաշրջանային ղեկավարի պաշտոնակատար ')}{' '}
              <strong className="text-purple-800 font-bold">{t('Հեսթեր Քարը')}</strong>{' '}
              {t(
                'նշել է. «ԳՓՄՁ-ները տնտեսական աճի շարժիչն են և աշխատատեղեր են ապահովում նոր զարգացող շուկաներում, սակայն միաժամանակ դրանք հատկապես խոցելի են ճգնաժամի նկատմամբ: Այդ պատճառով է IFC-ն նպատակադրում ֆինանսական ծառայություն մատուցող կազմակերպություններին աջակցելը, որպեսզի նրանք կարողանան կայուն գործառնություններ ապահովել և շարունակել իրենց ԳՓՄՁ հաճախորդներին աջակցել»:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Ծրագիրը հանդիսանում է Հայաստանում IFC-ի ռազմավարության մաս, որն ուղղված է բանկային հատվածի կարողություններին աջակցմանը և ֆինանսական միջոցների հասանելիության ընդլայնմանը, հատկապես, ԳՓՄՁ-ների համար, որոնք տնտեսության առանցքային բաղադրիչն են:'
              )}
            </p>

            <div className="space-y-3 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('IFC-ի մասին')}
              </h3>
              <p className="break-words">
                {t('Համաշխարհային բանկի խմբի անդամ հանդիսացող ')}{' '}
                <strong className="text-purple-800">IFC</strong>
                {t(
                  '-ն ամենամեծ գլոբալ զարգացման հաստատությունն է, որը զբաղվում է նոր զարգացող շուկաների մասնավոր հատվածով: Մենք աշխատում ենք ավելի քան 100 երկրներում՝ մեր կապիտալը, փորձառությունն ու ազդեցությունն ի գործ դնելով զարգացող երկրներում շուկաներ և հնարավորություններ ստեղծելու համար:'
                )}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                <strong className="text-purple-800">Evocabank</strong>
                {t('-ի մասին')}
              </h3>
              <p className="break-words">
                <strong className="text-purple-800">Evocabank</strong>
                {t(
                  '-ն արագ, պարզ և նորարար ծառայություններ մատուցող բանկ է, որն առանձնանվում է տեղեկատվական նորագույն տեխնոլոգիաների ակտիվ կիրառմամբ:'
                )}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-purple-100 min-w-0">
              <p className="font-semibold text-purple-900 break-words">
                {t('Կապը կարելի է պահպանել հետևյալ միջոցներով՝')}
              </p>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>
                  <a href="#" className="text-purple-700 underline font-medium">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="text-purple-700 underline font-medium">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="text-purple-700 underline font-medium">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="text-purple-700 underline font-medium">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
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
                to="/products/evocabank-participates-in-autoshow-2026"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17902383376936/428x321.png"
                    alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">22.09.2026</span>
                </div>
              </Link>

              {/* Քարտ 3 */}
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
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութեր */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}