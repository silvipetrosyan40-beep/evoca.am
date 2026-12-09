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
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
          {/* Վերադարձ և Հացի փխուրներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit cursor-pointer font-medium text-xs sm:text-sm shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t('Վերադառնալ')}</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 pb-1 sm:pb-0 min-w-0"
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
                onClick={() => handleNavigation('/news/lifestyle')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Կենսակերպ')}
              </button>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium truncate max-w-[175px] sm:max-w-none min-w-0">
                {t('Նախագծերի կառավարում․ գաղափարից մինչև արժեքի ստեղծում')}
              </span>
            </nav>
          </div>

          {/* Վերնագրային բլոկ (Hero Section) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/lifestyle"
                className="flex items-center gap-2 group w-fit no-underline"
              >
                <span className="w-4 h-2.5 bg-[#84cc16] rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Կենսակերպ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Նախագծերի կառավարում․ գաղափարից մինչև արժեքի ստեղծում')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t('Evoca-ն՝ Աստղիկ Սահակյանի գրքի գլխավոր գործընկեր։')}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                05.02.2024
              </div>
            </div>

            <div className="w-full aspect-[4/3] sm:h-96 rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/17071236665338/780x585.jpg"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              {t(
                'Վերջապես հրապարակվել է ամենապահանջված մասնագիտություններից մեկի՝ նախագծերի կառավարման մասին ուղեցույց-գիրքը հայերեն, հայ հեղինակի մշակումով ու մասնագիտական փորձով:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Գրքի հեղինակն է Աստղիկ Սահակյանը՝ նախագծերի կառավարման ոլորտում 15 և ավելի տարիների փորձ ունեցող, «Նախագծերի կառավարում» և «PMP հավաստագրի նախապատրաստում» դասընթացների ամենահայտնի դասախոս, մեյթոր ու նախագծերի կառավարման ինստիտուտի հայաստանյան ներկայացուցչության խորհրդի անդամ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Սա հեղինակի առաջին գիրքն է. «Նախագծերի կառավարում. գաղափարից մինչև արժեքի ստեղծում»:'
              )}
            </p>

            <p className="break-words">
              {t('Գրքի գլխավոր գործընկերն է Evoca-ն:')}
            </p>

            <p className="break-words">
              {t(
                'Գրքի շնորհանդեսը տեղի է ունենալու Newmag Winter Fest-ին, փետրվարի 10-ին, 17:00, Dvin Music Hall-ում:'
              )}
            </p>

            <p className="text-xs sm:text-sm font-medium text-purple-900 break-words">
              {t('Ի դեպ, մուտքն ազատ է:')}
            </p>

            <h2 className="text-lg sm:text-xl font-bold text-purple-900 pt-2 break-words">
              {t('Գրքի մասին')}
            </h2>

            <p className="break-words">
              {t(
                'Գրքում ներկայացված են նախագծերի կառավարման բոլոր կարևորագույն ասպեկտները, ինչպիսիք են օրինակ՝ անելիքը, ժամանակացույցը, բյուջեն և այլն: Գրքում նաև կարևորագույն դեր է հատկացված հզոր կամ անձնային հմտություններին. հաղորդակցվել, լուծել խնդիրներ, առաջնորդել, որոնք կրիտիկական կարևորություն ունեն ցանկացած նախագծի հաջողության գործում:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Գիրքը բոլորի համար է, քանի որ յուրաքանչյուրն, անկախ իր գործունեության տեսակից ու ոլորտից, առնչվում է նախագծերի հետ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Սկսնակների համար գիրքը կարևոր ռեսուրս կհանդիսանա նախագծերի կառավարման հիմնային գիտելիքի ձեռքբերման համար, իսկ փորձառու մասնագետները կբացահայտեն նախագծերի կառավարման նոր նյուանսներ, գործիքներ ու մոտեցումներ, կհամալրեն իրենց պատկերացումները նախագծերի կառավարման վերաբերյալ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Գիրքը նաև կարևոր ռեսուրս կհանդիսանա ավելի բարձր օղակում գտնվող ղեկավարների, ինչպես նաև ձեռնարկատերերի համար, ովքեր, թեև ուղղակիորեն չեն զբաղվում նախագծերի կառավարմամբ, սակայն պետք է բավարար գիտելիք ունենան՝ իրենց ստռատեգիկ գործունեությունն ավելի թիրախավորված իրականացնելու և թիմի հետ առավել արդյունավետ աշխատելու նպատակով:'
              )}
            </p>

            <h3 className="text-lg sm:text-xl font-bold text-purple-900 pt-2 break-words">
              {t('Գրքի հեղինակի մասին')}
            </h3>

            <p className="break-words">
              {t(
                'Աստղիկ Սահակյանը Project Management-ի հավաստագրված մասնագետ է (PMP)՝ ոլորտում ավելի քան 13 տարվա փորձով: Նա աշխատել է Հայաստանի խոշորագույն ենթակառուցվածքային նախագծերի համար, որոնց բյուջեն կազմել է ավելի քան 300 միլիոն դոլար:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Աստղիկը PMP® հավաստագրի արժանացել է 2014 թվականին, ավելի քան 5 տարի նա անցկացրել է PMP քննությունների նախապատրաստման դասընթացներ Հայաստանի ամերիկյան համալսարանում: Ներկայումս նա շարունակում է անհատական դասընթացներ անցկացնել: Նշենք նաև, որ Evoca-ի ղեկավարները նույնպես անցել են անհատական դասընթաց Աստղիկ Սահակյանի մոտ և արժանացել հավաստագրերի:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Աստղիկ Սահակյանն առանձնահատկություն դեր ունի Հայաստանում նախագծերի կառավարման՝ որպես մասնագիտության զարգացման գործում, և ներկայումս նրա ուսանողներից շատերն ունեն PMP® հավաստագիր: Աստղիկը Նախագծերի կառավարման ինստիտուտի (PMI) փոխնախագահն է:'
              )}
            </p>

            <p className="pt-2 border-t border-purple-50 text-xs sm:text-sm text-gray-500 break-words">
              {t(
                'Evocabank-ը նաև հովանավորել է Հայաստանում project management-ի ոլորտում ամենամեծ միջոցառումը: Կոնֆերանսի գլխավոր խոսնակը project management-ի համաշխարհային գուրու Lee Lambert-ն էր՝ հայտնի PMP սերտիֆիկատի հիմնադիրը:'
              )}
            </p>

            <p className="break-words">
              {t('Կոնֆերանսը դարձավ մեծ հնարավորությունների, ծանոթությունների և նախագծերի սկիզբ:')}{' '}
              <Link to="/news" className="text-purple-700 underline font-medium">
                {t('Մանրամասներին կարող եք ծանոթանալ այստեղ:')}
              </Link>
            </p>
          </article>

          {/* 4. Այլ նորություններ (Other News Grid) */}
          <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
            <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
              {t('Այլ նորություններ')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 min-w-0">
              {/* Քարտ 1 */}
              <Link
                to="/life-style/evocabank_as_the_partner_of_fincomm_2026"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17915391966329/428x321.png"
                    alt={t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը՝ FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">08.10.2026</span>
                </div>
              </Link>

              {/* Քարտ 2 */}
              <Link
                to="/life-style/evocabank-as-the-general-partner-of-armenia-uk-business-forum"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17913736819959/428x321.jpg"
                    alt={t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը՝ Armenia-UK Business Forum-ի գլխավոր գործընկեր')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">06.10.2026</span>
                </div>
              </Link>

              {/* Քարտ 3 */}
              <Link
                to="/life-style/evocabank-as-the-financial-partner-of-trf-2026"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17912685600228/428x321.png"
                    alt={t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը՝ TRF 2026-ի ֆինանսական գործընկեր')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">06.10.2026</span>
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