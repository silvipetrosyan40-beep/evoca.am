import React from 'react';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function CustomerResidencyPage() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <Header />

      <main className="flex-grow min-w-0">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8 min-w-0">
          {/* Գլխավոր վերնագիր */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#6200ee] leading-snug break-words">
            {t('Հաճախորդի ռեզիդենտության չափանիշներ')}
          </h1>

          {/* Բաժին 1 */}
          <div className="space-y-3 sm:space-y-4 min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('Ո՞վ է համարվում ՀՀ ռեզիդենտ։')}
            </h2>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed break-words">
              {t('Ձեր ռեզիդենտության կարգավիճակը որոշվում է՝ հաշվի առնելով երկու կարևոր հանգամանք։')}
            </p>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base break-words">
              {t('Դուք համարվում եք ՀՀ ռեզիդենտ, եթե՝')}
            </p>

            <ul className="list-disc pl-4 sm:pl-5 space-y-2 text-xs sm:text-sm md:text-base text-gray-700 break-words">
              <li>
                {t('տվյալ հարկային տարում ՀՀ-ում գտնվել եք')}{' '}
                <strong>{t('183 և ավել օր')}</strong>
                {t('։')}
              </li>
              <li>
                {t('Ձեր')}{' '}
                <strong>{t('կենսական շահերի կենտրոնը ՀՀ-ում է')}</strong>
                {t('։')}
              </li>
            </ul>

            <p className="text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed pt-1 sm:pt-2 break-words">
              {t(
                'Կենսական շահերի կենտրոնը գնահատելիս կարող են հաշվի առնվել, օրինակ, Ձեր ընտանիքի բնակության վայրը, մշտական բնակության վայրը, հիմնական աշխատանքը կամ բիզնեսը, գույքը, եկամուտների աղբյուրներն ու տնտեսական գործունեությունը։'
              )}
            </p>
          </div>

          {/* Բաժին 2 */}
          <div className="space-y-3 sm:space-y-4 pt-4 border-t border-gray-100 min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-[#6200ee] leading-snug break-words">
              {t('ՀՀ ռեզիդենտ չե՞ք։')}
            </h2>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base break-words">
              {t(
                'Դուք այլ երկրի քաղաքացի եք և չեք համապատասխանում ՀՀ ռեզիդենտության չափանիշներին։'
              )}
            </p>
            <p className="text-gray-700 text-xs sm:text-sm md:text-base break-words">
              {t('Բանկի հաճախորդ կարող եք դառնալ, եթե բավարարում եք ստորև նշված պայմաններից')}{' '}
              <strong>{t('առնվազն մեկին')}</strong>
              {t('։')}
            </p>
          </div>

          {/* Ցանկ 1 */}
          <div className="space-y-4 pt-1 sm:pt-2 min-w-0">
            <div className="space-y-1.5 sm:space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-snug break-words">
                <span className="text-[#6200ee] mr-1.5 sm:mr-2">1.</span>{' '}
                {t('Անշարժ գույք ՀՀ-ում')}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 pl-4 sm:pl-6 leading-relaxed break-words">
                {t(
                  'ՀՀ-ում ունեք անշարժ գույք և դրա նկատմամբ սեփականության իրավունքը հաստատող գրանցման վկայական։'
                )}
              </p>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-snug break-words">
                <span className="text-[#6200ee] mr-1.5 sm:mr-2">2.</span>{' '}
                {t('Ավանդ՝ առնվազն 6 ամիս ժամկետով')}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 pl-4 sm:pl-6 leading-relaxed break-words">
                {t(
                  'Evocabank-ում պատրաստվում եք ներդնել առնվազն 6 ամիս ժամկետով ավանդ հետևյալ սահմանաչափերով՝'
                )}
              </p>

              <ul className="list-disc pl-8 sm:pl-11 space-y-1.5 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700 break-words">
                <li>{t('20,000 ԱՄՆ դոլար,')}</li>
                <li>{t('20,000 եվրո,')}</li>
                <li>{t('1,500,000 ՌԴ ռուբլի')}</li>
                <li>{t('կամ դրանց համարժեք ՀՀ դրամ։')}</li>
              </ul>
            </div>
          </div>

          {/* Ցանկ 2 */}
          <div className="space-y-4 pt-1 sm:pt-2 min-w-0">
            <div className="space-y-1.5 sm:space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-snug break-words">
                <span className="text-[#6200ee] mr-1.5 sm:mr-2">1.</span>{' '}
                {t('Անհատ ձեռնարկատեր ՀՀ-ում')}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 pl-4 sm:pl-6 leading-relaxed break-words">
                {t(
                  'ՀՀ-ում գրանցված եք որպես անհատ ձեռնարկատեր և ունեք համապատասխան գրանցման վկայական։'
                )}
              </p>
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-snug break-words">
                <span className="text-[#6200ee] mr-1.5 sm:mr-2">2.</span>{' '}
                {t('Մասնակից կամ բաժնետեր ՀՀ-ում գրանցված ընկերությունում')}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 pl-4 sm:pl-6 leading-relaxed break-words">
                {t(
                  'ՀՀ-ում գրանցված ընկերության բաժնետեր եք, և այդ կարգավիճակը հաստատված է համապատասխան փաստաթղթերով։'
                )}
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}