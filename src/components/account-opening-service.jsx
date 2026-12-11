import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, FileText, Download } from 'lucide-react';

export default function AccountOpeningPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState(null);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const accordionSections = [
    {
      title: t('Անհրաժեշտ փաստաթղթեր'),
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <li>{t('Հաշվի բացման դիմում՝ մեր ձևանմուշի համաձայն:')}</li>
          <li>
            {t(
              'Անձնագիր և սոցիալական քարտ կամ այն չունենալու մասին տեղեկանք, կամ միայն նույնականացման քարտ:'
            )}
          </li>
          <li>{t('Մեր պահանջով այլ փաստաթղթեր:')}</li>
        </ul>
      ),
    },
    {
      title: t('Հաշիվ բացելու ընթացակարգ'),
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <li>
            {t(
              'Ընթացիկ հաշիվ կարող եք բացել դրամով, դոլարով, եվրով, ռուբլով, կանադական դոլարով, ֆրանկով և ֆունտ ստեռլինգով (այլ արժույթներով ընթացիկ հաշիվներ կարող եք բացել միայն մեզ հետ համաձայնեցված կարգով):'
            )}
          </li>
          <li>
            {t(
              'Նախքան հաշվի բացումը մեր աշխատակիցները ձեզ տեղեկացնում են հաշիվների բացման ու սպասարկման պայմանների, սակագների, պահանջվող փաստաթղթերի և այլ մանրամասների մասին:'
            )}
          </li>
          <li>
            {t(
              'Եթե հաշվի բացման և վարման պայմաններն ընունելի են, ապա լրացնում եք դիմում և ներկայացնում պահանջվող փաստաթղթերը:'
            )}
          </li>
          <li>
            {t(
              '«Փողերի լվացման և ահաբեկչության ֆինանսավորման դեմ պայքարի մասին» ՀՀ օրենքի պահանջներից ելնելով՝ կարող ենք պահանջել լրացուցիչ փաստաթղթեր կամ ներկայացված փաստաթղթերը լրացուցիչ ուսումնասիրել:'
            )}
          </li>
          <li>
            {t(
              'Ներկայացված փաստաթղթերի իսկությունն ու վավերականությունը ստուգելուց հետո ձեզ հետ կնքում ենք «Բանկային հաշվի սպասարկման պայմանագիրը» և հաշիվ բացում 1 (մեկ) աշխատանքային օրվա ընթացքում: Կնքված պայմանագրի օրինակի հետ ձեզ են հանձնում նաև Ավանդների հատուցման երաշխավորման պայմանների և կարգի մասին ծանուցում:'
            )}
          </li>
          <li>
            {t(
              'Հաշիվները կարող եք բացել ինչպես մեր գործունեության վայրում, այնպես էլ հեռակառավարման համակարգերի միջոցով:'
            )}
          </li>
          <li>
            {t(
              'Հեռակառավարման համակարգերով հաշիվները բացում ենք մեր կայքի կամ բջջային հավելվածի միջոցով ներկայացված էլեկտրոնային հայտ/դիմում-ի հիման վրա, որի համար կիրառվում են Համալիր բանկային ծառայությունների մատուցման պայմաններով սահմանված ձեր հավաստագրման և նույնականացման միջոցները:'
            )}
          </li>
          <li>
            {t(
              'Հաշիվ բացելուց հետո կարող եք իրականացնել ՀՀ օրենսդրությամբ չարգելված ցանկացած գործառնություն:'
            )}
          </li>
        </ul>
      ),
    },
    {
      title: t('Բանկային հաշիվների սպասարկում'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Ձեր բանկային հաշիվների սպասարկումը կարգավորվում է ՀՀ օրենսդրությամբ, ՀՀ Կենտրոնական բանկի նորմատիվ ակտերով, մեր և ձեր միջև կնքված բանկային հաշվի սպասարկման պայմանագրով: Բանկային հաշիվների սպասարկումն իրականացնում են մեր գլխամասային գրասենյակը և մասնաճյուղերը (հաճախորդների սպասարկման համապատասխան ստորաբաժանումների միջոցով): Հաշիվները սպասարկում ենք մեր սահմանած գործառնական օրվա ընթացքում՝ ժամը 9:30-17:00-ը, առանց ընդմիջման: Ձեր հաշիվներով իրականացվող գործառնությունների դիմաց գանձում ենք համապատասխան միջնորդավճարներ՝ մեր '
              )}
              <a
                href="#tariffs"
                className="text-purple-700 underline font-medium"
              >
                {t('Սակագների')}
              </a>
              {t(
                ' համաձայն: Բանկային հաշիվների վարման սպասարկումն անվճար է: Հաշվի չնվազող մնացորդի պահանջ սահմանված չէ:'
              )}
            </li>
            <li>
              {t(
                'Ձեր բանկային հաշիվներով կարող եք կատարել ՀՀ օրենսդրական ակտով չարգելված ցանկացած գործառնություն (կանխիկ կամ անկանխիկ)՝ մեզ ներկայացնելով ՀՀ իրավական նորմերին համապատասխանող փաստաթղթային հանձնարարական: Բանկային հաշվով կարող եք կատարել հետևյալ գործառնությունները՝'
              )}
              <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1.5 mt-1.5">
                <li>{t('բացված հաշվին մուտքագրել դրամական միջոցներ,')}</li>
                <li>{t('կատարել հաշվից փոխանցումներ,')}</li>
                <li>{t('հաշվից գումարներ ստանալ,')}</li>
                <li>
                  {t(
                    'ընթացիկ հաշվի մնացորդը փոխարկել արտարժույթի (գործարքի կատարման դրությամբ մեր սահմանած՝ արտարժույթների առք ու վաճառքի փոխարժեքներով),'
                  )}
                </li>
                <li>{t('ընթացիկ հաշվից մարել վարկը:')}</li>
              </ul>
            </li>
            <li>
              {t('Կարող եք նաև հեռակառավարել ձեր հաշիվները՝ ')}
              <a
                href="#remote"
                className="text-purple-700 underline font-medium"
              >
                {t('բանկային հաշիվների հեռակառավարման (online) մեր համակարգերի միջոցով')}
              </a>
              {t(':')}
            </li>
            <li>
              {t(
                'Բանկային հաշիվների բոլոր գործառնությունները (դրամական միջոցների շարժ, գանձված միջնորդավճարներ, ստացված եկամուտներ) արտացոլվում են քաղվածքներում: Մեր և ձեր միջև ձեռք բերված համաձայնության հիման վրա քաղվածքները կարող են տրամադրվել առձեռն, փոստային կամ էլեկտրոնային կապի միջոցներով: Քաղվածքների կրկնօրինակների և/կամ հաշիվների վերաբերյալ այլ տեղեկությունների (տեղեկանքների) տրամադրման դիմաց գանձում ենք միջնորդավճարներ՝ մեր սակագների համաձայն:'
              )}
            </li>
            <li>
              {t('Ձեր հաշվին դրամական միջոցների մուտքագրման/ելքագրման ժամկետները՝')}
              <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1.5 mt-1.5">
                <li>
                  {t(
                    'Ձեր օգտին ստացված դրամական միջոցները մուտքագրվում են ոչ ուշ, քան մուտքագրումը հաստատող փաստաթղթերի ստացման հաջորդ բանկային օրը: Հաշվի կանխիկ համալրման դեպքում դրամական միջոցները մուտքագրվում են նույն բանկային օրը:'
                  )}
                </li>
                <li>
                  {t(
                    'Ձեր հաշվից դրամական միջոցների ելքագրումը (փոխանցումների իրականացումը) կատարվում է ձեր կողմից մեզ ներկայացված վճարման հանձնարարականների հիմքերով, ընդ որում՝ մինչև ժամը 15:30-ը ներկայացված վճարման հանձնարարականները կատարում ենք նույն բանկային օրը:'
                  )}
                </li>
              </ul>
            </li>
            <li>
              {t('Բանկային հաշիվների սպասարկմանն առնչվող այլ պայմաններին կարող եք ծանոթանալ հետևյալ հղումներով՝')}
              <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1.5 mt-1.5">
                <li>
                  {t(
                    'Ձեր հաշիվներով իրականացվող փոխանցումների և կանխիկ գործառնությունների պայմաններին՝ Բանկային ծառայություններ բաժնի '
                  )}
                  <a
                    href="#transfers"
                    className="text-purple-700 underline font-medium"
                  >
                    {t('Դրամական փոխանցումներ')}
                  </a>
                  {t(' ենթաբաժնում և Սակագներ բաժնի ')}
                  <a
                    href="#cash"
                    className="text-purple-700 underline font-medium"
                  >
                    {t('Դրամարկղային գործառնություններ')}
                  </a>
                  {t(' ենթաբաժնում:')}
                </li>
                <li>
                  {t(
                    'Հաճախորդների ընթացիկ հաշիվների մնացորդների դիմաց հաշվարկվող տոկոսադրույքներին՝ Սակագներ բաժնի '
                  )}
                  <a
                    href="#current-accounts"
                    className="text-purple-700 underline font-medium"
                  >
                    {t('Ընթացիկ հաշիվներ ենթաբաժնում')}
                  </a>
                  {t(': ')}
                  {t(
                    'Նշում. մենք իրավունք ունենք փոխելու բանկային հաշվին եղած դրամական միջոցների համար վճարվող տոկոսների չափը, եթե հաշվի սպասարկման պայմանագրով այլ բան նախատեսված չէ:'
                  )}
                </li>
                <li>
                  {t(
                    'Հաճախորդի պահանջով Հայաստանում կամ Հայաստանի տարածքից դուրս կատարված գործարքների վերաբերյալ հարցման սակագներին՝ Սակագներ բաժնի '
                  )}
                  <a
                    href="#bank-transfers"
                    className="text-purple-700 underline font-medium"
                  >
                    {t('Բանկային փոխանցումներ ենթաբաժնում')}
                  </a>
                  {t(':')}
                </li>
              </ul>
            </li>
            <li>
              {t(
                'Բանկի կողմից Վճարման հանձնարարականի դրոշմակնիքումը հաստատում է այն փաստը, որ վճարման հանձնարարականն ընդունվել է Բանկի կողմից ի կատարումն: Այն դեպքում, երբ ընդունված վճարման հանձնարարականի կատարման ժամանակ ի հայտ են գալիս ցանկացած տեսակի անհամապատասխանություններ, այդ թվում՝ Հաճախորդի հաշվի անբավարար մնացորդ, ապա Բանկն իրավունք ունի չկատարել վճարման հանձնարարականը և այն համարել չեղյալացված: Սույն գործողության արդյունքում Հաճախորդին պատճառված վնասի համար Բանկը պատասխանատվություն չի կրում:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Հաշիվների սպասարկմանն առնչվող այլ դրույթներ'),
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <li>
            {t(
              'Բանկային հաշվին առկա դրամական միջոցները տնօրինելու ձեր իրավունքները չենք սահմանափակում:'
            )}
          </li>
          <li>
            {t(
              'Հաշվետիրոջ ձեր իրավունքները կարող են սահմանափակվել դատարանի վճռով, դատական ակտի հարկադիր կատարումն ապահովող մարմինների կամ հարկային մարմինների կողմից ներկայացված հայտի հիման վրա: Առանց ձեր կարգադրության՝ հաշվից դրամական միջոցները կարող են բռնագանձվել դատարանի վճռով հարկադիր կատարումն ապահովող մարմինների և հարկային մարմինների ներկայացրած հայտի հիման վրա: Այս դեպքերում մենք պարտավորություն չենք կրում ձեր հանդեպ, ձեր հաշիվների և դրամական միջոցների նկատմամբ ՀՀ օրենսդրական կարգով կիրառվող իրավական սանկցիաների մասին տեղեկացնելու համար: Նման տեղեկատվություն կարող ենք տրամադրել միայն ձեզ կամ ձեր լիազոր ներկայացուցչին՝ համապատասխան սանկցիաները կիրառելուց հետո՝ հեռախոսի կամ այլ կապի միջոցներով (էլեկտրոնային/փոստային):'
            )}
          </li>
          <li>
            {t(
              'Երաշխավորում ենք հաշվի, հաշվով գործառնությունների և ձեր մասին տեղեկությունների գաղտնիությունը: Նման տեղեկություններ տրամադրում ենք միայն ձեզ կամ ձեր լիազոր ներկայացուցչին: Պետական մարմիններին և դրանց պաշտոնատար անձանց բանկային գաղտնիք կազմող տեղեկությունները տրամադրում ենք՝ միայն «Բանկային գաղտնիքի մասին» ՀՀ օրենքի համաձայն:'
            )}
          </li>
          <li>
            {t(
              'Մեր և ձեր միջև ծագած ցանկացած վեճ և տարաձայնություն նախ և առաջ լուծվում է փոխադարձ բանակցությունների միջոցով, իսկ համաձայնության չգալու դեպքում՝ դատական կարգով և ֆինանսական համակարգի հաշտարարի միջոցով:'
            )}
          </li>
        </ul>
      ),
    },
    {
      title: t('Բանկային հաշվի պայմանագրի լուծման պայմաններ'),
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <li>
            {t(
              'Դուք ցանկացած ժամանակ կարող եք պահանջել լուծել բանկային հաշվի սպասարկման պայմանագիրը և ձեր հայեցողությամբ տնօրինել հաշվին առկա դրամական մնացորդը (կանխիկ ելքագրել կամ փոխանցել այլ հաշվի): Այս դեպքերում հաշվին եղած դրամական միջոցների մնացորդը տրամադրում ենք ձեզ կամ ձեր ցուցումով փոխանցում այլ հաշվի՝ ձեր համապատասխան գրավոր դիմումը ստանալուց ոչ ուշ, քան 7 (յոթ) օրվա ընթացքում:'
            )}
          </li>
          <li>
            {t(
              'Կարող ենք անվիճելի կարգով դադարեցնել բանկային հաշվի սպասարկման պայմանագիրը, եթե լինելով ֆիզիկական անձ հաճախորդ՝ վեց ամսվա ընթացքում ձեր բանկային հաշվով գործառնություններ չեք կատարել, իսկ մնացորդը զրոյական է:'
            )}
          </li>
          <li>
            {t(
              'Բանկային հաշվի պայմանագրի լուծումը հիմք է ձեր հաշիվը փակելու համար:'
            )}
          </li>
        </ul>
      ),
    },
    {
      title: t('Երաշխավորված ավանդների սահմանաչափերը'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <p>
            {t(
              'Համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի՝ բանկում բացված հաշվարկային, ընթացիկ, ժամկետային, խնայողական կամ այլ հաշվի վրա գտնվող դրամական միջոցները համարվում են բանկային ավանդ: ՀՀ օրենքով երաշխավորված ավանդները հատուցում է '
            )}
            <a
              href="#fund"
              className="text-purple-700 underline font-medium"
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

          <div className="bg-purple-50 p-3 sm:p-4 rounded-xl border border-purple-100 mt-3 text-xs sm:text-sm">
            <p className="font-bold text-purple-900 mb-1">
              {t('Ծանոթագրություն.')}
            </p>
            <p>
              {t(
                'Նույն բանկում ունեցած ձեր բոլոր դրամային ավանդները համարվում են մեկ ավանդ, և բոլոր արտարժութային ավանդները՝ մեկ ավանդ: Եթե ունեք ավանդներ ՀՀ տարածքում գործող մի քանի բանկերում, ապա դրանք երաշխավորվում են յուրաքանչյուր բանկում առավելագույն սահմանաչափով:'
              )}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: t('ՈՒՇԱԴՐՈՒԹՅՈՒՆ'),
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <li>
            {t(
              'Առարկայազուրկ մետաղական հաշիվների, Ավանդային և Քարտային հաշիվների սպասարկման պայմաններին կարող եք ծանոթանալ '
            )}
            <a
              href="#metal-accounts"
              className="text-purple-700 underline font-medium"
            >
              {t('Առարկայազուրկ մետաղական հաշիվներ')}
            </a>
            {t(', ')}
            <a
              href="#cards"
              className="text-purple-700 underline font-medium"
            >
              {t('Վճարային քարտեր ենթաբաժիններում')}
            </a>
            {t(' և Ֆիզիկական անձանց բանկային ծառայությունների Ավանդներ բաժնում:')}
          </li>
          <li>
            {t(
              'Ձեր հաշվում առկա միջոցների նկատմամբ տոկոսագումարները հաշվարկվում են ԱՆՎԱՆԱԿԱՆ ՏՈԿՈՍԱԴՐՈՒՅՔԻ հիման վրա: Իսկ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆԸ ցույց է տալիս, թե որքան եկամուտ կստանայիք Դուք, եթե Ձեր ավանդի դիմաց ստացված տոկոսագումարները վերաներդնեիք ավանդի տեսքով: ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅԱՆ հաշվարկման կարգին կարող եք ծանոթանալ '
            )}
            <a
              href="#apy"
              className="text-purple-700 underline font-medium"
            >
              {t('ԱՅՍՏԵՂ')}
            </a>
            {t(':')}
          </li>
          <li>
            {t(
              'Համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի՝ բանկում բացված հաշվարկային, ընթացիկ, ժամկետային, խնայողական կամ այլ հաշվի վրա գտնվող դրամական միջոցները համարվում են բանկային ավանդ: ՀՀ օրենքով երաշխավորված ավանդները հատուցում է '
            )}
            <a
              href="#fund"
              className="text-purple-700 underline font-medium"
            >
              {t('Ավանդների հատուցումը երաշխավորող հիմնադրամը')}
            </a>
            {t(':')}
          </li>
        </ul>
      ),
    },
    {
      title: t(
        'Օտարերկրյա Հաշիվների Հարկման Համապատասխանության ակտի (FATCA) ծանուցում'
      ),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <p className="font-medium text-gray-900">{t('Հարգելի Հաճախորդ,')}</p>
          <p className="break-words">
            {t(
              '«ԷՎՈԿԱԲԱՆԿ» ԲԸ-ն Հայաստանի Հանրապետության և Ամերիկայի Միացյալ Նահանգների միջև «Օտարերկրյա հաշիվների հարկային համապատասխանության ակտի» կիրարկմանն օժանդակելու համագործակցության մասին համաձայնագրի պահանջներից ելնելով իրավասու է հաճախորդներից պահանջել լրացուցիչ տեղեկատվություն, մասնավորապես հաճախորդներից պահանջվում է լրացնել վերջինիս ԱՄՆ անձ կարգավիճակի նույնականացման համար պահանջվող հետևյալ ձևաթղթերը՝ '
            )}
            <a
              href="#legal-entity"
              className="text-purple-700 underline hover:text-purple-900 font-medium"
            >
              {t(
                'Իրավաբանական անձ հաճախորդների ինքնահայտարարագրման ձև՝ Մոդել 2-ի համաձայն (FATCA)'
              )}
            </a>
            {t(' կամ ')}
            <a
              href="#physical-person"
              className="text-purple-700 underline hover:text-purple-900 font-medium"
            >
              {t(
                'Ֆիզիկական անձ (ներառյալ անհատ ձեռնարկատեր) հաճախորդների ինքնահայտարարագրման ձև FATCA նպատակների համար'
              )}
            </a>
            {t(':')}
          </p>
        </div>
      ),
    },
  ];

  const documents = [
    t('Տեղեկատվական ամփոփագիր (Բանկային հաշիվներ) 08.06.26'),
    t('Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'),
    t('Բանկային հաշիվների բացման սակագներ և դրույքներ 03.09.2026թ.'),
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto">
              <div className="flex space-x-5 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/accounts')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Evoca խնայողական հաշիվ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/account-opening-service')}
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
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
              {t('Հաշիվների բացում և սպասարկում')}
            </span>
          </div>

          {/* Top Hero Section with Image 1 */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-2 sm:py-6 px-1 sm:px-4 min-w-0">
             
              <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-5 leading-tight break-normal">
                {t('Հաշիվների բացում և սպասարկում')}
              </h1>
              <p className="w-full text-gray-700 text-sm sm:text-base leading-relaxed break-normal">
                {t(
                  'Առաջարկում ենք բացել դրամային և արտարժութային ընթացիկ բանկային հաշիվներ, որոնց սպասարկումն իրականացնում ենք մեր սակագների համաձայն: Մեզ մոտ հաշիվներ կարող են բացել Հայաստանի ռեզիդենտ և ոչ ռեզիդենտ ֆիզիկական անձինք:'
                )}
              </p>
            </div>
            <div className="w-full h-48 sm:h-72 lg:h-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 flex items-center justify-center min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16111691720299/780x585.jpg"
                alt={t('Հաշիվների բացում և սպասարկում')}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Notice Paragraph */}
          <div className="w-full bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 text-gray-700 text-xs sm:text-base leading-relaxed mb-8 sm:mb-12 break-normal min-w-0">
            <p>
              {t(
                'Մեր և ձեր պայմանագրային փոխհարաբերությունները կարգավորվում են ՀԱՄԱԼԻՐ ԲԱՆԿԱՅԻՆ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐԻ ՄԱՏՈՒՑՄԱՆ ՊԱՅՄԱՆՆԵՐՈՎ, որը հրապարակային առաջարկ (օֆերտա) է և ձեր կողմից համարվում է ընդունված այն պահից, երբ առձեռն կամ հեռակառավարման համակարգի միջոցով մեզ եք ներկայացնում պատշաճ լրացված և վավերացված բանկային ծառայություններից օգտվելու հայտ/դիմում: Համալիր բանկային ծառայությունների մատուցման պայմաններին կարող եք ծանոթանալ '
              )}
              <a
                href="#details"
                className="text-purple-700 underline font-medium"
              >
                {t('այստեղ')}
              </a>
              {t(':')}
            </p>
          </div>

          {/* Second Hero Section with Image 2 */}
          <div className="w-full relative rounded-2xl sm:rounded-3xl overflow-hidden mb-8 sm:mb-12 shadow-md min-w-0">
            <img
              src="https://www.evoca.am/images-cache/menu/1/16111710051163/1920x530.jpg"
              alt={t('Մասնաճյուղեր')}
              className="w-full h-56 sm:h-[360px] lg:h-[430px] object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 sm:p-6 text-center">
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white max-w-2xl leading-snug break-normal">
                {t(
                  'Հաշիվներ բացելու նպատակով կարող եք դիմել մեր Գլխամասային գրասենյակ կամ ցանկացած մասնաճյուղ (բացառությամբ «Էրեբունի»-ի):'
                )}
              </h2>
            </div>
          </div>

          {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordions) */}
          <div className="mb-8 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {accordionSections.map((section, index) => (
                <div
                  key={index}
                  className="border border-purple-200 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(index)}
                    className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer hover:bg-purple-50/50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 text-sm sm:text-lg min-w-0 break-normal">
                      {section.title}
                    </span>
                    {openSection === index ? (
                      <ChevronUp className="w-5 h-5 text-purple-700 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-700 shrink-0" />
                    )}
                  </button>
                  {openSection === index && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-purple-100 bg-purple-50/25 break-normal">
                      {section.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Փաստաթղթեր */}
          <div className="min-w-0">
            <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-6">
              {t('Փաստաթղթեր')}
            </h2>
            <div className="space-y-3">
              {documents.map((doc, index) => (
                <a
                  key={index}
                  href="#download"
                  className="flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-purple-50/40 border border-purple-100 rounded-xl hover:bg-purple-50 transition-colors group no-underline"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 break-normal group-hover:text-purple-900">
                      {doc}
                    </span>
                  </div>
                  <Download className="w-4 h-4 text-purple-600 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}