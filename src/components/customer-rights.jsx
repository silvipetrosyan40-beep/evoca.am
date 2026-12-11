import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FileText, ChevronRight } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function CustomerRightsPage() {
  const { t } = useTranslation();

  const documentsList = [
    '«Անցանկալի հաճախորդների հետ հարաբերությունների կառավարման» ընթացակարգ (Ուժի մեջ է 30.0...',
    'Բողոքների քննության կանոններ (01.09.2026թ.)',
    'Ինչ անել, եթե բողոք ունեք (01.09.2026թ.)',
    'Բողոքի ներկայացման հայտ (01.09.2026թ.)',
    'Անձնական տվյալների մշակման և երրորդ անձանց փոխանցման Համաձայնություն',
    'Հաճախորդներին ծառայությունների մատուցման նպատակով Բանկի կողմից «ԷՎԵՆՔ» ՓԲԸ և «ՆՈՐՔ» կ...',
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <Header />

      <main className="flex-grow min-w-0">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 min-w-0">
          {/* Breadcrumbs */}
          <nav className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Link
              to="/"
              className="hover:text-[#6200ee] flex items-center no-underline text-gray-600"
            >
              <span>🏠</span>
            </Link>
            <ChevronRight size={14} className="text-gray-400 shrink-0" />
            <span className="text-gray-700 font-medium break-words">
              {t('Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)')}
            </span>
          </nav>

          {/* Գլխավոր վերնագիր */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 leading-snug break-words">
            {t('Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)')}
          </h1>

          {/* Հիմնական տեքստային բաժին */}
          <div className="space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-xs sm:text-sm md:text-base break-words">
            <div>
              <h3 className="font-bold text-gray-900 mb-1.5 sm:mb-2 text-sm sm:text-base">
                {t('Հարգելի Հաճախորդներ՝')}
              </h3>
              <p>
                {t(
                  'Մեր կողմից հաճախորդների բողոք-պահանջների ընդունման, քննարկման և որոշումների կայացման (արձագանքման) գործընթացը կարգավորվում է «Էվոկաբանկ» ԲՓԸ կողմից հաստատված Բողոքների քննության կանոններով:'
                )}
              </p>
            </div>

            <p>
              {t(
                'Ձեր իրավունքները կարող են պաշտպանվել ինչպես դատական կարգով, այնպես էլ ֆինանսական համակարգի հաշտարարի միջոցով։ Ֆինանսական համակարգի հաշտարարի քննությանը ենթակա պահանջներ են համարվում այն բողոք պահանջները, որոնք ներկայացվում են ֆիզիկական անձ հաճախորդի կողմից մեր դեմ, կապված են մեր ծառայությունների հետ և պարունակում են 10 մլն դրամը կամ դրան համարժեք արտարժույթով գումարը չգերազանցող գույքային պահանջ:'
              )}
            </p>

            <p>
              {t(
                'Եթե Ձեր և Մեր միջև կնքվել է արբիտրաժային համաձայնություն, ապա մեր միջև ծագող վեճերը ենթակա են լուծման արբիտրաժային դատարանի կողմից («Առևտրային արբիտրաժի մասին» ՀՀ օրենքին, Արբիտրաժային դատարանի կանոնադրությանը և արբիտրաժի կանոնակարգին համապատասխան):'
              )}
            </p>

            <p>
              {t(
                'Ֆինանսական համակարգի հաշտարարի գործունեությանը մանրամասն կարող եք ծանոթանալ'
              )}{' '}
              <a
                href="https://www.fsm.am"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6200ee] underline font-medium hover:text-purple-700 break-all"
              >
                www.fsm.am
              </a>{' '}
              {t(
                'պաշտոնական կայքում։ Ֆինանսական համակարգի հաշտարարի քննությանը ենթակա պահանջներին առնչվող հարցերով կարող եք դիմել մեր իրավաբանական բաժին՝ այցելելով Գլխամասային գրասենյակ կամ զանգահարելով (010) 60-55-55 հեռախոսահամարով։'
              )}
            </p>
          </div>

          {/* Ուշադրություն բլոկ */}
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-gray-200 space-y-3 sm:space-y-4 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-[#6200ee]">
              {t('Ուշադրություն՝')}
            </h3>

            <ul className="list-disc pl-4 sm:pl-5 space-y-2.5 sm:space-y-3 text-xs sm:text-sm md:text-base text-gray-700 break-words">
              <li>
                {t(
                  'Ցանկացած անձ իրավունք ունի ստանալ «Էվոկաբանկ» ԲՓԸ-ի վերաբերյալ «Բանկերի և բանկային գործունեության մասին» ՀՀ օրենքի 20-րդ հոդվածի 3-րդ մասով, 43-րդ հոդվածի 2-րդ մասով սահմանված տեղեկատվության պատճենները (օրենքը կարող եք գտնել ՀՀ Կենտրոնական բանկի'
                )}{' '}
                <a
                  href="https://www.cba.am"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6200ee] underline hover:text-purple-700 break-all"
                >
                  www.cba.am
                </a>{' '}
                {t(
                  'ինտերնետային հասցեում): Տեղեկատվության թղթային մեկ տպագիր էջի արժեքը 50 դրամ է, իսկ էլեկտրոնային առաքման դեպքում՝ անվճար է։'
                )}
              </li>
              <li>
                {t(
                  'Վերոնշյալ տեղեկությունները Բանկը տրամադրում է գրավոր դիմում ստանալուց 3 (երեք) աշխատանքային օրվա ընթացքում։ Գրավոր դիմումը կարող է ներկայացվել հետևյալ ձևերով. առձեռն՝ Բանկի գլխամասային գրասենյակում, կամայական մասնաճյուղում, էլեկտրոնային հասցեով՝'
                )}{' '}
                <a
                  href="mailto:hello@evoca.am"
                  className="text-[#6200ee] underline break-all"
                >
                  hello@evoca.am
                </a>{' '}
                {t(
                  'կամ փոստով՝ «Էվոկաբանկ» ԲՓԸ, ՀՀ, 0010, ք. Երևան, Հանրապետության 44/2 հասցեով։'
                )}
              </li>
            </ul>
          </div>

          {/* Փաստաթղթերի բաժին */}
          <div className="mt-10 sm:mt-12 min-w-0">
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