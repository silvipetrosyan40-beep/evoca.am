import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

import 'swiper/css';
import 'swiper/css/navigation';

export default function EvolutionLoan() {
  const { t } = useTranslation();
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [activeTab, setActiveTab] = useState('about');

  const cards = [
    { id: 1, title: "Անգրավ սպառողական վարկ", img: "https://www.evoca.am/images-cache/loans/1/16142452390605/415x261.jpg", path: "/loans/unsecured-consumer" },
    { id: 2, title: "Ավտոմեքենայի ձեռքբերման նպատակով վարկ", img: "https://www.evoca.am/images-cache/loans/1/16142451996694/415x261.jpg", path: "/hy/loans/car-loans/car-loans" },
    { id: 3, title: "Գույքի գրավով ապահովված վարկ", img: "https://www.evoca.am/images-cache/loans/1/16142566831396/415x261.jpg", path: "/consumer-loans/property-secured-loan" },
    { id: 4, title: "Արևային կայանների ձեռք բերման վարկ EvocaPOWER", img: "https://www.evoca.am/images-cache/loans/1/17552479364123/415x261.png", path: "/hy/loans/installment/evocapower-loan" },
    { id: 5, title: "Ոսկու գրավով (լոմբարդային) վարկ", img: "https://www.evoca.am/images-cache/loans/1/16142452902587/415x261.jpg", path: "/hy/loans/consumer-loans/gold-secured-pawn-loans" },
    { id: 6, title: "Տեղում Ապառիկ", img: "https://www.evoca.am/images-cache/loans/1/16131174467985/415x261.jpg", path: "/installment/point-of-sale-loans" },
    { id: 7, title: "Evoca աշխատավարձային փաթեթի շրջականակում տրամադրվող վարկ", img: "https://www.evoca.am/images-cache/loans/1/16142653302177/415x261.jpg", path: "/unsecured-consumer-loans/salary-overdrafts" },
    { id: 8, title: "Բնակարանային հիփոթեքային վարկեր Բանկի ռեսուրսով", img: "https://www.evoca.am/images-cache/loans/1/1614244906092/415x261.jpg", path: "/mortgage-loans/residential-mortgage-loans" },
    { id: 9, title: "Action", img: "https://www.evoca.am/images-cache/loans/1/16994456305602/415x261.png", path: "/online-loans/action-loan" },
    { id: 10, title: "Հիփոթեքային վարկ ԼՂ-ից բռնի տեղահանված ընտանիքներին", img: "https://www.evoca.am/images-cache/loans/1/17364209867562/415x261.png", path: "/mortgage-loans/for-displaced-families-of-nagorno-karabakh" },
    { id: 11, title: "Հողամասի ձեռքբերման վարկ", img: "https://www.evoca.am/images-cache/loans/1/17421922764367/415x261.jpg", path: "/mortgage-loans/land-acquisition-loan" },
    { id: 12, title: "Միկրովերանորոգման վարկ Բանկի ռեսուրսներով", img: "https://www.evoca.am/images-cache/loans/1/17461652642369/415x261.png", path: "/mortgage-loans/micro-renovation-loan-with-bank-resources" },
    { id: 13, title: "Ֆիզիկական անձանց տրանսպորտային միջոցների լիզինգ", img: "https://www.evoca.am/images-cache/loans/1/17764888992084/415x261.png", path: "/car-loans/leasing-of-vehicles-for-individuals" },
    { id: 14, title: "Վճարային քարտով օվերդրաֆտ (վարկային քարտ)", img: "https://www.evoca.am/images-cache/loans/1/16947885698869/415x261.png", path: "/online-loans/online-overdraft" },
    { id: 15, title: "Անհատական վարկ «Ներդրումային»", img: "https://www.evoca.am/images-cache/loans/1/17364087555297/415x261.png", path: "/consumer-loans/individual-investment-loan" },
    { id: 16, title: "Ավտոկայանատեղիի ձեռքբերման վարկ", img: "https://www.evoca.am/images-cache/loans/1/17419413852954/415x261.jpg", path: "/unsecured-consumer-loans/parking-space-purchase-loan" },
    { id: 17, title: "Հեծանիվի ձեռքբերման վարկ", img: "https://www.evoca.am/images-cache/loans/1/17701927362001/415x261.png", path: "/installment/bicycle-purchase-loan" },
    { id: 18, title: "Ոչ ռեզիդենտ ֆիզ․ անձանց համար բնակարանային հիփոթեքային վարկ", img: "https://www.evoca.am/images-cache/loans/1/17262174043684/415x261.png", path: "/mortgage-loans/housing-mortgages-for-non-resident-individuals" },
    { id: 19, title: "Վերանորոգման վարկ EvocaHOME", img: "https://www.evoca.am/images-cache/loans/1/17198124761415/415x261.png", path: "/installment/evocahome" },
    { id: 20, title: "Դրամական միջոցների գրավով ապահովված անհատական վարկ", img: "https://www.evoca.am/images-cache/loans/1/1782886301331/415x261.jpg", path: "/consumer-loans/deposit-secured-credit-line-retail" },
    { id: 21, title: "Առևտրային հիփոթեքային վարկեր", img: "https://www.evoca.am/images-cache/loans/1/16142450609707/415x261.jpg", path: "/mortgage-loans/commercial-mortgage-loans" },
    { id: 22, title: "ԱՀԸ-ի ծրագրով ձեռք բերման վարկեր", img: "https://www.evoca.am/images-cache/loans/1/16142450957048/415x261.jpg", path: "/mortgage-loans/mortgage-loans-under-the-national-mortgage-company-loan-program" },
    { id: 23, title: "ԱՀԸ-ի ծրագրով կառուցապատման վարկեր", img: "https://www.evoca.am/images-cache/loans/1/17265524369781/415x261.png", path: "/mortgage-loans/construction-loan-national-mortgage-company" },
    { id: 24, title: "ԱՀԸ-ի ծրագրով վերանորոգման վարկեր", img: "https://www.evoca.am/images-cache/loans/1/16142533830767/415x261.jpg", path: "/mortgage-loans/renovation-loans-under-national-mortgage-company" },
    { id: 25, title: "Հիփոթեքային վարկ «Երիտասարդ ընտանիքին՝ մատչելի բնակարան»", img: "https://www.evoca.am/images-cache/loans/1/16142451699164/415x261.jpg", path: "/mortgage-loans/mortgage-loans-under-affordable-housing-for-young-families-program" },
    { id: 26, title: "Visa Infinite վճարային քարտերով տրամադրվող վարկային սահմանաչափ", img: "https://www.evoca.am/images-cache/loans/1/16142652333164/415x261.jpg", path: "/unsecured-consumer-loans/credit-line-with-visa-infinite-card" },
    { id: 27, title: "Հիփոթեքային վարկ Արցախի շրջաններից տեղահանված ընտանիքներին", img: "https://www.evoca.am/images-cache/loans/1/16690386016508/415x261.png", path: "/mortgage-loans/housing-affordability-for-displaced-families-of-the-republic-of-artsakh" },
    { id: 28, title: "Վերանորոգման հիփոթեքային վարկ Արցախից տեղահանված ընտանիքներին", img: "https://www.evoca.am/images-cache/loans/1/17133596531389/415x261.png", path: "/mortgage-loans/mortgage-repairing-loan-for-displaced-families-of-artsakh" },
    { id: 29, title: "«ՈՒՍԱՆՈՂԱԿԱՆ» սպառողական վարկ", img: "https://www.evoca.am/images-cache/loans/1/16142452651138/415x261.jpg", path: "/unsecured-consumer-loans/student-loans" },
    { id: 30, title: "Հիփոթեքային վարկեր ՀՀ սահմանամերձ և առանձին բնակավայրերում ընտանիքների բնակարանային մատչելիության ապահովման պետական աջակցության ծրագիր", img: "https://www.evoca.am/images-cache/loans/1/16696265771993/415x261.png", path: "/mortgage-loans/mortgage-loan-for-building-a-residential-house-in-border-settlements-of-armenia" },
    { id: 31, title: "Evolution", img: "https://www.evoca.am/images-cache/loans/1/16644424027338/415x261.png", path: "/unsecured-consumer-loans/evolution" },
    { id: 32, title: "Հիփոթեքային վարկեր Զինծառայողներին", img: "https://www.evoca.am/images-cache/loans/1/17129179540435/415x261.png", path: "/unsecured-consumer-loans/evolution" },
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      <style>{`
        @media (max-width: 640px) {
          .ev-banner {
            padding: 18px !important;
            gap: 16px !important;
          }
          .ev-title {
            font-size: 26px !important;
            line-height: 1.2 !important;
          }
          .ev-subtitle {
            font-size: 14px !important;
          }
          .ev-about-grid {
            gap: 20px !important;
          }
          .ev-about-text {
            font-size: 14px !important;
          }
          .ev-rates-box {
            padding: 16px !important;
          }
          .ev-rate-value {
            font-size: 22px !important;
          }
          .ev-table td {
            padding: 10px 10px !important;
            font-size: 12px !important;
          }
          .ev-label {
            width: 40% !important;
          }
          .ev-related-section {
            padding-top: 24px !important;
          }
          .ev-related-title {
            font-size: 20px !important;
          }
          .ev-related-card {
            padding: 12px !important;
          }
        }
      `}</style>

      <div className="w-full max-w-full overflow-x-clip">
        {/* Հեդրը (Header) */}
        <Header />

        {/* Ենթահեդր (Subheader նավիգացիա քարտերի բաժնի համար) */}
        <div className="bg-purple-800 text-white py-2.5 sm:py-3 px-3.5 sm:px-8 w-full max-w-full overflow-x-auto">
          <div className="max-w-7xl mx-auto flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium min-w-0">
            <Link to="/hy/loans" className="text-white hover:text-purple-200 transition-colors whitespace-nowrap shrink-0">
              {t("Վարկեր")}
            </Link>
            <Link to="/hy/credit-history-and-score" className="text-white hover:text-purple-200 transition-colors whitespace-nowrap shrink-0">
              {t("Վարկային պատմություն և սքոր")}
            </Link>
            <Link to="/loans/important-info" className="text-white hover:text-purple-200 transition-colors whitespace-nowrap shrink-0">
              {t("Կարևոր տեղեկատվություն")}
            </Link>
          </div>
        </div>

        {/* Հիմնական բովանդակություն */}
        <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10 sm:space-y-16 w-full min-w-0">
          {/* Գլխավոր Banner բաժին */}
          <div className="ev-banner grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gray-50 rounded-2xl sm:rounded-3xl p-4 sm:p-12 border border-gray-100 min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <h1 className="ev-title text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight break-words">
                {t("Evolution")}
              </h1>
              <p className="ev-subtitle text-gray-600 text-sm sm:text-xl leading-relaxed break-words">
                {t("Նոր որակավորումների և մասնագիտացումների ժամանակն է, բայց ուսման վարձի վճարման խոչընդոտնե՞ր կան, Evocabank-ը կվճարի քո փոխարեն։")}
              </p>
            </div>

            {/* Քարտերի պատկեր */}
            <div className="flex justify-center relative min-w-0">
              <div className="w-full max-w-md h-48 sm:h-80 flex items-center justify-center">
                <img
                  src="https://www.evoca.am/images-cache/loans/1/16644424027332/560x400.png"
                  alt={t("Evolution")}
                  className="w-full h-full object-contain drop-shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* Ներդիրների կոճակներ (Tabs) */}
          <div className="flex border-b border-gray-200 gap-6 sm:gap-8 overflow-x-auto min-w-0">
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                activeTab === 'about'
                  ? 'border-purple-600 text-purple-700'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t("Վարկի մասին")}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('conditions')}
              className={`pb-3 sm:pb-4 font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                activeTab === 'conditions'
                  ? 'border-purple-600 text-purple-700'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t("Պայմաններ")}
            </button>
          </div>

          {/* ԲՈՎԱՆԴԱԿՈՒԹՅԱՆ ՓՈՓՈԽՎՈՂ ՀԱՏՎԱԾԸ (ԿԱԽՎԱԾ ԸՆՏՐՎԱԾ ԹԱԲԻՑ) */}
          {activeTab === 'about' && (
            <div className="ev-about-grid grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start min-w-0">
              <div className="ev-about-text lg:col-span-7 space-y-4 sm:space-y-6 text-gray-700 leading-relaxed text-sm sm:text-lg min-w-0">
                <p className="break-words">
                  {t("Մենք կանենք հնարավոր ամեն բան, որպեսզի քո կարիերայի ճանապարհը սկսես մեզ հետ:")}
                </p>
                <p className="break-words">
                  {t("Անհրաժեշտ է ընտրել ուսումնական հաստատությունը մեր գործընկերների ցանկից, որոնք ի դեպ շուկայում առաջատարներից են, և Evocabank-ը կֆինանսավորի քո ուսման վճարը")}{' '}
                  <strong className="text-purple-700">{t("ամենաշահավետ ու գրավիչ պայմաններով")}</strong>
                  {t(":")}
                </p>
                <p className="break-words">
                  {t("Կարևորելով մեր հաճախորդների ժամանակը՝ մենք հեշտացրել ենք նաև ուսման վարձի վճարման գործընթացը։ Ուսումնական հաստատության կողմից հաստատում ստանալուց հետո՝ ուսման վճարն անկանխիկ փոխանցում ենք համապատասխան ուսումնական հաստատության բանկային հաշվին և քո մասնագիտական ճանապարհորդությունը դեպի հաջողություն սկսված է:")}
                </p>
              </div>

              {/* Աջ կողմի վիճակագրական տուփը (Rates Box) */}
              <div className="ev-rates-box lg:col-span-5 bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm space-y-5 sm:space-y-6 min-w-0">
                <div className="flex space-x-3 pb-2">
                  <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                    {t("Դ")}
                  </span>
                </div>

                <div className="border-b border-gray-100 pb-4 flex items-center justify-between gap-3 min-w-0">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t("մինչև")}</p>
                    <span className="ev-rate-value text-2xl sm:text-3xl font-extrabold text-purple-700 break-words">
                      {t("1 մլն. Դ")}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-gray-700 font-medium text-sm sm:text-base">{t("Գումար")}</span>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-4 flex items-center justify-between gap-3 min-w-0">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t("մինչև")}</p>
                    <span className="ev-rate-value text-2xl sm:text-3xl font-extrabold text-purple-700 break-words">
                      {t("18 ամիս")}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-gray-700 font-medium text-sm sm:text-base">{t("Ժամկետ")}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 min-w-0">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t("սկսած")}</p>
                    <span className="ev-rate-value text-2xl sm:text-3xl font-extrabold text-purple-700 break-words">
                      {t("18%-ից")}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-gray-700 font-medium text-sm sm:text-base">{t("Տոկոսադրույք")}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'conditions' && (
            <div className="bg-white border border-gray-100 rounded-2xl sm:rounded-3xl shadow-sm overflow-hidden min-w-0">
              <div className="overflow-x-auto">
                <table className="ev-table w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 w-1/3 align-top break-words">
                        {t("Ովքեր կարող են դիմել")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("18 տարին լրացրած ՀՀ ռեզիդենտները, որոնց տարիքը վարկի սպասարկման ընթացքում չի գերազանցի 63 տարեկանը։ Դիմել կարող են նաև ծնողները՝ իրենց երեխաների /շահառու/ համար:")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկի նպատակը")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Ուսումնական և վերապատրաստման դասընթացների, թրեյնինգների ֆինանսավորում")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկավորման արժույթ")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("ՀՀ դրամ")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկավորման գումար")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("100,000.00-1,000,000.00")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկի մարման ժամկետը")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("12-18 ամիս")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկի տրամադրման եղանակը")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Անկանխիկ")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Տարեկան տոկոսադրույք")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                          <div>
                            <span className="font-medium text-gray-500">{t("Անվանական՝")}</span> {t("18% - 19%")}
                          </div>
                          <div>
                            <span className="font-medium text-gray-500">{t("Փաստացի՝")}</span> {t("19.60% - 20.81%")}
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Համագործակցության վճար գործընկերոջից")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Վարկի գումարի 0-1%՝ միանվագ, կախված համագործակցության պայմաններից")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկունակության գնահատման չափանիշներ")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Պարզեցված՝ համաձայն Ֆիզիկական անձանց անհատական վարկավորման կարգ-ի, առավելագույն OTI - 100%:")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկի վերադարձելիության ապահովման միջոց")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Ըստ անհրաժեշտության կարող է պահանջվել Բանկի համար ընդունելի երաշխավորություն")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Կանխավճար")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Ըստ անհրաժեշտության")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկի գումարը պայմանագրով ամրագրված ժամանակացույցից շուտ մարելու տուգանք")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Չի կիրառվում:")}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկային պայմանագրով ամրագրված վարկի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top space-y-1 break-words">
                        <p>• {t("ժամկետանց վարկի համար՝ օրական 0.015%")}</p>
                        <p>• {t("ժամկետանց տոկոսագումարի համար՝ օրական 0.1%")}</p>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50/50">
                      <td className="ev-label p-3.5 sm:p-6 font-semibold text-gray-800 align-top break-words">
                        {t("Վարկի տրամադրման կամ մերժման վերաբերյալ որոշումների կայացման ժամկետներ")}
                      </td>
                      <td className="p-3.5 sm:p-6 text-gray-700 align-top break-words">
                        {t("Որոշումը կայացվում է 2 աշխատանքային օրվա ընթացքում:")}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Այլ քարտեր բաժին (Swiper Սլայդեր) */}
          <div className="ev-related-section pt-8 sm:pt-12 border-t border-gray-100 min-w-0">
            <div className="relative min-w-0">
              {/* Վերնագիր և նավիգացիայի կոճակներ */}
              <div className="flex items-center justify-between gap-3 mb-5 sm:mb-8">
                <h2 className="ev-related-title text-xl sm:text-2xl font-bold text-gray-900 break-words">
                  {t("Այլ վարկեր")}
                </h2>

                <div className="flex space-x-2 shrink-0">
                  <button
                    type="button"
                    ref={prevRef}
                    aria-label={t("Նախորդ վարկը")}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
                  >
                    ❮
                  </button>
                  <button
                    type="button"
                    ref={nextRef}
                    aria-label={t("Հաջորդ վարկը")}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-purple-700 hover:bg-purple-50 transition-all cursor-pointer shadow-sm text-xs sm:text-sm"
                  >
                    ❯
                  </button>
                </div>
              </div>

              {/* Swiper սլայդեր */}
              <Swiper
                modules={[Navigation]}
                spaceBetween={12}
                slidesPerView={1}
                navigation={{
                  prevEl: prevRef.current,
                  nextEl: nextRef.current,
                }}
                onInit={(swiper) => {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.init();
                  swiper.navigation.update();
                }}
                breakpoints={{
                  640: { slidesPerView: 2, spaceBetween: 16 },
                  768: { slidesPerView: 3, spaceBetween: 20 },
                  1024: { slidesPerView: 4, spaceBetween: 24 },
                }}
                className="pb-4"
              >
                {cards.map((card) => (
                  <SwiperSlide key={card.id}>
                    <Link
                      to={card.path}
                      className="ev-related-card bg-white rounded-2xl p-3.5 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group cursor-pointer h-full"
                    >
                      <div className="w-full h-32 sm:h-44 flex items-center justify-center mb-3 sm:mb-4 overflow-hidden rounded-xl bg-gray-50 p-2">
                        <img
                          src={card.img}
                          alt={t(card.title)}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="font-bold text-gray-900 text-xs sm:text-base break-words">
                        {t(card.title)}
                      </h3>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերը (Footer) */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}