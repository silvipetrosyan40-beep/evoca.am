import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, FileText, Download } from 'lucide-react';

export default function MoneyTransfersPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const accordionItems = [
    {
      title: t('Փոխանցումներ դրամով'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Մեզ մոտ գործող վճարահաշվարկային համակարգն ապահովում է արագ և հուսալի դրամային փոխանցումներ ինչպես մեր համակարգում, այնպես էլ հայաստանյան այլ բանկերի միջև:'
              )}
            </li>
            <li>
              {t(
                'Դրամով փոխանցումները Հայաստանի տարածքում կատարվում են 1 բանկային օրվա ընթացքում:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Միջազգային փոխանցումներ'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Մենք SWIFT համակարգի անդամ ենք և ձեր արտարժութային միջազգային փոխանցումներն իրականացնում ենք այս համակարգով: Այն ապահովում է արագ և անվտանգ փոխանցումներ՝ միջազգային բանկային ստանդարտներին համապատասխան:'
              )}
            </li>
            <li>
              {t(
                'Փոխանցումը կատարում ենք միայն փոխանցվող գումարի և միջնորդավճարի գումարի փաստացի առկայության դեպքում:'
              )}
            </li>
            <li>
              {t(
                'Արտարժութային միջազգային փոխանցում իրականացնելու համար մեզ եք ներկայացնում սահմանված ձևանմուշի վճարման հանձնարարագիր (անհրաժեշտության դեպքում մեր աշխատակիցները կօգնեն լրացնել այն):'
              )}
            </li>
            <li>
              {t(
                'Արտարժութային միջազգային բանկային փոխանցումները, ըստ մեր սակագների, իրականացվում են OUR (ծախսերը՝ փոխանցողի հաշվին), Guaranteed OUR (գումարը ստացողին հասնում է ամբողջական) և BEN (ծախսերը՝ ստացողի հաշվին) տարբերակներով:'
              )}
            </li>
            <li>
              {t(
                'Արտարժութային միջազգային փոխանցումները, որպես կանոն, տևում են 1-3 բանկային օր: Փոխանցումների կատարման տևողությունը կախված է այն բանկերի թվից, որոնց միջոցով կատարվում է փոխանցումը:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Վճարային համակարգեր'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Դրամական փոխանցումների վճարային համակարգերը հնարավորություն են տալիս շատ արագ՝ առանց բանկային հաշվի բացման, պարզեցված ընթացակարգով, ոչ առևտրային բնույթի փոխանցումներ կատարել ֆիզիկական անձանց միջև՝ դեպի աշխարհի տարբեր երկրներ:'
              )}
            </li>
            <li>
              {t('Մեր կողմից սպասարկվող վճարային համակարգերին կարող եք ծանոթանալ ')}
              <a
                href="#systems"
                className="text-purple-700 underline font-semibold"
              >
                {t('այստեղ')}
              </a>
              {t(':')}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Փոխանցման պայմանների փոփոխում կամ չեղյալացում'),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
          <ul className="list-disc list-inside space-y-2.5">
            <li>
              {t(
                'Փոխանցումների վավերապայմանների փոփոխումը կամ փոխանցման չեղյալացումը կատարում ենք փոխանցումը նախաձեռնող անձի գրավոր դիմումի հիման վրա՝ նրանից գանձելով միջնորդավճարներ (սակագներին կարող եք ծանոթանալ Բանկային փոխանցումներ բաժնում):'
              )}
            </li>
            <li>
              {t(
                'Փոխանցման մեջ առկա սխալների ուղղումը, ինչպես նաև փոխանցման չեղյալացումն իրականացնում ենք փոխանցող և ստացող բանկերի հնարավորության սահմաններում և ժամկետներում, սովորաբար դա կարող է տևել 2-5 բանկային օր:'
              )}
            </li>
            <li>
              {t(
                'Եթե փոխանցումը նախաձեռնող անձը ներկայացրել է փոխանցման չեղյալացման հայտ, սակայն ըստ հարցման՝ միջոցներն արդեն հաշվեգրված են, ապա մենք չենք կարող պատասխանատվություն կրել գումարների վերադարձի համար: Փոխանցված միջոցները ստացողին չհասնելու դեպքում՝'
              )}
              <ul className="list-disc list-inside pl-3 sm:pl-4 space-y-1.5 mt-1.5">
                <li>
                  {t(
                    'Փոխանցված միջոցները թղթակից բանկի կողմից վերադարձվում են փոխանցում կատարած բանկին: Դրամական միջոցների վերադարձի ժամկետները կախված են թղթակից բանկերում գործող ընթացակարգային ժամկետներից և այն բանկերի թվից, որոնց միջոցով կատարվել է փոխանցումը:'
                  )}
                </li>
                <li>
                  {t(
                    'Վերադարձված դրամական միջոցները հաշվեգրում ենք փոխանցում իրականացրած անձի բանկային հաշվին, իսկ առանց բանկային հաշվի բացման կատարված փոխանցման դեպքում՝ փոխանցման հանձնարարագրում նշված անձնագրային հիմքերով վերադարձնում ենք փոխանցում իրականացրած անձին:'
                  )}
                </li>
              </ul>
            </li>
            <li>
              {t(
                'Վճարային համակարգերով իրականացված փոխանցումների (ֆիզանձանց միջև ոչ առևտրային բնույթի արագ դրամական փոխանցումներ) վավերապայմանների փոփոխման/սխալների ուղղման, կատարված փոխանցման չեղյալացման, ինչպես նաև փոխանցում ստացողի կողմից գումարի չհայտնաբերման պարագայում դրամական միջոցների հետ վերադարձի համար գործում են տվյալ համակարգերի ներքին ընթացակարգերով սահմանված պայմանները և ժամկետները:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const documents = [
    t('Միջազգային վճարման հանձնարարականներով փոխանցումների իրականացման կանոններ'),
    t('Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'),
    t('SWIFT Transfers (20.03.2026)'),
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Հեդերի միացումը */}
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto">
              <div className="flex space-x-5 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/transfers')}
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
                >
                  {t('Դրամական փոխանցումներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/payment-systems')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Վճարային համակարգեր')}
                </button>
              </div>
              
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
         
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-6">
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
              onClick={() => handleNavigation('/hy/individuals')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Անհատ')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/transfers')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Փոխանցումներ')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Դրամական փոխանցումներ')}
            </span>
          </div>

          <div className="space-y-5 sm:space-y-6 min-w-0">
            {/* 2. ԵՐԿՐՈՐԴ ԲԼՈԿ (ՆԿԱՐ ԵՎ ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ) */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 min-w-0">
              <div className="w-full flex-1 min-w-0">
                
                <h1 className="w-full text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-6 leading-tight break-normal">
                  {t('Դրամական փոխանցումներ')}
                </h1>
                <p className="w-full text-gray-600 text-sm sm:text-lg leading-relaxed break-normal">
                  {t(
                    'Իրականացնում ենք դրամական փոխանցումներ Հայաստանի տարածքում և դեպի արտերկիր՝ դրամով և արտարժույթով: Փոխանցումներն իրականացվում են միջազգային բանկային ստանդարտներին համապատասխանող համակարգերով:'
                  )}
                </p>
              </div>
              <div className="w-full lg:w-[480px] h-48 sm:h-72 lg:h-80 rounded-xl sm:rounded-2xl overflow-hidden shrink-0 flex items-center justify-center bg-gray-50">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/16115828343472/780x585.jpg"
                  alt={t('Դրամական փոխանցումներ')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* 3. ԸՆԴՀԱՆՈՒՐ ԴՐՈՒՅԹՆԵՐ */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 space-y-4 sm:space-y-6 text-gray-800 min-w-0">
              <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">
                {t('Ընդհանուր դրույթներ')}
              </h2>

              <p className="text-xs sm:text-base leading-relaxed break-normal">
                {t(
                  'Ձեր բանկային փոխանցումներն իրականացնում ենք՝ ղեկավարվելով «Բանկերի և բանկային գործունեության մասին» ՀՀ օրենքով, ՀՀ Կենտրոնական բանկի իրավական ակտերով, ՀՀ այլ իրավական ակտերով, թղթակից բանկերի հետ կնքված պայմանագրերով և սպասարկման սահմանված պայմաններով:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed break-normal">
                {t(
                  'Ձեր փոխանցումները կատարում ենք վճարման հանձնարարագրերի հիման վրա, ընդ որում՝ կախված գումարի չափից, փոխանցման բնույթից և նպատակից՝ կարող են պահանջվել նաև այլ փաստաթղթեր:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed break-normal">
                {t(
                  'Յուրաքանչյուր աշխատանքային օրվա ընթացքում՝ մինչև ժամը 15:30 ներկայացված վճարման հանձնարարագրերը կատարում ենք նույն բանկային օրը, իսկ ժամը 15:30-ից հետո ներկայացված վճարման հանձնարարագրերը՝ հաջորդ բանկային օրը: Մինչև ժամը 16:30 ներկայացված դրամով փոխանցումները (պետական և տեղական բյուջեի վճարներ, կոմունալ կամ սոցիալական այլ վճարներ) կատարման ենք ընդունում նույն բանկային օրը:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed break-normal">
                {t('Դրամով և արտարժույթով բանկային փոխանցումներ իրականացնելիս ձեզանից գանձում ենք ')}{' '}
                <a
                  href="#tariffs"
                  className="text-purple-700 underline font-semibold"
                >
                  {t('միջնորդավճարներ')}
                </a>
                {t(
                  '՝ ըստ մեր դրույքաչափերի և սակագների: Կոմունալ վճարների սպասարկման դիմաց միջնորդավճար չենք գանձում: Միջնորդավճարները գանձվում են ՀՀ դրամով: Արտարժույթի տոկոսային հարաբերակցությամբ սահմանված միջնորդավճարները գանձվում են ՀՀ դրամով՝ հիմք ընդունելով գանձման օրը տվյալ արտարժույթի համար մեր կողմից սահմանված անկանխիկ վաճառքի փոխարժեքը:'
                )}
              </p>

              <p className="text-xs sm:text-base leading-relaxed break-normal">
                {t(
                  'Մենք պարտավոր ենք տրամադրել յուրաքանչյուր փոխանցման կատարումը հավաստող փաստաթուղթ, որտեղ նշված կլինեն փոխանցման գումարը, արժույթը, միջնորդավճարի չափը և այլ մանրամասներ:'
                )}
              </p>
            </div>

            {/* 1. ՀԵՐՈ ԲԼՈԿ (ՎԵՐԻՆ ՆԿԱՐՈՎ ԵՎ ՏԵՔՍՏՈՎ) */}
            <div className="w-full relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-gray-100 bg-neutral-900 min-h-[240px] sm:min-h-[360px] flex items-center min-w-0">
              <div className="absolute inset-0 z-0">
                <img
                  src="https://www.evoca.am/images-cache/menu/1/1611294541215/1920x530.jpg"
                  alt={t('Դրամական փոխանցումներ ֆոն')}
                  className="w-full h-full object-cover opacity-40"
                />
              </div>
              <div className="relative z-10 p-5 sm:p-12 max-w-2xl text-center mx-auto break-normal">
                <p className="text-white text-base sm:text-2xl font-semibold leading-relaxed drop-shadow-md">
                  {t(
                    'Կարող եք գումարներ փոխանցել ինչպես ձեր հաշվից, այնպես էլ առանց հաշվի բացման:'
                  )}
                </p>
              </div>
            </div>

            {/* 4. ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (ԱԿՈՐԴԵՈՆՆԵՐ) */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 min-w-0">
              <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {accordionItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-xl sm:rounded-2xl border border-purple-100 shadow-sm overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(idx)}
                      className="w-full px-4 sm:px-6 py-3.5 sm:py-4 text-left font-semibold text-sm sm:text-base text-gray-800 flex items-center justify-between gap-3 bg-transparent cursor-pointer hover:bg-purple-50/50 transition-colors"
                    >
                      <span className="min-w-0 break-normal">{item.title}</span>
                      <span className="text-purple-700 shrink-0">
                        {openAccordion === idx ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </span>
                    </button>
                    {openAccordion === idx && (
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100 pt-3 sm:pt-4 break-normal">
                        {item.content}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 5. ՓԱՍՏԱԹՂԹԵՐ */}
            <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-gray-100 min-w-0">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                {t('Փաստաթղթեր')}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {documents.map((docTitle, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 shadow-sm border border-gray-100 flex items-center justify-between gap-3 sm:gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0">
                        <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="font-semibold text-gray-800 text-xs sm:text-base break-normal">
                        {docTitle}
                      </span>
                    </div>
                    <a
                      href="#download"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 hover:bg-purple-100 flex items-center justify-center text-purple-700 transition-colors shrink-0"
                    >
                      <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութերի միացումը */}
      <Footer />
    </div>
  );
}