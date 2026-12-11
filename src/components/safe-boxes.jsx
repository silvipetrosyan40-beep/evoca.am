import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, FileText, Download } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function SafeBoxesPage() {
  const { t } = useTranslation();

  const standardRates = [
    {
      period: '14 օր',
      small: '5,000 ՀՀ դրամ',
      medium: '7,000 ՀՀ դրամ',
      large: '10,000 ՀՀ դրամ',
    },
    {
      period: '1 ամիս',
      small: '7,000 ՀՀ դրամ',
      medium: '10,000 ՀՀ դրամ',
      large: '12,000 ՀՀ դրամ',
    },
    {
      period: '3 ամիս',
      small: '10,000 ՀՀ դրամ',
      medium: '15,000 ՀՀ դրամ',
      large: '20,000 ՀՀ դրամ',
    },
    {
      period: '6 ամիս',
      small: '15,000 ՀՀ դրամ',
      medium: '20,000 ՀՀ դրամ',
      large: '25,000 ՀՀ դրամ',
    },
    {
      period: '12 ամիս',
      small: '30,000 ՀՀ դրամ',
      medium: '40,000 ՀՀ դրամ',
      large: '50,000 ՀՀ դրամ',
    },
    {
      period: 'Երկարաժամկետ',
      small: 'պայմանագրային',
      medium: 'պայմանագրային',
      large: 'պայմանագրային',
      isContractual: true,
    },
  ];

  const foreignRates = [
    {
      period: '14 օր',
      small: '25,000 ՀՀ դրամ',
      medium: '35,000 ՀՀ դրամ',
      large: '50,000 ՀՀ դրամ',
    },
    {
      period: '1 ամիս',
      small: '35,000 ՀՀ դրամ',
      medium: '50,000 ՀՀ դրամ',
      large: '60,000 ՀՀ դրամ',
    },
    {
      period: '3 ամիս',
      small: '50,000 ՀՀ դրամ',
      medium: '75,000 ՀՀ դրամ',
      large: '100,000 ՀՀ դրամ',
    },
    {
      period: '6 ամիս',
      small: '75,000 ՀՀ դրամ',
      medium: '100,000 ՀՀ դրամ',
      large: '125,000 ՀՀ դրամ',
    },
    {
      period: '12 ամիս',
      small: '100,000 ՀՀ դրամ',
      medium: '125,000 ՀՀ դրամ',
      large: '150,000 ՀՀ դրամ',
    },
    {
      period: 'Երկարաժամկետ',
      small: 'պայմանագրային',
      medium: 'պայմանագրային',
      large: 'պայմանագրային',
      isContractual: true,
    },
  ];

  const extraFees = [
    {
      label: 'Պահարանի բանալու կորուստ կամ վնասում',
      value: '20,000 ՀՀ դրամ',
    },
    {
      label: 'Պահարանի վնասում',
      value: 'Հասցված վնասի եռապատիկը',
    },
    {
      label: 'Պայմանագրի ժամկետի ավարտին բանալու չհանձնում',
      value: 'Յուրաքանչյուր ուշացած օրվա համար 1000 ՀՀ դրամ',
    },
    {
      label: 'Իրերը Բանկի այլ տարածքում պահպանելու վճար',
      value: 'Ի պահ ընդունված յուրաքանչյուր օրվա համար 1000 ՀՀ դրամ',
    },
  ];

  const documentsList = [
    'Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.',
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <Header />

      <main className="flex-grow min-w-0">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-7 sm:space-y-10 min-w-0">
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
              {t('Պահատուփեր')}
            </span>
          </nav>

          {/* Վերնագիր և նկարի բլոկ */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-8 p-4 sm:p-6 bg-gray-50/60 rounded-2xl sm:rounded-3xl border border-gray-100 min-w-0">
            <div className="space-y-2.5 sm:space-y-4 md:w-1/2 w-full min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight break-words">
                {t('Անհատական պահատուփեր')}
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words">
                {t(
                  'Հայաստանի ռեզիդենտ և ոչ ռեզիդենտ ֆիզիկական անձանց առաջարկում ենք արժեքավոր իրերը պահպանելու հուսալի և անվտանգ միջոց՝ չհրկիզվող անհատական պահատուփեր։'
                )}
              </p>
            </div>

            <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-md bg-purple-900 md:w-1/2 w-full shrink-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/17738350520558/780x585.jpg"
                alt={t('Անհատական պահատուփեր')}
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

          {/* Ներածական տեքստեր */}
          <section className="space-y-3 sm:space-y-4 text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed break-words min-w-0">
            <p>
              {t(
                'Պահատուփերի պարունակությունը միայն ձեր գաղտնիքն է։ Դրանցում կարող եք պահել Ձեզ համար արժեք ներկայացնող ցանկացած իր (դրամ, արժեթղթեր, թանկարժեք մետաղներ և քարեր, ոսկերչական իրեր, արվեստի գործեր, ֆոտո և տեսաժապավեններ, մագնիսական կրիչներ և այլն)։'
              )}
            </p>
            <p>
              {t(
                'Պահատուփերը գտնվում են առանձնացված տարածքում՝ շուրջօրյա հսկողության ներքո։ Դրանք զինված են միջազգային չափանիշներին համապատասխան անվտանգության միջոցներով և պաշտպանված են մեխանիկական ու քիմիական ազդեցություններից։ Յուրաքանչյուր գործարքի ժամանակ, պահատուփերի առանձնացված տարածքում կարող եք գտնվել մինչև 15 րոպե։'
              )}
            </p>
            <p className="font-semibold text-gray-900">
              {t('Առաջարկում ենք 3 չափսի պահատուփեր՝ փոքր, միջին, մեծ։')}
            </p>
            <p>
              {t(
                'Պահատուփերը փակվում են 2 բանալիով, որոնցից մեկը տրամադրում ենք ձեզ, իսկ մյուսը պահվում է մեզ մոտ (պահատուփը հնարավոր է բացել միայն երկու բանալիների միաժամանակյա կիրառմամբ)։ Ձեզ տրամադրված բանալիի օրինակը պարտավոր եք վերադարձնել՝ պահատուփի վարձակալության պայմանագրի գործողության ժամկետի վերջում։'
              )}
            </p>
            <p>
              {t(
                'Պահատուփերը վարձակալության ենք տրամադրում անհատական պայմանագրի հիման վրա, ձեր նախընտրած վարձակալության ժամկետով։ Վարձակալման գինը կախված է պահարանի չափից և ժամկետից՝ ըստ մեր սակագների։'
              )}
            </p>
            <p>
              {t(
                '12 ամսից երկար ժամկետով վարձակալելու դեպքում պահատուփերի սակագները սահմանվում են պայմանագրային կարգով։'
              )}
            </p>
            <p className="font-semibold text-gray-950">
              {t(
                'Անհատական պահատուփից կարելի է օգտվել միայն մեր սպասարկման օրերին և ժամերին։'
              )}
            </p>
          </section>

          {/* Սակագներ - Աղյուսակ 1 */}
          <section className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#6200ee] leading-snug break-words">
              {t('Չհրկիզվող անհատական պահարանների վարձակալման սակագներ')}
            </h2>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full min-w-[460px] border-collapse text-left text-[11px] sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/50">
                    <th className="p-2 sm:p-3 border-b border-gray-200 font-semibold text-gray-700">
                      {t('Ժամկետ')}
                    </th>
                    <th
                      className="p-2 sm:p-3 border-b border-gray-200 font-semibold text-gray-700 text-center"
                      colSpan={3}
                    >
                      {t('Պահարանի չափերը')}
                    </th>
                  </tr>
                  <tr className="bg-purple-50/30">
                    <th className="p-2 sm:p-3 border-b border-gray-200"></th>
                    <th className="p-2 sm:p-3 border-b border-gray-200 text-center font-medium text-gray-600">
                      {t('Փոքր')}
                    </th>
                    <th className="p-2 sm:p-3 border-b border-gray-200 text-center font-medium text-gray-600">
                      {t('Միջին')}
                    </th>
                    <th className="p-2 sm:p-3 border-b border-gray-200 text-center font-medium text-gray-600">
                      {t('Մեծ')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150">
                  {standardRates.map((row, index) => (
                    <tr key={index}>
                      <td className="p-2 sm:p-3 font-medium">{t(row.period)}</td>
                      <td
                        className={`p-2 sm:p-3 text-center ${
                          row.isContractual ? 'text-gray-500 italic' : ''
                        }`}
                      >
                        {t(row.small)}
                      </td>
                      <td
                        className={`p-2 sm:p-3 text-center ${
                          row.isContractual ? 'text-gray-500 italic' : ''
                        }`}
                      >
                        {t(row.medium)}
                      </td>
                      <td
                        className={`p-2 sm:p-3 text-center ${
                          row.isContractual ? 'text-gray-500 italic' : ''
                        }`}
                      >
                        {t(row.large)}
                      </td>
                    </tr>
                  ))}
                  {extraFees.map((fee, index) => (
                    <tr key={`std-fee-${index}`} className="bg-gray-50/50">
                      <td
                        className="p-2 sm:p-3 font-semibold text-gray-800 break-words"
                        colSpan={2}
                      >
                        {t(fee.label)}
                      </td>
                      <td
                        className="p-2 sm:p-3 text-center font-semibold text-gray-800 break-words"
                        colSpan={2}
                      >
                        {t(fee.value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Սակագներ - Աղյուսակ 2 (Օտարերկրյա քաղաքացիների համար) */}
          <section className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#6200ee] leading-snug break-words">
              {t(
                'Չհրկիզվող անհատական պահարանների վարձակալում օտարերկրյա քաղաքացիների համար'
              )}
            </h2>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full min-w-[460px] border-collapse text-left text-[11px] sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/50">
                    <th className="p-2 sm:p-3 border-b border-gray-200 font-semibold text-gray-700">
                      {t('Ժամկետ')}
                    </th>
                    <th
                      className="p-2 sm:p-3 border-b border-gray-200 font-semibold text-gray-700 text-center"
                      colSpan={3}
                    >
                      {t('Պահարանի չափերը')}
                    </th>
                  </tr>
                  <tr className="bg-purple-50/30">
                    <th className="p-2 sm:p-3 border-b border-gray-200"></th>
                    <th className="p-2 sm:p-3 border-b border-gray-200 text-center font-medium text-gray-600">
                      {t('Փոքր')}
                    </th>
                    <th className="p-2 sm:p-3 border-b border-gray-200 text-center font-medium text-gray-600">
                      {t('Միջին')}
                    </th>
                    <th className="p-2 sm:p-3 border-b border-gray-200 text-center font-medium text-gray-600">
                      {t('Մեծ')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150">
                  {foreignRates.map((row, index) => (
                    <tr key={index}>
                      <td className="p-2 sm:p-3 font-medium">{t(row.period)}</td>
                      <td
                        className={`p-2 sm:p-3 text-center ${
                          row.isContractual ? 'text-gray-500 italic' : ''
                        }`}
                      >
                        {t(row.small)}
                      </td>
                      <td
                        className={`p-2 sm:p-3 text-center ${
                          row.isContractual ? 'text-gray-500 italic' : ''
                        }`}
                      >
                        {t(row.medium)}
                      </td>
                      <td
                        className={`p-2 sm:p-3 text-center ${
                          row.isContractual ? 'text-gray-500 italic' : ''
                        }`}
                      >
                        {t(row.large)}
                      </td>
                    </tr>
                  ))}
                  {extraFees.map((fee, index) => (
                    <tr key={`for-fee-${index}`} className="bg-gray-50/50">
                      <td
                        className="p-2 sm:p-3 font-semibold text-gray-800 break-words"
                        colSpan={2}
                      >
                        {t(fee.label)}
                      </td>
                      <td
                        className="p-2 sm:p-3 text-center font-semibold text-gray-800 break-words"
                        colSpan={2}
                      >
                        {t(fee.value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] sm:text-xs text-gray-500 italic pt-1 break-words">
              {t('Նշում - Միջնորդավճարները ներկայացված են ներառյալ ԱԱՀ։')}
            </p>
          </section>

          {/* Փաստաթղթերի բաժին */}
          <section className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-gray-150 min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-6">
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
                    <span className="text-xs sm:text-sm md:text-base font-medium text-gray-850 break-words leading-snug">
                      {t(docTitle)}
                    </span>
                  </div>
                  <div className="text-[#6200ee] hover:text-purple-700 transition shrink-0">
                    <Download size={18} className="sm:w-5 sm:h-5" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}