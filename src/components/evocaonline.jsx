import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ChevronDown, FileText } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function EvocaOnlinePage() {
  const { t } = useTranslation();

  // Վիճակներ՝ ներքևի 2 ակորդեոնների բացված/փակված լինելը կառավարելու համար
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isActivationOpen, setIsActivationOpen] = useState(false);

  const documents = [
    t('Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'),
    t('SWIFT Transfers (20.03.2026)'),
    t('SWIFT переводы в РФ (20.03.2026)'),
  ];

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-gray-800 font-sans flex flex-col justify-between">
      {/* Հեդերի կցումը import-ով */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-full min-w-0">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-8 sm:py-12 space-y-8 sm:space-y-10 min-w-0">
          {/* Հացաշարք (Breadcrumbs) */}
          <nav className="text-xs sm:text-sm text-gray-500 flex items-center flex-wrap gap-1.5 sm:gap-2">
            <span>🏠</span>
            <ChevronRight size={14} className="text-gray-400 shrink-0" />
            <span className="text-gray-700 font-medium break-words">
              {t('EvocaONLINE')}
            </span>
          </nav>

          {/* Գլխավոր Վերնագիր */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 break-words">
            {t('EvocaONLINE')}
          </h1>

          {/* Նկարագիրը և հնարավորությունները */}
          <section className="space-y-5 sm:space-y-6 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 break-words">
              {t('Նկարագիրը և հնարավորությունները')}
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed break-words">
              {t(
                'EvocaOnline-ը բանկային հաշիվների հեռակառավարման ինտերնետ-բանկ համակարգ է, որի միջոցով կարող եք հեռակառավարել Ձեր բանկային հաշիվները։ EvocaOnline-ից կարող եք օգտվել մեր կայքի համապատասխան հղման միջոցով։ Համակարգի միջոցով կարող եք՝'
              )}
            </p>

            {/* Կետ 1 */}
            <div className="space-y-3 pt-1 sm:pt-2 min-w-0">
              <h3 className="font-bold text-[#6200ee] text-base sm:text-lg flex items-start gap-2 break-words">
                <span className="shrink-0">•</span>
                <span>{t('Դիտել տարաբնույթ տեղեկատվություն.')}</span>
              </h3>
              <ul className="list-disc pl-6 sm:pl-8 space-y-2 text-sm sm:text-base text-gray-700 break-words">
                <li>{t('բանկային հաշիվների մնացորդներն ու գործառնությունները,')}</li>
                <li>{t('հաշիվների, վճարային քարտերի, վարկերի, ավանդների քաղվածքները,')}</li>
                <li>{t('վճարային քարտերի օնլայն մնացորդները,')}</li>
                <li>{t('վարկերի մասին ամբողջ տեղեկատվությունն ու մարման ժամանակացույցը,')}</li>
                <li>{t('ավանդների մասին ամբողջ տեղեկատվությունը,')}</li>
                <li>{t('արտարժույթի փոխարժեքները։')}</li>
              </ul>
            </div>

            {/* Կետ 2 */}
            <div className="space-y-3 pt-1 sm:pt-2 min-w-0">
              <h3 className="font-bold text-[#6200ee] text-base sm:text-lg flex items-start gap-2 break-words">
                <span className="shrink-0">•</span>
                <span>{t('Կատարել գործարքներ.')}</span>
              </h3>
              <ul className="list-disc pl-6 sm:pl-8 space-y-2 text-sm sm:text-base text-gray-700 break-words">
                <li>{t('փոխանցումներ՝ միջազգային և Հայաստանի տարածքում (նաև խմբային),')}</li>
                <li>{t('արտարժույթի փոխանակումներ,')}</li>
                <li>{t('վարկի մարումներ,')}</li>
                <li>{t('ավանդի բացում և համալրումներ,')}</li>
                <li>{t('կոմունալ վճարումներ (նաև խմբային),')}</li>
                <li>{t('բյուջետային փոխանցումներ,')}</li>
                <li>{t('գույքահարկի վճարումներ,')}</li>
                <li>{t('կանխիկացումներ,')}</li>
                <li>{t('փաստաթղթերի չեղարկում։')}</li>
              </ul>
            </div>

            {/* Կետ 3 */}
            <div className="space-y-3 pt-1 sm:pt-2 min-w-0">
              <h3 className="font-bold text-[#6200ee] text-base sm:text-lg flex items-start gap-2 break-words">
                <span className="shrink-0">•</span>
                <span>{t('Ինչպես նաև.')}</span>
              </h3>
              <ul className="list-disc pl-6 sm:pl-8 space-y-2 text-sm sm:text-base text-gray-700 break-words">
                <li>
                  {t('ուղարկել և ստանալ ազատ ֆորմատի նամակներ՝ կցված ֆայլերով (MS Word, Excel և այլն),')}
                </li>
                <li>{t('ներմուծել տվյալներ xml ֆորմատի ֆայլից,')}</li>
                <li>{t('ստեղծել փաստաթղթերի ձևանմուշներ (շաբլոններ)')}</li>
              </ul>
            </div>
          </section>

          {/* Ուշադրություն բաժին */}
          <section className="space-y-4 pt-6 border-t border-gray-100 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-[#6200ee] break-words">
              {t('Ուշադրություն.')}
            </h3>
            <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed break-words">
              <li>
                {t(
                  'EvocaOnline հավելվածով գործարքներ կատարելիս գործում է միջնորդավճարների կիրառման շահավետ զեղչային համակարգ։'
                )}
              </li>
              <li>
                {t(
                  'Ծանոթացեք մեր Evoca Online ավանդատեսակին, որի ներդրման պարագայում գործում են ավելի բարձր տոկոսադրույքներ (մեր կողմից առաջարկվող այլ ավանդատեսակների համեմատ)։'
                )}
              </li>
              <li>
                {t(
                  'Մեր և ձեր պայմանագրային փոխհարաբերությունները կարգավորվում են ՀԱՄԱԼԻՐ ԲԱՆԿԱՅԻՆ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐԻ ՄԱՏՈՒՑՄԱՆ ՊԱՅՄԱՆՆԵՐՈՎ, որը հրապարակային առաջարկ (օֆերտա) է և ձեր կողմից համարվում է ընդունված այն պահից, երբ առձեռն կամ հեռակառավարման համակարգերի միջոցով մեզ եք ներկայացնում պատշաճ լրացված և վավերացված բանկային ծառայություններից օգտվելու հայտ/դիմում։ Համալիր բանկային ծառայությունների մատուցման պայմաններին կարող եք ծանոթանալ այստեղ։'
                )}
              </li>
            </ul>
          </section>

          {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Ակորդեոնային կոճակներ) */}
          <section className="space-y-4 pt-4 sm:pt-6 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 uppercase tracking-wide break-words">
              {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
            </h3>

            <div className="space-y-3 min-w-0">
              {/* Կոճակ 1 - Անվտանգություն */}
              <div className="border border-purple-200 rounded-xl overflow-hidden shadow-sm transition min-w-0">
                <button
                  type="button"
                  onClick={() => setIsSecurityOpen(!isSecurityOpen)}
                  className="w-full flex items-center justify-between p-3.5 sm:p-4 bg-purple-50/50 hover:bg-purple-50 text-gray-900 font-semibold transition text-left bg-transparent border-none cursor-pointer min-w-0"
                >
                  <span className="flex items-center gap-2.5 sm:gap-3 text-[#6200ee] text-sm sm:text-base min-w-0">
                    {isSecurityOpen ? (
                      <ChevronDown size={20} className="shrink-0" />
                    ) : (
                      <ChevronRight size={20} className="shrink-0" />
                    )}
                    <span className="break-words">{t('Անվտանգություն')}</span>
                  </span>
                </button>
                {isSecurityOpen && (
                  <div className="p-3.5 sm:p-4 bg-white text-gray-700 text-sm sm:text-base space-y-3 border-t border-purple-100 leading-relaxed break-words">
                    <ul className="list-disc pl-5 space-y-3">
                      <li>
                        {t(
                          'Համակարգն առավել անվտանգ դարձնելու նպատակով մեր EvocaOnline համակարգի օգտատերերին առաջարկում ենք'
                        )}{' '}
                        <strong>Vasco Token Digipass GO-6</strong> {t('սարք։')}
                      </li>
                      <li>
                        {t(
                          'Vasco Token Digipass GO-6 անվտանգության սարքը մեր սեփականությունն է, որը տրամադրում ենք ձեզ EvocaOnline համակարգ մուտք գործելու անվտանգության համապատասխան գաղտնանիշերի գեներացման համար։'
                        )}
                      </li>
                      <li>
                        {t('Տվյալների գաղտնագրման համար օգտագործվում է')}{' '}
                        <strong>Secure Socket Layer (SSL)</strong> {t('տեխնոլոգիան։')}
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Կոճակ 2 - Ակտիվացման կարգը */}
              <div className="border border-purple-200 rounded-xl overflow-hidden shadow-sm transition min-w-0">
                <button
                  type="button"
                  onClick={() => setIsActivationOpen(!isActivationOpen)}
                  className="w-full flex items-center justify-between p-3.5 sm:p-4 bg-purple-50/50 hover:bg-purple-50 text-gray-900 font-semibold transition text-left bg-transparent border-none cursor-pointer min-w-0"
                >
                  <span className="flex items-center gap-2.5 sm:gap-3 text-[#6200ee] text-sm sm:text-base min-w-0">
                    {isActivationOpen ? (
                      <ChevronDown size={20} className="shrink-0" />
                    ) : (
                      <ChevronRight size={20} className="shrink-0" />
                    )}
                    <span className="break-words">{t('Ակտիվացման կարգը')}</span>
                  </span>
                </button>
                {isActivationOpen && (
                  <div className="p-3.5 sm:p-4 bg-white text-gray-700 text-sm sm:text-base space-y-3 border-t border-purple-100 leading-relaxed break-words">
                    <ul className="list-disc pl-5 space-y-3">
                      <li>
                        {t(
                          'Հավելվածը մեր հաճախորդներին տրամադրում ենք «Միայն դիտելու» կամ «Դիտելու և գործարքներ կատարելու» հնարավորությամբ'
                        )}
                      </li>
                      <li>
                        {t(
                          'Մեր և ձեր միջև բանկային ծառայությունների մատուցման որևէ պայմանագիր կնքելու դեպքում (հաշիվների բացում, վարկերի տրամադրում, ավանդների ներգրավում և այլն), հավելվածն ակտիվանում է ավտոմատ կերպով՝ «Միայն դիտելու» հնարավորությամբ Համակարգեր մուտք գործելու տվյալները (Login, Password) առկա են ծառայությունների մատուցման պայմանագրերում Պայմանագրերում առկա է նաև QR կոդի տեսքով հղում՝ հավելվածը App Store-ից կամ Play Store-ից ներբեռնելու համար'
                        )}
                      </li>
                      <li>
                        {t(
                          'Ցանկության դեպքում կարող եք ակտիվացնել հավելվածը՝ «Դիտելու և գործարքներ կատարելու» հնարավորությամբ'
                        )}
                      </li>
                      <li>
                        {t(
                          'Եթե արդեն օգտվում եք մեր ծառայություններից, ապա կարող եք դիմել մեզ և ակտիվացնել հավելվածը՝ «Միայն դիտելու» կամ «Դիտելու և գործարքներ կատարելու» հնարավորությամբ'
                        )}
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Փաստաթղթերի բաժին */}
          <section className="space-y-4 pt-4 sm:pt-6 min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
              {t('Փաստաթղթեր')}
            </h2>

            <div className="space-y-3 min-w-0">
              {documents.map((docTitle, index) => (
                <a
                  key={index}
                  href="#download"
                  className="flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-200 transition group shadow-sm min-w-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 bg-purple-50 text-[#6200ee] rounded-lg group-hover:bg-[#6200ee] group-hover:text-white transition shrink-0">
                      <FileText size={20} />
                    </div>
                    <span className="text-xs sm:text-base font-medium text-gray-800 break-words">
                      {docTitle}
                    </span>
                  </div>
                  <div className="text-gray-400 group-hover:text-[#6200ee] transition shrink-0">
                    ⬇
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Ֆութերի կցումը import-ով */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}