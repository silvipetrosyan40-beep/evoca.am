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
                {t('Evocabank-ը կթողարկի պարտատոմսեր')}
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
                {t('Evocabank-ը կթողարկի պարտատոմսեր')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Evocabank-ը կթողարկի 10% և 5.5% եկամտաբերությամբ դրամային և դոլարային պարտատոմսեր՝ 500 մլն ՀՀ դրամ և 5 մլն ԱՄՆ դոլար ընդհանուր ծավալով:'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                17.02.2021
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16161580767388/780x585.png"
                alt={t('Evocabank-ը կթողարկի պարտատոմսեր')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <p className="font-semibold text-gray-900 break-words">
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ը 2021թ. ')}{' '}
              <strong className="text-purple-800">{t('մարտի 2-ին')}</strong>{' '}
              {t(
                'թողարկելու է անվանական, արժեկտրոնային, ոչ փաստաթղթային, առանց հետգնման հնարավորության, ոչ փոխարկելի պարտատոմսեր:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Բանկը տեղաբաշխելու է 50,000 հատ դրամային և 50,000 հատ դոլարային պարտատոմս: Արժեկտրոնները կվճարվեն եռամսյա պարբերականությամբ: Մեկ դրամային պարտատոմսի անվանական արժեքը կկազմի 10,000 ՀՀ դրամ, իսկ դոլարայինը՝ 100 ԱՄՆ դոլար:'
              )}
            </p>

            <div className="space-y-4 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-purple-800 text-center break-words">
                {t('ԹՈՂԱՐԿՎՈՂ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ')}
              </h3>

              <div className="overflow-x-auto -mx-2 sm:mx-0">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-base">
                  <tbody>
                    <tr className="border-b border-purple-100">
                      <td className="p-2.5 sm:p-3 font-semibold text-purple-900 bg-purple-50/50 break-words">
                        {t('Դաս')}
                      </td>
                      <td className="p-2.5 sm:p-3 break-words" colSpan="2">
                        {t('Անվանական արժեկտրոնային')}
                      </td>
                    </tr>
                    <tr className="border-b border-purple-100">
                      <td className="p-2.5 sm:p-3 font-semibold text-purple-900 bg-purple-50/50 break-words">
                        {t('Անվանական արժեք')}
                      </td>
                      <td className="p-2.5 sm:p-3 break-words">{t('10,000 ՀՀ դրամ')}</td>
                      <td className="p-2.5 sm:p-3 break-words">{t('100 ԱՄՆ դոլար')}</td>
                    </tr>
                    <tr className="border-b border-purple-100">
                      <td className="p-2.5 sm:p-3 font-semibold text-purple-900 bg-purple-50/50 break-words">
                        {t('Ընդհանուր ծավալ')}
                      </td>
                      <td className="p-2.5 sm:p-3 break-words">{t('500,000,000 ՀՀ դրամ')}</td>
                      <td className="p-2.5 sm:p-3 break-words">{t('5,000,000 ԱՄՆ դոլար')}</td>
                    </tr>
                    <tr className="border-b border-purple-100">
                      <td className="p-2.5 sm:p-3 font-semibold text-purple-900 bg-purple-50/50 break-words">
                        {t('Թողարկվող պարտատոմսերի քանակ')}
                      </td>
                      <td className="p-2.5 sm:p-3 break-words">{t('50,000 հատ')}</td>
                      <td className="p-2.5 sm:p-3 break-words">{t('50,000 հատ')}</td>
                    </tr>
                    <tr className="border-b border-purple-100">
                      <td className="p-2.5 sm:p-3 font-semibold text-purple-900 bg-purple-50/50 break-words">
                        {t('Շրջանառության ժամկետ')}
                      </td>
                      <td className="p-2.5 sm:p-3 break-words">{t('30 ամիս')}</td>
                      <td className="p-2.5 sm:p-3 break-words">{t('30 ամիս')}</td>
                    </tr>
                    <tr className="border-b border-purple-100">
                      <td className="p-2.5 sm:p-3 font-semibold text-purple-900 bg-purple-50/50 break-words">
                        {t('Արժեկտրոնային տարեկան տոկոսադրույք')}
                      </td>
                      <td className="p-2.5 sm:p-3">10%</td>
                      <td className="p-2.5 sm:p-3">5.5%</td>
                    </tr>
                    <tr className="border-b border-purple-100">
                      <td className="p-2.5 sm:p-3 font-semibold text-purple-900 bg-purple-50/50 break-words">
                        {t('Արժեկտրոնների վճարման պարբերականություն')}
                      </td>
                      <td className="p-2.5 sm:p-3 break-words">{t('եռամսյակային')}</td>
                      <td className="p-2.5 sm:p-3 break-words">{t('եռամսյակային')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <p className="pt-4 border-t border-purple-50 break-words">
              {t(
                'Որպես նորարար և ժամանակակից բանկ՝ Evocabank-ի պարտատոմսերը, առաջին անգամ հայաստանյան ֆինանսական համակարգում, հնարավոր կլինի գնել online տարբերակով Բանկի '
              )}
              <strong className="text-purple-800">EvocaTOUCH</strong>{' '}
              {t('հավելվածի միջոցով: Գործընթացը լինելու է պարզ, արագ և հարմարավետ:')}
            </p>

            <p className="break-words">
              {t(
                'Պարտատոմսերը պահանջված և եկամտաբեր ֆինանսական գործիքներ են: Դրանք ապահով են, բարձր եկամտաբեր և ունեն մի շարք առավելություններ՝'
              )}
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>
                {t(
                  'Անվանական պարտատոմսերով ներդրված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և ՀՀ օրենսդրությամբ սահմանված չափերով երաշխավորված են '
                )}
                <strong className="text-purple-800 font-medium">
                  {t('Ավանդների հատուցումը երաշխավորող հիմնադրամի')}
                </strong>
                {t(' կողմից:')}
              </li>
              <li>
                {t(
                  'Պարտատոմսերից ստացված եկամուտները ազատված են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից:'
                )}
              </li>
              <li>
                {t('Արժեկտրոնները վճարվում են ')}{' '}
                <strong className="text-purple-800 font-bold">{t('եռամսյակային')}</strong>{' '}
                {t(' պարբերականությամբ:')}
              </li>
            </ul>

            <div className="space-y-3 sm:space-y-4 min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-purple-800 break-words">
                {t('Ի՞նչ է պարտատոմսը')}
              </h3>
              <p className="break-words">
                {t(
                  'Պարտատոմսը (լատիներեն՝ obligation - պարտավորություն) պարտքային արժեթուղթ է, որը հավաստում է դրա տիրապետողի իրավունքը՝ դրանում նշված ժամկետում պարտատոմս թողարկած անձից ստանալ պարտատոմսի անվանական արժեքը, ինչպես նաև տոկոս:'
                )}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-purple-800 break-words">
                {t(
                  'Ի՞նչ կլինի, եթե պարտատոմսերում ներդրված գումարն ինձ անհրաժեշտ լինի մինչև մարման ժամկետը'
                )}
              </h3>
              <p className="break-words">
                {t(
                  'Evocabank-ի կողմից թողարկված պարտատոմսերը ցուցակվելու են Հայաստանի ֆոնդային բորսայում, և Դուք ցանկացած պահի կարող եք գնել կամ վաճառել դրանք:'
                )}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-purple-800 break-words">
                {t('Ինչո՞ւ պետք է գնեմ պարտատոմսեր՝ ավանդ ներդնելու փոխարեն')}
              </h3>
              <p className="break-words">
                {t(
                  'Պարտատոմսեր գնելն էլ ավելի շահավետ է և հարմար: Պարտատոմսերն ունեն մի շարք առավելություններ՝'
                )}
              </p>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>
                  {t(
                    'Պարտատոմսերից ստացված եկամուտները ազատված են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից:'
                  )}
                </li>
                <li>
                  {t(
                    'Պարտատոմսերը վաճառելու դեպքում Դուք պահպանում եք մինչ այդ պահը կուտակված տոկոսագումարները:'
                  )}
                </li>
              </ul>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-purple-800 break-words">
                {t(
                  'Իմ ավանդները երաշխավորված են Ավանդների հատուցումը երաշխավորող հիմնադրամի կողմից, իսկ պարտատոմսե՞րը'
                )}
              </h3>
              <p className="break-words">{t('Պարտատոմսերը ևս երաշխավորված են:')}</p>
              <p className="break-words">
                {t(
                  '«Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի համաձայն՝ Բանկի կողմից թողարկված անվանական պարտատոմսերով ներդրված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և երաշխավորված են «Ավանդների հատուցումը երաշխավորող հիմնադրամի» կողմից:'
                )}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-purple-800 break-words">
                {t('Ինչպե՞ս կարող եմ գնել Evocabank-ի պարտատոմսեր')}
              </h3>
              <p className="break-words">{t('Պարտատոմսեր գնելու համար անհրաժեշտ է՝')}</p>
              <p className="break-words">
                {t(
                  'Մոտենալ Բանկի ցանկացած գրասենյակ, լրացնել պարտատոմսերի ձեռքբերման հայտ-հանձնարարականը, մուտքագրել գումարը հատուկ հաշվին կամ online տարբերակով՝ աշխարհի ցանկացած վայրից, օրվա ցանկացած ժամին:'
                )}
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-50 min-w-0">
              <h3 className="text-base sm:text-xl font-bold text-purple-800 break-words">
                {t('Կարող եմ արդյո՞ք անհրաժեշտության դեպքում պարտատոմսերի գրավով վարկ վերցնել')}
              </h3>
              <p className="break-words">{t('Այո, կարող եք:')}</p>
              <p className="break-words">
                {t(
                  'Ինչպես և ավանդի դեպքում, պարտատոմսերի դեպքում ևս կարելի է պարտատոմսերի գրավով վերցնել կարճաժամկետ վարկ:'
                )}
              </p>
              <p className="break-words">
                {t(
                  'Վարկը տրամադրվում է առավելագույնը պարտատոմսի մարման ժամկետով՝ պարտատոմսի արժեկտրոնային տոկոսադրույք +2%, այսինքն՝ ՀՀ դրամով 12%, ԱՄՆ դոլարով 7.5% տարեկան անվանական տոկոսադրույքով:'
                )}
              </p>
            </div>

            <p className="pt-2 border-t border-purple-50 break-words">
              {t(
                'Պարտատոմսերի տեղաբաշխմանը մասնակցել ցանկացողները պարտատոմսերի ազդագրի էլեկտրոնային տարբերակին (գրանցված ՀՀ ԿԲ նախագահի 07.10.2020թ. թիվ 1/562 Ա որոշմամբ), հիմնական պայմաններին ու այլ մանրամասներին կարող են ծանոթանալ '
              )}
              <a href="#" className="text-purple-700 underline font-medium">
                {t('այստեղ')}
              </a>
              {t(':')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-purple-100 text-center min-w-0">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/50 border border-purple-100 flex flex-col items-center justify-center space-y-2 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-xl shadow-sm border border-purple-100 flex items-center justify-center text-purple-800 font-bold shrink-0">
                  📄
                </div>
                <a
                  href="#"
                  className="text-xs font-semibold text-purple-700 underline break-words leading-snug"
                >
                  {t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ')}
                </a>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/50 border border-purple-100 flex flex-col items-center justify-center space-y-2 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-xl shadow-sm border border-purple-100 flex items-center justify-center text-purple-800 font-bold shrink-0">
                  ➕
                </div>
                <a
                  href="#"
                  className="text-xs font-semibold text-purple-700 underline break-words leading-snug"
                >
                  {t('ԱԶԴԱԳՐԻ ԼՐԱՑՈՒՄ')}
                </a>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/50 border border-purple-100 flex flex-col items-center justify-center space-y-2 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-xl shadow-sm border border-purple-100 flex items-center justify-center text-purple-800 font-bold shrink-0">
                  ֏
                </div>
                <a
                  href="#"
                  className="text-xs font-semibold text-purple-700 underline break-words leading-snug"
                >
                  {t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ')}
                </a>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/50 border border-purple-100 flex flex-col items-center justify-center space-y-2 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-xl shadow-sm border border-purple-100 flex items-center justify-center text-purple-800 font-bold shrink-0">
                  $
                </div>
                <a
                  href="#"
                  className="text-xs font-semibold text-purple-700 underline break-words leading-snug"
                >
                  {t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ')}
                </a>
              </div>
            </div>

            <p className="font-semibold text-gray-900 break-words">
              {t(
                '100,000 ԱՄՆ դոլարից կամ 50,000,000 դրամից ավել գումարի պարտատոմս գնող հաճախորդները կստանան նվեր՝ Visa վճարային համակարգի ամենաբարձր դասի '
              )}
              <strong className="text-purple-800">Visa Infinite</strong>{' '}
              {t('քարտ՝ առանց տարեկան սպասարկման վճարի:')}
            </p>

            <div className="flex justify-center my-4 sm:my-6 min-w-0">
              <img
                src="https://www.evoca.am/file_manager/evoca-visa-infinite-card.png"
                alt={t('Visa Infinite քարտ')}
                className="w-full max-w-xs sm:max-w-sm rounded-2xl shadow-md border border-purple-100 object-contain block"
              />
            </div>

            <div className="space-y-3 pt-2 min-w-0">
              <p className="font-semibold text-purple-900 break-words">
                {t('Այս քարտի հետ Դուք կստանաք՝')}
              </p>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>{t('կատարյալ սպասարկում')}</li>
                <li>{t('յուրահատուկ մոտեցում')}</li>
                <li>{t('էքսկլյուզիվ առավելություններ ամբողջ աշխարհում:')}</li>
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