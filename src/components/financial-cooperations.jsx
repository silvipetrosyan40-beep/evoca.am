import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, FileText } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function FinancialCrimePreventionPage() {
  const { t } = useTranslation();

  const kycItems = [
    'Բոլոր հաճախորդներից անձնական և գործարար տեղեկությունների, այդ թվում՝ ֆինանսական միջոցների աղբյուրների և գործունեության բնույթի մասին տվյալների հավաքագրում և ստուգում։',
    'Ռիսկի հիման վրա յուրաքանչյուր հաճախորդի ռիսկի մակարդակի գնահատում՝ հաշվի առնելով այնպիսի գործոններ, ինչպիսիք են աշխարհագրական վայրը, հաճախորդի բիզնես մոդելը և գործարքների իրականացման ձևերը։',
    'Հավելյալ պատշաճ ուսումնասիրության իրականացում բարձր ռիսկային հաճախորդների, այդ թվում՝ քաղաքական ազդեցություն ունեցող անձանց, բարձր ռիսկային երկրներ ներկայացնող կամ սեփականության բարդ կառուցվածք ունեցող հաճախորդների համար։',
  ];

  const amlItems = [
    'Անսովոր կամ կասկածելի գործունեության բացահայտման նպատակով գործարքների շարունակական դիտանցում,',
    'Նորագույն տեխնոլոգիաների և տվյալների վերլուծության առաջադեմ գործիքների օգտագործում՝ փողերի լվացման հատկանիշներ ունեցող գործարքների բացահայտման և վերլուծության համար,',
    'Հաճախորդների բոլոր գործարքների մանրամասն գրանցումների պահպանում և մշտադիտարկում՝ փողերի լվացման կամ ահաբեկչության ֆինանսավորման հատկանիշներ ունեցող դեպքերի բացահայտման նպատակով,',
    'Համապատասխան կանոնակարգող մարմիններին կասկածելի գործարքների մասին հաշվետվության ներկայացում՝ համաձայն տեղական և միջազգային նորմատիվային պահանջների։',
  ];

  const ctfItems = [
    'Երաշխիք, որ ոչ մի ծառայություն կամ պրոդուկտ չի առաջարկվի այն ֆիզիկական կամ իրավաբանական անձանց, որոնք կապված են ահաբեկչական կազմակերպությունների կամ նման գործողությունների հետ,',
    'Հաճախորդների պարբերական ուսումնասիրություն՝ նպատակ ունենալով բացահայտել ահաբեկչական ցուցակների, ՄԱԿ-ի պատժամիջոցների կամ այլ համապատասխան մարմինների ցուցակների հետ համընկնման դեպքերը,',
    'Ռիսկի վրա հիմնված մոտեցման կիրառում գործարքների դիտանցման և ահաբեկչության ֆինանսավորման հավանական դեպքերի բացահայտման նպատակով։',
  ];

  const sanctionsBodies = [
    'Միավորված ազգերի կազմակերպության Անվտանգության խորհրդի կողմից,',
    'ԱՄՆ-ի Գանձապետարանի Օտարերկրյա ակտիվների վերահսկման գրասենյակի (OFAC) կողմից,',
    'ԱՄՆ-ի Առևտրի դեպարտամենտի Արդյունաբերության և անվտանգության բյուրոյի կողմից,',
    'Եվրոպական հանձնաժողովի կողմից,',
    'Միացյալ Թագավորության Նորին Մեծության գանձապետարանի կողմից։',
  ];

  const sanctionsActions = [
    'Բոլոր հաճախորդների, գործարքների և գործարար հարաբերությունների ուսումնասիրություն՝ պատժամիջոցների վերոհիշյալ ցուցակների հետ համընկնումների, պատժամիջոցների ենթակա ֆիզիկական և իրավաբանական անձանց ու երկրների բացահայտման նպատակով,',
    'Պատժամիջոցներից խուսափելու դեպքերի հետ կապված գործարքների կամ ծառայությունների կանխարգելում, ինչպես նաև պատժամիջոցների ցուցակներում ընդգրկված ֆիզիկական կամ իրավաբանական անձանց գործարքների բացառում,',
    'Մեր համակարգերի պարբերական թարմացում՝ արտացոլելով պատժամիջոցների ցուցակների վերջին փոփոխությունները, ինչպես նաև իրական ժամանակում բոլոր գործարքների ուսումնասիրություն,',
    'Բարձր ռիսկային երկրների, պատժամիջոցներից խուսափելու հատկանիշներ ունեցող իրավաբանական և ֆիզիկական անձանց գործարքների հավելյալ պատշաճ ուսումնասիրություն։',
  ];

  const fraudItems = [
    'Իրական ժամանակում խարդախությունների դիտանցում. մեր համակարգերը շարունակաբար հետևում են գործարքների տվյալներին՝ բացահայտելու խարդախության նախանշանները։ Կասկածելի վարքագծի բացահայտման դեպքում՝ գործարքները առանձնացվում են կամ ժամանակավորապես կասեցվում՝ լրացուցիչ ուսումնասիրության համար,',
    'Հաճախորդների կրթում. մենք նախապես իրազեկում և կրթում ենք մեր հաճախորդներին խարդախությունների, օրինակ՝ ֆիշինգի ու նույնականացման տվյալների հափշտակման ընդհանուր գործելակերպի վերաբերյալ ուղեցույցներ տրամադրելով՝ ինչպես բացահայտել և հայտնել կասկածելի գործունեության մասին,',
    'Բազմագործոն հավաստագրում (MFA). մենք պահանջում ենք հաճախորդների ինքնության ստուգում կապի բազմաթիվ ուղիներով (օր.՝ էլ. փոստ, կարճ հաղորդագրություն, դեմքի կամ մատնահետքի կենսաչափական ճանաչում) նախքան հաճախորդներին թույլ կտրվի մուտք գործել իրենց հաշիվներ կամ նախքան նրանք կավարտեն գաղտնի գործարքները,',
    '3D Secure տեխնոլոգիա. մենք ինտեգրել ենք 3D Secure տեխնոլոգիան օնլայն վճարումների ժամանակ՝ ավելացնելով հավաստագրման լրացուցիչ փուլ։ Սրանով վճարման գործընթացում ապահովվում է հաճախորդների ինքնության ստուգումը՝ նվազեցնելով չարտոնված գործարքների հավանականությունը։',
  ];

  const trainingItems = [
    'Ֆինանսական հանցագործությունների վերջին միտումների, տիպաբանության և առաջացող ռիսկերի պարբերական թարմացումները,',
    'Փողերի լվացման, ահաբեկչության ֆինանսավորման դեմ պայքարին և ֆինանսական հանցագործությունների կանխարգելմանն առնչվող իրավական և նորմատիվային պահանջների խորացված ուսուցումը,',
    'Կասկածելի գործունեության կամ գործարքների բացահայտման և դրանց մասին զեկուցման համար աշխատակիցներին խրախուսումը։',
  ];

  const internalControlItems = [
    'Պարբերական ստուգումների և վերլուծությունների իրականացում ներքին կանոնակարգերին և նորմատիվային պահանջներին համապատասխանության ապահովման նպատակով,',
    'Ֆինանսական հանցագործությունների նկատմամբ զրոյական հանդուրժողականության քաղաքականության իրականացում՝ զեկուցման, վերլուծության և ռիսկերի մեղմացման հստակ ուղեցույցներին համապատասխան։',
  ];

  const regulatorsItems = [
    'Ֆինանսական հանցագործությունների հետ կապված ռիսկերի և կասկածելի գործունեության վերաբերյալ տեղեկությունների և գաղտնի տվյալների փոխանակում կանոնակարգող մարմինների և գերատեսչությունների հետ՝ օրենսդրության պահանջների համաձայն,',
    'Օրենսդրական պահանջներին համապատասխան՝ իրավապահ և կանոնակարգող մարմինների տեղեկությունների պահանջին արագ արձագանքում։',
  ];

  const globalStandardsItems = [
    'Ֆինանսական միջոցառումների աշխատանքային խմբի (FATF) առաջարկություններին և ուղեցույցներին,',
    'Փողերի լվացման և ահաբեկչության ֆինանսավորման դեմ պայքարի տեղական և միջազգային ֆինանսական կանոնակարգերին ու օրենքներին,',
    'Ոլորտի լավագույն գործելակերպերին, որոնք ընդունվել են այնպիսի կազմակերպությունների կողմից, ինչպիսին է Wolfsberg Group-ը։',
  ];

  const documentsList = [
    'Ֆինանսական հանցագործությունների կանխարգելման քաղաքականություն',
    'Wolfsberg հարցաթերթ',
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <Header />

      <main className="flex-grow min-w-0">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-7 sm:space-y-10 min-w-0">
          {/* Breadcrumbs */}
          <nav className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Link
              to="/"
              className="hover:text-[#6200ee] flex items-center no-underline text-gray-600"
            >
              <span>🏠</span>
            </Link>
            <ChevronRight size={14} className="text-gray-400 shrink-0" />
            <span className="text-gray-700 font-medium break-words">
              {t('Ֆինանսական հանցագործությունների կանխարգելում')}
            </span>
          </nav>

          {/* Վերնագիր և նկարի բլոկ */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-8 py-2 sm:py-4 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 md:w-1/2 w-full leading-tight break-words">
              {t('Ֆինանսական հանցագործությունների կանխարգելում')}
            </h1>

            <div className="rounded-2xl overflow-hidden shadow-md bg-purple-900 md:w-1/2 w-full shrink-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17387447069114/780x585.png"
                alt="Financial Crime Prevention"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

          {/* Ներածական հայտարարություն */}
          <section className="space-y-3 sm:space-y-4 min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('Ֆինանսական հանցագործությունների կանխարգելման մասին հայտարարություն')}
            </h2>
            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              <p>
                <strong>Evocabank</strong>
                {t(
                  '-ում մենք պարտավորվել ենք պայքարել ֆինանսական հանցագործությունների բոլոր ձևերի դեմ, ներառյալ՝ փողերի լվացման, ահաբեկչության ֆինանսավորման, խարդախության, կաշառակերության, կոռուպցիայի և պատժամիջոցներից խուսափելու դեպքերը։ Որպես պատասխանատու ֆինանսական կազմակերպություն՝ մենք ըմբռնումով ենք մոտենում ֆինանսական հանցագործությունների դեմ համընդհանուր պայքարում մեր դերին և ձեռնարկում ենք կանխարգելիչ միջոցներ՝ ֆինանսական համակարգի ամբողջականությունը պաշտպանելու և հաճախորդների վստահությունը Բանկի նկատմամբ ամրապնդելու համար։'
                )}
              </p>
              <p>
                {t(
                  'Մենք ընդունել ենք ֆինանսական հանցագործությունների կանխարգելման համապարփակ մոտեցում, որը ներառում է հետևյալ առանցքային տարրերը՝'
                )}
              </p>
            </div>
          </section>

          {/* Բաժին 1 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('1. Ճանաչիր քո հաճախորդին և Հաճախորդի պատշաճ ուսումնասիրություն')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Մենք խստորեն հետևում ենք «Ճանաչիր քո հաճախորդին» (KYC) և Հաճախորդի պատշաճ ուսումնասիրության (CDD) ընդունված գործելակերպին՝ նպատակ ունենալով լիովին տեղեկացված լինել մեր հաճախորդների ինքնության, բիզնես գործունեության և ռիսկի մակարդակների մասին։'
              )}
            </p>
            <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 pt-1">
              {t('Սա ենթադրում է հետևյալը՝')}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {kycItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 2 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('2. Փողերի լվացման դեմ պայքարի միջոցառումներ')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Մենք պարտավորվել ենք խստորեն հետևել փողերի լվացման դեմ գործող բոլոր օրենքներին և կանոնակարգերին։ Փողերի լվացման դեմ պայքարի մեր միջոցները ներառում են հետևյալը՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {amlItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 3 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('3. Ահաբեկչության ֆինանսավորման դեմ պայքար')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Մենք խստորեն հետևում ենք ահաբեկչության ֆինանսավորման դեմ պայքարի բոլոր կանոնակարգերին, այդ թվում՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {ctfItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 4 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('4. Պատժամիջոցներից խուսափում')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Evocabank-ը պարտավորվել է ապահովել լիարժեք համապատասխանություն պատժամիջոցների բոլոր կանոններին և կանոնակարգերին, այդ թվում նրանց, որոնք ուժի մեջ են դրվել՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {sanctionsBodies.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
            <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 pt-1.5 sm:pt-2">
              {t('Սա ներառում է՝')}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {sanctionsActions.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 5 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('5. Խարդախությունների կանխարգելում')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Մեր հաճախորդներին խարդախության դեպքերից պաշտպանելու նպատակով Բանկն իրականացնում է մի շարք կանխարգելիչ միջոցառումներ, այդ թվում՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {fraudItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 6 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('6. Ուսուցում և իրազեկում')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Մենք ապահովում ենք ֆինանսական հանցագործությունների կանխարգելման ոլորտում բոլոր աշխատակիցների շարունակական ուսուցումը, ներառելով՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {trainingItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 7 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('7. Ներքին հսկողության համակարգ և ռիսկերի կառավարում')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Ֆինանսական ռիսկերի նվազեցման նպատակով մենք ներդրել ենք ներքին հսկողության ուժգնացված համակարգ, որը ենթադրում է՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {internalControlItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 8 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('8. Կանոնակարգող մարմինների հետ համագործակցություն')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Մենք սերտորեն համագործակցում ենք ազգային կանոնակարգող, իրավապահ մարմինների հետ՝ նպատակ ունենալով զարգացող սպառնալիքներից առաջ լինել։ Մեր համագործակցությունը ներառում է՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {regulatorsItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 9 */}
          <section className="space-y-2.5 sm:space-y-3 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('9. Գլոբալ չափորոշիչների հետ համապատասխանություն')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Մենք պարտավորվել ենք ֆինանսական հանցագործությունների դեմ պայքարում համապատասխանել գլոբալ չափորոշիչներին։ Սա ենթադրում է, որ պետք է համապատասխանել հետևյալ կետերին՝'
              )}
            </p>
            <ul className="list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {globalStandardsItems.map((item, index) => (
                <li key={index}>{t(item)}</li>
              ))}
            </ul>
          </section>

          {/* Բաժին 10 */}
          <section className="space-y-3 sm:space-y-4 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('10. Հաճախորդների պատասխանատվություն')}
            </h3>
            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              <p>
                {t(
                  'Մենք խրախուսում ենք մեր հաճախորդներին զգոն լինել և հայտնել ցանկացած կասկածելի ակտիվության, չարտոնված գործարքների կամ հավանական խարդախության դեպքերի մասին։ Բոլոր նախազգուշացումները, որոնք ստացվել են մեր հաճախորդների կողմից, բարձր առաջնահերթություն ունեցող սպառնալիքներ են և փոխանցվում են խարդախությունների կանխարգելման մեր թիմին՝ հետագա վերլուծությունների իրականացման համար։'
                )}
              </p>
              <p>
                {t(
                  'Եթե Դուք նկատել եք Ձեր հաշվի հետ կատարված որևէ կասկածելի կամ խարդախ գործարք, խնդրում ենք կապ հաստատել մեզ հետ'
                )}{' '}
                <a
                  href="mailto:ifm@evoca.am"
                  className="text-[#6200ee] underline break-all"
                >
                  ifm@evoca.am
                </a>{' '}
                {t(
                  'էլ. հասցեով։ Մենք պատրաստ ենք օգնել Ձեզ և ապահովել Ձեր ֆինանսական գործարքների անվտանգությունը։'
                )}
              </p>
            </div>
          </section>

          {/* Կապ մեզ հետ */}
          <section className="space-y-2 pt-1 sm:pt-2 min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('Կապ մեզ հետ')}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Ֆինանսական հանցագործությունների կանխարգելման հետ կապված հարցերի համար՝ խնդրում ենք դիմել մեզ՝'
              )}{' '}
              <a
                href="mailto:ifm@evoca.am"
                className="text-[#6200ee] underline break-all"
              >
                ifm@evoca.am
              </a>{' '}
              {t('հասցեով։')}
            </p>
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed pt-1.5 sm:pt-2 break-words">
              <strong>Evocabank</strong>
              {t(
                '-ում մենք հավաստում ենք, որ ֆինանսական հանցագործությունների կանխարգելումը կարևոր է մեր հաճախորդների և ողջ ֆինանսական համակարգի վստահությունն ու հուսալիությունը պահպանելու համար։ Մենք մշտապես ձգտում ենք բարելավել մեր քաղաքականությունները, համակարգերն ու որակավորումները՝ համընթաց քայլելու արագ փոփոխվող ֆինանսական միջավայրի հետ։'
              )}
            </p>
          </section>

          {/* Փաստաթղթերի բաժին */}
          <div className="mt-8 sm:mt-12 space-y-3 sm:space-y-4 pt-5 sm:pt-6 border-t border-gray-200 min-w-0">
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'Ստորև կարող եք գտնել Evocabank-ի ֆինանսական հանցագործությունների կանխարգելման վերաբերյալ փաստաթղթերը՝'
              )}
            </p>

            <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2 min-w-0">
              {documentsList.map((docTitle, index) => (
                <a
                  key={index}
                  href="#download"
                  className="flex items-center justify-between gap-3 p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-200 transition group shadow-sm min-w-0"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="p-2 bg-purple-50 text-[#6200ee] rounded-lg group-hover:bg-[#6200ee] group-hover:text-white transition shrink-0">
                      <FileText size={18} className="sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-xs sm:text-sm md:text-base font-medium text-gray-800 break-words leading-snug">
                      {t(docTitle)}
                    </span>
                  </div>
                  <div className="text-gray-400 group-hover:text-[#6200ee] transition shrink-0 text-sm sm:text-base">
                    ⬇
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}