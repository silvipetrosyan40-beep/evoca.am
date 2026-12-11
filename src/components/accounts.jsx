import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, FileText, Download } from 'lucide-react';

export default function SavingsAccountPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const accordionItems = [
    {
      title: t('Անհրաժեշտ փաստաթղթեր'),
      content: (
        <ul className="list-disc list-inside space-y-2 text-gray-600 text-xs sm:text-sm">
          <li>
            {t(
              'Հաշվի բացման էլեկտրոնային հայտ/դիմում հեռակառավարման համակարգերի միջոցով:'
            )}
          </li>
          <li>{t('Մեր պահանջով այլ փաստաթղթեր:')}</li>
        </ul>
      ),
    },
    {
      title: t('Երաշխավորված ավանդների սահմանաչափերը'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <p>
            {t(
              'Համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի՝ բանկում բացված հաշվարկային, ընթացիկ, ժամկետային, խնայողական կամ այլ հաշվի վրա գտնվող դրամական միջոցները համարվում են բանկային ավանդ: ՀՀ օրենքով երաշխավորված ավանդները հատուցում է '
            )}
            <a
              href="#fund"
              className="text-purple-700 underline font-semibold"
            >
              {t('Ավանդների հատուցումը երաշխավորող հիմնադրամը')}
            </a>
            {t(': Եթե դուք անվճարունակ բանկում ունեք՝')}
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              {t(
                'Միայն դրամային ավանդ, ապա երաշխավորված ավանդի չափը 16 միլիոն դրամ է:'
              )}
            </li>
            <li>
              {t(
                'Միայն արտարժութային ավանդ, ապա երաշխավորված ավանդի չափը 7 միլիոն դրամ է:'
              )}
            </li>
            <li>
              {t(
                'Դրամային ու արտարժութային ավանդներ, և դրամային ավանդը 7 միլիոն դրամից ավելի է, ապա երաշխավորվում է միայն դրամային ավանդը՝ մինչև 16 միլիոն դրամով:'
              )}
            </li>
            <li>
              {t(
                'Դրամային ու արտարժութային բանկային ավանդներ, և ձեր դրամային ավանդի գումարը պակաս է 7 միլիոն դրամից, ապա երաշխավորվում է դրամային ավանդն ամբողջությամբ և արտարժութային ավանդը՝ 7 միլիոն դրամի և հատուցված դրամային բանկային ավանդի տարբերության չափով:'
              )}
            </li>
          </ul>
          <p className="pt-1">
            <strong className="text-gray-800">{t('Ծանոթություն.')}</strong>{' '}
            {t(
              'Նույն բանկում ունեցած ձեր բոլոր դրամային ավանդները համարվում են մեկ ավանդ, և բոլոր արտարժութային ավանդները՝ մեկ ավանդ: Եթե ունեք ավանդներ ՀՀ տարածքում գործող մի քանի բանկերում, ապա դրանք երաշխավորվում են յուրաքանչյուր բանկում՝ առավելագույն սահմանաչափով:'
            )}
          </p>
        </div>
      ),
    },
    {
      title: t('Խնայողական հաշիվների սպասարկում'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Ձեր հաշիվների սպասարկումը կարգավորվում է ՀՀ օրենսդրությամբ, ՀՀ Կենտրոնական բանկի նորմատիվ ակտերով, մեր և ձեր միջև կնքված խնայողական հաշվի սպասարկման պայմանագրով: Հաշիվների սպասարկումն իրականացնում են մեր գլխավոր մասնաճյուղը և մասնաճյուղերը (հաճախորդների սպասարկման համապատասխան ստորաբաժանումների միջոցով): Հաշիվները սպասարկում ենք մեր սահմանած գործառնական օրվա ընթացքում՝ ժամը 9:30-17:00-ը, առանց ընդմիջման: Ձեր հաշիվներով իրականացվող գործառնությունների դիմաց գանձում ենք համապատասխան միջնորդավճարներ՝ մեր '
              )}
              <a
                href="#tariffs"
                className="text-purple-700 underline font-semibold"
              >
                {t('Սակագների')}
              </a>
              {t(
                ' համաձայն: Հաշիվների վարման սպասարկումն անվճար է: Հաշվի չվաճող մնացորդի պահանջ սահմանված չէ:'
              )}
            </li>
            <li>
              {t('Ձեր խնայողական հաշիվներով կարող եք կատարել հետևյալ գործառնությունները՝')}
              <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1 mt-1.5">
                <li>
                  {t(
                    'Հաշվի անկանխիկ համալրում՝ փոխանցում միայն Էվոկաբանկ ՓԲԸ-ում գործող ձեր այլ բանկային հաշիվներից,'
                  )}
                </li>
                <li>
                  {t(
                    'Հաշվից անկանխիկ ելքագրում՝ փոխանցում միայն դեպի Էվոկաբանկ ՓԲԸ-ում գործող ձեր այլ բանկային հաշիվներ,'
                  )}
                </li>
                <li>
                  {t(
                    'Բանկային ձեր բոլոր հաշիվներով կատարել արտարժույթի փոխարկում (գործարքի կատարման դրությամբ մեր սահմանած՝ արտարժույթների առն ու վաճառքի փոխարժեքներով):'
                  )}
                </li>
              </ul>
            </li>
            <li>
              {t('Կարող եք նաև հեռակառավարել ձեր հաշիվները ')}
              <a
                href="#online"
                className="text-purple-700 underline font-semibold"
              >
                {t('բանկային հաշիվների հեռակառավարման (online) մեր համակարգերի միջոցով')}
              </a>
              {t(':')}
            </li>
            <li>
              {t(
                'Հաշիվների բոլոր գործառնությունները արտացոլվում են քաղվածքներում: Մեր և ձեր միջև ձեռք բերված համաձայնության հիման վրա քաղվածքները կարող են տրամադրվել առձեռն, փոստային կամ էլեկտրոնային կապի միջոցներով: Քաղվածքների կրկնօրինակների և/կամ հաշիվների վերաբերյալ այլ տեղեկությունների (տեղեկանքների) տրամադրման դիմաց գանձում ենք միջնորդավճարներ՝ մեր սակագների համաձայն:'
              )}
            </li>
            <li>
              {t(
                'Ձեր հաշվին դրամական միջոցների մուտքագրումը/ելքագրումը կատարվում է ձեր կողմից մեզ ներկայացված վճարման հանձնարարագրերի հիմքերով:'
              )}
            </li>
            <li>
              {t('Հաշիվների սպասարկմանն առնչվող այլ պայմաններին կարող եք ծանոթանալ հետևյալ հղումներով՝')}
              <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1.5 mt-1.5">
                <li>
                  {t(
                    'Հաճախորդների խնայողական հաշիվների մնացորդների դիմաց հաշվարկվող տոկոսադրույքներին՝ Սակագներ բաժնի '
                  )}
                  <a
                    href="#savings-acc"
                    className="text-purple-700 underline font-semibold"
                  >
                    {t('Խնայողական հաշիվներ')}
                  </a>
                  {t(' ենթաբաժնում: ')}
                  <strong className="text-gray-800">{t('Նշում.')}</strong>{' '}
                  {t(
                    'Մենք իրավունք ունենք փոխելու խնայողական հաշվին եղած դրամական միջոցների համար վճարվող տոկոսների չափը, եթե հաշվի սպասարկման պայմանագրով այլ բան նախատեսված չէ:'
                  )}
                </li>
                <li>
                  {t(
                    'Հաճախորդի պահանջով կատարված գործարքների վերաբերյալ հարցման սակագներին՝ Սակագներ բաժնի '
                  )}
                  <a
                    href="#transfers"
                    className="text-purple-700 underline font-semibold"
                  >
                    {t('Բանկային փոխանցումներ')}
                  </a>
                  {t(' ենթաբաժնում:')}
                </li>
              </ul>
            </li>
            <li>
              {t(
                'Բանկի կողմից Վճարման հանձնարարականի դրոշմակնիքումը հաստատում է այն փաստը, որ վճարման հանձնարարականն ընդունվել է Բանկի կողմից ի կատարումն: Այն դեպքերում, երբ ընդունված վճարման հանձնարարականի կատարման ժամանակ ի հայտ են գալիս ցանկացած տեսակի անհամապատասխանություններ, այդ թվում՝ Հաճախորդի հաշվի անբավարար մնացորդ, ապա Բանկն իրավունք ունի չկատարել վճարման հանձնարարականը և այն համարել չեղյալացված: Սույն գործողության արդյունքում Հաճախորդին պատճառված վնասի համար Բանկը պատասխանատվություն չի կրում:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Խնայողական հաշվի պայմանագրի լուծման պայմաններ'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Դուք ցանկացած ժամանակ կարող եք պահանջել լուծել խնայողական հաշվի սպասարկման պայմանագիրը և ձեր հայեցողությամբ տնօրինել հաշվին առկա դրամական մնացորդը (անկանխիկ ելքագրել միայն դեպի Էվոկաբանկ ՓԲԸ-ում գործող ձեր այլ բանկային հաշիվներ): Այս դեպքերում հաշվին եղած դրամական միջոցների մնացորդը ձեր ցուցումով փոխանցում ենք Էվոկաբանկ ՓԲԸ-ում գործող ձեր այլ հաշվի՝ ձեր համապատասխան գրավոր դիմումը ստանալուց ոչ ուշ, քան 7 (յոթ) օրվա ընթացքում:'
              )}
            </li>
            <li>
              {t(
                'Կարող ենք անվիճելի կարգով դադարեցնել խնայողական հաշվի սպասարկման պայմանագիրը, եթե լինելով ֆիզիկական անձ հաճախորդ՝ վեց ամսվա ընթացքում ձեր խնայողական հաշվով գործառնություններ չեք կատարել, իսկ մնացորդը զրոյական է:'
              )}
            </li>
            <li>
              {t(
                'Խնայողական հաշվի պայմանագրի լուծումը հիմք է ձեր հաշիվը փակելու համար:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Հաշիվ բացելու ընթացակարգ'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>{t('Հաշիվը կարող եք բացել դրամով, դոլարով և եվրոյով:')}</li>
            <li>
              {t(
                'Խնայողական հաշիվները կարող եք բացել բացառապես հեռակառավարման համակարգերի միջոցով:'
              )}
            </li>
            <li>
              {t(
                'Հեռակառավարման համակարգերով հաշիվները բացում ենք մեր կայքի կամ բջջային հավելվածի միջոցով ներկայացված էլեկտրոնային հայտ/դիմում-ի հիման վրա, որի համար կիրառվում են Համալիր բանկային ծառայությունների մատուցման պայմաններով սահմանված ձեր հավաստագրման և նույնականացման միջոցները:'
              )}
            </li>
            <li>
              {t(
                'Նախքան հաշվի բացումը հեռակառավարման համակարգը ձեզ տեղեկացնում է հաշվի բացման ու սպասարկման պայմանների, սակագների, պահանջվող փաստաթղթերի և այլ մանրամասների մասին:'
              )}
            </li>
            <li>
              {t(
                '«Փողերի լվացման և ահաբեկչության ֆինանսավորման դեմ պայքարի մասին» ՀՀ օրենքի պահանջներից ելնելով՝ կարող ենք պահանջել լրացուցիչ փաստաթղթեր կամ ներկայացված փաստաթղթերը լրացուցիչ ուսումնասիրել:'
              )}
            </li>
            <li>
              {t(
                'Ներկայացված փաստաթղթերի իսկությունն ու վավերականությունը ստուգելուց հետո ձեզ հետ կնքում ենք «Խնայողական հաշվի բացման հայտ-պայմանագիրը» և հաշիվ բացում 1 (մեկ) աշխատանքային օրվա ընթացքում: Կնքված պայմանագրի օրինակի հետ ձեզ ենք հանձնում նաև Ավանդների հատուցման երաշխավորման պայմանների և կարգի մասին ծանուցում:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Հաշիվների սպասարկմանն առնչվող այլ դրույթներ'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Հաշվետիրոջ ձեր իրավունքները կարող են սահմանափակվել դատարանի վճռով, դատական ակտերի հարկադիր կատարումն ապահովող մարմինների կամ հարկային մարմինների կողմից ներկայացված հայտի հիման վրա: Առանց ձեր կարգադրության՝ հաշվից դրամական միջոցները կարող են բռնագանձվել դատարանի վճռով հարկադիր կատարումն ապահովող մարմինների և հարկային մարմինների ներկայացրած հայտի հիման վրա: Այս դեպքերում մենք պարտավորություն չենք կրում ձեր հանդեպ, ձեր հաշիվների և դրամական միջոցների նկատմամբ ՀՀ օրենսդրական կարգով կիրառվող իրավական սանկցիաների մասին տեղեկացնելու համար: Նման տեղեկատվություն կարող ենք տրամադրել միայն համապատասխան սանկցիաները կիրառելուց հետո՝ հեռախոսի կամ այլ կապի միջոցներով (էլեկտրոնային/փոստային):'
              )}
            </li>
            <li>
              {t(
                'Երաշխավորում ենք հաշվի, հաշվով գործառնությունների և ձեր մասին տեղեկությունների գաղտնիությունը: Նման տեղեկություններ տրամադրում ենք միայն ձեզ կամ ձեր լիազոր ներկայացուցչին: Պետական մարմիններին և դրանց պաշտոնատար անձանց բանկային գաղտնիք կազմող տեղեկությունները տրամադրում ենք՝ միայն Բանկային գաղտնիքի մասին ՀՀ օրենքի համաձայն:'
              )}
            </li>
            <li>
              {t(
                'Մեր և ձեր միջև ծագած ցանկացած վեճ և տարաձայնություն նախ և առաջ լուծվում է փոխադարձ բանակցությունների միջոցով, իսկ համաձայնության չգալու դեպքում՝ դատական կարգով և ֆինանսական համակարգի հաշտարարի միջոցով:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('ՈՒՇԱԴՐՈՒԹՅՈՒՆ'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t('Խնայողական հաշիվների սպասարկման պայմաններին կարող եք ծանոթանալ ')}
              <a
                href="#savings"
                className="text-purple-700 underline font-semibold"
              >
                {t('Խնայողական հաշիվներ')}
              </a>
              {t(' ենթաբաժնում:')}
            </li>
            <li>
              {t(
                'Ձեր հաշվում առկա միջոցների նկատմամբ տոկոսագումարները հաշվարկվում են ԱՆՎԱՆԱԿԱՆ ՏՈԿՈՍԱԴՐՈՒՅՔԻ հիման վրա: Իսկ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆԸ ցույց է տալիս, թե որքան եկամուտ կստանաք Դուք, եթե Ձեր ավանդի դիմաց ստացված տոկոսագումարները վերաներդնեիք ավանդի տեսքով: ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅԱՆ հաշվարկման կարգին կարող եք ծանոթանալ ստորև.'
              )}
            </li>
          </ul>

          {/* Բանաձևի բլոկ */}
          <div className="my-3 sm:my-4 p-3 sm:p-4 bg-white rounded-xl border border-gray-200 flex items-center justify-center overflow-x-auto">
            <div className="text-center font-mono text-xs sm:text-sm text-gray-800 whitespace-nowrap">
              <div className="flex items-center justify-center space-x-2">
                <span>A =</span>
                <div className="flex flex-col items-center">
                  <span className="border-b border-gray-600 pb-1 px-1">
                    N <span className="mx-1">∑</span> ( K<sub>n</sub> / (1 +
                    APY)<sup>D<sub>n</sub> / 365</sup> )
                  </span>
                  <span className="pt-1 text-[11px] sm:text-xs">n = 1</span>
                </div>
              </div>
            </div>
          </div>

          <p className="font-semibold text-gray-800 pt-1">{t('Որտեղ՝')}</p>

          <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm">
            <li>
              <strong>A</strong> - {t('ավանդի սկզբնական գումարն է:')}
            </li>
            <li>
              <strong>n</strong> -{' '}
              {t('ավանդի դիմաց դրամական հոսքերի հերթական համարն է:')}
            </li>
            <li>
              <strong>N</strong> -{' '}
              {t(
                'ավանդի դիմաց դրամական հոսքերի վերջին համարն է (ներառյալ նաև ավանդի ներդրման պահին դրամական հոսքը), որից հետո ավանդային պայմանագրի ժամկետը համարվում է ավարտված:'
              )}
            </li>
            <li>
              <strong>
                K<sub>n</sub>
              </strong>{' '}
              -{' '}
              {t(
                'ավանդի ներդրման պահին և/կամ ավանդի գործողության ընթացքում ներդրված ավանդի և/կամ կապիտալացված տոկոսագումարների առկայության դեպքում պարտադիր վճարների հոսքեր:'
              )}
            </li>
            <li>
              <strong>
                D<sub>n</sub>
              </strong>{' '}
              -{' '}
              {t(
                'այն թիվն է, որը ցույց է տալիս, թե քանի օր է անցել ավանդի ներդրման օրից մինչև ավանդի դիմաց կատարվող հերթական՝ n-րդ դրամական հոսքը ներառյալ: Այն դեպքում, երբ ավանդի ներդրման պահին է դրամական հոսքը, D1= 0:'
              )}
            </li>
          </ul>

          <ul className="list-disc list-inside space-y-2.5 pt-2">
            <li>
              {t(
                'Համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի՝ բանկում բացված հաշվարկային, ընթացիկ, ժամկետային, խնայողական կամ այլ հաշվի վրա գտնվող դրամական միջոցները համարվում են բանկային ավանդ: ՀՀ օրենքով երաշխավորված ավանդները հատուցում է '
              )}
              <a
                href="#fund"
                className="text-purple-700 underline font-semibold"
              >
                {t('Ավանդների հատուցումը երաշխավորող հիմնադրամը')}
              </a>
              {t(':')}
            </li>
            <li>
              {t(
                'Բանկն իրավունք ունի միակողմանի փոխելու սույն պայմաններով սահմանված տարեկան անվանական տոկոսադրույքները՝ փոփոխությունն ուժի մեջ մտնելուց առնվազն 15 օր առաջ հաճախորդի հետ համաձայնեցված հաղորդակցման եղանակով տեղեկացնելով հաճախորդին: Տոկոսադրույքի փոփոխության հետևանքով մինչ այդ վճարված կամ կուտակված տոկոսագումարները չեն վերահաշվարկվում:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Հեդերի միացումը */}
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
              <div className="flex space-x-5 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/accounts')}
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
                >
                  {t('Evoca խնայողական հաշիվ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/account-opening-service')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Հաշիվների բացում և սպասարկում')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation('/hy/unallocated-metal-accounts')
                  }
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Առարկայազուրկ մետաղական Հաշիվներ')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation(
                      '/hy/remote-service-for-non-resident-clients'
                    )
                  }
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում')}
                </button>
              </div>
             
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
          {/* Ընթացիկ էջի հստակ ցուցիչ */}
          
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-6">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/loans')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Անհատ')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/loans')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Հաշիվներ')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Evoca խնայողական հաշիվ')}
            </span>
          </div>

          {/* ՔԱՐՏԵՐԻ ԸՆԴՀԱՆՈՒՐ ԲԼՈԿ՝ ՏԱՐԱԾՈՒԹՅԱՄԲ (space-y-6) */}
          <div className="space-y-5 sm:space-y-6 min-w-0">
           {/* 1. ՀԵՐՈ ԲԼՈԿ */}
<div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
  <div className="w-full flex-1 text-center lg:text-left min-w-0">
   
    <h1 className="w-full text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-4 leading-tight break-normal">
      {t('Evoca խնայողական հաշիվ')}
    </h1>

    <p className="w-full text-gray-600 text-sm sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 break-normal">
      {t(
        'Ստացիր եկամուտ՝ պարզապես գումարդ պահելով խնայողական հաշվիդ վրա:'
      )}
    </p>
  </div>

  <div className="w-full lg:w-[460px] h-48 sm:h-72 lg:h-80 rounded-xl sm:rounded-2xl overflow-hidden shrink-0 flex items-center justify-center bg-gray-50">
    <img
      src="https://www.evoca.am/images-cache/menu/1/17906902726456/780x585.png"
      alt={t('Evoca խնայողական հաշիվ')}
      className="w-full h-full object-contain"
    />
  </div>
</div>
            {/* 2. ՀԻՄՆԱԿԱՆ ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ ԵՎ ԱՌԱՎԵԼՈՒԹՅՈՒՆՆԵՐ */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 space-y-6 sm:space-y-8 text-gray-800 min-w-0">
              <div className="space-y-4">
                <p className="text-sm sm:text-lg leading-relaxed break-words">
                  {t('Գումարդ ավելանա՞ն, թե՞ միշտ հասանելի մնա: Այլևս պետք չէ ընտրել։ ')}{' '}
                  <strong className="text-purple-800">
                    {t('Evoca խնայողական հաշվի')}
                  </strong>{' '}
                  {t(
                    ' միջոցով կարող ես միաժամանակ և՛ խնայել, և՛ ավելացնել գումարդ, և անհրաժեշտ պահին ունենալ դրա հասանելիությունը:'
                  )}
                </p>
                <p className="text-sm sm:text-lg leading-relaxed break-words">
                  {t('Պահիր գումարդ Evoca խնայողական հաշվին և ստացիր մինչև ')}{' '}
                  <strong className="text-purple-800">
                    {t('5.09% տարեկան տոկոսային եկամտաբերություն')}
                  </strong>
                  {t(
                    ': Իսկ երբ գումարդ անհրաժեշտ լինի, պարզապես փոխանցիր այն Evocabank-ում գործող քո մեկ այլ հաշվին:'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-4 border-t border-gray-100">
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-800 mb-1.5 sm:mb-2">
                    {t('Գումարի աճ')}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {t(
                      'Հաշվի դրական մնացորդի նկատմամբ տոկոսները հաշվարկվում են ամեն օր:'
                    )}
                  </p>
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-800 mb-1.5 sm:mb-2">
                    {t('Միշտ հասանելիություն')}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {t(
                      'Այս պահին հարկավո՞ր է գումարը: Փոխանցիր այն Evocabank-ում գործող քո այլ հաշվին և օգտագործիր:'
                    )}
                  </p>
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-800 mb-1.5 sm:mb-2">
                    {t('Ոչ մի սահմանափակում')}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {t(
                      'Այսօր՝ մի փոքր քիչ, հաջորդ ամիս՝ ավելի շատ: Չկա պարտադիր ժամկետ կամ համալրման նվազագույն գումար:'
                    )}
                  </p>
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-800 mb-1.5 sm:mb-2">
                    {t('Նախընտրելի արժույթ')}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {t(
                      'Բացիր խնայողական հաշիվ ՀՀ դրամով, ԱՄՆ դոլարով կամ եվրոյով:'
                    )}
                  </p>
                </div>
              </div>

              <div className="pt-5 sm:pt-6 border-t border-gray-100">
                <h3 className="text-xl sm:text-2xl font-bold text-purple-900 mb-3 sm:mb-4">
                  {t('Ինչո՞ւ սկսել գումար կուտակել հենց այսօր:')}
                </h3>
                <p className="text-gray-700 font-medium mb-3 text-sm sm:text-base">
                  {t('Քանի որ՝')}
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 text-xs sm:text-base">
                  <li>{t('Հաշվի բացումն ու սպասարկումն անվճար են,')}</li>
                  <li>{t('Բացման և համալրման նվազագույն գումար չկա,')}</li>
                  <li>{t('Գործարքի նվազագույն չափ չկա,')}</li>
                  <li>{t('Խնայելու պարտադիր ժամկետ չկա,')}</li>
                  <li>
                    {t(
                      'Հաշիվը կարող ես համալրել կամայական պահի՝ Evocabank-ում գործող քո այլ հաշվից:'
                    )}
                  </li>
                </ul>
              </div>

              <div className="pt-5 sm:pt-6 border-t border-gray-100">
                <h3 className="text-xl sm:text-2xl font-bold text-purple-900 mb-3 sm:mb-4">
                  {t('Ստացիր մինչև 5.09% տարեկան տոկոսային եկամտաբերություն')}
                </h3>
                <ul className="list-disc list-inside space-y-2.5 text-gray-600 text-xs sm:text-base">
                  <li>
                    {t(
                      'Եկամտաբերությունը կախված է հաշվիդ մնացորդից և ընտրված արժույթից:'
                    )}
                  </li>
                  <li>
                    {t(
                      'Եթե օրվա վերջում հաշվիդ մնացորդը համապատասխանում է տվյալ արժույթի համար սահմանված նվազագույն շեմին, այդ օրվա համար հաշվարկվում է տոկոսագումար: Նվազագույն շեմերին և այլ պայմաններին կարող եք ծանոթանալ '
                    )}
                    <a
                      href="#terms"
                      className="text-purple-700 underline font-semibold"
                    >
                      {t('այստեղ')}
                    </a>
                    {t(':')}
                  </li>
                  <li>
                    {t(
                      'Տոկոսները հաշվարկվում են ամեն օր, իսկ կուտակված տոկոսագումարը փոխանցվում է հաշվիդ՝ յուրաքանչյուր եռամսյակի ավարտից հետո՝ հաջորդ ամսվա 1-ին օրը:'
                    )}
                  </li>
                </ul>
              </div>

              <div className="text-[11px] sm:text-xs text-gray-500 pt-4 border-t border-gray-100 leading-relaxed break-words">
                {t(
                  'Մեր և Ձեր պայմանագրային փոխհարաբերությունները կարգավորվում են ՀԱՄԱԼԻՐ ԲԱՆԿԱՅԻՆ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐԻ ՄԱՏՈՒՑՄԱՆ ՊԱՅՄԱՆՆԵՐՈՎ, որը հրապարակային առաջարկ (օֆերտա) է և Ձեր կողմից համարվում է ընդունված այն պահից, երբ առձեռն կամ հեռակառավարման համակարգերի միջոցով մեզ եք ներկայացնում պատշաճ լրացված և վավերացված բանկային ծառայություններից օգտվելու հայտ/դիմում: Համալիր բանկային ծառայությունների մատուցման պայմաններին կարող եք ծանոթանալ '
                )}
                <a
                  href="#conditions"
                  className="text-purple-700 underline font-semibold"
                >
                  {t('այստեղ')}
                </a>
                {t(':')}
              </div>
            </div>

            {/* 3. ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (ԱԿՈՐԴԵՈՆՆԵՐ) */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 min-w-0">
              <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {accordionItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-xl sm:rounded-2xl border border-purple-100 shadow-sm overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(idx)}
                      className="w-full px-4 sm:px-6 py-3.5 sm:py-4 text-left font-semibold text-sm sm:text-base text-gray-800 flex items-center justify-between gap-3 bg-transparent cursor-pointer hover:bg-purple-50/50 transition-colors"
                    >
                      <span className="min-w-0 break-words">{item.title}</span>
                      <span className="text-purple-700 shrink-0">
                        {openAccordion === idx ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </span>
                    </button>
                    {openAccordion === idx && (
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100 pt-3 sm:pt-4 break-words">
                        {item.content}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 4. ՓԱՍՏԱԹՂԹԵՐ */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                {t('Փաստաթղթեր')}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-sm border border-gray-100 flex items-center justify-between gap-3 sm:gap-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0">
                      <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="font-semibold text-gray-800 text-xs sm:text-base break-words">
                      {t(
                        'Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'
                      )}
                    </span>
                  </div>
                  <a
                    href="#download"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 hover:bg-purple-100 flex items-center justify-center text-purple-700 transition-colors shrink-0"
                  >
                    <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </div>

                <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-sm border border-gray-100 flex items-center justify-between gap-3 sm:gap-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0">
                      <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="font-semibold text-gray-800 text-xs sm:text-base break-words">
                      {t(
                        'Խնայողական հաշվի պայմաններ և սակագներ տեղեկատվական ամփոփագիր 01.10.2026թ.'
                      )}
                    </span>
                  </div>
                  <a
                    href="#download"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 hover:bg-purple-100 flex items-center justify-center text-purple-700 transition-colors shrink-0"
                  >
                    <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}