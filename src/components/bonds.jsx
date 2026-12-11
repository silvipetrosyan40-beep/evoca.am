import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, FileText, Download } from 'lucide-react';

export default function BondsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const accordionSections = [
    {
      id: 1,
      title: t('ՏԱՍՆՎԵՑԵՐՈՐԴ, ՏԱՍՆՅՈԹԵՐՈՐԴ ԵՎ ՏԱՍՆՈՒԹԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 14.10.2026թ-ի թիվ 1/409Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: t('100 Եվրո'),
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('15,000,000,000 ՀՀ դրամ'),
          usd: t('15,000,000 ԱՄՆ դոլար'),
          eur: t('5,000,000 Եվրո'),
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('1,500,000 հատ'),
          usd: t('150,000 հատ'),
          eur: t('50,000 հատ'),
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('36 ամիս'),
          usd: t('36 ամիս'),
          eur: t('36 ամիս'),
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '10.50%',
          usd: '5.50%',
          eur: '4.00%',
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: t('Եռամսյակային'),
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: t('«Էվոկաբանկ» ՓԲԸ'),
          eur: t('«Էվոկաբանկ» ՓԲԸ'),
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԵՎՐՈՅՈՎ'), symbol: '€', link: '#terms-eur' },
      ],
    },
    {
      id: 2,
      title: t('ՏԱՍՆՉՈՐՍԵՐՈՐԴ ԵՎ ՏԱՍՆՀԻՆԳԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 03.07.2024թ-ի թիվ 1/254Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('3,000,000,000 ՀՀ դրամ'),
          usd: t('15,000,000 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('300,000 հատ'),
          usd: t('150,000 հատ'),
          eur: null,
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('36 ամիս'),
          usd: t('36 ամիս'),
          eur: null,
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '10%',
          usd: '5%',
          eur: null,
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: null,
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: null,
          eur: null,
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus-14' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd-14' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd-14' },
      ],
    },
    {
      id: 3,
      title: t('ՏԱՍՆԵՐԿՈՒԵՐՈՐԴ ԵՎ ՏԱՍՆԵՐԵՔԵՐՈՐԴ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 03.07.2024թ-ի թիվ 1/254Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('3,000,000,000 ՀՀ դրամ'),
          usd: t('15,000,000 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('300,000 հատ'),
          usd: t('150,000 հատ'),
          eur: null,
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('36 ամիս'),
          usd: t('36 ամիս'),
          eur: null,
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '10.25%',
          usd: '5.25%',
          eur: null,
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: null,
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: null,
          eur: null,
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus-12' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd-12' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd-12' },
      ],
    },
    {
      id: 4,
      title: t('ՏԱՍՆԵՐՈՐԴ ԵՎ ՏԱՍՆՄԵԿԵՐՈՐԴ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 07.03.2023թ-ի թիվ 1/87Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('2,000,000,000 ՀՀ դրամ'),
          usd: t('10,000,000 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('200,000 հատ'),
          usd: t('100,000 հատ'),
          eur: null,
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('30 ամիս'),
          usd: t('30 ամիս'),
          eur: null,
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '11%',
          usd: '5%',
          eur: null,
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: null,
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: null,
          eur: null,
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus-10' },
        { name: t('ԱԶԴԱԳՐԻ ԼՐԱՑՈՒՄ'), symbol: '+', link: '#prospectus-add-10' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd-10' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd-10' },
      ],
    },
    {
      id: 5,
      title: t('ՅՈԹԵՐՈՐԴ, ՈՒԹԵՐՈՐԴ ԵՎ ԻՆՆԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 07.03.2023թ-ի թիվ 1/87Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: t('100 Եվրո'),
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('2,000,000,000 ՀՀ դրամ'),
          usd: t('10,000,000 ԱՄՆ դոլար'),
          eur: t('7,000,000 Եվրո'),
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('200,000 հատ'),
          usd: t('100,000 հատ'),
          eur: t('70,000 հատ'),
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('30 ամիս'),
          usd: t('39 ամիս'),
          eur: t('39 ամիս'),
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '11%',
          usd: '5.25%',
          eur: '4%',
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: t('Եռամսյակային'),
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: null,
          eur: null,
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus-7' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd-7' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd-7' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԵՎՐՈՅՈՎ'), symbol: '€', link: '#terms-eur-7' },
      ],
    },
    {
      id: 6,
      title: t('ՀԻՆԳԵՐՈՐԴ ԵՎ ՎԵՑԵՐՈՐԴ ԹՈՂԱՐԿՈՒՄ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 11.03.2022թ. թիվ 1/106 Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('2,000,000,000 ՀՀ դրամ'),
          usd: t('10,000,000 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('200,000 հատ'),
          usd: t('100,000 հատ'),
          eur: null,
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('30 ամիս'),
          usd: t('30 ամիս'),
          eur: null,
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '11%',
          usd: '5%',
          eur: null,
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: null,
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: null,
          eur: null,
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus-5' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd-5' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd-5' },
      ],
      footerText: t(
        'Պարտատոմսերի թողարկման մանրամասներին կարող եք ծանոթանալ այստեղ:'
      ),
    },
    {
      id: 7,
      title: t('ԵՐՐՈՐԴ ԵՎ ՉՈՐՐՈՐԴ ԹՈՂԱՐԿՈՒՄ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 07.10.2020թ. թիվ 1/562 Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('500,000,000 ՀՀ դրամ'),
          usd: t('5,000,000 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('50,000 հատ'),
          usd: t('50,000 հատ'),
          eur: null,
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('30 ամիս'),
          usd: t('30 ամիս'),
          eur: null,
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '10%',
          usd: '5.5%',
          eur: null,
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: null,
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: null,
          eur: null,
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus-3' },
        { name: t('ԱԶԴԱԳՐԻ ԼՐԱՑՈՒՄ'), symbol: '+', link: '#prospectus-add-3' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd-3' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd-3' },
      ],
      additionalText: t(
        'Հաշվի առնելով պարտատոմսերի նկատմամբ ներդրողների ցուցաբերած զգալի հետաքրքրությունը՝ Evocabank-ը մարտ ամսվա ընթացքում իրականացրել է պարտատոմսերի հաջորդ թողարկումը։'
      ),
      footerText: t(
        'Պարտատոմսերի թողարկման մանրամասներին կարող եք ծանոթանալ այստեղ:'
      ),
    },
    {
      id: 8,
      title: t('ԱՌԱՋԻՆ ԵՎ ԵՐԿՐՈՐԴ ԹՈՂԱՐԿՈՒՄ'),
      decisionText: t(
        'Պարտատոմսերի ծրագրային ազդագիրը գրանցվել է ՀՀ ԿԲ Նախագահի 07.10.2020թ. թիվ 1/562 Ա որոշմամբ։'
      ),
      tableData: [
        {
          label: t('Անվանական արժեք'),
          amd: t('10,000 ՀՀ դրամ'),
          usd: t('100 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Ընդհանուր ծավալ'),
          amd: t('500,000,000 ՀՀ դրամ'),
          usd: t('5,000,000 ԱՄՆ դոլար'),
          eur: null,
        },
        {
          label: t('Թողարկվող պարտատոմսերի քանակ'),
          amd: t('50,000 հատ'),
          usd: t('50,000 հատ'),
          eur: null,
        },
        {
          label: t('Շրջանառության ժամկետ'),
          amd: t('30 ամիս'),
          usd: t('30 ամիս'),
          eur: null,
        },
        {
          label: t('Արժեկտրոնային տարեկան տոկոսադրույք'),
          amd: '10%',
          usd: '5.5%',
          eur: null,
        },
        {
          label: t('Արժեկտրոնների վճարման պարբերականություն'),
          amd: t('Եռամսյակային'),
          usd: t('Եռամսյակային'),
          eur: null,
        },
        {
          label: t('Տեղաբաշխող'),
          amd: t('«Էվոկաբանկ» ՓԲԸ'),
          usd: null,
          eur: null,
        },
      ],
      docs: [
        { name: t('ԾՐԱԳՐԱՅԻՆ ԱԶԴԱԳԻՐ'), symbol: '✓', link: '#prospectus-1' },
        { name: t('ԱԶԴԱԳՐԻ ԼՐԱՑՈՒՄ'), symbol: '+', link: '#prospectus-add-1' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ՀՀ ԴՐԱՄՈՎ'), symbol: '֏', link: '#terms-amd-1' },
        { name: t('ՊԱՅՄԱՆՆԵՐ ԱՄՆ ԴՈԼԱՐՈՎ'), symbol: '$', link: '#terms-usd-1' },
      ],
      footerText: t(
        'Պարտատոմսերի թողարկման մանրամասներին կարող եք ծանոթանալ այստեղ:'
      ),
    },
    {
      id: 9,
      title: t('Հաճախ տրվող հարցեր պարտատոմսերի մասին'),
      content: (
        <div className="space-y-5 sm:space-y-6 text-gray-700 text-xs sm:text-sm leading-relaxed break-normal">
          <div className="flex justify-center mb-4 sm:mb-6">
            <img
              src="https://www.evoca.am/images-cache/menu/1/16783548543339/780x585.jpg"
              alt={t('Հաճախ տրվող հարցեր')}
              className="max-h-40 sm:max-h-48 w-auto rounded-2xl object-cover shadow-sm"
            />
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div>
              <h4 className="font-bold text-purple-900 text-sm sm:text-lg mb-1.5 sm:mb-2">
                {t('? Ի՞նչ է պարտատոմսը։')}
              </h4>
              <p className="text-xs sm:text-base text-gray-700">
                {t(
                  'Պարտատոմսը (լատիներեն՝ obligation - պարտավորություն) պարտքային արժեթուղթ է, որը հավաստում է դրա տիրապետողի իրավունքը՝ դրանում նշված ժամկետում պարտատոմսն թողարկած անձից ստանալ պարտատոմսի անվանական արժեքը, ինչպես նաև տոկոս։'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-purple-900 text-sm sm:text-lg mb-1.5 sm:mb-2">
                {t(
                  '? Ի՞նչ կլինի, եթե պարտատոմսերում ներդրված գումարն ինձ անհրաժեշտ լինի մինչև մարման ժամկետը։'
                )}
              </h4>
              <p className="text-xs sm:text-base text-gray-700">
                {t(
                  'Evocabank-ի կողմից թողարկված պարտատոմսերը ցուցակվելու են Հայաստանի ֆոնդային բորսայում, և Դուք ցանկացած պահի կարող եք գնել կամ վաճառել դրանք։'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-purple-900 text-sm sm:text-lg mb-1.5 sm:mb-2">
                {t(
                  '? Ինչո՞ւ պետք է գնեմ պարտատոմսեր՝ ավանդ ներդնելու փոխարեն։'
                )}
              </h4>
              <p className="text-xs sm:text-base text-gray-700 mb-2">
                {t(
                  'Պարտատոմսեր գնելն էլ ավելի շահավետ է և հարմար: Պարտատոմսերն ունեն մի շարք առավելություններ.'
                )}
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-base text-gray-700">
                <li>
                  {t(
                    'Պարտատոմսերից ստացված եկամուտները ազատված են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից:'
                  )}
                </li>
                <li>
                  {t(
                    'Պարտատոմսերը վաճառելու դեպքում Դուք պահպանում եք մինչև այդ պահը կուտակված տոկոսագումարները։'
                  )}
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-purple-900 text-sm sm:text-lg mb-1.5 sm:mb-2">
                {t(
                  '? Իմ ավանդները երաշխավորված են ավանդների հատուցումը երաշխավորող հիմնադրամի կողմից, իսկ պարտատոմսե՞րը։'
                )}
              </h4>
              <p className="text-xs sm:text-base text-gray-700 mb-2">
                {t('Պարտատոմսերը ևս երաշխավորված են։')}
              </p>
              <p className="text-xs sm:text-base text-gray-700">
                {t(
                  '«Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի համաձայն՝ Բանկի կողմից թողարկված անվանական պարտատոմսերով ներգրավված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և երաշխավորված են «Ավանդների հատուցումը երաշխավորող հիմնադրամ»-ի կողմից։'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-purple-900 text-sm sm:text-lg mb-1.5 sm:mb-2">
                {t('? Ինչպե՞ս կարող եմ գնել Evocabank-ի պարտատոմսեր։')}
              </h4>
              <p className="text-xs sm:text-base text-gray-700 mb-2">
                {t('Պարտատոմսեր գնելու համար անհրաժեշտ է՝')}
              </p>
              <p className="text-xs sm:text-base text-gray-700">
                {t(
                  'Մոտենալ Բանկի ցանկացած գրասենյակ, լրացնել պարտատոմսերի ձեռքբերման հայտ-հանձնարարականը, մուտքագրել գումարը հատուկ հաշվին կամ online տարբերակով՝ աշխարհի ցանկացած վայրից, օրվա ցանկացած ժամին։'
                )}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-purple-900 text-sm sm:text-lg mb-1.5 sm:mb-2">
                {t(
                  '? Կարող ե՞մ արդյոք անհրաժեշտության դեպքում պարտատոմսերի գրավով վարկ վերցնել։'
                )}
              </h4>
              <p className="text-xs sm:text-base text-gray-700 mb-2">
                {t('Այո, կարող եք։')}
              </p>
              <p className="text-xs sm:text-base text-gray-700 mb-2">
                {t(
                  'Ինչպես և ավանդի դեպքում, պարտատոմսերի դեպքում ևս կարելի է պարտատոմսերի գրավով վերցնել կարճաժամկետ վարկ։'
                )}
              </p>
              <p className="text-xs sm:text-base text-gray-700">
                {t(
                  'Վարկը տրամադրվում է առավելագույնը պարտատոմսի մարման ժամկետով՝ պարտատոմսի արժեկտրոնային տոկոսադրույք +2%։'
                )}
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const mainDocuments = [
    t('Պարտատոմսերի գները 11.11.2026-15.01.2027 ժամանակահատվածի համար'),
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        <Header />

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար + ընթացիկ էջի ցուցիչ */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between gap-2 h-12 text-xs sm:text-sm font-medium overflow-x-auto">
              <div className="flex space-x-5 sm:space-x-8 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/securities')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Ներդրումային ծառայություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/bonds')}
                  className="text-white border-b-2 border-white pb-3 pt-3 bg-transparent cursor-pointer border-t-0 border-x-0 shrink-0 whitespace-nowrap"
                >
                  {t('Պարտատոմսեր')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/repo-services')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('ՀԿԴ ծառայություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/repo-reverse-repo')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('Ռեպո/Հակադարձ Ռեպո գործարքներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/evocalnvest')}
                  className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {t('EvocaINVEST')}
                </button>
              </div>
              
            </nav>
          </div>
        </div>

        {/* BREADCRUMBS ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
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
              onClick={() => handleNavigation('/hy/securities')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
            >
              {t('Արժեթղթեր')}
            </button>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Պարտատոմսեր')}
            </span>
          </div>

          {/* Hero Section */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12 min-w-0">
            <div className="py-2 sm:py-6 px-1 sm:px-4 min-w-0">
             
              <h1 className="w-full text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-5 leading-tight break-normal">
                {t('Պարտատոմսեր')}
              </h1>
              <p className="w-full text-gray-700 text-sm sm:text-base leading-relaxed break-normal">
                {t(
                  'Evocabank-ը հնարավորություն է տալիս ձեռք բերել պարտատոմսեր և ստանալ բարձր եկամուտներ: Մենք ցանկանում ենք դառնալ Ձեր բարեկեցիկ ապագայի մի մասնիկը:'
                )}
              </p>
            </div>
            <div className="w-full h-48 sm:h-72 lg:h-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 flex items-center justify-center min-w-0">
              <img
                src="https://www.evoca.am/images-cache/menu/1/16783548543339/780x585.jpg"
                alt={t('Պարտատոմսեր')}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Description Section */}
          <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm border border-gray-100 space-y-3 sm:space-y-4 text-gray-700 text-xs sm:text-base leading-relaxed mb-8 sm:mb-12 break-normal min-w-0">
            <p>
              {t(
                'Առաջին անգամ հայաստանյան ֆինանսական համակարգում Evocabank-ը, որպես նորարար և ժամանակակից Բանկ, իրականացրել է իր կողմից թողարկված պարտատոմսերի օնլայն տեղաբաշխում՝ EvocaTOUCH հավելվածի միջոցով:'
              )}
            </p>
            <div>
              <p className="font-semibold text-purple-900 mb-2">
                {t(
                  'Պարտատոմսերը պահանջված և բարձր եկամտաբեր ֆինանսական գործիքներ են: Դրանք ապահով են և ունեն մի շարք առավելություններ՝'
                )}
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  {t(
                    'Անվանական պարտատոմսերով ներգրավված դրամական միջոցները համարվում են երաշխավորված բանկային ավանդ և ՀՀ օրենսդրությամբ սահմանված չափերով երաշխավորված են «Ավանդների հատուցումը երաշխավորող հիմնադրամ»-ի կողմից:'
                  )}
                </li>
                <li>
                  {t(
                    'ՀՀ Ֆոնդային Բորսայում ցուցակված պարտատոմսերից ստացված եկամուտները ազատվում են եկամտային հարկից և ոչ ռեզիդենտի շահութահարկից՝ ապահովելով ավելի բարձր եկամտաբերություն:'
                  )}
                </li>
              </ul>
            </div>
          </div>

          {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordions) */}
          <div className="mb-8 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {accordionSections.map((section, index) => (
                <div
                  key={section.id}
                  className="border border-purple-200 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer hover:bg-purple-50/50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 text-sm sm:text-lg min-w-0 break-normal">
                      {section.title}
                    </span>
                    {openAccordion === index ? (
                      <ChevronUp className="w-5 h-5 text-purple-700 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-700 shrink-0" />
                    )}
                  </button>

                  {openAccordion === index && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-3 border-t border-purple-100 bg-purple-50/20 space-y-4 sm:space-y-6 break-normal">
                      {section.content ? (
                        section.content
                      ) : (
                        <>
                          {section.tableData && section.tableData.length > 0 && (
                            <>
                              <h3 className="text-center text-sm sm:text-lg font-bold text-purple-900 mb-2">
                                {t('ԹՈՂԱՐԿՎԱԾ ՊԱՐՏԱՏՈՄՍԵՐԻ ՊԱՅՄԱՆՆԵՐ')}
                              </h3>
                              <div className="w-full overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
                                <table className="w-full min-w-[540px] text-xs sm:text-sm text-left text-gray-700">
                                  <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200">
                                    <tr>
                                      <th className="py-2.5 px-3 sm:py-3 sm:px-4">
                                        {t('Դաս')}
                                      </th>
                                      <th className="py-2.5 px-3 sm:py-3 sm:px-4">
                                        {t('Անվանական արժեկտրոնային')}
                                      </th>
                                      <th className="py-2.5 px-3 sm:py-3 sm:px-4">
                                        {t('Անվանական արժեկտրոնային')}
                                      </th>
                                      <th className="py-2.5 px-3 sm:py-3 sm:px-4">
                                        {t('Անվանական արժեկտրոնային')}
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-gray-200">
                                    {section.tableData.map((row, rIdx) => (
                                      <tr key={rIdx}>
                                        <td className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium text-gray-900">
                                          {row.label}
                                        </td>
                                        <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                                          {row.amd || '-'}
                                        </td>
                                        <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                                          {row.usd || '-'}
                                        </td>
                                        <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                                          {row.eur || '-'}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </>
                          )}

                          {section.decisionText && (
                            <p className="font-semibold text-gray-800 text-xs sm:text-base">
                              {section.decisionText}
                            </p>
                          )}

                          {section.additionalText && (
                            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                              {section.additionalText}
                            </p>
                          )}

                          {section.docs && section.docs.length > 0 && (
                            <div className="bg-purple-50/40 border border-purple-100 rounded-2xl p-3 sm:p-6">
                              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                                {section.docs.map((doc, dIdx) => (
                                  <a
                                    key={dIdx}
                                    href={doc.link}
                                    className="flex flex-col items-center justify-between p-3.5 sm:p-4 bg-white rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all text-center group cursor-pointer no-underline"
                                  >
                                    <span className="text-[11px] sm:text-xs font-bold text-purple-900 mb-3 group-hover:text-purple-700">
                                      {doc.name}
                                    </span>
                                    <div className="w-14 h-16 sm:w-16 sm:h-20 border-2 border-gray-400 rounded-lg flex flex-col justify-between p-2 relative group-hover:border-purple-600">
                                      <div className="space-y-1">
                                        <div className="h-1 bg-gray-300 w-full rounded" />
                                        <div className="h-1 bg-gray-300 w-full rounded" />
                                        <div className="h-1 bg-gray-300 w-3/4 rounded" />
                                      </div>
                                      <div className="self-end text-xs font-bold text-gray-600">
                                        {doc.symbol}
                                      </div>
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {section.footerText && (
                            <p className="text-purple-800 font-medium text-xs sm:text-sm">
                              {section.footerText}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Փաստաթղթեր */}
          <div className="min-w-0">
            <h2 className="text-lg sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-6">
              {t('Փաստաթղթեր')}
            </h2>
            <div className="space-y-3">
              {mainDocuments.map((doc, index) => (
                <a
                  key={index}
                  href="#download"
                  className="flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-purple-50/40 border border-purple-100 rounded-xl hover:bg-purple-50 transition-colors group no-underline"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 break-normal group-hover:text-purple-900">
                      {doc}
                    </span>
                  </div>
                  <Download className="w-4 h-4 text-purple-600 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}