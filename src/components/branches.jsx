import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, MapPin, Phone, SlidersHorizontal, ChevronDown, Banknote } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function BranchesPage() {
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState('branches'); // 'branches' | 'atms' | 'terminals'
  const [selectedCity, setSelectedCity] = useState('Երևան');
  const [selectedDistrict, setSelectedDistrict] = useState('Համայնք');

  const locationsData = {
    branches: [
      {
        id: 1,
        name: t('Գլխամասային գրասենյակ'),
        hours: '09:30 - 17:00',
        address: t('Հանրապետության 44/2'),
        mapQuery: 'Hanrapetutyan 44/2, Yerevan, Armenia',
        phone: '+374 10 60 55 55, +374 98 20 55 55, +374 99 60 55 55',
        district: 'Կենտրոն',
      },
      {
        id: 2,
        name: t('Evoca Premium Branch'),
        hours: t('Երկուշաբթիից ուրբաթ՝ 10:00 - 18:00'),
        address: t('ՀՀ, ք. Երևան, Չայկովսկու 10, 0052'),
        mapQuery: 'Tchaikovsky 10, Yerevan, Armenia',
        phone: '8444',
        district: 'Կենտրոն',
      },
      {
        id: 3,
        name: t('«Ազատության 12» մասնաճյուղ'),
        hours: t('09:30 - 17:00, Շաբաթ՝ 10:00 - 14:00'),
        address: t('Ազատության 12'),
        mapQuery: 'Azatutyan Ave 12, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Արաբկիր',
      },
      {
        id: 4,
        name: t('«Թումանյան» մասնաճյուղ'),
        hours: t('09:30 - 21:30, Շաբաթ՝ 10:00 - 17:30'),
        address: t('Թումանյան 15'),
        mapQuery: 'Tumanyan 15, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Կենտրոն',
      },
      {
        id: 5,
        name: t('«Կասյան» մասնաճյուղ'),
        hours: '09:30 - 17:00',
        address: t('Վազգեն Առաջին Վեհափառի 5'),
        mapQuery: 'Vazgen I Vehapar 5, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Արաբկիր',
      },
      {
        id: 6,
        name: t('«Գարեգին Նժդեհ» մասնաճյուղ'),
        hours: t('09:30 - 17:00, Շաբաթ՝ 10:00 - 14:00'),
        address: t('Գարեգին Նժդեհ 9/45'),
        mapQuery: 'Garegin Nzhdeh 9/45, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Շենգավիթ',
      },
      {
        id: 7,
        name: t('«Դավթաշեն» մասնաճյուղ'),
        hours: t('09:30 - 17:00, Շաբաթ՝ 10:00 - 14:00'),
        address: t('Տիգրան Պետրոսյան 32/8'),
        mapQuery: 'Tigran Petrosyan 32/8, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Դավթաշեն',
      },
      {
        id: 8,
        name: t('«Էրեբունի» մասնաճյուղ'),
        hours: t('09:30 - 17:00 (Սահմանափակ գործառնություններ իրականացնող մասնաճյուղ)'),
        address: t('Գաջեգործների 76'),
        mapQuery: 'Gajegortsneri 76, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Էրեբունի',
      },
      {
        id: 9,
        name: t('«Կիևյան» մասնաճյուղ'),
        hours: '09:30 - 17:00',
        address: t('Կիևյան 11ա'),
        mapQuery: 'Kievyan 11a, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Արաբկիր',
      },
      {
        id: 10,
        name: t('«Մալաթիա» մասնաճյուղ'),
        hours: t('09:30 - 17:00, Շաբաթ՝ 10:00 - 14:00'),
        address: t('Անդրանիկի 134/8'),
        mapQuery: 'Andranik 134/8, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Մալաթիա-Սեբաստիա',
      },
      {
        id: 11,
        name: t('«Նոր Նորք» մասնաճյուղ'),
        hours: '09:30 - 17:00',
        address: t('Գայի պողոտա 14/9'),
        mapQuery: 'Gai Ave 14/9, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Նոր Նորք',
      },
      {
        id: 12,
        name: t('«Երևան Մոլ» մասնաճյուղ'),
        hours: t('Երկուշաբթիից կիրակի՝ 10:30 - 21:30 (Սահմանափակ գործառնություններ իրականացնող մասնաճյուղ)'),
        address: t('Արշակունյաց պող., 34/3'),
        mapQuery: 'Arshakunyats Ave 34/3, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Շենգավիթ',
      },
      {
        id: 13,
        name: t('«Հանրապետության» մասնաճյուղ'),
        hours: t('Երկուշաբթիից կիրակի՝ 10:30 - 21:30 (Սահմանափակ գործառնություններ իրականացնող մասնաճյուղ)'),
        address: t('Հանրապետության 59'),
        mapQuery: 'Hanrapetutyan 59, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Կենտրոն',
      },
      {
        id: 14,
        name: t('«Աջափնյակ» մասնաճյուղ'),
        hours: t('Երկուշաբթիից ուրբաթ՝ 9:30 - 17:00'),
        address: t('Աբելյան 2/1'),
        mapQuery: 'Abelyan 2/1, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Աջափնյակ',
      },
      {
        id: 15,
        name: t('«Պարոնյան» մասնաճյուղ'),
        hours: '09:30 - 17:00',
        address: t('Պարոնյան 15/3'),
        mapQuery: 'Paronyan 15/3, Yerevan, Armenia',
        phone: '+374 10 60 55 55',
        district: 'Կենտրոն',
      },
    ],
    atms: [
      {
        id: 101,
        address: t('Տիգրան Մեծի 15/1'),
        mapQuery: 'Tigran Mets Ave 15/1, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 102,
        address: t('Կիևյան 11ա 64'),
        mapQuery: 'Kievyan 11a, Yerevan, Armenia',
        cashIn: false,
        district: 'Արաբկիր',
      },
      {
        id: 103,
        address: t('Խորենացի 47'),
        mapQuery: 'Khorenatsi 47, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 104,
        address: t('Արշակունյաց 48/5'),
        mapQuery: 'Arshakunyats Ave 48/5, Yerevan, Armenia',
        cashIn: false,
        district: 'Շենգավիթ',
      },
      {
        id: 105,
        address: t('Փավստոս Բուզանդի 45'),
        mapQuery: 'Pavstos Buzand 45, Yerevan, Armenia',
        cashIn: true,
        district: 'Կենտրոն',
      },
      {
        id: 106,
        address: t('Մոնթե Մելքոնյան 50/1'),
        mapQuery: 'Monte Melkonyan 50/1, Yerevan, Armenia',
        cashIn: false,
        district: 'Մալաթիա-Սեբաստիա',
      },
      {
        id: 107,
        address: t('Տիգրան Պետրոսյան 30/30'),
        mapQuery: 'Tigran Petrosyan 30/30, Yerevan, Armenia',
        cashIn: false,
        district: 'Դավթաշեն',
      },
      {
        id: 108,
        address: t('Վերին Անտառային 131/34'),
        mapQuery: 'Verin Antarayin 131/34, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 109,
        address: t('Ազատության 6/67'),
        mapQuery: 'Azatutyan Ave 6/67, Yerevan, Armenia',
        cashIn: true,
        district: 'Արաբկիր',
      },
      {
        id: 110,
        address: t('Մանանդյան 33/3'),
        mapQuery: 'Manandyan 33/3, Yerevan, Armenia',
        cashIn: false,
        district: 'Շենգավիթ',
      },
      {
        id: 111,
        address: t('Արշակունյաց 34'),
        mapQuery: 'Arshakunyats Ave 34, Yerevan, Armenia',
        cashIn: false,
        district: 'Շենգավիթ',
      },
      {
        id: 112,
        address: t('Մամիկոնյանց, 40'),
        mapQuery: 'Mamikonyants 40, Yerevan, Armenia',
        cashIn: false,
        district: 'Արաբկիր',
      },
      {
        id: 113,
        address: t('Դավթաշեն 4-րդ թաղ. 26/1'),
        mapQuery: 'Davtashen 4th district 26/1, Yerevan, Armenia',
        cashIn: false,
        district: 'Դավթաշեն',
      },
      {
        id: 114,
        address: t('Կոմիտաս 46'),
        mapQuery: 'Komitas Ave 46, Yerevan, Armenia',
        cashIn: false,
        district: 'Արաբկիր',
      },
      {
        id: 115,
        address: t('Կոմիտաս 43'),
        mapQuery: 'Komitas Ave 43, Yerevan, Armenia',
        cashIn: false,
        district: 'Արաբկիր',
      },
      {
        id: 116,
        address: t('Հյուսիսային պողոտա 1'),
        mapQuery: 'Northern Ave 1, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 117,
        address: t('Բյուզանդ 97/2'),
        mapQuery: 'Buzand 97/2, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 118,
        address: t('Տ. Մեծ 47/1'),
        mapQuery: 'Tigran Mets Ave 47/1, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 119,
        address: t('Արգիշտի 7/3'),
        mapQuery: 'Argishti 7/3, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 120,
        address: t('Իսակով 1/2'),
        mapQuery: 'Isakov Ave 1/2, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 121,
        address: t('Հասրաթյան 4/1'),
        mapQuery: 'Hasratyan 4/1, Yerevan, Armenia',
        cashIn: false,
        district: 'Քանաքեռ-Զեյթուն',
      },
      {
        id: 122,
        address: t('Աբելյան 2/1-3'),
        mapQuery: 'Abelyan 2/1, Yerevan, Armenia',
        cashIn: false,
        district: 'Աջափնյակ',
      },
      {
        id: 123,
        address: t('Արտեմ Միկոյան 15'),
        mapQuery: 'Artem Mikoyan 15, Yerevan, Armenia',
        cashIn: false,
        district: 'Ավան',
      },
      {
        id: 124,
        address: t('Արգիշտի 11/3'),
        mapQuery: 'Argishti 11/3, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 125,
        address: t('Մաշտոց 40'),
        mapQuery: 'Mashtots Ave 40, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
      {
        id: 126,
        address: t('Գարեգին Նժդեհի 9/45'),
        mapQuery: 'Garegin Nzhdeh 9/45, Yerevan, Armenia',
        cashIn: false,
        district: 'Շենգավիթ',
      },
      {
        id: 127,
        address: t('Ծարավ Աղբյուր 55/6'),
        mapQuery: 'Tsarav Aghbyur 55/6, Yerevan, Armenia',
        cashIn: false,
        district: 'Ավան',
      },
      {
        id: 128,
        address: t('Նորաշեն 21/2'),
        mapQuery: 'Norashen 21/2, Yerevan, Armenia',
        cashIn: false,
        district: 'Շենգավիթ',
      },
      {
        id: 129,
        address: t('Փիրումյանների 5'),
        mapQuery: 'Pirumyanneri 5, Yerevan, Armenia',
        cashIn: false,
        district: 'Կենտրոն',
      },
    ],
    terminals: [
      {
        id: 201,
        address: t('Հանրապետության 44/2'),
        mapQuery: 'Hanrapetutyan 44/2, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 202,
        address: t('Ադմիրալ Իսակով 9/2'),
        mapQuery: 'Admiral Isakov Ave 9/2, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 203,
        address: t('Պռոշյան 2/1'),
        mapQuery: 'Proshyan 2/1, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 204,
        address: t('Սմբատ Զորավարի փ. 11/1'),
        mapQuery: 'Smbat Zoravar 11/1, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 205,
        address: t('Հակոբ Հակոբյան 8/2 - 13'),
        mapQuery: 'Hakob Hakobyan 8/2, Yerevan, Armenia',
        district: 'Արաբկիր',
        hours: '24/7',
      },
      {
        id: 206,
        address: t('Շերամի 77/53'),
        mapQuery: 'Sheram 77/53, Yerevan, Armenia',
        district: 'Մալաթիա-Սեբաստիա',
        hours: '24/7',
      },
      {
        id: 207,
        address: t('Ծարավ Աղբյուր 55/15'),
        mapQuery: 'Tsarav Aghbyur 55/15, Yerevan, Armenia',
        district: 'Ավան',
        hours: '24/7',
      },
      {
        id: 208,
        address: t('Չեխովի 52/26'),
        mapQuery: 'Chekhov 52/26, Yerevan, Armenia',
        district: 'Շենգավիթ',
        hours: '24/7',
      },
      {
        id: 209,
        address: t('Լիովյան 14/1'),
        mapQuery: 'Liovyan 14/1, Yerevan, Armenia',
        district: 'Նոր Նորք',
        hours: '24/7',
      },
      {
        id: 210,
        address: t('Ադոնցի փողոց 19/8 5-րդ մ/շ 105 տար.'),
        mapQuery: 'Adonts 19/8, Yerevan, Armenia',
        district: 'Արաբկիր',
        hours: '24/7',
      },
      {
        id: 211,
        address: t('Վիլնյուս 41'),
        mapQuery: 'Vilnius 41, Yerevan, Armenia',
        district: 'Նոր Նորք',
        hours: '24/7',
      },
      {
        id: 212,
        address: t('Արշակունյաց 48/5'),
        mapQuery: 'Arshakunyats Ave 48/5, Yerevan, Armenia',
        district: 'Շենգավիթ',
        hours: '24/7',
      },
      {
        id: 213,
        address: t('Տիգրան Մեծ 47/1'),
        mapQuery: 'Tigran Mets Ave 47/1, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 214,
        address: t('Ծարավ Աղբյուր 55/6'),
        mapQuery: 'Tsarav Aghbyur 55/6, Yerevan, Armenia',
        district: 'Ավան',
        hours: '24/7',
      },
      {
        id: 215,
        address: t('Արգիշտի 7/3'),
        mapQuery: 'Argishti 7/3, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 216,
        address: t('Հանրապետության 67/1'),
        mapQuery: 'Hanrapetutyan 67/1, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 217,
        address: t('Տիչինա 136'),
        mapQuery: 'Tichina 136, Yerevan, Armenia',
        district: 'Մալաթիա-Սեբաստիա',
        hours: '24/7',
      },
      {
        id: 218,
        address: t('Պուշկին 35'),
        mapQuery: 'Pushkin 35, Yerevan, Armenia',
        district: 'Կենտրոն',
        hours: '24/7',
      },
      {
        id: 219,
        address: t('Աբելյան 2/1-3'),
        mapQuery: 'Abelyan 2/1-3, Yerevan, Armenia',
        district: 'Աջափնյակ',
        hours: '09:30 - 17:00',
      },
      {
        id: 220,
        address: t('Արամ Խաչատրյան 3'),
        mapQuery: 'Aram Khachatryan 3, Yerevan, Armenia',
        district: 'Արաբկիր',
        hours: '24/7',
      },
    ],
  };

  const currentList = locationsData[activeTab].filter((item) => {
    if (selectedDistrict !== 'Համայնք' && item.district !== selectedDistrict) {
      return false;
    }
    return true;
  });

  const [selectedLocation, setSelectedLocation] = useState(locationsData.branches[0]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedDistrict('Համայնք');
    if (locationsData[tab].length > 0) {
      setSelectedLocation(locationsData[tab][0]);
    }
  };

  const CardBrands = () => (
    <div className="pt-1">
      <p className="text-xs text-gray-600 mb-2">{t('Սպասարկում է՝')}</p>
      <div className="flex items-center space-x-3 select-none flex-wrap gap-y-1">
        <span className="font-extrabold text-sm tracking-tight">
          <span className="text-[#0066FF]">arc</span>
          <span className="text-[#8CC63F]">a</span>
        </span>
        <span className="font-black italic text-sm tracking-wider text-[#1A1F71]">
          VISA
        </span>
        <span className="inline-flex items-center">
          <span className="w-4 h-4 rounded-full bg-[#EB001B] inline-block" />
          <span className="w-4 h-4 rounded-full bg-[#F79E1B] -ml-2 inline-block opacity-90" />
        </span>
        <span className="inline-flex items-center bg-[#0077B6] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-xs">
          UnionPay
        </span>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      <main className="flex-grow w-full max-w-full min-w-0">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-4 min-w-0">
          <h1 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-gray-900 mb-5 sm:mb-8 break-words leading-snug">
            {t('Բանկի հասցեները և աշխատաժամերը')}
          </h1>

          <div className="flex items-center gap-4 sm:gap-8 border-b border-gray-200 text-xs sm:text-sm md:text-base overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => handleTabChange('branches')}
              className={`pb-3 font-semibold whitespace-nowrap transition border-b-2 cursor-pointer shrink-0 bg-transparent border-t-0 border-x-0 ${
                activeTab === 'branches'
                  ? 'border-[#6400DC] text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t('Մասնաճյուղեր')}
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('atms')}
              className={`pb-3 font-semibold whitespace-nowrap transition border-b-2 cursor-pointer shrink-0 bg-transparent border-t-0 border-x-0 ${
                activeTab === 'atms'
                  ? 'border-[#6400DC] text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t('Բանկոմատներ')}
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('terminals')}
              className={`pb-3 font-semibold whitespace-nowrap transition border-b-2 cursor-pointer shrink-0 bg-transparent border-t-0 border-x-0 ${
                activeTab === 'terminals'
                  ? 'border-[#6400DC] text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t('Արտարժույթի փոխանակման տերմինալներ')}
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pb-8 sm:pb-12 min-w-0">
          <div className="flex flex-col lg:flex-row border border-gray-200 rounded-2xl overflow-hidden shadow-sm h-[620px] sm:h-[680px] min-w-0">
            {/* Ձախ կողմ՝ Սքրոլվող ցանկ */}
            <div className="w-full lg:w-[380px] bg-white border-b lg:border-b-0 lg:border-r border-gray-200 overflow-y-auto divide-y divide-gray-200 shrink-0 h-[310px] sm:h-[340px] lg:h-full min-w-0">
              {currentList.length > 0 ? (
                currentList.map((item) => {
                  const isSelected = selectedLocation?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedLocation(item)}
                      className={`p-3.5 sm:p-5 cursor-pointer transition select-none min-w-0 ${
                        isSelected
                          ? 'bg-purple-50/70 border-l-4 border-l-[#6400DC]'
                          : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                      }`}
                    >
                      {activeTab === 'branches' ? (
                        <>
                          <h3
                            className={`text-sm sm:text-base font-bold mb-2 sm:mb-3 transition break-words ${
                              isSelected ? 'text-[#6400DC]' : 'text-gray-900'
                            }`}
                          >
                            {item.name}
                          </h3>
                          <div className="space-y-2 sm:space-y-2.5 text-xs md:text-sm text-gray-600 pl-0.5 sm:pl-1">
                            <div className="flex items-start gap-2 sm:gap-2.5 min-w-0">
                              <Clock size={15} className="text-purple-400 shrink-0 mt-0.5" />
                              <span className="break-words">{item.hours}</span>
                            </div>
                            <div className="flex items-start gap-2 sm:gap-2.5 min-w-0">
                              <MapPin size={15} className="text-purple-400 shrink-0 mt-0.5" />
                              <span className="break-words">{item.address}</span>
                            </div>
                            <div className="flex items-start gap-2 sm:gap-2.5 min-w-0">
                              <Phone size={15} className="text-purple-400 shrink-0 mt-0.5" />
                              <span className="break-words">{item.phone}</span>
                            </div>
                          </div>
                        </>
                      ) : activeTab === 'atms' ? (
                        <div className="space-y-2 sm:space-y-2.5 pl-0.5 sm:pl-1 min-w-0">
                          <div className="flex items-start gap-2 min-w-0">
                            <MapPin size={16} className="text-[#6400DC] shrink-0 mt-0.5" />
                            <h3
                              className={`text-xs sm:text-sm md:text-base font-bold transition break-words ${
                                isSelected ? 'text-[#6400DC]' : 'text-gray-900'
                              }`}
                            >
                              {item.address}
                            </h3>
                          </div>

                          {item.cashIn && (
                            <div className="flex items-center gap-2 text-xs md:text-sm text-gray-700 pl-0.5">
                              <Banknote size={15} className="text-purple-400 shrink-0" />
                              <span>{t('Կանխիկի մուտք՝ Այո')}</span>
                            </div>
                          )}

                          <CardBrands />
                        </div>
                      ) : (
                        <div className="space-y-2 sm:space-y-2.5 pl-0.5 sm:pl-1 min-w-0">
                          <div className="flex items-start gap-2 min-w-0">
                            <MapPin size={16} className="text-[#6400DC] shrink-0 mt-0.5" />
                            <h3
                              className={`text-xs sm:text-sm md:text-base font-bold transition break-words ${
                                isSelected ? 'text-[#6400DC]' : 'text-gray-900'
                              }`}
                            >
                              {item.address}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 pl-0.5">
                            <Clock size={15} className="text-purple-400 shrink-0" />
                            <span>
                              {t('Ժամեր')}՝ {item.hours}
                            </span>
                          </div>
                          <p className="text-[11px] text-purple-600 font-semibold pl-5 sm:pl-6 break-words">
                            {t('Արտարժույթի փոխանակման տերմինալ')}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-gray-500 text-xs sm:text-sm">
                  {t('Տվյալ համայնքում հասցե չի գտնվել')}
                </div>
              )}
            </div>

            {/* Աջ կողմ՝ Ինտերակտիվ քարտեզ և ֆիլտրեր */}
            <div className="relative flex-grow h-[310px] sm:h-[340px] lg:h-full bg-gray-100 min-w-0">
              {/* Վերևի ֆիլտրերի վահանակը */}
              <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-4 sm:left-4 sm:right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                {/* Ձախ կողմի Ֆիլտր կոճակ */}
                <button
                  type="button"
                  className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 bg-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl shadow-md border border-gray-100 text-xs sm:text-sm font-semibold text-gray-800 hover:bg-gray-50 transition cursor-pointer shrink-0"
                >
                  <SlidersHorizontal size={15} className="text-[#6400DC]" />
                  <span>{t('Ֆիլտր')}</span>
                </button>

                {/* Աջ կողմի Քաղաք և Համայնք ընտրիչներ */}
                <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5 max-w-full">
                  <div className="relative min-w-0">
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="appearance-none bg-white pl-3 pr-7 sm:pl-4 sm:pr-9 py-2 sm:py-2.5 rounded-xl shadow-md border border-gray-100 text-xs sm:text-sm font-medium text-gray-800 focus:outline-none cursor-pointer max-w-[110px] sm:max-w-none truncate"
                    >
                      <option value="Երևան">{t('Երևան')}</option>
                    </select>
                    <ChevronDown
                      size={14}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-[#6400DC] pointer-events-none"
                    />
                  </div>

                  <div className="relative min-w-0">
                    <select
                      value={selectedDistrict}
                      onChange={(e) => {
                        const dist = e.target.value;
                        setSelectedDistrict(dist);
                        const filtered = locationsData[activeTab].filter(
                          (item) => dist === 'Համայնք' || item.district === dist
                        );
                        if (filtered.length > 0) {
                          setSelectedLocation(filtered[0]);
                        }
                      }}
                      className="appearance-none bg-white pl-3 pr-7 sm:pl-4 sm:pr-9 py-2 sm:py-2.5 rounded-xl shadow-md border border-gray-100 text-xs sm:text-sm font-medium text-gray-800 focus:outline-none cursor-pointer max-w-[130px] sm:max-w-none truncate"
                    >
                      <option value="Համայնք">{t('Համայնք')}</option>
                      <option value="Կենտրոն">{t('Կենտրոն')}</option>
                      <option value="Արաբկիր">{t('Արաբկիր')}</option>
                      <option value="Շենգավիթ">{t('Շենգավիթ')}</option>
                      <option value="Դավթաշեն">{t('Դավթաշեն')}</option>
                      <option value="Էրեբունի">{t('Էրեբունի')}</option>
                      <option value="Մալաթիա-Սեբաստիա">{t('Մալաթիա-Սեբաստիա')}</option>
                      <option value="Նոր Նորք">{t('Նոր Նորք')}</option>
                      <option value="Աջափնյակ">{t('Աջափնյակ')}</option>
                      <option value="Քանաքեռ-Զեյթուն">{t('Քանաքեռ-Զեյթուն')}</option>
                      <option value="Ավան">{t('Ավան')}</option>
                    </select>
                    <ChevronDown
                      size={14}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-[#6400DC] pointer-events-none"
                    />
                  </div>
                </div>
              </div>

              {/* Ընտրված տեղանքի նշիչի քարտը քարտեզի ներքևի ձախ անկյունում */}
              {selectedLocation && (
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto sm:bottom-4 sm:left-4 z-10 bg-white/95 backdrop-blur-xs px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl shadow-lg border border-purple-100 sm:max-w-xs min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#6400DC] animate-ping shrink-0" />
                    <p className="text-xs font-bold text-[#6400DC] truncate">
                      {selectedLocation.name ||
                        (activeTab === 'atms' ? t('Բանկոմատ') : t('Տերմինալ'))}
                    </p>
                  </div>
                  <p className="text-xs text-gray-700 font-medium mt-1 break-words">
                    {selectedLocation.address}
                  </p>
                  {selectedLocation.hours && (
                    <p className="text-[11px] text-gray-500 mt-0.5 break-words">
                      {t('Ժամեր')}՝ {selectedLocation.hours}
                    </p>
                  )}
                </div>
              )}

              {/* Դինամիկ Google Maps Iframe */}
              <iframe
                key={selectedLocation?.id}
                title="Evocabank Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                className="w-full h-full block"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  selectedLocation ? selectedLocation.mapQuery : 'Yerevan, Armenia'
                )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              />
            </div>
          </div>
        </div>
      </main>

      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}