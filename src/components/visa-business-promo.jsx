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
                {t('Մեծ հնարավորություններ ձեր բիզնեսի համար Visa-ի հետ')}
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
                {t('Մեծ հնարավորություններ ձեր բիզնեսի համար Visa-ի հետ')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t('Վճարեք Evoca Visa քարտերով և օգտվեք առավելություններից:')}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                12.08.2022
              </div>
            </div>

            <div className="w-full h-56 sm:h-96 rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16603126347212/780x585.jpg"
                alt={t('Evoca Digital քարտեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              {t('Զարգացրե՛ք Ձեր բիզնեսը Visa-ի հետ՝ կառավարելով ձեր ֆինանսները Visa Business քարտերով:')}
            </p>

            <p className="break-words">{t('Visa Business քարտերը հնարավորություն են տալիս՝')}</p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
              <li className="break-words">
                {t(
                  'կատարել առցանց վճարումներ ապրանքների և ծառայությունների համար՝ օնլայն գնումներ, տարածքի և կոմունալ ծառայություններ, գործուղումներ, թռիչքներ, կորպորատիվ միջոցառումներ և պետական վճարումներ'
                )}
              </li>
              <li className="break-words">
                {t('ստանալ զեղչեր և հատուկ առաջարկներ բիզնեսի կառավարման ծառայությունների համար')}
              </li>
              <li className="break-words">{t('օգտվել Visa Business Concierge ծառայությունից')}</li>
              <li className="break-words">
                {t(
                  'վայելել բիզնես ուղղությունների և ճանապարհորդությունների ժամանակ առավելությունները՝ ճանապարհորդական ապահովագրություն, Lounge Key, Fast Track, ուղեբերքի անվճար փաթեթավորում, բնակարանների և մեքենաների վարձակալության զեղչեր և այլն:'
                )}
              </li>
            </ul>

            <h3 className="text-lg sm:text-xl font-bold text-gray-900 pt-2 break-words">
              {t('Տեղի հատուկ առաջարկները ձեր բիզնեսի համար')}
            </h3>

            <ul className="list-disc pl-5 sm:pl-6 space-y-3 marker:text-purple-700">
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մինչև 50% զեղչ Axdraft ծառայությունների համար')}
                </span>
                <br />
                {t(
                  'Axdraft-ը կամացած բարդության իրավական փաստաթղթերի ավտոմատացման հարթակ է, որն օգնում է իրավաբաններին և բիզնես թիմերին ազատվել փաստաթղթային գործընթացների բարդ գործընթացներից: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t(
                    'Անվճար խորհրդատվություններ և մինչև 15% զեղչ Astrum Consulting ծառայությունների համար'
                  )}
                </span>
                <br />
                {t(
                  'Astrum Consulting-ը ընկերություն է, որը տրամադրում է Կանադայի և ԱՄՆ-ի իրավաբանական անձանց գրանցման, ներմուծման և արտահանման համապատասխան աջակցություն և ընդհանուր կորպորատիվ բիզնես ծառայություններ: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('- 50% PRO փաթեթի համար mssg.me-ից')}
                </span>
                <br />
                {t(
                  'mssg.me-ն ծառայություն է, որի միջոցով օգտատերերը կարող են ստեղծել անձնական էջեր՝ նշելով կապի բոլոր հնարավոր ուղիները՝ պրոֆիլներ Skype-ում, Telegram-ում, WhatsApp-ում և այլ մեສենջերներում: Առաջարկը գործում է միայն Visa բիզնես քարտերի համար՝ 01.02.2022-ից մինչև 31.12.2022-ը:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('- 50% Perfectum CRM+ERP-ի լիցենզիաների համար')}
                </span>
                <br />
                {t(
                  'Perfectum CRM+ERP-ը հաճախորդների հետ հարաբերությունների կառավարման հարթակ է, որը համակարգում է աշխատանքային գործընթացը: Զեղչը գործում է cloud և box տեսակի լիցենզիաների համար: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Հավելյալ 3 ամիս նվեր ULTRA-ի կողմից 3 ամիս բաժանորդագրության դիմաց')}
                </span>
                <br />
                {t(
                  'ULTRA-ն մանրածախ և զվարճանքի ոլորտում գործընթացների ավտոմատացման համար ծրագրային լուծումների ժամանակակից մշակող ծրագիր է: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-10% Laba-ի յուրաքանչյուր կուրսի միանվագ վճարի դիմաց')}
                </span>
                <br />
                {t(
                  'Laba-ն միջազգային բիզնես դպրոց է, որը հնարավորություն է տալիս ձեռք բերել գործնական գիտելիքներ և համապատասխան հմտություններ կադրերի, մարքեթինգի, կառավարման, ֆինանսների և բիզնես անալիտիկայի ոլորտներում: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
            </ul>

            <h3 className="text-lg sm:text-xl font-bold text-gray-900 pt-2 break-words">
              {t('Միջազգային հատուկ առաջարկները ձեր բիզնեսի համար')}
            </h3>

            <ul className="list-disc pl-5 sm:pl-6 space-y-3 marker:text-purple-700">
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t(
                    '-10% զեղչ կոնֆերանս սրահների, բիզնես սենյակների, համատեղ աշխատանքային տարածքների և վիրտուալ գրասենյակների վարձակալության համար Regus-ից'
                  )}
                </span>
                <br />
                {t(
                  'Առաջարկը գործում է միայն Visa բիզնես քարտերի համար 01.10.2021 մինչև 30.09.2022-ը:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t(
                    '15% զեղչ Global Airport Concierge-ից դիմավորելու ծառայությունների համար աշխարհի 700 օդանավակայաններում'
                  )}
                </span>
                <br />
                {t(
                  'Global Airport Concierge-ը հատուկ կոնսիերժ ծառայություն է, որը հասանելի է աշխարհի ավելի քան 700 օդանավակայաններում, որպեսզի ձեր ճանապարհորդական փորձը լինի առանց դժվարությունների և հարմարավետության: Առաջարկը գործում է մինչև 30.09.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-20% YQ Assist ծառայության համար')}
                </span>
                <br />
                {t(
                  'YQ Assist-ը որակյալ անձնակազմից բաղկացած հատուկ ծառայություն է, որն օգնում է արագ անցնել օդանավակայանի գործընթացները (ուղեբեռ, փոխանցում, հարկի վերադարձ, վիզա ժամանելիս, թղթաբանություն և այլն): Առաջարկը գործում է միայն Visa բիզնես քարտերի համար 01.10.2021 մինչև 30.09.2022-ը:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Հատուկ առաջարկներ Shopify Core-ում և Shopify Plus-ում')}
                </span>
                <br />
                {t(
                  'Shopify Inc.-ը կանադական էլեկտրոնային առևտրի ընկերություն է առցանց խանութների և մանրածախ առևտրի կետերի համար: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('100% քեշբեք Google Ad Spend-ում ծախսված առաջին $100-ի դիմաց*')}
                </span>
                <br />
                {t(
                  'Google Ads-ը առցանց գովազդային ծառայություն է, որը թույլ է տալիս տեղադրել ձեր գովազդը Google-ի որոնման արդյունքների էջում: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-10% Office 365 Business ստանդարտ փաթեթի համար')}
                </span>
                <br />
                {t(
                  'Microsoft 365-ը բաժանորդագրություն է, որը ձեզ տեղեկացնում է Microsoft Office-ի վերջին հավելվածների մասին: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մինչև $430-ի գովազդային փաթեթ Instagram-ում*')}
                </span>
                <br />
                {t(
                  'Instagram Ads-ը գովազդային գործիք է, որն օգնում է ձեզ ցուցադրել ձեր արտադրանքը թիրախային լսարանին անմիջապես բովանդակության հոսքում: Առաջարկը գործում է մինչև 30.09.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-10% Spaces-ից coworking-ի և հանդիպումների սենյակների համար')}
                </span>
                <br />
                {t(
                  'Google Workspace-ը cloud-ի վրա հիմնված գործիքների և ծառայությունների փաթեթ է, որը կարող է ընկերությունների համար ապահովել առցանց համագործակցության բոլորովին նոր միջոց՝ բարելավելով բիզնեսի արտադրողականությունը: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Բաժանորդագրություն Google Workspace-ում $4.99-ով')}
                </span>
                <br />
                {t(
                  'Spaces-ը ստեղծագործական վայր է աշխատելու, էլ. նամակները ստուգելու և հաճախորդների հետ հանդիպելու համար: Մի վայր, որտեղ կարող եք ընդհատել՝ վայելելով մի բաժակ լավ սուրճ կամ համեղ ճաշ: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մինչև $430-ի գովազդային փաթեթ Facebook-ում')}
                </span>
                <br />
                {t(
                  'Facebook-ն օգնում է միլիոնավոր մեծ ու փոքր ձեռնարկությունների կապ պահպանել հաճախորդների հետ: Facebook-ի լուծումներն ու գործիքները կօգնեն հասնել ձեր բիզնես նպատակներին: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-40% Dropbox Business Standard կամ Dropbox Business Advanced-ում')}
                </span>
                <br />
                {t(
                  'Dropbox-ը աշխատանքային փաստաթղթերի միասնական հարթակ է՝ անկախ միայնակ կամ թիմով աշխատելու փաստից: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-30% Kaspersky Small Office Security-ում')}
                </span>
                <br />
                {t(
                  'Kaspersky-ը միջազգային ընկերություն է, որը մասնագիտացված է համակարգչային վիրուսներից, սպամից, հաքերային հարձակումներից և այլ կիբեր սպառնալիքներից պաշտպանական համակարգերի մշակման մեջ: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Բացառիկ արտոնություններ շուրջօրյա առաքման համար myUS.com-ից')}
                </span>
                <br />
                {t(
                  'myUS.com-ը Միացյալ Նահանգներից բեռների և փոստի առաքման ծառայություն է: Առաջարկը գործում է մինչև 30.09.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մինչև $5000 վաուչեր Google Cloud հարթակում և/կամ Google Maps-ում')}
                </span>
                <br />
                {t(
                  'Google Cloud Platform-ը ծառայությունների մի շարք է, որը հնարավորություն է տալիս աշխատել տարբեր հաշվողական և հոսքինգ գործիքների հետ: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մինչև 30% զեղչ Docusign Business Pro-ի տարեկան փաթեթի համար')}
                </span>
                <br />
                {t(
                  'Docusign-ը փաստաթղթավորման առցանց ծառայություն է, որը թույլ է տալիս վերբեռնել էլեկտրոնային ստորագրություններ, փաստաթղթեր, ուղարկել դրանք ստորագրության և վերահսկել փաստաթղթերի կարգավիճակը: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('Մինչև 10% զեղչ Europcar ցանցի ավտոմեքենաների վարձույթի համար')}
                </span>
                <br />
                {t(
                  'Europcar-ը ավտոմեքենաների վարձույթի միջազգային ծառայություն է: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t(
                    'Մինչև 10% զեղչ British Council-ի կողմից անգլերենի ուսուցման դասընթացների համար'
                  )}
                </span>
                <br />
                {t(
                  'British Council-ը կազմակերպություն է, որի անգլերենի իմացության մակարդակը համապատասխանում է Ընդհանուր եվրոպական իրավասությունների համակարգին և հանդիսանում է անգլերեն սովորելու միջազգային չափանիշ: Առաջարկը գործում է մինչև 30.09.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-10% Coursera-ի կրթական ծրագրերի համար')}
                </span>
                <br />
                {t(
                  'Coursera-ն ամերիկյան առցանց դասընթացների բաց մատակարար է, որը եզակի հնարավորություն է ընձեռում սովորելու առցանց և ստանալու ԱՄՆ առաջատար համալսարանների վկայագրեր: Առաջարկը գործում է մինչև 31.12.2022:'
                )}
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-25% Udemy-ի դասընթացների համար')}
                </span>
              </li>
              <li className="break-words">
                <span className="font-semibold text-purple-700">
                  {t('-20% iStock-ի նոր բաժանորդագրության համար')}
                </span>
                <br />
                {t(
                  'iStock-ը microstock լուսանկարչության համաշխարհային մատակարար է, որն առաջարկում է միլիոնավոր լուսանկարներ, նկարազարդումներ, տեսահոլովակներ, վիդեո և աուդիո նյութեր: Առաջարկը գործում է մինչև 30.09.2022:'
                )}
              </li>
            </ul>

            <h3 className="text-lg sm:text-xl font-bold text-gray-900 pt-2 break-words">
              {t('Իսկ ինչպե՞ս օգտվել Visa Concierge ծառայությունից')}
            </h3>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
              <li className="break-words">
                {t('Սկանավորեք QR-ը կամ անցեք')}{' '}
                <a
                  href="/hy"
                  className="text-purple-700 underline font-semibold hover:text-purple-900 transition-colors"
                >
                  {t('այս հղումով')}
                </a>{' '}
                {t('դեպի Telegram կամ Viber')}
              </li>
              <li className="break-words">{t('Սեղմեք Visa for business')}</li>
              <li className="break-words">
                {t('Լրացրեք ձեր բիզնես քարտի առաջին 9 թիվը վավերացման համար')}
              </li>
            </ul>

            <p className="break-words">
              {t(
                'Վավերացումից հետո Visa Business քարտապանների համար հասանելի են Visa գործընկերների հատուկ բիզնես առաջարկները: Վավերացումից հետո կարող եք օգտվել նաև Visa Business Concierge օգնական ծառայությունից, որը պատասխանում է ձեր հարցերին 7/24 ռեժիմով:'
              )}
            </p>

            <p className="font-semibold text-gray-900 break-words">
              {t('Visa Business Concierge ծառայությունն անվճար է:')}
            </p>

            <p className="text-xs sm:text-sm text-gray-500 pt-4 border-t border-gray-100 break-words">
              {t(
                '*Ազգային արժույթով վճարման պահին համապատասխան բանկային հաստատության կողմից սահմանված ԱՄՆ դոլարի (ԱՄՆ դոլար) փոխարժեքով:'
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