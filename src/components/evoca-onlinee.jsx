import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronLeft, ChevronRight } from 'lucide-react';

export default function EvocaOnlineDepositPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('about');
  const [currency, setCurrency] = useState('AMD');

  const handleNavigation = (path) => {
    navigate(path);
  };

  // Գնացուցակի տվյալներ ըստ արժույթների
  const tariffs = {
    AMD: {
      minAmount: t('100,000 ֏'),
      term: t('31 - 1,825 օր'),
      rate: t('Մինչև 10.75% ֏'),
      replenishment: t('Սկսած 100,000 ֏'),
    },
    USD: {
      minAmount: '$200',
      term: t('31 - 1,825 օր'),
      rate: t('Մինչև 5.25%'),
      replenishment: t('Սկսած $100'),
    },
    EUR: {
      minAmount: '€200',
      term: t('31 - 1,825 օր'),
      rate: t('Մինչև 3.25%'),
      replenishment: t('Սկսած €100'),
    },
    RUB: {
      minAmount: t('30,000 ₽'),
      term: t('31 - 1,825 օր'),
      rate: t('Մինչև 6.25%'),
      replenishment: t('Սկսած 10,000 ₽'),
    },
  };

  // «Այլ ավանդներ» սլայդերի տվյալներ (նկարներով քարտեր)
  const otherDeposits = [
    {
      id: 1,
      title: t('Դասական ավանդ'),
      image: 'https://www.evoca.am/images-cache/deposits/1/1613390220029/415x261.jpg',
      path: '/deposits/classic',
      isCurrent: false,
    },
    {
      id: 2,
      title: t('Մանկական ավանդ'),
      image: 'https://www.evoca.am/images-cache/deposits/1/16133900414285/415x261.jpg',
      path: '/deposits/children',
      isCurrent: false,
    },
    {
      id: 3,
      title: t('Ավանդ Evoca Online'),
      image: 'https://www.evoca.am/images-cache/deposits/1/16133900122121/415x261.jpg',
      path: '/deposits/evoca-online',
      isCurrent: true,
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Հեդերի միացումը */}
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto no-scrollbar">
              <div className="flex items-center space-x-4 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/deposits')}
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 whitespace-nowrap"
                >
                  {t('Ավանդներ')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleNavigation('/hy/deposits-important-information')
                  }
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap"
                >
                  {t('Կարևոր տեղեկատվություն')}
                </button>
              </div>
             
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 space-y-6 sm:space-y-10 min-w-0">
          {/* Ընթացիկ էջի հստակ ցուցիչ */}
         

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500">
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
              {t('Ավանդներ')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Ավանդ Evoca Online')}
            </span>
          </div>

          {/* Վերնագիր, նկարագրություն և աջակողմյան նկար */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center pb-4 border-b border-purple-100">
            <div className="space-y-2.5 sm:space-y-3 min-w-0">
              
              <h2 className="text-xl sm:text-3xl font-bold text-purple-700 break-words">
                {t('Ավանդ Evoca Online')}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed break-words">
                {t(
                  'Ցանկանու՞մ եք ներդնել ավանդ բարձր տոկոսադրույքով, բայց չունե՞ք ժամանակ: Ձևակերպե՛ք EvocaONLINE ավանդ՝ առանց բանկ այցելելու: Իսկ մենք բոլոր փաստաթղթերը կուղարկենք Ձեր էլ. հասցեին:'
                )}
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <img
                src="https://www.evoca.am/images-cache/deposits/1/16133900122115/560x400.png"
                alt={t('Ավանդ Evoca Online')}
                className="max-h-48 sm:max-h-64 w-auto max-w-full object-contain rounded-2xl"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* ԳԼԽԱՎՈՐ ՀՈԴՎԱԾԻ / ԱՎԱՆԴԻ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
          <article className="bg-white p-4 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl border border-purple-100 shadow-sm space-y-6 sm:space-y-8 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            {/* Ներդիրների (Tabs) կառավարում */}
            <div className="border-b border-purple-100 flex space-x-5 sm:space-x-8 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveTab('about')}
                className={`pb-3 font-semibold text-sm sm:text-base transition-colors relative cursor-pointer bg-transparent border-none whitespace-nowrap ${
                  activeTab === 'about'
                    ? 'text-purple-700 border-b-2 border-purple-700'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {t('Ավանդի մասին')}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tariffs')}
                className={`pb-3 font-semibold text-sm sm:text-base transition-colors relative cursor-pointer bg-transparent border-none whitespace-nowrap ${
                  activeTab === 'tariffs'
                    ? 'text-purple-700 border-b-2 border-purple-700'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {t('Պայմաններ և սակագներ')}
              </button>
            </div>

            {/* Բովանդակություն ըստ ընտրված ներդիրի */}
            {activeTab === 'about' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
                <div className="space-y-4 text-sm sm:text-base lg:text-lg min-w-0">
                  <p>
                    {t(
                      'Ավանդն ընդունվում է ֆիզիկական անձանցից՝ բացառապես '
                    )}
                    <strong className="text-purple-700">
                      {t('EvocaTOUCH և EvocaONLINE')}
                    </strong>
                    {t(' հեռակառավարման համակարգերի միջոցով:')}
                  </p>
                  <p>
                    {t(
                      'Բացի այն, որ մենք խնայում ենք Ձեր ժամանակը, նաև 1 տարի և ավել ժամկետով '
                    )}
                    <strong className="text-purple-700">{t('ավանդ')}</strong>
                    {t(
                      ' ձևակերպելու դեպքում առաջարկում ենք մեր գործող տոկոսադրույքից '
                    )}
                    <strong className="text-purple-700">
                      {t('0.25 %-ով բարձր')}
                    </strong>
                    {t(' տոկոսադրույք:')}
                  </p>
                  <p>
                    {t(
                      'Որպես Բանկի ավանդատու՝ Դուք նաև բացարձակապես անվճար կստանաք '
                    )}
                    <strong className="text-purple-700">
                      {t('միջազգային քարտ')}
                    </strong>
                    {t(':')}
                  </p>
                  <p>
                    {t('Evocabank-ը մշտապես հոգում է Ձեր հարմարավետության մասին:')}
                  </p>
                </div>

                {/* Աջ կողմի վիզուալ վահանակ (Summary Box) */}
                <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 min-w-0">
                  {/* Արժույթի ընտրության կոճակներ */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex space-x-2">
                      {[
                        { code: 'AMD', label: '֏' },
                        { code: 'USD', label: '$' },
                        { code: 'EUR', label: '€' },
                        { code: 'RUB', label: '₽' },
                      ].map((item) => (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => setCurrency(item.code)}
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-sm sm:text-base transition-all cursor-pointer border-none ${
                            currency === item.code
                              ? 'bg-purple-700 text-white shadow-sm'
                              : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
                      {currency}
                    </span>
                  </div>

                  {/* Ցուցանիշներ */}
                  <div className="divide-y divide-purple-50 space-y-3 sm:space-y-4">
                    <div className="flex justify-between items-center gap-3 pt-2">
                      <div>
                        <span className="text-xs text-gray-400 block">
                          {t('սկսած')}
                        </span>
                        <span className="text-lg sm:text-2xl font-bold text-purple-700">
                          {tariffs[currency].minAmount}
                        </span>
                      </div>
                      <span className="text-gray-500 text-xs sm:text-sm text-right">
                        {t('Գումար')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center gap-3 pt-3 sm:pt-4">
                      <span className="text-lg sm:text-2xl font-bold text-purple-700">
                        {tariffs[currency].term}
                      </span>
                      <span className="text-gray-500 text-xs sm:text-sm text-right">
                        {t('Ժամկետ')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center gap-3 pt-3 sm:pt-4">
                      <div>
                        <span className="text-xs text-gray-400 block">
                          {t('մինչև')}
                        </span>
                        <span className="text-lg sm:text-2xl font-bold text-purple-700">
                          {tariffs[currency].rate}
                        </span>
                      </div>
                      <span className="text-gray-500 text-xs sm:text-sm text-right">
                        {t('Տոկոսադրույք')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center gap-3 pt-3 sm:pt-4">
                      <span className="text-lg sm:text-2xl font-bold text-purple-700">
                        {tariffs[currency].replenishment}
                      </span>
                      <span className="text-gray-500 text-xs sm:text-sm text-right">
                        {t('Համալրման հնարավորություն')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Պայմաններ և սակագներ - Գնացուցակ */
              <div className="space-y-6 sm:space-y-8 text-gray-700 text-sm sm:text-lg leading-relaxed">
                {/* 1. Ավանդների տոկոսադրույքների աղյուսակ */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-700">
                    {t(
                      '«Էվոկա ONLINE» ավանդների տոկոսադրույքներ ըստ ժամկետների և արժույթների'
                    )}
                  </h3>

                  <div className="overflow-x-auto rounded-xl border border-purple-100">
                    <table className="w-full min-w-[760px] text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b-2 border-purple-200 text-purple-700 bg-purple-50/70">
                          <th className="py-2.5 px-3 font-bold border-r border-purple-100">
                            {t('Նվազագույն գումար և արժույթ')}
                          </th>
                          <th className="py-2.5 px-3 font-bold border-r border-purple-100">
                            {t('Տոկոսների վճարման եղանակը')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center border-r border-purple-100">
                            {t('31 - 90 օր')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center border-r border-purple-100">
                            {t('91 - 180 օր')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center border-r border-purple-100">
                            {t('181 - 270 օր')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center border-r border-purple-100">
                            {t('271 - 365 օր')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center border-r border-purple-100">
                            {t('366 - 549 օր')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center border-r border-purple-100">
                            {t('550 - 730 օր')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center">
                            {t('731 - 1825 օր')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple-100">
                        {/* ՀՀ դրամ */}
                        <tr className="hover:bg-purple-50/30">
                          <td
                            className="py-3 px-3 font-semibold text-purple-700 border-r border-purple-100 align-middle"
                            rowSpan="3"
                          >
                            {t('100,000 ՀՀ դրամ')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            6.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            7.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            8.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            9.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            10.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            10.75 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Ամսական տոկոսների վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            6.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            7.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            9.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            9.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            10.25 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30 border-b-2 border-purple-200">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները եռամսյա վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 text-gray-400">
                            -
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            6.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            7.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            9.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            9.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            10.25 %
                          </td>
                        </tr>

                        {/* ԱՄՆ դոլար */}
                        <tr className="hover:bg-purple-50/30">
                          <td
                            className="py-3 px-3 font-semibold text-purple-700 border-r border-purple-100 align-middle"
                            rowSpan="3"
                          >
                            {t('200 ԱՄՆ դոլար')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            3.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            5.25 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Ամսական տոկոսների վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            5.00 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30 border-b-2 border-purple-200">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները եռամսյա վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 text-gray-400">
                            -
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            5.00 %
                          </td>
                        </tr>

                        {/* Եվրո */}
                        <tr className="hover:bg-purple-50/30">
                          <td
                            className="py-3 px-3 font-semibold text-purple-700 border-r border-purple-100 align-middle"
                            rowSpan="3"
                          >
                            {t('200 Եվրո')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.35 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            3.25 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Ամսական տոկոսների վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            3.00 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30 border-b-2 border-purple-200">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները եռամսյա վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 text-gray-400">
                            -
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            1.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            2.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700">
                            2.50 %
                          </td>
                        </tr>

                        {/* ՌԴ ռուբլի */}
                        <tr className="hover:bg-purple-50/30">
                          <td
                            className="py-3 px-3 font-semibold text-purple-700 border-r border-purple-100 align-middle"
                            rowSpan="3"
                          >
                            {t('30,000 ՌԴ Ռուբլի')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները ժամկետի վերջում վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.50 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-bold text-purple-700">
                            6.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 text-gray-400">
                            -
                          </td>
                          <td className="py-2.5 px-3 text-center text-gray-400">
                            -
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Ամսական տոկոսների վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            3.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-bold text-purple-700">
                            6.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 text-gray-400">
                            -
                          </td>
                          <td className="py-2.5 px-3 text-center text-gray-400">
                            -
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('Տոկոսները եռամսյա վճարմամբ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 text-gray-400">
                            -
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            4.75 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            5.25 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-bold text-purple-700">
                            6.00 %
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 text-gray-400">
                            -
                          </td>
                          <td className="py-2.5 px-3 text-center text-gray-400">
                            -
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. Հիմնական պայմաններ և կանոններ */}
                <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
                  <ol className="list-decimal list-inside space-y-2.5 sm:space-y-3 text-gray-700 text-sm sm:text-base">
                    <li className="pl-1 sm:pl-2">
                      {t('Ավանդն ընդունվում է ֆիզիկական անձանցից ')}{' '}
                      <strong className="font-bold text-gray-900 bg-gray-100 px-1.5 py-0.5 rounded">
                        {t('բացառապես')}
                      </strong>
                      {t(
                        '՝ «EvocaTouch» կամ «EvocaOnline» հեռակառավարման համակարգերի միջոցով:'
                      )}
                    </li>
                    <li className="pl-1 sm:pl-2 space-y-2.5">
                      <p>
                        {t(
                          'Ավելացման հնարավորությամբ ավանդ ներդնելու դեպքում ՀՀ դրամով ավանդների համար սահմանվում է վերոնշյալ սանդղակի տոկոսադրույքներից 0.5 %-ով պակաս տոկոսադրույք, իսկ ԱՄՆ դոլարով, եվրոյով և ՌԴ ռուբլով ավանդների համար սահմանվում է վերոնշյալ սանդղակի տոկոսադրույքներից 0.25 %-ով պակաս տոկոսադրույք:'
                        )}
                      </p>
                      <p>
                        {t(
                          'Ավանդատուն կարող է համալրել (ավելացնել) իր Ավանդի գումարը սկսած նվազագույնը 40,000 ՀՀ դրամից, 100 ԱՄՆ դոլարից, 100 եվրոյից կամ 10,000 ՌԴ ռուբլուց:'
                        )}
                      </p>
                      <p>
                        {t(
                          'Կատարված բոլոր համալրումների հանրագումարը չի կարող գերազանցել՝'
                        )}
                      </p>
                      <ul className="list-disc list-inside pl-3 sm:pl-5 space-y-1.5 text-gray-700">
                        <li>
                          {t(
                            'ՀՀ դրամի դեպքում Ավանդի ներդրման սկզբնական գումարի կրկնապատկիչը:'
                          )}
                        </li>
                        <li>
                          {t(
                            'ԱՄՆ դոլարի, Եվրոյի և ՌԴ ռուբլու դեպքում Ավանդի ներդրման սկզբնական գումարը:'
                          )}
                        </li>
                      </ul>
                      <p>
                        {t(
                          'Ավանդային պայմանագրի գործողության վերջին 3 (երեք) ամիսների ընթացքում Ավանդի գումարի համալրում չի թույլատրվում:'
                        )}
                      </p>
                    </li>
                    <li className="pl-1 sm:pl-2">
                      {t('Ավանդի գումարի մասնակի նվազեցում չի թույլատրվում:')}
                    </li>
                    <li className="pl-1 sm:pl-2">
                      {t(
                        'Ավանդատուի պահանջով ավանդային պայմանագիրը ժամկետից շուտ լուծելու դեպքում Բանկն իրականացնում է Ավանդի տոկոսագումարների վերահաշվարկ հետևյալ դրույքաչափերով՝'
                      )}
                    </li>
                  </ol>

                  {/* Երկրորդային աղյուսակ (Ժամկետից շուտ լուծման տոկոսադրույքներ) */}
                  <div className="overflow-x-auto pt-2 sm:pl-4">
                    <table className="w-full lg:w-3/4 min-w-[340px] text-left border-collapse text-xs sm:text-sm rounded-xl border border-purple-100 overflow-hidden">
                      <thead>
                        <tr className="border-b-2 border-purple-200 text-purple-700 bg-purple-50/70">
                          <th className="py-2.5 px-3 font-bold border-r border-purple-100">
                            {t('Ավանդի արժույթ')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center border-r border-purple-100">
                            {t('Մինչև 365 օր')}
                          </th>
                          <th className="py-2.5 px-3 font-bold text-center">
                            {t('366 - 1825 օր')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple-100">
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('ՀՀ դրամ')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.5 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700 bg-purple-50/30">
                            8.5 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('ԱՄՆ դոլար')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.1 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700 bg-purple-50/30">
                            3.5 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('Եվրո')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.1 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700 bg-purple-50/30">
                            1.5 %
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50/30">
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('ՌԴ ռուբլի')}
                          </td>
                          <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                            0.1 %
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-purple-700 bg-purple-50/30">
                            5 %
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 3. Լրացուցիչ պայմաններ */}
                <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-700">
                    {t('Լրացուցիչ պայմաններ')}
                  </h3>
                  <ol className="list-decimal list-inside space-y-2.5 sm:space-y-3 text-gray-700 text-sm sm:text-base">
                    <li className="pl-1 sm:pl-2">
                      {t(
                        'ՀՀ ռեզիդենտ հանդիսացող ավանդատուի ցանկության դեպքում Բանկը կարող է տրամադրել վճարային քարտ առանց տարեկան սպասարկման վճարի գանձման:'
                      )}
                    </li>
                    <li className="pl-1 sm:pl-2">
                      {t(
                        'Տրամադրվող վճարային քարտի տեսակները, ըստ ներդրվող ավանդի գումարի, սահմանվում են ստորև.'
                      )}
                    </li>
                  </ol>

                  {/* Քարտերի տեսակների աղյուսակ */}
                  <div className="overflow-x-auto pt-2 sm:pl-4">
                    <table className="w-full min-w-[580px] text-left border-collapse text-xs sm:text-base rounded-xl border border-purple-100 overflow-hidden">
                      <thead>
                        <tr className="border-b-2 border-purple-200 text-purple-700 bg-purple-50/70">
                          <th className="py-2.5 px-3 font-bold border-r border-purple-100">
                            {t('Ավանդի արժույթ/Քարտի տեսակ *')}
                          </th>
                          <th className="py-2.5 px-3 font-bold border-r border-purple-100">
                            {t('ArCa Classic/ Mastercard Standard/ Visa Classic')}
                          </th>
                          <th className="py-2.5 px-3 font-bold border-r border-purple-100">
                            {t('Mastercard Gold/Evoca Travel/Visa Platinum')}{' '}
                            <span className="text-xs font-normal block text-gray-500">
                              {t('(ըստ հաճախորդի ընտրության)')}
                            </span>
                          </th>
                          <th className="py-2.5 px-3 font-bold">
                            {t('VISA Infinite')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple-100">
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('ՀՀ դրամ')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('500,000 - 10,000,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('10,000,000 - 40,000,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-purple-700">
                            {t('40,000,000 և ավել')}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('ԱՄՆ դոլար')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('1,000 - 25,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('25,000 - 100,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-purple-700">
                            {t('100,000 և ավել')}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('Եվրո')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('1,000 - 20,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('20,000 - 100,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-purple-700">
                            {t('100,000 և ավել')}
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                            {t('ՌԴ ռուբլի')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('60,000 - 3,000,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 border-r border-purple-100">
                            {t('2,000,000 - 7,000,000 (ներառյալ)')}
                          </td>
                          <td className="py-2.5 px-3 font-bold text-purple-700">
                            {t('7,000,000 և ավել')}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Լրացուցիչ նշումներ կետերով */}
                  <ul className="space-y-2.5 pl-1 sm:pl-2 pt-2 text-gray-700 text-sm sm:text-base">
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Քարտերը տրամադրվում են տվյալ քարտային պրոդուկտի համար հասանելի արժույթով ըստ հաճախորդի ցանկության։'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Հաճախորդի ցանկությամբ վերջինիս ընտանիքի անդամներին (ծնողներ, ամուսին/կին, չափահաս երեխաներ) կարող է տրամադրվել նույն դասի քարտ 50% զեղչով՝ բացառությամբ Infinite քարտի։'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Մեկ ավանդի շրջանակներում տրամադրվում է մեկ անվճար քարտ ավանդատուի անունով: Ավանդատուի կողմից 1-ից ավել ավանդներ ներդնելու դեպքում յուրաքանչյուր ավանդը դիտարկվում է առանձին։'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Ավանդի ժամկետը լրանալու կամ ավանդատուի կողմից Ավանդի պայմանագիրը ժամկետից շուտ դադարեցնելու դեպքում, Ավանդի ներդրման դիմաց տրամադրված վճարային քարտի սպասարկումը շարունակվում է իրականացվել առանց տարեկան սպասարկման վճարի գանձման, մինչև վճարային քարտի սպասարկման ժամկետի ավարտը, բացառությամբ Ավանդի ներդրման դիմաց տրամադրված Visa Infinite վճարային քարտերի։'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Visa Infinite վճարային քարտի քարտապանների կողմից Ավանդի պայմանագիրը ժամկետից շուտ դադարեցնելու կամ Ավանդի ժամկետը լրանալու դեպքում Բանկն իրավունք ունի փակել նաև այդ Ավանդի ներդրման դիմաց տրամադրված Visa Infinite վճարային քարտը կամ հաճախորդի ցանկության դեպքում սկսել կիրառել տվյալ պահին Բանկում գործող սակագները և դրույքները։'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Տրամադրվող հասանելի քարտի դասը որոշվում է քարտի բացման պահին ավանդի գումարի չափով: Ավանդի համալրման դեպքում, եթե հաճախորդը ցանկանում է ավելի բարձր դասի քարտ, ապա գործող քարտը պետք է փակվի և բացվի նոր ավելի բարձր դասի քարտ։'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Քարտի վերաթողարկումը գործողության ժամկետը լրանալու կամ այլ պատճառով, իրականացվում է.'
                        )}
                        <ul className="list-disc list-inside pl-3 sm:pl-4 pt-1 space-y-1 text-gray-600 text-xs sm:text-sm">
                          <li>
                            {t(
                              'Անվճար, եթե հաճախորդի ավանդը գործում է, կամ եթե վերաթողարկման պահին հաճախորդի անունով գործում է համապատասխան սահմանափակով այլ ավանդ, և որի շրջանակներում հաճախորդին արդեն չի տրամադրվել անվճար քարտ։'
                            )}
                          </li>
                        </ul>
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Քարտերի սպասարկման այլ սակագները և պայմանները՝ համաձայն Բանկի կողմից մատուցվող ծառայությունների սակագների և պայմանների։'
                        )}
                      </span>
                    </li>
                  </ul>
                </div>

                {/* 4. Ավանդի տարեկան տոկոսային եկամտաբերության չափը */}
                <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-700">
                    {t('Ավանդի տարեկան տոկոսային եկամտաբերության չափը')}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {t(
                      'Տարեկան տոկոսային եկամտաբերությանը ըստ ավանդատեսակների՝ հաշվարկված ՀՀ Կենտրոնական բանկի կողմից սահմանված կարգով, կարող եք ծանոթանալ ստորև.'
                    )}
                  </p>

                  <div className="text-xs sm:text-sm font-medium text-purple-800 space-y-1 bg-purple-50/60 p-3.5 sm:p-4 rounded-xl border border-purple-100">
                    <p>
                      <strong>{t('ԱՏ')}</strong> {t('- անվանական տոկոսադրույք')}
                    </p>
                    <p>
                      <strong>{t('ՏՏԵ')}</strong>{' '}
                      {t('- տարեկան տոկոսային եկամտաբերություն')}
                    </p>
                  </div>

                  {/* Էվոկա ONLINE Ավանդատեսակի ՏՏԵ Աղյուսակ */}
                  <div className="space-y-3 pt-2">
                    <h4 className="font-bold text-purple-700 text-xs sm:text-base bg-purple-50 px-3 py-2 rounded-lg inline-block">
                      {t(
                        '«ԷՎՈԿԱ ONLINE» ԱՎԱՆԴԱՏԵՍԱԿԻ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆ'
                      )}
                    </h4>
                    <div className="overflow-x-auto rounded-xl border border-purple-100">
                      <table className="w-full min-w-[580px] text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b-2 border-purple-200 text-purple-700 bg-purple-50/70">
                            <th
                              className="py-2.5 px-3 font-bold border-r border-purple-100"
                              rowSpan="2"
                            >
                              {t('Արժույթ')}
                            </th>
                            <th
                              className="py-2.5 px-3 font-bold text-center border-r border-purple-100"
                              colSpan="2"
                            >
                              {t('31-90 օր')}
                            </th>
                            <th
                              className="py-2.5 px-3 font-bold text-center border-r border-purple-100"
                              colSpan="2"
                            >
                              {t('91-180 օր')}
                            </th>
                            <th
                              className="py-2.5 px-3 font-bold text-center"
                              colSpan="2"
                            >
                              {t('181-270 օր')}
                            </th>
                          </tr>
                          <tr className="border-b-2 border-purple-200 text-purple-700 bg-purple-50/70">
                            <th className="py-2 px-3 font-semibold text-center border-r border-purple-100">
                              {t('Անվանական %-դրույք')}
                            </th>
                            <th className="py-2 px-3 font-semibold text-center border-r border-purple-100">
                              {t('Տարեկան %-ային եկամտաբերություն')}
                            </th>
                            <th className="py-2 px-3 font-semibold text-center border-r border-purple-100">
                              {t('Անվանական %-դրույք')}
                            </th>
                            <th className="py-2 px-3 font-semibold text-center border-r border-purple-100">
                              {t('Տարեկան %-ային եկամտաբերություն')}
                            </th>
                            <th className="py-2 px-3 font-semibold text-center border-r border-purple-100">
                              {t('Անվանական %-դրույք')}
                            </th>
                            <th className="py-2 px-3 font-semibold text-center">
                              {t('Տարեկան %-ային եկամտաբերություն')}
                            </th>
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-purple-100">
                          <tr className="hover:bg-purple-50/30">
                            <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                              AMD
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              4.00%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              4.07%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              5.50%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              5.64%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              6.50%
                            </td>
                            <td className="py-2.5 px-3 text-center font-medium">
                              6.70%
                            </td>
                          </tr>
                          <tr className="hover:bg-purple-50/30">
                            <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                              USD
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              0.50%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              0.50%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              1.75%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              1.76%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              2.25%
                            </td>
                            <td className="py-2.5 px-3 text-center font-medium">
                              2.27%
                            </td>
                          </tr>
                          <tr className="hover:bg-purple-50/30">
                            <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                              EUR
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              0.25%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              0.25%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              0.75%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              0.75%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              1.25%
                            </td>
                            <td className="py-2.5 px-3 text-center font-medium">
                              1.26%
                            </td>
                          </tr>
                          <tr className="hover:bg-purple-50/30">
                            <td className="py-2.5 px-3 font-semibold text-purple-700 border-r border-purple-100">
                              RUR
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              3.75%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              3.82%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              4.75%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100 font-medium">
                              4.84%
                            </td>
                            <td className="py-2.5 px-3 text-center border-r border-purple-100">
                              5.00%
                            </td>
                            <td className="py-2.5 px-3 text-center font-medium">
                              5.09%
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* 5. Ռուբլով ավանդի ներդրման և վերադարձման կարգ */}
                <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-100 mt-6 sm:mt-10">
                  <h3 className="text-lg sm:text-xl font-bold text-purple-700">
                    {t('Ռուբլով ավանդի ներդրման և վերադարձման կարգ')}
                  </h3>
                  <ul className="space-y-2.5 pl-1 sm:pl-2 text-gray-700 text-sm sm:text-base">
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Կանխիկ կամ անկանխիկ ռուբլով ներդրված ավանդները վերադարձվում են ներդրման նույն եղանակով (համապատասխանաբար՝ կանխիկ կամ անկանխիկ) առանց միջնորդավճարների գանձման:'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Անկանխիկ ռուբլով ներդրված ավանդը կանխիկ ռուբլով վերադարձնելու դեպքում գանձվում է վերադարձման օրը ռուբլու կանխիկացման համար սահմանված միջնորդավճարը:'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start space-x-2.5 sm:space-x-3">
                      <span className="w-2 h-2 rounded-full bg-purple-700 mt-2 shrink-0" />
                      <span>
                        {t(
                          'Կանխիկ ռուբլով ներդրված ավանդը անկանխիկ ռուբլով վերադարձնելու դեպքում գանձվում է վերադարձման օրը կանխիկ ռուբլու մուտքագրման համար սահմանված միջնորդավճարը:'
                        )}
                      </span>
                    </li>
                  </ul>
                </div>

                {/* 6. Ուշադրություն բլոկ */}
                <div className="bg-purple-50/70 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-purple-100 space-y-3 text-xs sm:text-base mt-6 sm:mt-10">
                  <h4 className="font-bold text-purple-700 text-base sm:text-lg">
                    {t('Ուշադրություն.')}
                  </h4>
                  <p className="break-words">
                    {t(
                      'Ձեր և մեր պայմանագրային փոխհարաբերությունները կարգավորվում են ՀԱՄԱԼԻՐ ԲԱՆԿԱՅԻՆ ԾԱՌԱՅՈՒԹՅՈՒՆՆԵՐԻ ՄԱՏՈՒՑՄԱՆ ՊԱՅՄԱՆՆԵՐՈՎ: Այն հրապարակային առաջարկ է (օֆերտա) և Ձեր կողմից համարվում է ընդունված այն պահից, երբ առձեռն կամ առցանց համակարգերի միջոցով մեզ եք ներկայացնում Ձեր կողմից պատշաճ լրացված և վավերացված բանկային ծառայություններից օգտվելու հայտ/դիմում: Համալիր բանկային ծառայությունների մատուցման պայմաններին կարող եք ծանոթանալ '
                    )}
                    <a
                      href="https://www.evoca.am"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-700 font-bold underline hover:text-purple-900"
                    >
                      {t('այստեղ')}
                    </a>
                    {t(':')}
                  </p>
                  <p className="break-words">
                    {t(
                      'ՀՀ «Հարկային օրենսգրքի» համաձայն՝ մեր կողմից ֆիզիկական անձ ավանդատուին (ռեզիդենտ, ոչ ռեզիդենտ) վճարված տոկոսագումարները ենթակա են հարկման՝ Ձեր կողմից ստացված եկամտի 10%-ի չափով: Ավանդային պայմանագիր կնքելիս և ավանդային պայմանագրի գործողության ընթացքում այլ վճարներ չենք գանձում: Անկանխիկ կերպով ներդրված ավանդը կանխիկ վերադարձնելու դեպքում Ձեզանից գանձվում ենք գումարի կանխիկացման վճար, համաձայն՝ մեր '
                    )}
                    <a
                      href="https://www.evoca.am"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-700 font-bold underline hover:text-purple-900"
                    >
                      {t('Դրամարկղային գործառնությունների իրականացման սակագների')}
                    </a>
                    {t(':')}
                  </p>
                  <p className="break-words">
                    {t(
                      'Ավանդների ներգրավման պայմաններին (ըստ գործող ավանդատեսակների) կարող եք ծանոթանալ '
                    )}
                    <a
                      href="https://www.evoca.am/hy/deposits/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-700 font-semibold underline hover:text-purple-900"
                    >
                      {t('այստեղ')}
                    </a>
                    {t(
                      ': Ավանդների ներգրավման նախկին պայմաններին կարող եք ծանոթանալ '
                    )}
                    <a
                      href="https://www.evoca.am/hy/deposits/important-information/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-700 font-semibold underline hover:text-purple-900"
                    >
                      {t('Պայմանների արխիվ')}
                    </a>
                    {t(
                      ' բաժնում: Տարեկան տոկոսային եկամտաբերության առնչվող տեղեկատվությանը կարող եք ծանոթանալ '
                    )}
                    <a
                      href="https://www.evoca.am/hy/deposits/important-information/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-700 font-semibold underline hover:text-purple-900"
                    >
                      {t('Կարևոր տեղեկատվություն')}
                    </a>
                    {t(' բաժնում:')}
                  </p>
                </div>
              </div>
            )}
          </article>

          {/* ԱՅԼ ԱՎԱՆԴՆԵՐ - ՍԼԱՅԴԵՐ (Swiper Carousel) */}
          <div className="space-y-4 sm:space-y-6 pt-4 sm:pt-6">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800">
              {t('Այլ ավանդներ')}
            </h3>

            <div className="relative px-1 sm:px-0">
              <button
                type="button"
                className="custom-prev absolute left-1 sm:left-[-18px] top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 shadow-md flex items-center justify-center text-purple-700 hover:bg-purple-50 cursor-pointer border border-purple-100"
              >
                <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>
              <button
                type="button"
                className="custom-next absolute right-1 sm:right-[-18px] top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 shadow-md flex items-center justify-center text-purple-700 hover:bg-purple-50 cursor-pointer border border-purple-100"
              >
                <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
              </button>

              <Swiper
                modules={[Navigation]}
                spaceBetween={16}
                slidesPerView={1}
                navigation={{
                  prevEl: '.custom-prev',
                  nextEl: '.custom-next',
                }}
                breakpoints={{
                  640: { slidesPerView: 2, spaceBetween: 20 },
                  1024: { slidesPerView: 3, spaceBetween: 20 },
                }}
                className="pb-4 pt-2"
              >
                {otherDeposits.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div
                      onClick={() => handleNavigation(item.path)}
                      className={`bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm flex flex-col group cursor-pointer hover:shadow-md transition-all ${
                        item.isCurrent
                          ? 'border-2 border-purple-600 ring-2 ring-purple-200'
                          : 'border border-purple-100'
                      }`}
                    >
                      <div className="h-40 sm:h-48 w-full bg-purple-100 relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                        {item.isCurrent && (
                          <span className="absolute top-3 left-3 bg-purple-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                            {t('Ավանդ Evoca Online')}
                          </span>
                        )}
                      </div>
                      <div className="p-4 sm:p-5">
                        <h4
                          className={`font-bold text-base sm:text-lg transition-colors ${
                            item.isCurrent
                              ? 'text-purple-700'
                              : 'text-gray-800 group-hover:text-purple-700'
                          }`}
                        >
                          {item.title}
                        </h4>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}