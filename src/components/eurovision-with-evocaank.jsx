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
                {t('Մեկնի՛ր Եվրատեսիլ Evocabank-ի հետ')}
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
                {t('Մեկնի՛ր Եվրատեսիլ Evocabank-ի հետ')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Մասնակցիր վիճակահանությանը, շահիր Եվրատեսիլի կիսաեզրափակչին և եզրափակչին մասնակցելու տոմսեր և մեկնիր Թել-Ավիվ ընկերոջդ հետ:'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                16.04.2019
              </div>
            </div>

            <div className="w-full h-56 sm:h-96 rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16109733256169/780x585.png"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="break-words">
              {t(
                'Ակցիային մասնակցելու համար անհրաժեշտ է պարզապես ապրիլի 1-ից 27-ը ներառյալ EvocaTOUCH հավելվածի միջոցով պատվիրել հատուկ ոճային Vision Card և վերջ:'
              )}
            </p>

            <p className="break-words">
              {t('Vision Card-ը տրամադրվում է անվճար և առանց տարեկան սպասարկման վճարի:')}
            </p>

            <p className="break-words">
              {t(
                'Վիճակահանությունը տեղի կունենա Առաջին ալիքի ուղիղ եթերով, որի ընթացքում Սրբուկը պատահականության սկզբունքով կհանի այն 3 հաջողակների անունները, ովքեր մայիսի 14-19-ը կմեկնեն Թել-Ավիվ իրենց նախընտրած անձանց հետ:'
              )}
            </p>

            <p className="break-words">
              {t('Վիճակահանությանը մասնակցել են միայն հավելվածի միջոցով պատվիրված քարտերը:')}
            </p>

            <p className="break-words">
              {t(
                'Վիճակահանությունը միայն 18 տարին լրացած ՀՀ ռեզիդենտների համար է: Ակցիայի շրջանակներում յուրաքանչյուր մասնակից կարող է պատվիրել միայն 1 քարտ: Եթե Դուք արդեն ունեք Evocabank-ի քարտ, վիճակահանությանը մասնակցելու համար պետք է դիմեք և ստանաք նոր Vision Card:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Վիճակահանությանը կմասնակցեն բոլոր այն քարտապանները, ովքեր ապրիլի 1-27-ը պատվիրել են Vision Card: Պատվիրելուց հետո քարտը պատրաստ է լինում առավելագույնը 5 աշխատանքային օր հետո: Երբ քարտը պատրաստ լինի, մենք անպայման sms հաղորդագրության կամ էլեկտրոնային փոխոստի միջոցով կտեղեկացնենք Ձեզ: Եթե Դուք պատվիրել եք քարտ, սակայն մինչև ապրիլի 27-ը 17:30, չեք վերցրել այն Evocabank-ի գրասենյակներից, ապա, ցավոք, մենք ստիպված կլինենք հանել Ձեր անունը վիճակահանության մասնակիցների ցուցակից:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Վիճակահանությունն անցկացվելու է բաց, թափանցիկ և հրապարակային՝ Առաջին ալիքի ուղիղ եթերով:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Եթե Դուք հաղթել եք, սակայն չեք ցանկանում մեկնել Թել-Ավիվ և մասնակցել Եվրատեսիլին, կարող եք Ձեր մրցանակը փոխանցել Ձեր ընտանիքի անդամներից որևէ մեկին: Ակցիայի շրջանակում ընտանիքի անդամ են համարվում հայրը, մայրը, ամուսինը, ամուսնու ծնողները, տատը, պապը, քույրը, եղբայրը, երեխան, երեխայի ամուսինը, թոռը, քրոջ, եղբոր ամուսինն ու երեխան: Մրցանակը ընտանիքի անդամներից որևէ մեկին փոխանցելու դեպքում՝ պետք է Բանկ ներկայացվեն ընտանեկան կապը հավաստող փաստաթղթեր (անձնագրեր, ծննդյան և ամուսնության վկայականներ):'
              )}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="font-semibold text-gray-900 break-words">
                {t('Վիճակահանության հաղթողները՝ 6 անձ (3 հաղթող x 2)')}
              </h4>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
                <li className="break-words">{t('Մայիսի 14-ին Երևանից կմեկնեն Թել-Ավիվ:')}</li>
                <li className="break-words">{t('Կմնան շքեղ հյուրանոցում:')}</li>
                <li className="break-words">
                  {t(
                    'Մայիսի 16-ին կմասնակցեն Եվրատեսիլի 2-րդ կիսաեզրափակչին, որին ելույթ կունենա Հայաստանի ներկայացուցիչ Սրբուկն իր «Walking Out» երգով:'
                  )}
                </li>
                <li className="break-words">
                  {t('Մայիսի 18-ին կմասնակցեն Եվրատեսիլի եզրափակիչ համերգին:')}
                </li>
                <li className="break-words">
                  {t('Մայիսի 19-ին Թել-Ավիվից կվերադառնան Երևան:')}
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <div className="relative w-full overflow-hidden rounded-2xl border border-purple-100 shadow-sm aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/JDQ2Za0etlo"
                  title={t('Go to Eurovision with Evocabank')}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            <p className="break-words">
              {t(
                'Տուրի 6 մասնակիցների ինքնաթիռի տոմսի, վիզայի, հյուրանոցի, նախաճաշի, տրանսֆերների, տրանսպորտի և Եվրատեսիլի 2-րդ կիսաեզրափակիչ և եզրափակիչ գալա համերգների տոմսերի ծախսերը հոգալու է Evocabank-ը: Այլ անձնական ծախսերը պետք է հոգան մասնակիցները:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Բանկը մրցանակի փոխարեն գումարային փոխհատուցում չի կարող տրամադրել, իսկ նվերների փոխանակում չի իրականացվում:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Մենք պատասխանատվություն չենք կրում վիզայի հնարավոր մերժման համար: Եթե ինչ-ինչ պատճառներով Ձեր վիզան մերժվի, Դուք ինքներդ կարող եք որոշել, թե Ձեր ընտանիքի անդամներից ում փոխանցեք մրցանակը:'
              )}
            </p>

            <p className="pt-3 sm:pt-4 border-t border-purple-100 font-semibold text-purple-700 break-words">
              {t(
                'ՈՒՇԱԴՐՈՒԹՅՈՒՆ - Վճարային քարտ պատվիրելիս անհրաժեշտ է հաստատել, որ ծանոթացել եք հետևյալ ՊԱՅՄԱՆՆԵՐԻՆ:'
              )}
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