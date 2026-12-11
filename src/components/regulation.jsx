import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, FileText } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function RegulationPage() {
  const { t } = useTranslation();

  const lawsList = [
    '«Հայաստանի Հանրապետության Քաղաքացիական օրենսգիրք»',
    '«Բանկային գաղտնիքի մասին»',
    '«Բանկային ավանդների ներգրավման մասին»',
    '«Վճարման հանձնարարականով միջոցների փոխանցումների մասին»',
    '«Արժութային կարգավորման և արժութային վերահսկողության մասին»',
    '«Արժեթղթերի շուկայի մասին»',
    '«Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին»',
    '«Վճարահաշվարկային համակարգերի և վճարահաշվարկային կազմակերպությունների մասին»',
    '«Փողերի լվացման և ահաբեկչության ֆինանսավորման դեմ պայքարի մասին»',
    '«Սպառողական կրեդիտավորման մասին»',
    '«Բնակարանային հիփոթեքային կրեդիտավորման մասին»',
    '«Պետական կենսաթոշակների մասին»',
    '«Ֆինանսական համակարգի հաշտարարի մասին»',
    '«Պետական նպաստների մասին»',
    '«Բանկերի և բանկային գործունեության մասին»',
  ];

  const cbaActsList = [
    'Կանոնակարգ 8/01 «Տարեկան փաստացի տոկոսադրույքի հաշվարկման բացատրություններ ու օրինակներ»',
    'Կանոնակարգ 8/02 «Բանկային ավանդների տարեկան տոկոսային եկամտաբերության հաշվարկումը»',
    'Կանոնակարգ 8/03 «Ֆինանսական կազմակերպությունների և ֆինանսական խմբերի կողմից տեղեկությունների հրապարակումը»',
    'Կանոնակարգ 8/04 «Հաճախորդների բողոքների քննության գործընթացը կարգավորող ներքին իրավական ակտերին ներկայացվող նվազագույն պայմաններ և սկզբունքներ»',
    'Կանոնակարգ 8/05 «Ֆինանսական կազմակերպությունների գործարար վարվելակերպի կանոններ»',
    'Կանոնակարգ 9 «ՀՀ տարածքում գործող բանկերում կանխիկ դրամով կատարվող գործառնություններ»',
  ];

  const documentsList = [
    '«Անցանկալի հաճախորդների հետ հարաբերությունների կառավարման» ընթացակարգ (Ուժի մեջ է 30.0...',
    'Բնապահպանական և սոցիալական կառավարման համակարգ',
    'Հաճախորդների սպասարկման գործելակարգ 01.09.2026թ.',
    'Տեղեկատվական անվտանգության քաղաքականություն (Ուժի մեջ է 25.12.2025թ.-ից)',
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <Header />

      <main className="flex-grow min-w-0">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8 min-w-0">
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
              {t('Կարգավորում')}
            </span>
          </nav>

          {/* Գլխավոր վերնագիր */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight break-words">
            {t('Կարգավորում')}
          </h1>

          {/* Ենթավերնագիր և ներածություն */}
          <div className="space-y-5 sm:space-y-6 min-w-0">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-snug break-words">
              {t('Բանկի կողմից ծառայությունների մատուցումը կարգավորվում է՝')}
            </h2>

            {/* Բաժին 1. ՀՀ օրենքներով */}
            <div className="space-y-2.5 sm:space-y-3 min-w-0">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg leading-snug break-words">
                <span className="text-[#6200ee] mr-1.5 sm:mr-2">•</span>
                {t('ՀՀ Օրենքներով՝')}
              </h3>
              <ul className="list-disc pl-5 sm:pl-8 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
                {lawsList.map((lawTitle, index) => (
                  <li key={index}>{t(lawTitle)}</li>
                ))}
              </ul>
            </div>

            {/* Բաժին 2. ՀՀ Կենտրոնական բանկի նորմատիվ իրավական ակտերով */}
            <div className="space-y-2.5 sm:space-y-3 pt-3 sm:pt-4 min-w-0">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg leading-snug break-words">
                <span className="text-[#6200ee] mr-1.5 sm:mr-2">•</span>
                {t('ՀՀ Կենտրոնական բանկի նորմատիվ իրավական ակտերով՝')}
              </h3>
              <ul className="list-disc pl-5 sm:pl-8 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
                {cbaActsList.map((actTitle, index) => (
                  <li key={index}>{t(actTitle)}</li>
                ))}
              </ul>
            </div>

            {/* Բաժին 3. Բանկի խորհրդի կողմից հաստատված ներքին իրավական ակտերով */}
            <div className="space-y-2.5 sm:space-y-3 pt-3 sm:pt-4 min-w-0">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg leading-snug break-words">
                <span className="text-[#6200ee] mr-1.5 sm:mr-2">•</span>
                {t(
                  'Բանկի Խորհրդի կողմից հաստատված ներքին իրավական ակտերով (կանոնակարգեր, կարգեր, ընթացակարգեր և այլն)։'
                )}
              </h3>
            </div>
          </div>

          {/* Փաստաթղթերի բաժին */}
          <div className="mt-8 sm:mt-12 space-y-3 sm:space-y-4 min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('Փաստաթղթեր')}
            </h2>

            <div className="space-y-2.5 sm:space-y-3 min-w-0">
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