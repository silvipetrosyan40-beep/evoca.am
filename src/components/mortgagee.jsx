import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { ChevronDown, ChevronUp, Compass } from 'lucide-react';

export default function FAQPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('bonds');
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const menuItems = [
    { id: 'bonds', label: t('Պարտատոմսեր') },
    { id: 'career', label: t('Կարիերա'), path: '/help/faq-careers' },
    { id: 'mortgage', label: t('Հիփոթեքային վարկեր'), path: '/hy/mortgagee' },
    { id: 'consumer', label: t('Սպառողական վարկեր'), path: '/hy/consumer-loans' },
    { id: 'evocatouch', label: t('EvocaTouch'), path: '/hy/evocatouch' },
    { id: 'transfers', label: t('Փոխանցումներ'), path: '/hy/transfersss' },
    { id: 'cards', label: t('Քարտեր'), path: '/hy/cards' },
    { id: 'deposits', label: t('Ավանդներ'), path: '/hy/deposits' },
    { id: 'other', label: t('Այլ'), path: '/hy/other' }
  ];

  const faqData = {
    bonds: [
      {
        q: t('Ի՞նչ է նշանակում առաջնային շուկա, և ի՞նչ է նշանակում երկրորդային շուկա:'),
        a: t('Առաջնային շուկան անմիջապես կառուցապատողից ձեռք բերվող գույքի շուկան է, իսկ  երկրորդայինը` արդեն առկա սեփականատիրոջից ձեռք բերվող գույքի շուկան:')
      },
      {
        q: t('Հիփոթեքի ժամանակ պարտադի՞ր է, որ երկու ամուսիններն էլ գրանցված աշխատող լինեն, կամ երկուսն էլ աշխատեն:'),
        a: t('Ոչ, պարտադիր չէ:')
      },
      {
        q: t('Ինչպե՞ս ստանալ հիփոթեքային վարկ, եթե նորաստեղծ ընտանիք եք, սակայն «Բնակարան երիտասարդներին» հիփոթեքային ծրագրով վարկավորման տարիքային շեմին չեք համապատասխանում:'),
        a: t('Կարող եք վարկավորվել Ազգային հիփոթեքային ընկերության ծրագրով կամ Evocabank-ի սեփական ռեսուրսներով:')
      },
      {
        q: t('Հնարավո՞ր է ծրագրային հիփոթեք վերցնել անավարտ նորակառույց շենքերից:'),
        a: t('Եթե շենքը դեռ անավարտ է, ապա վարկավորումը հնարավոր է միայն այն դեպքում, եթե շենքի ավարտական ակտը պատրաստ լինի 270 օրվա ընթացքում:')
      }
    ]
  };

  const currentFaqs = faqData[activeTab] || [];
  const currentTitle = menuItems.find(m => m.id === activeTab)?.label || '';

  return (
    <div className="w-full min-w-0 bg-gray-50 min-h-screen font-sans flex flex-col justify-between overflow-x-hidden">
      <div className="min-w-0">
        <Header />

        <main className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 mb-10 sm:mb-16">
          {/* Ընթացիկ էջի ցուցիչ */}
          <div className="mb-3 sm:mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t('Հաճախ տրվող հարցեր')}</span>
              <span className="text-purple-600 truncate hidden xs:inline sm:inline">• {location.pathname}</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-5 sm:mb-8 break-words leading-snug">
            {t('Հաճախ տրվող հարցեր')}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 sm:gap-8 items-start">
            {/* Ձախ կողմի մենյու՝ հեռախոսով հորիզոնական սահող շերտ */}
            <div className="lg:col-span-1 min-w-0">
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-2.5 sm:p-4">
                <div className="flex lg:flex-col gap-1.5 sm:gap-2 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 no-scrollbar">
                  {menuItems.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        if (item.path) {
                          navigate(item.path);
                        } else {
                          setActiveTab(item.id);
                          setOpenAccordion(null);
                        }
                      }}
                      className={`shrink-0 lg:shrink lg:w-full text-left px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap lg:whitespace-normal transition-colors cursor-pointer border-none ${
                        activeTab === item.id && !item.path
                          ? 'text-purple-700 bg-purple-50'
                          : 'bg-transparent text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Աջ կողմի բովանդակություն (Հարցեր և Պատասխաններ) */}
            <div className="lg:col-span-3 min-w-0 space-y-4 sm:space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-4 min-h-[2rem] break-words">
                {t('Հիփոթեքային վարկեր')}
              </h2>

              <div className="space-y-3 sm:space-y-4">
                {currentFaqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-purple-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all min-w-0"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(index)}
                      className="w-full flex items-start sm:items-center justify-between gap-3 p-3.5 sm:p-5 text-left bg-transparent border-none cursor-pointer hover:bg-purple-50/50 transition-colors"
                    >
                      <span className="font-semibold text-gray-900 text-sm sm:text-base leading-snug break-words">
                        {faq.q}
                      </span>
                      {openAccordion === index ? (
                        <ChevronUp className="w-5 h-5 text-purple-700 shrink-0 mt-0.5 sm:mt-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-purple-700 shrink-0 mt-0.5 sm:mt-0" />
                      )}
                    </button>

                    {openAccordion === index && (
                      <div className="px-3.5 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-purple-100 bg-purple-50/20 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed break-words">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}