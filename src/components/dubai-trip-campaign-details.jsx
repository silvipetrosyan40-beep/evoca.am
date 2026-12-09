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
                {t('Վիճակահանության պայմաններ')}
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
                {t('Վիճակահանության պայմաններ')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Մասնակցիր վիճակահանությանը, շահիր ուղևորություն դեպի Դուբայ 2 անձի համար և Jennifer Lopez-ի համերգի VIP տոմսեր: Նոյեմբերի 1-ին հեռուստատեսությամբ՝ ուղիղ հեռարձակմամբ…'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                30.09.2017
              </div>
            </div>

            <div className="w-full h-56 sm:h-96 rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16120745787425/780x585.png"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="break-words">
              {t(
                'Ակցիային մասնակցելու համար անհրաժեշտ է հոկտեմբերի 1-ից 31-ը ներառյալ ընկած ժամանակահատվածում ներբեռնել EvocaTouch հավելվածը՝'
              )}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
              <li className="break-words">
                {t('App Store-ից (iOS օպերացիոն համակարգով աշխատող սարքերի համար՝ iPhone, iPad),')}
              </li>
              <li className="break-words">
                {t(
                  'Google Play-ից (Android օպերացիոն համակարգով աշխատող սարքերի համար՝ Samsung, Sony, Asus, Lenovo, Huawei և այլն...):'
                )}
              </li>
            </ul>

            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-gray-900 text-base sm:text-xl break-words">
                {t('Հավելվածի միջոցով պատվիրել միջազգային վճարային քարտ՝')}
              </h3>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
                <li className="break-words">
                  {t('MasterCard Standard՝ 5.000 դրամ տարեկան սպասարկման վճարով,')}
                </li>
                <li className="break-words">
                  {t('MasterCard Gold՝ 15.000 դրամ տարեկան սպասարկման վճարով,')}
                </li>
                <li className="break-words">
                  {t('Visa Classic՝ 5.000 դրամ տարեկան սպասարկման վճարով,')}
                </li>
                <li className="break-words">
                  {t('Visa Gold՝ 15.000 դրամ տարեկան սպասարկման վճարով:')}
                </li>
              </ul>
            </div>

            <p className="break-words">
              {t(
                'Վիճակահանությանը մասնակցում են միայն հավելվածի միջոցով պատվիրված քարտերը: Հավելվածից բացի այլ եղանակով՝ Բանկում կամ այլ կերպ պատվիրված քարտերը չեն մասնակցելու վիճակահանությանը:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Քարտային հայտը հաստատվելուց հետո հաճախորդը կստանա SMS & email հաղորդագրություն, որտեղ նշված կլինի հաշվի համարը, որին պետք է փոխանցել քարտի տարեկան սպասարկման վճարը:'
              )}
            </p>

            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-gray-900 text-base sm:text-xl break-words">
                {t('Քարտի սպասարկման վճարը կարելի է վճարել հետևյալ միջոցներով՝')}
              </h3>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
                <li className="break-words">
                  {t('Evocabank-ի գլխամասային գրասենյակում կամ ցանկացած մասնաճյուղում,')}
                </li>
                <li className="break-words">{t('Կատարել փոխանցում այլ բանկերից,')}</li>
                <li className="break-words">
                  {t(
                    'Վճարային տերմինալների միջոցով (Telcell, EasyPay, Idram) մուտքագրել Բանկի կողմից տրամադրված հաշվի համարին:'
                  )}
                </li>
              </ul>
            </div>

            <p className="break-words">
              {t(
                'Հաճախորդը վիճակահանությանը կարող է մասնակցել միայն քարտի տարեկան սպասարկման վճարը հաշվի համարին ապահովելուց հետո:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Վիճակահանությանը կարող են մասնակցել 18 տարին լրացած ՀՀ ռեզիդենտ հանդիսացող անձինք: Սոցիալական քարտի կամ սոցիալական քարտ չունենալու մասին տեղեկանքի տվյալների առկայությունը պարտադիր է:'
              )}
            </p>

            <p className="break-words">
              {t('Սույն ակցիայի շրջանակներում, յուրաքանչյուր անձ կարող է պատվիրել միայն 1 քարտ:')}
            </p>

            <p className="break-words">
              {t(
                'Հոկտեմբերի 1-31-ը պատվիրված և սպասարկման վճարը վճարված բոլոր քարտապանները կմասնակցեն խաղարկությանը: Եթե քարտը պատվիրվել է, սակայն վճարումը կատարվել է հոկտեմբերի 31-ի ժ. 24:00-ից հետո, ապա քարտապանը չի մասնակցի վիճակահանությանը:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Ակցիայի շրջանակներում պատվիրված քարտերը մասնակիցներին կտրամադրվեն 20/10/17թ.-ից հետո: Քարտերը կարելի է ստանալ Բանկի ցանկացած մասնաճյուղում կամ քարտի հայտի լրացման ժամանակ քարտապանի կողմից նշված հասցեով անվճար առաքման միջոցով:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Այն անձինք, ովքեր արդեն ունեն հավելվածը, պետք է հոկտեմբերի 1-ից հետո թարմացնեն (update) իրենց հավելվածը: Թարմացումից հետո այն ավտոմատ կվերափոխվի EvocaTouch հավելվածի, որից հետո հաճախորդը կարող է մասնակցել ակցիային՝ հավելվածի միջոցով վճարային քարտ պատվիրելով:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Վիճակահանության թափանցիկությունն ապահովելու նպատակով այն անցկացվելու է հրապարակային:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Նոյեմբերի 1-ին հեռուստատեսությամբ՝ ուղիղ հեռարձակմամբ տեղի կունենա վիճակահանությունը, որի ընթացքում Իվետա Մուկուչյանը պատահականության սկզբունքով կհանի այն 75 հաջողակների անունները, ովքեր նոյեմբերի 16-18-ը կմեկնեն Դուբայ՝ իրենց նախընտրած անձանց հետ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Ցանկության դեպքում, հաղթող քարտապանը կարող է մրցանակը փոխանցել միայն իր ընտանիքի անդամներից որևէ մեկին: Ակցիայի շրջանակում ընտանիքի անդամ են համարվում հայրը, մայրը, ամուսինը, ամուսնու ծնողները, տատը, պապը, քույրը, եղբայրը, երեխան, երեխայի ամուսինը, թոռը, քրոջ, եղբոր ամուսինն ու երեխան: Մրցանակը ընտանիքի անդամներից որևէ մեկին փոխանցելու պարագայում՝ հաղթողը պետք է Բանկ ներկայացնի ընտանեկան կապը հավաստող համապատասխան փաստաթղթերը (անձնագրեր, ծննդյան և ամուսնության վկայականներ):'
              )}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="font-semibold text-gray-900 break-words">
                {t('Վիճակահանության հաղթողները՝ 150 անձ (75 հաղթող x 2)՝')}
              </h4>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
                <li className="break-words">{t('Նոյեմբերի 16-ին հատուկ չվերթով կմեկնեն Դուբայ,')}</li>
                <li className="break-words">
                  {t('Կմնան 5 աստղանի The Westin Dubai, Al Habtoor City հյուրանոցում,')}
                </li>
                <li className="break-words">{t('Կմասնակցեն Dubai City Tour-ի,')}</li>
                <li className="break-words">
                  {t(
                    'Կայցելեն ճաշի աշխարհի լավագույն հյուրանոցներից համարվող՝ Burj Al Arab և Atlantis the Palm,'
                  )}
                </li>
                <li className="break-words">{t('Կայցելեն Miracle Garden,')}</li>
                <li className="break-words">
                  {t('Կբարձրանան աշխարհի ամենաբարձր շենքի՝ Burj Khalifa-ի գագաթը՝ At The Top,')}
                </li>
                <li className="break-words">
                  {t('Կմասնակցեն նավով կրուիզի Dubai Marina-ում, կընթրեն նավի վրա,')}
                </li>
                <li className="break-words">
                  {t('Կմասնակցեն Jennifer Lopez-ի՝ Դուբայում կայանալիք համերգին՝ VIP տոմսերով,')}
                </li>
                <li className="break-words">
                  {t('Նոյեմբերի 18-ին հատուկ չվերթով կվերադառնան Երևան:')}
                </li>
              </ul>
            </div>

            <p className="pt-2 break-words">
              {t('Ակցիայի գովազդային հոլովակը կարող եք դիտել')}{' '}
              <a
                href="/hy"
                className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
              >
                {t('այստեղ')}
              </a>
              :
            </p>

            <p className="break-words">
              {t(
                'Տուրի 150 մասնակիցների տոմսի, վիզայի, հյուրանոցի, սննդի, տրանսֆերների, տրանսպորտի, տուրերի, էքսկուրսիաների և Jennifer Lopez-ի համերգի տոմսերի ծախսերը հոգալու է Evocabank-ը: Այլ անձնական ծախսերը պետք է հոգան մասնակիցները:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Բանկը մրցանակի փոխարեն գումարային փոխհատուցում չի իրականացնում և չի փոխարինում այլ նվերով:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Բանկը պատասխանատվություն չի կրում վիզայի հնարավոր մերժման համար: Վիզայի մերժման դեպքում, հաղթողն ինքն է որոշում՝ իր ընտանիքի անդամներից ում փոխանցի մրցանակը:'
              )}
            </p>

            <div className="space-y-4 pt-4 border-t border-purple-100">
              <h3 className="font-bold text-gray-900 text-base sm:text-xl break-words">
                {t('ԱՄՆ-ի վիզա ստանալու գործընթացը՝')}
              </h3>
              <ol className="list-decimal pl-5 sm:pl-6 space-y-2 text-gray-700">
                <li className="break-words">
                  {t(
                    'Վիզան շնորհվում է ԱՄՆ-ի Իմիգրացիոն գրասենյակի կողմից, և ոչ ոք իրավասություն չունի ազդելու այդ գործընթացի վրա,'
                  )}
                </li>
                <li className="break-words">{t('Բանկը չի երաշխավորում վիզայի ստացումը,')}</li>
                <li className="break-words">
                  {t(
                    'Ցանկացած դիմող կարող է մերժվել Իմիգրացիոն գրասենյակի կողմից (առանց հատուկ պատճառ նշելու) կամ կարող են պահանջվել հավելյալ ստուգումներ և փաստաթղթեր,'
                  )}
                </li>
                <li className="break-words">
                  {t('Վիզայի գործընթացի միջին տևողությունը 5-7 աշխատանքային օր է,')}
                </li>
                <li className="break-words">
                  {t('Սիրիայի քաղաքացիները ներկայումս չկարող են ստանալ ԱՄՆ վիզա,')}
                </li>
                <li className="break-words">
                  {t(
                    'Հայկական անձնագրով, սակայն սիրիական արմատներով կամ ծնունդով Սիրիայից դիմողներից կպահանջվի ներկայացնել հավելյալ փաստաթղթեր,'
                  )}
                </li>
                <li className="break-words">
                  {t(
                    'Վիզա ստանալու դիմումը ներկայացնելու պահին անձնագրի վավերականության ժամկետը պետք է լինի առնվազն 6 ամիս:'
                  )}
                </li>
              </ol>
            </div>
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