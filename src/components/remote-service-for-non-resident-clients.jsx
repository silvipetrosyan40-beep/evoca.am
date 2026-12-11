import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, FileText, Download } from 'lucide-react';

export default function RemoteNonResidentServicePage() {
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
      title: t('Առավելություններ'),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-3">
            <li>
              <strong className="text-purple-900">
                {t('Prime կարգավիճակ Բանկում')}
              </strong>
              <p className="text-xs sm:text-sm mt-1 pl-4">
                {t(
                  'Բացառիկ արտոնություններ, առաջնահերթ սպասարկում և ժամանակի խնայում'
                )}
              </p>
            </li>
            <li>
              <strong className="text-purple-900">
                {t('Անհատական մենեջեր/Անձնական օգնական')}
              </strong>
              <p className="text-xs sm:text-sm mt-1 pl-4">
                {t(
                  '24/7 Աջակցություն ֆինանսական ցանկացած հարցում անմիջապես անձնական օգնականի կողմից'
                )}
              </p>
            </li>
            <li>
              <strong className="text-purple-900">
                {t('Հեռավար սպասարկում')}
              </strong>
              <p className="text-xs sm:text-sm mt-1 pl-4">
                {t(
                  'Ծառայությունների հասանելիություն առցանց՝ աշխարհի ցանկացած կետից'
                )}
              </p>
            </li>
          </ul>

          <div className="pt-2">
            <strong className="text-purple-900">
              {t('Փաստաթղթերի անվճար առաքում')}
            </strong>
            <p className="text-xs sm:text-sm mt-1">
              {t(
                'Առաքում անմիջապես Ձեր գտնվելու վայր, Ձեզ հարմար պահին՝ արագ և անվճար:'
              )}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: t('Ֆիզիկական անձանց հաշվի բացման պայմաններ'),
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <li>
            {t(
              'Հանդիսանում են ՀՀ-ում գտնվող անշարժ գույքի սեփականատեր և ունեն անշարժ գույքի նկատմամբ սեփականության իրավունքի գրանցման վկայական:'
            )}
          </li>
          <li>
            {t(
              'Պատրաստ են ներդնել նվազագույնը 6 ամիս ժամկետով և առնվազն 20 000 ԱՄՆ դոլար, 20 000 եվրո, 1 500 000 ՌԴ ռուբլի և 10 000 000 ՀՀ դրամ գումարի չափով համարժեք ավանդ «ԷՎՈԿԱԲԱՆԿ» ՓԲԸ-ում:'
            )}
          </li>
          <li>
            {t(
              'ՀՀ-ում գրանցված են որպես անհատ ձեռնարկատեր և ունեն ՀՀ Արդարադատության նախարարության իրավաբանական անձանց պետական ռեգիստրի կողմից տրամադրված գրանցման վկայական:'
            )}
          </li>
          <li>
            {t(
              'Հանդիսանում են ՀՀ-ում գրանցված իրավաբանական անձի մասնակից (բաժնետեր) հիմնավորված համապատասխան փաստաթղթերով:'
            )}
          </li>
        </ul>
      ),
    },
    {
      title: t('Ֆիզիկական անձանց հաշվի բացման անհրաժեշտ փաստաթղթեր'),
      content: (
        <ul className="list-disc list-inside space-y-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <li>{t('Անձնագիր')}</li>
          <li>{t('Միջազգային անձնագիր')}</li>
          <li>
            {t(
              'Եկամուտների ծագման աղբյուրը (ֆիզիկական անձի նախորդ տարվա հարկային հայտարարագիր, անշարժ գույքի, բաժնետոմսերի կամ արժեթղթերի վաճառքի կամ վարձակալության պայմանագիր)'
            )}
          </li>
        </ul>
      ),
    },
    {
      title: t('Իրավաբանական անձանց փաստաթղթերի ցանկ'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Կանոնադրություն (ոչ ռեզիդենտների դեպքում՝ կանոնադրություն կամ դրան փոխարինող այլ փաստաթուղթ)'
              )}
            </li>
            <li>
              {t(
                'Պետական ռեգիստրի գրանցման վկայական (ոչ ռեզիդենտների դեպքում՝ տվյալ երկրի պետական գրանցման մարմնի կողմից տրված վկայական և հարկային մարմիններում գրանցված փաստաթուղթ՝ տրված գրանցման երկրի համապատասխան մարմնի կողմից)'
              )}
            </li>
            <li>
              {t(
                'Հարկ վճարողի հաշվառման համարը (ՀՎՀՀ), եթե այն բացակայում է պետական ռեգիստրի վկայականում'
              )}
            </li>
            <li>
              {t(
                'Գործադիր մարմնի ղեկավարի, գլխավոր հաշվապահի անձնագրերը կամ անձը հաստատող փաստաթղթերը, ինչպես նաև քաղվածքներ պաշտոններում նշանակվելու հրամաններից, եթե ղեկավարի մասին տեղեկությունը բացակայում է պետական գրանցամատյանում գրանցման վկայականում (ոչ ռեզիդենտների դեպքում՝ գործադիր մարմնի ղեկավարի անձնագիր(ներ)ը և իրավասու մարմնի նշանակման մասին որոշումներով տրված պաշտոնները)'
              )}
            </li>
            <li>
              {t('Հաշվետերերի անձնագրեր կամ նույնականացման քարտեր')}
            </li>
          </ul>

          <p className="font-semibold text-gray-900 pt-2">
            {t('Շահառուների համար անհրաժեշտ է՝')}
          </p>

          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Եթե շահառուն ֆիզիկական անձ է, անձնագրի կամ նույնականացման քարտի պատճենները'
              )}
            </li>
            <li>
              {t(
                'Եթե շահառուն իրավաբանական անձ է, տվյալ փաստաթղթերի ցանկի 2-րդ, 3-րդ և 4-րդ կետերով նախատեսված փաստաթղթերի (ոչ ռեզիդենտների դեպքում՝ միայն 2-րդ և 3-րդ կետերով նախատեսված փաստաթղթերի) պատճենները տվյալ իրավաբանական անձի կողմից'
              )}
            </li>
            <li>
              {t(
                'Ընկերության ֆինանսական հաշվետվություններ՝ վերջին մեկ տարվա կտրվածքով, աուդիտորական եզրակացություն'
              )}
            </li>
            <li>
              {t('Լիցենզիա, եթե ընկերության գործունեությունը պահանջում է')}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Սակագներ'),
      content: (
        <div className="space-y-5 sm:space-y-6 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <div>
            <h3 className="font-bold text-gray-900 mb-2.5 text-sm sm:text-base">
              {t('Ֆիզիկական անձանց համար')}
            </h3>
            <ul className="list-disc list-inside space-y-2">
              <li>{t('Հաշվի բացում՝ 50,000 դրամ')}</li>
              <li>{t('Տարեկան սպասարկում՝ 250,000 դրամ')}</li>
              <li>{t('Փակման վճար՝ 0 դրամ')}</li>
              <li>
                {t(
                  'Դրամական միջոցների անկանխիկ մուտքագրում հաճախորդի հաշվին՝ 0.5%'
                )}
              </li>
              <li>{t('Հաճախորդների փոխանցումներ՝ 0.5%')}</li>
              <li>
                {t('Հաշվի տեսակներ՝ USD, EUR, RUB, AED, GBP, CHF, CNY, CAD')}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-2.5 text-sm sm:text-base">
              {t('Իրավաբանական անձանց համար')}
            </h3>
            <ul className="list-disc list-inside space-y-2">
              <li>{t('Հաշվի բացում՝ 100,000 դրամ')}</li>
              <li>{t('Տարեկան սպասարկում՝ 500,000 ՀՀ դրամ')}</li>
              <li>{t('Փակման վճար՝ 0 դրամ')}</li>
              <li>
                {t(
                  'Դրամական միջոցների անկանխիկ մուտքագրում հաճախորդի հաշվին՝ 0.5%'
                )}
              </li>
              <li>{t('Հաճախորդների փոխանցումներ՝ 0.5%')}</li>
              <li>
                {t('Հաշվի տեսակներ՝ USD, EUR, RUB, AED, GBP, CHF, CNY, CAD')}
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: t('Հաշվի բացման փուլեր'),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-4">
            <li>
              <strong className="text-purple-900">
                {t('Փաստաթղթերի ուղարկում')}
              </strong>
              <p className="text-xs sm:text-sm mt-1 pl-4 break-all sm:break-normal">
                {t('Ուղարկեք անհրաժեշտ փաստաթղթերը հետևյալ էլ. հասցեին՝ ')}{' '}
                <a
                  href="mailto:primeonline@evoca.am"
                  className="text-purple-700 underline font-medium"
                >
                  primeonline@evoca.am
                </a>
              </p>
            </li>
            <li>
              <strong className="text-purple-900">
                {t('Առցանց նույնականացում տեսազանգով')}
              </strong>
              <p className="text-xs sm:text-sm mt-1 pl-4">
                {t(
                  'Փաստաթղթերի ամբողջական փաթեթը ստանալու հետո մենք կտեղեկացնենք՝ երբ և ինչպես է տեղի ունենալու անձը նույնականացնելու տեսազանգը: Տեսազանգից առաջ կարող են պահանջվել նաև այլ փաստաթղթեր: Բանկի դրական դիրքորոշումից հետո անհրաժեշտ է այլ բանկում գործող հաշվից առնվազն 50 ԱՄՆ դոլար փոխանցում կատարել Evocabank-ում Ձեր անունով բացված հաշվին:'
                )}
              </p>
              <p className="text-xs sm:text-sm mt-2 pl-4">
                {t(
                  'Գումարը ստանալուց հետո նոր հաշիվը կակտիվանա, իսկ փոխանցված գումարը հասանելի կդառնա այդ հաշվի վրա: Փոխանցման մուտքագրման մասին Դուք տեղեկություն կստանաք էլեկտրոնային եղանակով:'
                )}
              </p>
            </li>
            <li>
              <strong className="text-purple-900">{t('Կապ մեզ հետ')}</strong>
              <p className="text-xs sm:text-sm mt-1 pl-4 break-words">
                {t('Ցանկացած հարցի դեպքում կարող եք գրել օնլայն ')}{' '}
                <a
                  href="mailto:primeonline@evoca.am"
                  className="text-purple-700 underline font-medium"
                >
                  primeonline@evoca.am
                </a>
                {t(' հասցեին կամ զանգահարել +374 33 625555 հեռախոսահամարին:')}
              </p>
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const documents = [
    t('Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'),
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
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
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
              {t('Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում')}
            </span>
          </div>

          {/* Top Hero Section with Image */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-2 sm:py-6 px-1 sm:px-4 min-w-0">
             
              <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-5 leading-tight break-normal">
                {t('Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում')}
              </h1>
              <p className="w-full text-gray-700 text-sm sm:text-base leading-relaxed break-normal">
                {t(
                  'Բանկ այցելելն այլևս պարտադիր չէ: Անգամ եթե չեք բնակվում ՀՀ-ում, Evocabank-ի հետ Դուք կարող եք բացել հաշիվներ օնլայն եղանակով աշխարհի ցանկացած կետից և ցանկացած պահի:'
                )}
              </p>
            </div>
            <div className="w-full h-48 sm:h-72 lg:h-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 flex items-center justify-center min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17510033256067/780x585.png"
                alt={t('Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում')}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Intro Description Paragraph */}
          <div className="w-full bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 text-gray-700 text-xs sm:text-base leading-relaxed mb-8 sm:mb-12 space-y-3 sm:space-y-4 break-normal min-w-0">
            <p>
              {t(
                '24/7 անձնական մենեջեր, ֆինանսական ծառայությունների հասանելիություն աշխարհի ցանկացած կետից, փաստաթղթերի անվճար առաքում Ձեր գտնվելու վայր: Բոլոր մանրունքները մտածված են, որ Դուք խնայեք Ձեր ժամանակը, չշեղվեք կարևոր գործերից և, հարկավ, օգտվեք prime սպասարկումից:'
              )}
            </p>
            <p>
              {t(
                'Ուղարկեք փաստաթղթերը, անցեք տեսազանգով նույնականացում և բացեք Ձեր հաշիվը՝ առանց Բանկ այցելելու:'
              )}
            </p>
            <p className="font-semibold text-gray-900">
              {t('Մանրամասները և քայլ առ քայլ ուղեցույցը՝ ներքևում։')}
            </p>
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