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
                {t('Անցիր էլեկտրական մեքենայի Evoca-ի հետ')}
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
                {t('Անցիր էլեկտրական մեքենայի Evoca-ի հետ')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Հարմարավետություն, արագություն, շրջակա միջավայրի պահպանություն. Evocabank-ն առաջարկում է էլեկտրական մեքենաների ձեռքբերման ֆինանսավորում:'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                09.11.2022
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16679977844115/780x585.jpg"
                alt={t('Անցիր էլեկտրական մեքենայի Evoca-ի հետ')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ն առաջարկում է անհատական օգտագործման ')}{' '}
              <strong className="text-purple-800 font-bold">
                {t('էլեկտրական մեքենաների ձեռքբերման վարկ')}
              </strong>
              {t('՝ մինչև 50,000,000 դրամի չափով և մինչև 7 տարի մարման ժամկետով:')}
            </p>

            <p className="break-words">{t('Տարեկան անվանական տոկոսադրույքը կազմում է 12%*')}</p>

            <p className="break-words">
              {t('Առաջնային շուկայից գնելու դեպքում դուք կստանաք մեքենայի՝ ավտոսրահի իրացման գնի մինչև 80%-ը:')}
            </p>

            <p className="pt-2 border-t border-purple-50 break-words">
              {t('Վարկի մանրամասներին ծանոթացեք ')}{' '}
              <a href="#" className="text-purple-700 underline font-medium">
                {t('այստեղ')}
              </a>{' '}
              {t('կամ զանգահարեք ')}{' '}
              <strong className="text-purple-800 font-bold">010605555</strong>{' '}
              {t('հեռախոսահամարով:')}
            </p>

            <div className="space-y-4 pt-4 border-t border-purple-100 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Ինչո՞ւ գնել էլեկտրական մեքենա (EV - electric vehicle)')}
              </h3>

              <p className="break-words">
                {t('Էլեկտրական մեքենաներն ')}{' '}
                <strong className="text-purple-800 font-bold">
                  {t('առավել անվտանգ են և էկոլոգիապես մաքուր')}
                </strong>
                {t(
                  ': Էլեկտրական մեքենա վարելով դուք հոգ եք տանում շրջակա միջավայրի մասին, քանի որ EV մեքենաներն ավելի քիչ վնասակար գազային արտանետումներ են թողնում:'
                )}
              </p>

              <p className="break-words">
                {t('Էլեկտրական մեքենաները սովորաբար ')}{' '}
                <strong className="text-purple-800 font-bold">
                  {t('ավելի ամուր են ու հուսալի')}
                </strong>
                {t(
                  '՝ ինչի շնորհիվ հազվադեպ են փչանում: Ի տարբերություն ավանդական՝ բենզինով կամ դիզելային վառելիքով մեքենաների՝ դուք չեք ունենա մեքենայի շարժիչի հետ հաճախ հանդիպող անսարքություններ, ինչպես նաև՝ մեքենայի յուղ, ֆիլտր, անտիֆրիզ և մի շարք մասեր փոխելու անհրաժեշտություն:'
                )}
              </p>

              <p className="break-words">
                {t('Էլեկտրական մեքենաներն ')}{' '}
                <strong className="text-purple-800 font-bold">
                  {t('առավել հարմար են քաղաքային տեղաշարժի համար')}
                </strong>
                {t(
                  '՝ քանի որ հաճախ կատարվող կանգառներն ու շարժիչի գործարկումը խնդիր չէ մեքենայի համար, իսկ շարժիչի աղմուկը գրեթե բացակայում է:'
                )}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-purple-100 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Ինչպիսի՞ ֆինանսական օգուտներ կունենաք էլեկտրական մեքենայի անցնելով')}
              </h3>

              <p className="break-words">
                {t(
                  'Էլեկտրական շարժիչով մեքենաների ՀՀ ներմուծումն ազատված է մաքսատուրքերից, ինչպես նաև՝ 20% ավելացված արժեքի հարկից: Այսինքն՝ '
                )}
                <strong className="text-purple-800 font-bold">
                  {t('հարկային-մաքսային առավելության շնորհիվ')}
                </strong>{' '}
                {t('դուք ազատվում եք հարկերից՝ մեքենայի գնի մոտ 35%-ի չափով:')}
              </p>

              <p className="break-words">
                {t('Էլեկտրական մեքենա վարելով դուք ')}{' '}
                <strong className="text-purple-800 font-bold">
                  {t('խնայում եք վառելիքի վրա ծախսվող գումարը')}
                </strong>
                {t('. Մեքենայի գնման գումարը մի քանի տարում հետ է գալու, քանի որ ')}{' '}
                <strong className="text-purple-800 font-bold">
                  {t('լիցքավորման ծախսն առնվազն 10 անգամ ավելի ցածր է')}
                </strong>
                {t('՝ քան բենզինի կամ դիզելային վառելիքի ծախսը:')}
              </p>

              <p className="break-words">
                {t('Ամբողջապես էլեկտրական շարժիչով կահավորված մեքենաներն ')}{' '}
                <strong className="text-purple-800 font-bold">
                  {t('ազատված են նաև կայանման վճարներից (կարմիր գիծ)')}
                </strong>
                {t('.')}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-purple-100 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Ինչպե՞ս լիցքավորել էլեկտրական մեքենան')}
              </h3>

              <p className="break-words">
                {t(
                  'Հաճախ վարորդները հրաժարվում են էլեկտրական մեքենա գնելուց, քանի որ չեն պատկերացնում, թե ինչպես է կարելի այն լիցքավորել: EV մեքենան կարելի է լիցքավորման միացնել տնից, ավտոտնակից և հասարակական վայրերում տեղադրված լիցքավորման կայաններից:'
                )}
              </p>

              <p className="break-words">
                {t(
                  'Երևանում վարորդը միջինում վարում է 25կմ, այսինքն՝ մեքենայի մեկ ամբողջական լիցքավորման շնորհիվ կարելի է մեքենան վարել մոտ 1 շաբաթ:'
                )}
              </p>

              <p className="break-words">
                {t(
                  'ՀՀ տարածքում առկա էլեկտրական մեքենաների լիցքավորման անվճար կայաններ կարելի է գտնել ինչպես Երևանում, այնպես էլ՝ Երևանից դուրս՝ բոլոր մարզերում: Կայաններում կգտնեք նաև հոսանքի փոխարկիչներ՝ տարբեր մոդելների մեքենաների համար: Լիցքավորիչների գտնվելու վայրերը կարող եք տեսնել քարտեզով '
                )}
                <a href="#" className="text-purple-700 underline font-medium">
                  {t('այստեղ')}
                </a>
                {t('.')}
              </p>

              <p className="break-words">
                {t(
                  'EV մեքենաների լիցքավորման միակ անհարմարությունը կարող է լինել լիցքավորման տևողությունը: Եթե տանը կամ ավտոտնակում ունեք լիցքավորման հնարավորություն, մեքենան գիշերը լիցքավորելը լավագույն տարբերակն է: Հակառակ դեպքում լիցքավորումը կարող է տևել 1-ից մինչև մի քանի ժամ: ՀՀ-ում սահմանափակ քանակով կան նաև արագ լիցքավորման կայաններ:'
                )}
              </p>

              <p className="break-words">
                {t(
                  'Էլեկտրական մեքենաները կարելի է նույնիսկ վերալիցքավորել՝ օգտագործելով արևային վերականգնվող էներգիա, ինչը կարող է բարձրացնել երկրի էներգետիկ անկախությունը:'
                )}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-purple-100 min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-purple-800 break-words">
                {t('Ո՞ւր դիմել մեքենայի անսարքության դեպքում')}
              </h3>

              <p className="break-words">
                {t(
                  'Վերջին տարիներին Հայաստանում բացվել են էլեկտրական մեքենաներ սպասարկող սերվիս-կենտրոններ: Էլեկտրական մեքենաների սպասարկման ծախսերը նույնպես ավելի ցածր են: Կան նաև EV մեքենաներ արտադրող ընկերությունների պաշտոնական ներկայացուցիչներ, որոնք նոր մեքենա գնելու դեպքում տրամադրում են երաշխիք, սպասարկում և այլ արտոնություններ:'
                )}
              </p>

              <p className="break-words">
                {t(
                  'Այսօր ՀՀ-ում կա ավելի քան 600 էլեկտրական մեքենա: Վերջինիս քանակի աճին զուգահեռ կբարելավվեն նաև սպասարկման պայմանները և հարմարությունները:'
                )}
              </p>

              <p className="pt-2 border-t border-purple-50 font-medium text-purple-900 break-words">
                <strong className="text-purple-800">Evocabank</strong>
                {t(
                  '-ը մշտապես ներդնում է միջազգային շուկային համապատասխան պրոդուկտներ և ծառայություններ՝ զարգացնելով երկրի էկոհամակարգը:'
                )}
              </p>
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