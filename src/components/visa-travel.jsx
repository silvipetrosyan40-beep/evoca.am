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
                {t('Հաճելի ճամփորդություն Visa քարտերով')}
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
                {t('Հաճելի ճամփորդություն Visa քարտերով')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t('Հատուկ առաջարկներ Visa քարտերով վճարելիս:')}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                27.07.2022
              </div>
            </div>

            <div className="w-full h-56 sm:h-96 rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16589302340345/780x585.jpg"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              {t('Հաճա՞խ ես ճամփորդում: Իսկ գիտե՞ս, որ Evoca Visa քարտերով ճամփորդելն ավելի շահավետ է:')}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-3 marker:text-purple-700">
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t(
                    'Ապահովագրություն Visa-ի կողմից անվտանգ և հարմարավետ ճանապարհորդություն ունենալու համար'
                  )}
                </span>
                <br />
                {t(
                  'Վճարեք տոմսերի և (կամ) հյուրանոցի դիմաց մինչև ուղևորության սկիզբը, ինչպես նաև գնեք հետադարձ տոմսերը Visa Infinite քարտով և ավտոմատ կերպով ստացեք ապահովագրություն ուղևորության ողջ տևողության համար: Ակցիան գործում է մինչև 31.05.2023:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('10% զեղչ Rentalcars.com-ում ավտոմեքենաների վարձույթի համար')}
                </span>
                <br />
                {t(
                  'Մեքենա վարձելն այժմ առավել շահավետ է: Զեղչն ակտիվացնելու համար պարզապես վճարեք ամրագրման դիմաց Visa Infinite քարտով'
                )}{' '}
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t('այստեղ')}
                </a>
                {t('. Ակցիան գործում է մինչև 31.12.2022:')}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Անվճար մուտք 1200 Lounge Key բիզնես սրահներ ողջ աշխարհում')}
                </span>
                <br />
                {t(
                  'Առաջարկն առհասարակ հասանելի է տարին 6 անգամ, սակայն մինչև դեկտեմբերի 31-ը մուտքերը կլինեն անսահմանափակ՝ Visa Infinite քարտով յուրաքանչյուր ուղևորություն լի է բացառիկ սպասարկմամբ և հարմարավետությամբ: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Ստացե՛ք մինչև 6% cashback Booking.com-ում Visa-ով վճարելիս')}
                </span>
                <br />
                {t(
                  'Վայելեք ճանապարհորդությունը Booking.com-ում Visa-ի հետ: Առաջարկից օգտվելու համար սեղմեք'
                )}{' '}
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t('այստեղ')}
                </a>
                {t('. Առաջարկը հասանելի է մինչև 31.10.2022:')}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մինչև 12% զեղչ Visa-ի և Agoda-ի կողմից')}
                </span>
                <br />
                {t('Կատարեք ամրագրում նշված հյուրանոցներում')}{' '}
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t('այստեղ')}
                </a>{' '}
                {t(
                  'և ստացեք մինչև 12% զեղչ: Առաջարկը գործում է Visa Infinite քարտապանների համար:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Աշխարհի 700 օդանավակայաններում դիմավորելու ծառայություն')}
                </span>
                <br />
                {t(
                  'Դիմավորելու Meet and Greet ծառայությունը, որը հասանելի է աշխարհի ավելի քան 700 օդանավակայաններում, ձեր ճանապարհորդական փորձը կդարձնի հարմարավետ և առանց դժվարությունների:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Fast Track Զվարթնոց օդանավակայանում')}
                </span>
                <br />
                {t(
                  'Ի՞նչը կարող է ցանկալի ճանապարհորդությունը դարձնել էլ ավելի հարմարավետ և անմոռանալի: Իհարկե, արագացված Fast Track ծառայությունը: Ստացեք օդանավակայանի անցակետերում առաջնահերթության սկզբունքով անցնելու հնարավորություն և խնայեք ձեր ժամանակը ավելի հաճելի բաների համար: Ծառայությունից կարող եք օգտվել Զվարթնոց օդանավակայանում:'
                )}
              </li>
            </ul>

            <p className="break-words">
              {t(
                'Ծառայությունից օգտվելու համար բացեք Visa Concierge չատբոտը, անցեք դեպի Visa Travel և սեղմեք Fast Track International կոճակը: Այնուհետև ընտրեք օդանավակայանը, լրացրեք անհրաժեշտ մանրամասները և ստացեք PDF ֆայլ՝ QR կոդով Fast Track-ի համար:'
              )}
            </p>

            <p className="break-words">{t('Առաջարկը գործում է մինչև 30.09.2022:')}</p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-3 marker:text-purple-700">
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մատչելի ուղևորություն օդանավակայանից դեպի Երևան gg-ով')}
                </span>
                <br />
                {t(
                  'Վճարեք gg հավելվածում Visa Infinite քարտով և ստացեք 1,000 դրամ զեղչ Զվարթնոց օդանավակայանից դեպի Երևան ցանկացած ուղևորության համար: Զեղչը հաշվարկվում է ավտոմատ: Առաջարկը գործում է մինչև դեկտեմբերի 31-ը ներառյալ:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('20% զեղչ սուրճերի համար Զվարթնոց օդանավակայանի Segafredo-ում')}
                </span>
                <br />
                {t(
                  'Վճարեք Visa Gold և Visa Infinite քարտերով և ստացե՛ք 20% զեղչ սուրճերի համար Զվարթնոց օդանավակայանի Segafredo սրճարանում: Առաջարկը գործում է մինչև 31.05.2022:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Զեղչ ուղևորությունների համար gg հավելվածում')}
                </span>
                <br />
                {t(
                  'Դարձրեք ձեր ուղևորություններն ավելի հարմարավետ: Շաբաթ, կիրակի և երկուշաբթի ուղևորություններ կատարեք gg-ով և ստացեք մինչև 300 դրամ զեղչ՝ կախված պատվիրելու քաղաքից: Վճարեք ուղևորությունների համար Visa Gold կամ Visa Infinite քարտերով և ստացե՛ք զեղչ: Զեղչը հաշվարկվում է ավտոմատ: Առաջարկը գործում է Երևանում, Գյումրիում, Դիլիջանում և Վանաձոր քաղաքներում: *Երևանում զեղչը կազմում է 300 դրամ: *Գյումրիում, Դիլիջանում և Վանաձորում զեղչը կազմում է 100 դրամ:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('COVID-19-ի անվճար թեստեր')}
                </span>
                <br />
                {t(
                  'Հոգ տարեք ձեր և ձեր սիրելիների առողջության և անվտանգության մասին: Visa Infinite քարտով ձեզ հասանելի է անվճար PCR թեստ COVID-19-ի համար: Թեստն անցնելու համար գրանցվեք Visa Concierge չատբոտում, սեղմեք «PCR թեստ» կոճակը, մուտքագրեք անհրաժեշտ տվյալները և սպասեք հաստատմանը: Ծառայությունը հասանելի է տարեկան 1 անգամ: Առաջարկը գործում է մինչև 30.12.2022:'
                )}
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Անվճար ինտերնետ ռոումինգ փաթեթ')}
                </span>
                <br />
                {t(
                  'Visa Concierge չատբոտում գրանցված Visa Infinite քարտերի բոլոր սեփականատերերի համար հասանելի է անվճար ինտերնետ ռոումինգ փաթեթ Telecom Armenia-ի կողմից՝ տարին 6 անգամ: Առաջարկից օգտվելու համար գրանցվեք Visa Concierge չատբոտում, սեղմեք Visa Roaming կոճակը և հետևեք պարզ հրահանգներին: Հաջորդիվ դուք կստանաք ինտերնետ ռոումինգն ակտիվացնելու համար հատուկ պրոմոկոդ:'
                )}
              </li>
            </ul>

            <h3 className="text-lg sm:text-xl font-bold text-gray-900 pt-2 break-words">
              {t('Հատուկ առաջարկ ՀԻԳԱԳ վաճառասրահներում')}
            </h3>

            <p className="break-words">
              {t(
                'Գնե՛ք Panasonic ապրանքանիշի օդորակիչներ ՀԻԳԱԳ վաճառասրահների ցանցում, վճարեք Visa Gold կամ Visa Infinite քարտերով և օգտվեք արտահերթ տեղադրման ծառայությունից 24 ժամվա ընթացքում:'
              )}
            </p>

            <p className="break-words">{t('Առաջարկը գործում է մինչև 31.08.2022:')}</p>

            <p className="font-semibold text-gray-900 break-words">
              {t('Դարձրու կյանքդ հարմարավետ Visa Concierge չատբոտի հետ:')}
            </p>

            <p className="break-words">
              {t(
                'Visa chatbot-ն ապահովում է 360° տեսակի աջակցություն 24/7 ռեժիմով: Դուք կարող եք ստանալ պրեմիում քարտերի բոլոր առաջարկները, պատվիրել կամ ակտիվացնել տարբեր ծառայություններ չատբոտի միջոցով:'
              )}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/hy"
                className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
              >
                {t('Viber')}
              </a>
              <a
                href="/hy"
                className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
              >
                {t('Telegram')}
              </a>
            </div>

            <p className="break-words">{t('Առաջարկը գործում է մինչև 31.12.2022:')}</p>

            <p className="break-words">
              {t(
                'Իսկ եթե պատրաստվում եք հանգիստն անցկացնել Հայաստանում, վճարեք Visa պրեմիում քարտերով և օգտվեք հետևյալ առաջարկներից՝'
              )}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-3 marker:text-purple-700">
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Հատուկ առաջարկ Apricot Hotels & Resorts-ում')}
                </span>
                <br />
                {t(
                  'Կատարեք վճարումներ Visa Gold կամ Visa Infinite քարտերով և ստացեք հետևյալ առավելությունները Apricot Hotels & Resorts-ում՝'
                )}
                <ul className="list-disc pl-5 sm:pl-6 space-y-1.5 pt-2 marker:text-purple-700">
                  <li className="break-words">
                    {t(
                      'Առկայության դեպքում վաղաժամ մուտքի հնարավորություն՝ մուտքի (գրանցման) ժամից մինչև 4 ժամ առաջ'
                    )}
                  </li>
                  <li className="break-words">
                    {t(
                      'Առկայության դեպքում ուշ ելքի հնարավորություն՝ ելքի ժամից մինչև 4 ժամ ուշ'
                    )}
                  </li>
                  <li className="break-words">
                    {t(
                      'Առկայության դեպքում ավելի բարձր կատեգորիայի հյուրանոցային համարի անվճար տրամադրում'
                    )}
                  </li>
                </ul>
                <span className="block pt-1.5">{t('Առաջարկը գործում է մինչև 31.12.2022:')}</span>
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Հատուկ առաջարկ Apaga Resort-ից')}
                </span>
                <br />
                {t(
                  'Վճարեք Visa Gold կամ Visa Infinite քարտերով և Apaga Resort-ում ստացեք հետևյալ առավելությունները՝'
                )}
                <ul className="list-disc pl-5 sm:pl-6 space-y-1.5 pt-2 marker:text-purple-700">
                  <li className="break-words">
                    {t(
                      'Կեցության ծառայությունից օգտվելու դեպքում անվճար մեկ շիշ գինի և ձեռագործ շոկոլադ'
                    )}
                  </li>
                  <li className="break-words">
                    {t(
                      'Ձիավարության ծառայությունից 40 րոպե օգտվելու դեպքում՝ հավելյալ մինչև 1,5 ժամ տևողությամբ ձիարշավ-շրջագայություն'
                    )}
                  </li>
                </ul>
                <span className="block pt-1.5">{t('Առաջարկը գործում է մինչև 31.12.2022:')}</span>
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Հատուկ առաջարկ Yell Extreme Park-ից')}
                </span>
                <br />
                {t(
                  'Վճարեք Visa Gold կամ Visa Infinite քարտերով և Yell Extreme Park-ում ստացեք Zip line-ի թռիչքի տոմսը «One Day Pass» տոմսի հետ փոխարինելու հնարավորություն: «One Day Pass» տոմսը ներառում է՝'
                )}
                <ul className="list-disc pl-5 sm:pl-6 space-y-1.5 pt-2 marker:text-purple-700">
                  <li className="break-words">{t('Zip line flight')}</li>
                  <li className="break-words">{t('Rope Park')}</li>
                  <li className="break-words">{t('Via Ferrata')}</li>
                  <li className="break-words">{t('Off road tour')}</li>
                </ul>
                <span className="block pt-1.5">{t('Առաջարկը գործում է մինչև 31.12.2022:')}</span>
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Հատուկ առաջարկ Aperitivo-ից')}
                </span>
                <br />
                {t('Ստացեք հետևյալ առավելությունները Aperitivo-ում՝')}
                <ul className="list-disc pl-5 sm:pl-6 space-y-1.5 pt-2 marker:text-purple-700">
                  <li className="break-words">
                    {t('Վճարե՛ք Visa Infinite քարտով, ստացե՛ք 15% զեղչ')}
                  </li>
                  <li className="break-words">
                    {t('Վճարե՛ք Visa Gold քարտով և օգտվե՛ք հատուկ մենյուից')}
                  </li>
                </ul>
                <span className="block pt-1.5">{t('Առաջարկը գործում է մինչև 31.12.2022:')}</span>
              </li>

              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('10% զեղչ Alexander Spa-ում')}
                </span>
                <br />
                {t(
                  'Վճարե՛ք Visa Gold կամ Visa Infinite քարտերով և ստացե՛ք 10% զեղչ Alexander Spa by Anne Semonin-ում: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
            </ul>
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