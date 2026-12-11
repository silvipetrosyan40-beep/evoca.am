import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  const bondTypes = [
    {
      title: 'Զեղչատոկոսային',
      text: '– ձեռք է բերվում անվանական արժեքից ցածր արժեքով (զեղչով), մարվում է անվանականով: Օրինակ՝ եթե գնեք ԱՄՆ գանձապետական զեղչատոկոսային պարտատոմսեր (UST-Bill) 100,000 ԱՄՆ դոլար անվանական արժեքով, ձեռքբերման պահին Դուք կվճարեք ավելի փոքր գումար, ենթադրենք՝ 99,000 ԱՄՆ դոլար, իսկ պարտատոմսի մարման օրը կստանաք 100,000 ԱՄՆ դոլար, և Ձեր եկամուտը կլինի 100,000-99,000=1000 ԱՄՆ դոլար տարբերության չափով:',
    },
    {
      title: 'Արժեկտրոնային',
      text: '– կատարվում են արժեկտրոնային վճարումներ սահմանված ժամանակացույցով՝ հաշվարկված անվանական արժեքի նկատմամբ: Օրինակ՝ եթե ձեռք բերեք 10 մլն դրամ անվանական արժեքով 10% արժեկտրոնային եկամտաբերությամբ պարտատոմս, որի արժեկտրոնները վճարվում են տարեկան կտրվածքով, պարտատոմսի ժամկետի ընթացքում տարեկան կստանաք 1 մլն դրամ արժեկտրոն, իսկ պարտատոմսի մարման օրը՝ նաև անվանական 10 մլն դրամը:',
    },
  ];

  const startSteps = [
    'Դարձեք Բանկի հաճախորդ,',
    'Բացեք Բրոքերային հաշիվ,',
    'Ներբեռնեք հավելվածը,',
    'Համալրեք հաշիվը,',
    'Կատարեք ներդրումներ,',
    'Ստացեք եկամուտներ:',
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-12 min-w-0">
        {/* 1. Վերադարձի կոճակ և Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5 sm:pb-6 min-w-0">
          {/* «Վերադառնալ» կոճակ */}
          <Link
            to="/blog/investment"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base leading-none">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-gray-500 font-medium overflow-x-auto max-w-full pb-1 sm:pb-0"
          >
            <Link to="/" className="hover:text-purple-700 transition-colors flex items-center shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/hy/blog" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Բլոգ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/blog/investment" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Ներդրումներ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs">
              {t('Փոքր քայլերով դեպի մեծ եկամուտներ')}
            </span>
          </nav>
        </div>

        {/* 2. Վերնագրի և մեծ նկարի բլոկ */}
        <div className="relative min-w-0">
          {/* Ձախ կողմի սոցիալական կոճակներ (Desktop-ի համար) */}
          <div className="hidden lg:flex flex-col space-y-2 absolute -left-14 top-0">
            <a
              href="#facebook"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">f</span>
            </a>
            <a
              href="#linkedin"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">in</span>
            </a>
            <a
              href="#instagram"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">ig</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/blog/investment"
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-purple-900 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-sm md:text-base tracking-wide group-hover:text-purple-700 transition-colors">
                  {t('Ներդրումներ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Փոքր քայլերով դեպի մեծ եկամուտներ')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t('Ինչպե՞ս կատարել ներդրումներ։ Ինչպիսի՞ ներդրող եք Դուք։ Ո՞րն է Ձեր ներդրումային ոճը։ Այս և շատ այլ հարցերի պատասխաններ կգտնեք մեր նոր բլոգում։')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                11.04.2024
              </p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17128187874533/780x585.jpg"
                  alt={t('Փոքր քայլերով դեպի մեծ եկամուտներ')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
          <blockquote className="border-l-4 border-purple-700 pl-3.5 sm:pl-4 italic text-purple-900 font-medium break-words">
            {t('"Never depend on a single income. Make an investment to create a second source."')}
            <br />
            <span className="text-xs sm:text-sm font-bold not-italic">
              {t('— Warren Buffett')}
            </span>
          </blockquote>

          <p className="break-words">
            {t('ԱՄՆ-ում շուրջ 158 մլն մարդ՝ չափահաս բնակչության մոտ 61%-ը, ներդրումներ է կատարում բաժնետոմսերում, իսկ ըստ Հայաստանի ֆոնդային բորսայի հաշվետվությունների՝ միայն պետական պարտատոմսերով 2023 թվականի ընթացքում բորսայում կնքվել են ավելի քան 90 մլրդ, իսկ կորպորատիվ պարտատոմսերով՝ 45 մլրդ ՀՀ դրամ ծավալով գործարքներ:')}
          </p>

          <p className="break-words">
            {t('Իսկ Դուք երբե՞ւ մտածել եք ներդրումներ կատարելու մասին:')}
          </p>

          <p className="break-words">
            {t('Բաժնետոմսերը, պարտատոմսերը, ֆոնդերի փայերը (ETF) ամենատարածված ներդրումային ակտիվներից են ամբողջ աշխարհում: Եկեք հասկանանք՝ ինչ են դրանք ու ինչով են տարբերվում միմյանցից, և թե որն է Ձեզ համար դրանցից ամենանպատակահարմար ներդրումային ակտիվը:')}
          </p>

          <section className="space-y-3 pt-2 min-w-0">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
              {t('Պարտատոմսեր')}
            </h3>
            <p className="break-words">
              {t('Պարտատոմսը ցածր ռիսկային արժեթուղթ է: Ձեռք բերելով պարտատոմս՝ Դուք իրավունք եք ստանում նշված ժամկետում պարտատոմս թողարկած անձից ստանալ պարտատոմսի անվանական արժեքը, ինչպես նաև տոկոս: Տարբերում ենք երկու հիմնական տեսակ՝')}
            </p>

            <ul className="space-y-3 pl-2">
              {bondTypes.map((bond) => (
                <li key={bond.title} className="flex items-start space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2.5 shrink-0"></span>
                  <span className="break-words">
                    <strong className="text-purple-700">{t(bond.title)}</strong> {t(bond.text)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3 pt-2 min-w-0">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
              {t('Բաժնետոմսեր')}
            </h3>
            <p className="break-words">
              {t('Բաժնետոմսեր ձեռք բերելով ոչ միայն կարող եք եկամուտ ստանալ դրանց գնի աճից, այլ նաև այն տալիս է կազմակերպության շահույթից մասնաբաժին ստանալու իրավունք, եթե կազմակերպությունը կայացնի շահաբաժինների վճարման որոշում: Ի տարբերություն պարտատոմսերի՝ բաժնետոմսերում ներդրումը ավելի ռիսկային է. դրանք չունեն պարտատոմսերի նման հստակ սահմանված մարման ու դրամական հոսքերի ժամանակացույց:')}
            </p>
          </section>

          <section className="space-y-3 pt-2 min-w-0">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 break-words">
              {t('ETF (ֆոնդի փայեր)')}
            </h3>
            <p className="break-words">
              {t('ETF-ները, բաժնետոմսերի համեմատ, ավելի մշակված և ցածր ռիսկային ներդրումային ակտիվներ են, քանի որ հնարավորություն են տալիս կատարել զամբյուղային ներդրումներ. Դուք գնում եք ֆոնդի փայ, որը ներդրումներ է կատարում իր ռազմավարությանը համապատասխանող բազմաթիվ ակտիվներում, այսինքն՝ ոչ մեծ գումարով կարողանում եք ապահովել նաև պորտֆելի դիվերսիֆիկացիա:')}
            </p>
          </section>

          <p className="pt-2 break-words">
            {t('Կատարելով նախապես կշռադատված ու գրագետ ներդրումներ՝ թույլ են տալիս, որ Ձեր գումարն աշխատի Ձեր փոխարեն:')}
          </p>

          <div className="pt-6 border-t border-purple-100 space-y-4 min-w-0">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-purple-700 text-center break-words">
              {t('EvocaINVEST. Նոր եկամուտների ժամանակն է')}
            </h3>
            <p className="text-center break-words">
              <strong className="text-purple-700">{t('EvocaINVEST')}</strong>{' '}
              {t('հավելվածի միջոցով կարող եք կատարել ներդրումներ մի շարք միջազգային ֆինանսական շուկաներում:')}
            </p>
            <p className="text-center break-words">
              <strong className="text-purple-700">{t('EvocaINVEST')}</strong>
              {t('-ը հասանելի է web և mobile հավելվածի (App Store և Google Play) տարբերակներով:')}
            </p>

            <ul className="space-y-2 max-w-md mx-auto pl-2">
              {startSteps.map((step) => (
                <li key={step} className="flex items-start space-x-3">
                  <span className="w-2 h-2 rounded-full bg-purple-700 mt-2.5 shrink-0"></span>
                  <span className="break-words">{t(step)}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-purple-50 space-y-3 text-center min-w-0">
              <p className="font-bold text-purple-700 break-words">
                {t('Հարցերի և մանրամասների համար՝')}
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="tel:+37410205555" className="text-purple-700 font-bold hover:underline break-all">
                    +374-10-20-55-55
                  </a>
                </li>
                <li>
                  <a href="mailto:invest@evoca.am" className="text-purple-700 font-bold hover:underline break-all">
                    invest@evoca.am
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Քարտ 1 */}
            <Link
              to="/blog/investment/evocainvest-tools"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17186317173483/428x321.jpg"
                  alt={t('EvocaINVEST. ինչպե՞ս կատարել գործարքներ')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('EvocaINVEST. ինչպե՞ս կատարել գործարքներ')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">17.06.2024</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/blog/investment/stages-of"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17159356763697/428x321.jpg"
                  alt={t('Ինչպե՞ս կառավարել պորտֆելը։ Պորտֆելի կառավարման 3 փուլերը')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Ինչպե՞ս կառավարել պորտֆելը։ Պորտֆելի կառավարման 3 փուլերը')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">17.05.2024</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/blog/investment/investment-decisions"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/blogs/1/17138737784517/428x321.jpg"
                  alt={t('Ներդրումների կարելիներն ու չի կարելիները')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Ներդրումների կարելիներն ու չի կարելիները')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">23.04.2024</span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}