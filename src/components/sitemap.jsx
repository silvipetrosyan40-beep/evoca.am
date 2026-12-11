import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, MapPin } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function SitemapPage() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      {/* Հեդերի կցումը import-ով */}
      <Header />

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow min-w-0">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-7 sm:space-y-10 text-center min-w-0">
          {/* Հացաշարք (Breadcrumbs) */}
          <nav className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <Link
              to="/"
              className="hover:text-[#6200ee] flex items-center no-underline text-gray-600"
            >
              <span>🏠</span>
            </Link>
            <ChevronRight size={14} className="text-gray-400 shrink-0" />
            <span className="text-gray-700 font-medium break-words">
              {t('Կայքի քարտեզ')}
            </span>
          </nav>

          {/* Ընթացիկ էջի նշիչ */}
          <div className="space-y-2.5 sm:space-y-3 min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-[#6200ee] text-xs sm:text-sm font-semibold">
              <MapPin size={15} className="shrink-0" />
              <span>
                {t('Դուք գտնվում եք՝')} <strong>{t('Կայքի քարտեզ')}</strong>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight break-words">
              {t('Կայքի քարտեզ')}
            </h1>
          </div>

          {/* Բովանդակության ցանց (2 սյունակով, կենտրոնացված) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 min-w-0">
            {/* ՁԱԽ ՍՅՈՒՆԱԿ */}
            <div className="space-y-8 sm:space-y-12 min-w-0">
              {/* Անհատ */}
              <div className="space-y-3.5 sm:space-y-4 min-w-0">
                <div className="border-b border-gray-200 pb-2">
                  <a
                    href="/hy/loans"
                    className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                  >
                    {t('Անհատ')}
                  </a>
                </div>

                <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm break-words">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/loans"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Վարկեր')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/loans"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Վարկեր')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/loans/credit-history"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Վարկային պատմություն և սքոր')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/loans/important-info"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Կարևոր տեղեկատվություն')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/cards"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Քարտեր')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/cards"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Քարտեր')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/cards-provision-and-service"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Քարտերի տրամադրում և սպասարկում')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/pension-cards"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Սոցիալական ապահովության վճարային քարտեր')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/deposits"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Ավանդներ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/deposits"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ավանդներ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/deposits-important-information"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Կարևոր տեղեկատվություն')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/accounts"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Հաշիվներ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/accounts"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Evoca խնայողական հաշիվ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/account-opening-service"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Հաշիվների բացում և սպասարկում')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/unallocated-metal-accounts"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Առարկայազուրկ մետաղական հաշիվներ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/remote-service-for-non-resident-clients"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/transfers"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Փոխանցումներ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/transfers"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Դրամական փոխանցումներ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/payment-systems"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Վճարային համակարգեր')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/securities"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Արժեթղթեր')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/securities"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ներդրումային ծառայություններ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/bonds"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Պարտատոմսեր')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/repo-services"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('ՀԿԳ ծառայություններ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/repo-reverse-repo"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/evocalnvest"
                          className="hover:text-[#6200ee] transition"
                        >
                          EvocaINVEST
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2 space-y-2">
                    <p>
                      <a
                        href="/salary"
                        className="font-bold text-gray-900 hover:text-[#6200ee] transition"
                      >
                        EvocaSALARY
                      </a>
                    </p>
                    <p>
                      <a
                        href="/evocatouch"
                        className="font-bold text-gray-900 hover:text-[#6200ee] transition"
                      >
                        EvocaTOUCH
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Բիզնես */}
              <div className="space-y-3.5 sm:space-y-4 min-w-0">
                <div className="border-b border-gray-200 pb-2">
                  <a
                    href="/hy/business"
                    className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                  >
                    {t('Բիզնես')}
                  </a>
                </div>

                <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-sm break-words">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/business"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Վարկեր')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/business"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Բիզնես վարկեր')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/leasing-evoca"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Լիզինգ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/leasing-evoca"
                          className="hover:text-[#6200ee] transition"
                        >
                          Evoca Leasing
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/special-offer"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Հատուկ առաջարկ')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/business-account-opening-and-services"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Հաշիվներ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/business-account-opening-and-services"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Հաշիվների բացում և սպասարկում')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/business-unallocated-metal-accounts"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Առարկայազուրկ մետաղական հաշիվներ')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/business-classical-deposit"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Ավանդներ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/business-classical-deposit"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Դասական ավանդ')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/business-investment-services"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Արժեթղթերի շուկա')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/business-investment-services"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ներդրումային ծառայություններ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/business-bonds"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Պարտատոմսեր')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/business-repo-services"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('ՀԿԳ ծառայություններ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/business-repo-reverse"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/business-evocainvest"
                          className="hover:text-[#6200ee] transition"
                        >
                          EvocaINVEST
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/guarantee"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Առևտրի ֆինանսավորում')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/guarantee"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Երաշխիք')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/factoring-finance"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ֆակտորինգային ֆինանսավորում')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/letter-of-credit"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ակրեդիտիվ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/documentary-collection"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Ինկասո')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/v-pos-terminal"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Դիջիթալ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/v-pos-terminal"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('V-POS Տերմինալ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/pos-terminal"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('POS Տերմինալ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/tariffs"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Սակագներ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/terminal-application"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Տերմինալի տեղադրման հայտ')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/evoca-mobile-pos"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Evoca Mobile POS՝ mPOS')}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-1.5">
                      <a
                        href="/hy/individual-safe-deposit-boxes"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Այլ')}
                      </a>
                    </h3>
                    <ul className="space-y-1.5 text-gray-600">
                      <li>
                        <a
                          href="/hy/individual-safe-deposit-boxes"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Պահատուփեր')}
                        </a>
                      </li>
                      <li>
                        <a
                          href="/hy/transfers"
                          className="hover:text-[#6200ee] transition"
                        >
                          {t('Փոխանցումներ')}
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Ակնթարթային վճարումներ */}
              <div className="border-b border-gray-200 pb-2">
                <a
                  href="/hy/akntartayinvcharumner"
                  className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                >
                  {t('Ակնթարթային վճարումներ')}
                </a>
              </div>

              {/* Մեր մասին */}
              <div className="space-y-3.5 sm:space-y-4 min-w-0">
                <div className="border-b border-gray-200 pb-2">
                  <a
                    href="/hy/about"
                    className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                  >
                    {t('Մեր մասին')}
                  </a>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-600 break-words">
                  <li>
                    <a
                      href="/hy/about"
                      className="font-bold text-gray-900 hover:text-[#6200ee] transition"
                    >
                      {t('Evoca-ի մասին')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Ընդհանուր')}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* ԱՋ ՍՅՈՒՆԱԿ */}
            <div className="space-y-8 sm:space-y-12 text-xs sm:text-sm break-words min-w-0">
              {/* Ընդհանուր ենթաբաժիններ */}
              <div className="space-y-5 sm:space-y-6">
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <a
                      href="/hy/about/structure"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Կառուցվածք')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/shareholders"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Բաժնետերեր')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/management"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Ղեկավարություն')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/partners"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Գործընկերներ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/awards"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Մրցանակներ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/csr"
                      className="hover:text-[#6200ee] transition"
                    >
                      CSR
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/group"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Էվոկա ֆինանսական խումբ')}
                    </a>
                  </li>
                </ul>

                <div className="space-y-2">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                    <a
                      href="/hy/about/tariffs"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Սակագներ')}
                    </a>
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      <a
                        href="/hy/about/tariffs"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Վարկեր ֆիզիկական անձանց')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/tariffs/corporate-loans"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Վարկեր իրավաբանական անձանց')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/tariffs/commissions"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Միջնորդավճարների սակագները')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/tariffs/deposits"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Ավանդների սակագները')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/tariffs/archive"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Արխիվ')}
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                    <a
                      href="/hy/about/reports"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հաշվետվություններ')}
                    </a>
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      <a
                        href="/hy/about/reports"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Աուդիտորական եզրակացություն')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/reports/financial"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Ֆինանսական հաշվետվություններ')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/reports/investors"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Ներդրողների համար')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/reports/semiannual"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Կիսամյակային հաշվետվություններ')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/about/reports/annual"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Տարեկան հաշվետվություններ')}
                      </a>
                    </li>
                  </ul>
                </div>

                <p>
                  <a
                    href="/hy/about/announcements"
                    className="font-bold text-gray-900 text-sm sm:text-base hover:text-[#6200ee] transition"
                  >
                    {t('Հայտարարություններ')}
                  </a>
                </p>
              </div>

              {/* Նորություններ */}
              <div className="border-b border-gray-200 pb-2">
                <a
                  href="/all-news"
                  className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                >
                  {t('Նորություններ')}
                </a>
              </div>

              {/* Բլոգ */}
              <div className="border-b border-gray-200 pb-2">
                <a
                  href="/hy/blog"
                  className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                >
                  {t('Բլոգ')}
                </a>
              </div>

              {/* Կարիերա */}
              <div className="space-y-3.5 sm:space-y-4">
                <div className="border-b border-gray-200 pb-2">
                  <a
                    href="/hy/career"
                    className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                  >
                    {t('Կարիերա')}
                  </a>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900">
                    <a
                      href="/hy/career"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Evoca Լայֆ')}
                    </a>
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      <a
                        href="/hy/career"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Մշակույթ')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/career-benefits"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Առավելություններ')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/career-faq"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Հաճախ տրվող հարցեր')}
                      </a>
                    </li>
                  </ul>

                  <h3 className="font-bold text-gray-900 pt-2">
                    <a
                      href="/hy/work-at-evoca"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Աշխատանք և պրակտիկա')}
                    </a>
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      <a
                        href="/hy/work-at-evoca"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Աշխատանք Evoca-ում')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/career/internship"
                        className="hover:text-[#6200ee] transition"
                      >
                        {t('Ուսումնական պրակտիկա')}
                      </a>
                    </li>
                    <li>
                      <a
                        href="/hy/career/evocabridge"
                        className="hover:text-[#6200ee] transition"
                      >
                        EvocaBRIDGE
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Բանկի մասին */}
              <div className="space-y-3.5 sm:space-y-4">
                <div className="border-b border-gray-200 pb-2">
                  <a
                    href="/hy/about"
                    className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                  >
                    {t('Բանկի մասին')}
                  </a>
                </div>
                <ul className="space-y-2 font-semibold text-gray-800">
                  <li>
                    <a
                      href="/hy/about"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Մեր մասին')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/management"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Ղեկավարություն')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/shareholders"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Բաժնետերեր')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/reports"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հաշվետվություններ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/regulations"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Իրավական ակտեր')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/tariffs"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Սակագներ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/property"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Օտարվող գույք')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/developers"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Կառուցապատողներ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/partner-salons"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Գործընկեր ավտոսրահներ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/tariffs/archive"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Սակագների արխիվ')}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Օգտակար հղումներ */}
              <div className="space-y-3.5 sm:space-y-4">
                <div className="border-b border-gray-200 pb-2">
                  <a
                    href="/hy/customer-rights"
                    className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                  >
                    {t('Օգտակար հղումներ')}
                  </a>
                </div>
                <ul className="space-y-2 font-semibold text-gray-800">
                  <li>
                    <a
                      href="/hy/customer-rights"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/residency-criteria"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հաճախորդի ռեզիդենտության չափանիշներ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/regulation"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Կարգավորում')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/privacy-policy"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Գաղտնիության քաղաքականություն')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/financial-ombudsman"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Ֆին. հաշտարար')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/financial-cooperations"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Ֆինանսական հանցագործությունների կանխարգելում')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/cardholder-links"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հղումներ Բանկի քարտապանների համար')}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Այլ հղումներ */}
              <div className="space-y-3.5 sm:space-y-4">
                <div className="border-b border-gray-200 pb-2">
                  <a
                    href="/hy/evocaonline"
                    className="text-lg sm:text-xl font-bold text-gray-900 hover:text-[#6200ee] transition pb-2 border-b-2 border-[#6200ee] inline-block break-words"
                  >
                    {t('Այլ հղումներ')}
                  </a>
                </div>
                <ul className="space-y-2 font-semibold text-gray-800">
                  <li>
                    <a
                      href="/hy/evocaonline"
                      className="hover:text-[#6200ee] transition"
                    >
                      EvocaONLINE
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/safe-boxes"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Պահատուփեր')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/help"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հաճախ տրվող հարցեր')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/about/announcements"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հայտարարություններ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/dibrary"
                      className="hover:text-[#6200ee] transition"
                    >
                      Dibrary
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/bulletins"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Բուկլետներ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/contact"
                      className="hover:text-[#6200ee] transition"
                    >
                      {t('Հետադարձ կապ')}
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hy/sitemap"
                      className="text-[#6200ee] underline transition"
                    >
                      {t('Կայքի քարտեզ')}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Ֆութերի կցումը import-ով */}
      <Footer />
    </div>
  );
}