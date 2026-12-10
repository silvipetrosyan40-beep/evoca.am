import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, FileText, Download, Compass } from 'lucide-react';

export default function PensionCardsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const documents = [
    t('Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'),
    t('Դեբետային և կրեդիտային քարտեր (Տեղեկատվական ամփոփագիր) 17.03.2026'),
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Header />

        <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
            <nav className="flex items-center gap-4 sm:gap-8 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => handleNavigation('/cards')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-3"
              >
                {t('Քարտեր')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/cards-provision-and-service')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-3"
              >
                {t('Քարտերի տրամադրում և սպասարկում')}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/pension-cards')}
                className="text-white border-b-2 border-white py-3 bg-transparent cursor-pointer border-t-0 border-x-0 whitespace-nowrap shrink-0"
              >
                {t('Սոցիալական ապահովության վճարային քարտեր')}
              </button>
            </nav>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-6 mb-10 sm:mb-16 min-w-0">
          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 min-w-0">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              aria-label={t('Գլխավոր')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center p-0 shrink-0"
            >
              <Home className="w-4 h-4" />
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
              {t('Քարտեր')}
            </button>
            <span>›</span>
            <span className="text-gray-800 font-medium">{t('Սոցիալական ապահովության վճարային քարտեր')}</span>
          </div>

          {/* Top Hero Section with Image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50/50 rounded-2xl sm:rounded-3xl overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-5 sm:py-8 px-4 sm:px-6 min-w-0">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 break-words leading-snug">
                {t('Սոցիալական ապահովության վճարային քարտեր')}
              </h1>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed break-words">
                {t(
                  'Կենսաթոշակառուներին առաջարկում ենք ARCA կենսաթոշակային վճարային քարտեր՝ միայն կենսաթոշակների գումարների սպասարկման նպատակով: Քարտերը տրամադրում ենք Սոցիալական ապահովության պետական ծառայության հետ 2011թ. հունվարի 21-ին կնքված պայմանագրի համաձայն:'
                )}
              </p>
            </div>
            <div className="w-full min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17218011250749/780x585.jpg"
                alt={t('Սոցիալական ապահովության վճարային քարտեր')}
                className="w-full h-56 sm:h-72 lg:h-full object-cover rounded-2xl lg:rounded-l-3xl lg:rounded-r-none"
              />
            </div>
          </div>

          {/* Additional Info Paragraphs */}
          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed mb-8 sm:mb-12 break-words min-w-0">
            <p>
              {t(
                'Քարտերը տրամադրում և սպասարկում ենք մեր կողմից հաստատված կենսաթոշակային քարտերի տրամադրման և սպասարկման սակագների համաձայն:'
              )}
            </p>
            <p>
              {t('Քարտերի ստացման դիմում կարող եք ներկայացնել մեր Գլխամասային գրասենյակ կամ կամացած մասնաճյուղ:')}
            </p>
            <p>
              {t(
                'Վճարային քարտերի տրամադրմանը, սպասարկմանը և օգտագործմանը վերաբերող մանրամասն տեղեկատվությանը կարող եք ծանոթանալ'
              )}{' '}
              <a href="#details" className="text-purple-700 underline font-medium break-words">
                {t('այստեղ')}
              </a>
              :
            </p>
            <p className="text-xs sm:text-sm text-gray-500 italic">
              {t(
                'Ծանոթագրություն - Կենսաթոշակառու՝ անձ, ում կենսաթոշակը վճարվում է անկանխիկ եղանակով, Բանկում բացված բանկային հաշվին փոխանցելու միջոցով: Կենսաթոշակ՝ կենսաթոշակի, պատվովճարի, դրամական օգնության և սոցիալական ապահովության այլ ծրագրերով նախատեսված դրամական վճարների գումարը:'
              )}
            </p>
          </div>

          {/* Վճարային քարտերով կատարվող գործառնություններ */}
          <div className="mb-8 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 break-words leading-snug">
              {t('Վճարային քարտերով կատարվող գործառնություններ')}
            </h2>
            <p className="font-semibold text-purple-900 mb-3 sm:mb-4 text-sm sm:text-base">
              {t('Վճարային քարտերով կարող եք՝')}
            </p>
            <ul className="list-disc pl-4 sm:pl-5 space-y-2.5 sm:space-y-3 text-sm sm:text-base text-gray-700 break-words">
              <li>
                {t(
                  'Կանխիկացնել Ձեր քարտային հաշվին առկա միջոցները բանկոմատներից (ATM) և կանխիկացման կետերից (POS տերմինալներից):'
                )}
              </li>
              <li>
                {t(
                  'Կատարել անկանխիկ վճարումներ առևտրի և սպասարկման կետերում (ապրանքների կամ ծառայությունների դիմաց՝ խանութներում, ռեստորաններում, հյուրանոցներում և սպասարկման այլ կետերում):'
                )}
              </li>
              <li>
                {t(
                  'Կատարել կոմունալ վճարումներ՝ բանկոմատների միջոցով կամ օնլայն (www.arca.am-ում գրանցվելով վիրտուալ քարտ):'
                )}
              </li>
              <li>{t('Օնլայն գործարքներ կատարել (վճարումներ, գնումներ):')}</li>
              <li>{t('Քարտից քարտ գումար փոխանցել՝ բանկոմատների միջոցով կամ օնլայն:')}</li>
              <li>
                {t(
                  'Մեր online բանկինգ ծառայությունից օգտվելու պարագայում դուք հնարավորություն կունենաք առանց մեզ այցելելու կատարել դրամական միջոցների համալրում (ընթացիկ հաշվից՝ քարտային հաշիվ) և անմիջապես տնօրինել այդ գումարները ձեր քարտի միջոցով:'
                )}
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-gray-600 mt-4 bg-purple-50 p-3.5 sm:p-4 rounded-lg border border-purple-100 break-words leading-relaxed">
              <span className="font-bold text-purple-900">{t('Նշում.')}</span>{' '}
              {t(
                'Քարտային հաշվով կատարվող դրամական շարժը վերահսկելու նպատակով ակտիվացնում ենք SMS տեղեկացում ծառայությունը (դուք կարող եք դիմում գրել և հրաժարվել SMS տեղեկացումների ծառայությունից): Օնլայն վճարումներ իրականացնելիս կարող եք օգտվել 3D Secure ծառայությունից:'
              )}
            </p>
          </div>

          {/* Օգտակար տեղեկատվություն */}
          <div className="mb-8 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 break-words leading-snug">
              {t('Օգտակար տեղեկատվություն')}
            </h2>
            <p className="font-semibold text-purple-900 mb-3 sm:mb-4 text-sm sm:text-base">
              {t('Քարտային վճարումներ կատարելիս անհրաժեշտ է հիշել՝')}
            </p>
            <ul className="list-disc pl-4 sm:pl-5 space-y-2.5 sm:space-y-3 text-sm sm:text-base text-gray-700 break-words">
              <li>
                {t(
                  'Քարտերով կարող եք վճարումներ կատարել այն առևտրի ու սպասարկման կետերում, որտեղ փակցված է տվյալ քարտային համակարգի լոգոտիպը:'
                )}
              </li>
              <li>
                {t(
                  'Քարտով վճարում կատարելիս՝ մինչև անդորրագիրը ստորագրելը, հավաստացե՛ք, որ անդորրագրում նշված գումարը համապատասխանում է Ձեր գործարքի գումարին:'
                )}
              </li>
              <li>{t('Քարտով վճարելիս միշտ պահեք քարտը ձեր տեսադաշտում:')}</li>
              <li>
                {t(
                  'Եթե հրաժարվում եք գնումից, ապա պահանջե՛ք չեղյալ համարել (VOID) ձեր վճարումը և պահե՛ք համապատասխան անդորրագիրը մինչև հերթական քաղվածքի ստացումը՝ համոզվելու, որ հաշվից գանձում չի կատարվել:'
                )}
              </li>
            </ul>
          </div>

          {/* Զգուշացում */}
          <div className="mb-8 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 break-words leading-snug">
              {t('Զգուշացում')}
            </h2>
            <ul className="list-disc pl-4 sm:pl-5 space-y-2.5 sm:space-y-3 text-sm sm:text-base text-gray-700 break-words">
              <li>
                {t(
                  'Ապահովե՛ք ձեր PIN ծածկագրի գաղտնիությունը (այն պետք է պահպանել գաղտնի և հասանելի չդարձնել այլ անձանց): PIN ծածկագրով կատարված բոլոր գործառնությունների պատասխանատվությունը կրում եք դուք: Մենք պատասխանատվություն չենք կրում ձեր PIN ծածկագիրը երրորդ անձանց հասանելի դառնալու հետևանքով վճարային քարտի ոչ օրինական և ձեր կողմից չարտոնված օգտագործման համար:'
                )}
              </li>
              <li>
                {t(
                  'Քարտի կորուստի կամ գողության դեպքում անհապաղ զանգահարե՛ք մեզ (+374 10) 605555 հեռախոսահամարով կամ «Արմենիան Քարդ» վճարահաշվարկային համակարգի (+374 10) 592222 հեռախոսահամարով՝ հայտնելով քարտի ստացման դիմումի մեջ ձեր կողմից նշված գաղտնաբառը: Զանգից անմիջապես հետո քարտի գործողությունը կդադարեցվի:'
                )}
              </li>
              <li>
                {t(
                  'Քարտի կորուստի կամ գողության մասին մեզ տեղեկացնելու հետաձգումը կարող է հանգեցնել ձեր քարտով այլ անձանց կողմից գործարքների կատարմանը:'
                )}
              </li>
              <li>
                {t(
                  'Մենք պատասխանատվություն չենք կրում ձեզ հասցրած այն վնասի համար, որը կատարվել է քարտը կորցնելու և մեզ հայտնելու միջև ընկած ժամանակահատվածում:'
                )}
              </li>
              <li>
                {t(
                  'Դուք պատասխանատվություն եք կրում քարտով կատարված բոլոր գործառնությունների համար մինչև այն պահը, երբ տեղեկացնում եք մեզ կորուստի կամ գողություն պատճառով քարտի գործողությունը դադարեցնելու անհրաժեշտության մասին:'
                )}
              </li>
            </ul>
          </div>

          {/* Փաստաթղթեր */}
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-6 break-words">
              {t('Փաստաթղթեր')}
            </h2>
            <div className="space-y-2.5 sm:space-y-3 min-w-0">
              {documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-purple-50/40 border border-purple-100 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer group min-w-0"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 break-words group-hover:text-purple-900 leading-snug">
                      {doc}
                    </span>
                  </div>
                  <Download className="w-4 h-4 text-purple-600 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}