import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronDown, ChevronUp, FileText, Download, Compass } from 'lucide-react';

function DepositRateTable({ columns, rows }) {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-auto rounded-lg">
      <table className="w-full min-w-[640px] border-collapse border border-purple-200 text-center text-[11px] sm:text-xs">
        <thead>
          <tr className="bg-purple-100/60 text-purple-900 font-semibold">
            <th className="border border-purple-200 p-1.5 sm:p-2 whitespace-nowrap">
              {t('Արժույթ')}
            </th>
            {columns.map((col) => (
              <th
                key={col.key}
                colSpan={col.span ?? 2}
                className="border border-purple-200 p-1.5 sm:p-2 whitespace-nowrap"
              >
                {t(col.label)}
              </th>
            ))}
          </tr>
          <tr className="bg-purple-50/40 text-purple-900 font-medium">
            <th className="border border-purple-200 p-1"></th>
            {columns.map((col) =>
              col.span === 2 || col.span === undefined ? (
                <React.Fragment key={`${col.key}-sub`}>
                  <th className="border border-purple-200 p-1">{t('ԱՏ')}</th>
                  <th className="border border-purple-200 p-1">{t('ՏՏԵ')}</th>
                </React.Fragment>
              ) : null
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.currency}>
              <td className="border border-purple-200 p-1.5 sm:p-2 font-semibold bg-purple-50/20 whitespace-nowrap">
                {row.currency}
              </td>
              {row.cells.map((cell, idx) => (
                <td
                  key={`${row.currency}-${idx}`}
                  colSpan={cell.colSpan ?? 1}
                  className="border border-purple-200 p-1.5 sm:p-2 whitespace-nowrap"
                >
                  {cell.value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LoansPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [openSection, setOpenSection] = useState(0);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const navTabs = [
    { path: '/deposits', label: t('Ավանդներ') },
    { path: '/hy/deposits-important-information', label: t('Կարևոր տեղեկատվություն') },
  ];

  const rawPath = location.pathname.replace(/\/+$/, '') || '/';
  const normalizedPath = rawPath.replace(/^\/(hy|en|ru)(?=\/|$)/, '') || '/';
  const currentPageLabel =
    normalizedPath === '/deposits' || normalizedPath === '/hy/loans'
      ? t('Ավանդներ')
      : t('Կարևոր տեղեկատվություն');

  const standardColumns = [
    { key: '91_180', label: '91-180 օր' },
    { key: '181_365', label: '181-365 օր' },
    { key: '366_545', label: '366-545 օր' },
    { key: '546_730', label: '546-730 օր' },
    { key: '731_1095', label: '731-1095 օր' },
  ];

  const classicMonthlyRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.50%' },
        { value: '5.64%' },
        { value: '7.50%' },
        { value: '7.76%' },
        { value: '9.00%' },
        { value: '9.38%' },
        { value: '9.50%' },
        { value: '9.92%' },
        { value: '10.00%' },
        { value: '10.47%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.75%' },
        { value: '2.78%' },
        { value: '3.75%' },
        { value: '3.82%' },
        { value: '4.25%' },
        { value: '4.33%' },
        { value: '4.75%' },
        { value: '4.85%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '0.75%' },
        { value: '0.75%' },
        { value: '1.25%' },
        { value: '1.26%' },
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.25%' },
        { value: '2.27%' },
        { value: '2.75%' },
        { value: '2.78%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '4.75%' },
        { value: '4.85%' },
        { value: '5.25%' },
        { value: '5.38%' },
        { value: '5.75%' },
        { value: '5.90%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const classicQuarterlyRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.50%' },
        { value: '5.61%' },
        { value: '7.50%' },
        { value: '7.71%' },
        { value: '9.00%' },
        { value: '9.31%' },
        { value: '9.50%' },
        { value: '9.84%' },
        { value: '10.00%' },
        { value: '10.38%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.75%' },
        { value: '2.78%' },
        { value: '3.75%' },
        { value: '3.80%' },
        { value: '4.25%' },
        { value: '4.32%' },
        { value: '4.75%' },
        { value: '4.84%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '0.75%' },
        { value: '0.75%' },
        { value: '1.25%' },
        { value: '1.26%' },
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.25%' },
        { value: '2.27%' },
        { value: '2.75%' },
        { value: '2.78%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '4.75%' },
        { value: '4.84%' },
        { value: '5.25%' },
        { value: '5.35%' },
        { value: '5.75%' },
        { value: '5.87%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const classicSemiAnnualRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.50%' },
        { value: '5.58%' },
        { value: '7.50%' },
        { value: '7.64%' },
        { value: '9.00%' },
        { value: '9.20%' },
        { value: '9.50%' },
        { value: '9.72%' },
        { value: '10.00%' },
        { value: '10.25%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.75%' },
        { value: '2.77%' },
        { value: '3.75%' },
        { value: '3.79%' },
        { value: '4.25%' },
        { value: '4.30%' },
        { value: '4.75%' },
        { value: '4.81%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '0.75%' },
        { value: '0.75%' },
        { value: '1.25%' },
        { value: '1.25%' },
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.25%' },
        { value: '2.26%' },
        { value: '2.75%' },
        { value: '2.77%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '4.75%' },
        { value: '4.81%' },
        { value: '5.25%' },
        { value: '5.32%' },
        { value: '5.75%' },
        { value: '5.83%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const classicAnnualEndRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '6.00%', colSpan: 2 },
        { value: '8.00%', colSpan: 2 },
        { value: '9.50%', colSpan: 2 },
        { value: '10.00%', colSpan: 2 },
        { value: '10.50%', colSpan: 2 },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '2.00%', colSpan: 2 },
        { value: '3.00%', colSpan: 2 },
        { value: '4.00%', colSpan: 2 },
        { value: '4.50%', colSpan: 2 },
        { value: '5.00%', colSpan: 2 },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '1.00%', colSpan: 2 },
        { value: '1.50%', colSpan: 2 },
        { value: '2.00%', colSpan: 2 },
        { value: '2.50%', colSpan: 2 },
        { value: '3.00%', colSpan: 2 },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '5.00%', colSpan: 2 },
        { value: '5.50%', colSpan: 2 },
        { value: '6.00%', colSpan: 2 },
        { value: '-', colSpan: 2 },
        { value: '-', colSpan: 2 },
      ],
    },
  ];

  const onlineMonthlyRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.50%' },
        { value: '5.64%' },
        { value: '7.50%' },
        { value: '7.76%' },
        { value: '9.25%' },
        { value: '9.65%' },
        { value: '9.75%' },
        { value: '10.20%' },
        { value: '10.25%' },
        { value: '10.74%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.75%' },
        { value: '2.78%' },
        { value: '4.00%' },
        { value: '4.07%' },
        { value: '4.50%' },
        { value: '4.59%' },
        { value: '5.00%' },
        { value: '5.12%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '0.75%' },
        { value: '0.75%' },
        { value: '1.25%' },
        { value: '1.26%' },
        { value: '2.00%' },
        { value: '2.02%' },
        { value: '2.50%' },
        { value: '2.53%' },
        { value: '3.00%' },
        { value: '3.04%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '4.75%' },
        { value: '4.85%' },
        { value: '5.25%' },
        { value: '5.38%' },
        { value: '5.75%' },
        { value: '5.90%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const onlineQuarterlyRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.50%' },
        { value: '5.61%' },
        { value: '7.50%' },
        { value: '7.71%' },
        { value: '9.25%' },
        { value: '9.57%' },
        { value: '9.75%' },
        { value: '10.11%' },
        { value: '10.25%' },
        { value: '10.65%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.75%' },
        { value: '2.78%' },
        { value: '4.00%' },
        { value: '4.06%' },
        { value: '4.50%' },
        { value: '4.58%' },
        { value: '5.00%' },
        { value: '5.09%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '0.75%' },
        { value: '0.75%' },
        { value: '1.25%' },
        { value: '1.26%' },
        { value: '2.00%' },
        { value: '2.02%' },
        { value: '2.50%' },
        { value: '2.52%' },
        { value: '3.00%' },
        { value: '3.03%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '4.75%' },
        { value: '4.84%' },
        { value: '5.25%' },
        { value: '5.35%' },
        { value: '5.75%' },
        { value: '5.87%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const onlineSemiAnnualRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.50%' },
        { value: '5.58%' },
        { value: '7.50%' },
        { value: '7.64%' },
        { value: '9.25%' },
        { value: '9.46%' },
        { value: '9.75%' },
        { value: '9.99%' },
        { value: '10.25%' },
        { value: '10.51%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '1.75%' },
        { value: '1.76%' },
        { value: '2.75%' },
        { value: '2.77%' },
        { value: '4.00%' },
        { value: '4.04%' },
        { value: '4.50%' },
        { value: '4.55%' },
        { value: '5.00%' },
        { value: '5.06%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '0.75%' },
        { value: '0.75%' },
        { value: '1.25%' },
        { value: '1.25%' },
        { value: '2.00%' },
        { value: '2.01%' },
        { value: '2.50%' },
        { value: '2.52%' },
        { value: '3.00%' },
        { value: '3.02%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '4.75%' },
        { value: '4.81%' },
        { value: '5.50%' },
        { value: '5.58%' },
        { value: '6.00%' },
        { value: '6.09%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const onlineAnnualEndRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '6.00%', colSpan: 2 },
        { value: '8.00%', colSpan: 2 },
        { value: '9.75%', colSpan: 2 },
        { value: '10.25%', colSpan: 2 },
        { value: '10.75%', colSpan: 2 },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '2.00%', colSpan: 2 },
        { value: '3.00%', colSpan: 2 },
        { value: '4.25%', colSpan: 2 },
        { value: '4.75%', colSpan: 2 },
        { value: '5.25%', colSpan: 2 },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '1.00%', colSpan: 2 },
        { value: '1.50%', colSpan: 2 },
        { value: '2.25%', colSpan: 2 },
        { value: '2.75%', colSpan: 2 },
        { value: '3.25%', colSpan: 2 },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '5.00%', colSpan: 2 },
        { value: '5.50%', colSpan: 2 },
        { value: '6.00%', colSpan: 2 },
        { value: '-', colSpan: 2 },
        { value: '-', colSpan: 2 },
      ],
    },
  ];

  const symphonicMonthlyRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.75%' },
        { value: '5.90%' },
        { value: '7.75%' },
        { value: '8.03%' },
        { value: '9.25%' },
        { value: '9.65%' },
        { value: '9.75%' },
        { value: '10.20%' },
        { value: '10.25%' },
        { value: '10.74%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '2.00%' },
        { value: '2.02%' },
        { value: '3.00%' },
        { value: '3.04%' },
        { value: '4.00%' },
        { value: '4.07%' },
        { value: '4.50%' },
        { value: '4.59%' },
        { value: '5.00%' },
        { value: '5.12%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '1.00%' },
        { value: '1.00%' },
        { value: '1.51%' },
        { value: '1.51%' },
        { value: '2.00%' },
        { value: '2.02%' },
        { value: '2.50%' },
        { value: '2.53%' },
        { value: '3.00%' },
        { value: '3.04%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '5.00%' },
        { value: '5.12%' },
        { value: '5.64%' },
        { value: '5.64%' },
        { value: '6.00%' },
        { value: '6.17%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const symphonicQuarterlyRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.75%' },
        { value: '5.87%' },
        { value: '7.75%' },
        { value: '7.98%' },
        { value: '9.25%' },
        { value: '9.57%' },
        { value: '9.75%' },
        { value: '10.11%' },
        { value: '10.25%' },
        { value: '10.65%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '2.02%' },
        { value: '2.02%' },
        { value: '3.00%' },
        { value: '3.03%' },
        { value: '4.00%' },
        { value: '4.06%' },
        { value: '4.50%' },
        { value: '4.58%' },
        { value: '5.00%' },
        { value: '5.09%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '1.00%' },
        { value: '1.00%' },
        { value: '1.50%' },
        { value: '1.51%' },
        { value: '2.00%' },
        { value: '2.02%' },
        { value: '2.50%' },
        { value: '2.52%' },
        { value: '3.00%' },
        { value: '3.03%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '5.00%' },
        { value: '5.09%' },
        { value: '5.50%' },
        { value: '5.61%' },
        { value: '6.00%' },
        { value: '6.14%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const symphonicSemiAnnualRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '5.75%' },
        { value: '5.83%' },
        { value: '7.75%' },
        { value: '7.90%' },
        { value: '9.25%' },
        { value: '9.46%' },
        { value: '9.75%' },
        { value: '9.99%' },
        { value: '10.25%' },
        { value: '10.51%' },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '2.00%' },
        { value: '2.01%' },
        { value: '3.00%' },
        { value: '3.02%' },
        { value: '4.00%' },
        { value: '4.04%' },
        { value: '4.50%' },
        { value: '4.55%' },
        { value: '5.00%' },
        { value: '5.06%' },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '1.00%' },
        { value: '1.00%' },
        { value: '1.50%' },
        { value: '1.51%' },
        { value: '2.00%' },
        { value: '2.01%' },
        { value: '2.50%' },
        { value: '2.52%' },
        { value: '3.00%' },
        { value: '3.02%' },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '5.00%' },
        { value: '5.06%' },
        { value: '5.50%' },
        { value: '5.58%' },
        { value: '6.00%' },
        { value: '6.09%' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
        { value: '-' },
      ],
    },
  ];

  const symphonicAnnualEndRows = [
    {
      currency: 'AMD',
      cells: [
        { value: '6.25%', colSpan: 2 },
        { value: '8.25%', colSpan: 2 },
        { value: '9.75%', colSpan: 2 },
        { value: '10.25%', colSpan: 2 },
        { value: '10.75%', colSpan: 2 },
      ],
    },
    {
      currency: 'USD',
      cells: [
        { value: '2.25%', colSpan: 2 },
        { value: '3.25%', colSpan: 2 },
        { value: '4.25%', colSpan: 2 },
        { value: '4.75%', colSpan: 2 },
        { value: '5.25%', colSpan: 2 },
      ],
    },
    {
      currency: 'EUR',
      cells: [
        { value: '1.254%', colSpan: 2 },
        { value: '1.75%', colSpan: 2 },
        { value: '2.25%', colSpan: 2 },
        { value: '2.75%', colSpan: 2 },
        { value: '3.25%', colSpan: 2 },
      ],
    },
    {
      currency: 'RUR',
      cells: [
        { value: '5.25%', colSpan: 2 },
        { value: '5.75%', colSpan: 2 },
        { value: '6.25%', colSpan: 2 },
        { value: '-', colSpan: 2 },
        { value: '-', colSpan: 2 },
      ],
    },
  ];

  const accordionSections = [
    {
      title: t('Ավանդների ներգրավման պայմանները'),
      content: (
        <ol className="list-decimal pl-4 sm:pl-5 space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <li>
            {t(
              'Հաճախորդը (ստորև նաև՝ Ավանդատու) կարող է ավանդ ներդնել ինչպես «ԷՎՈԿԱԲԱՆԿ» ԲԸ (այսուհետ՝ Բանկ) գործունեության վայրում (գլխամասային գրասենյակ և մասնաճյուղեր), այնպես էլ Բանկի հեռակառավարման համակարգերի (EvocaMobile, EvocaTouch) միջոցով:'
            )}
          </li>
          <li>
            {t(
              'Հեռակառավարման համակարգերի միջոցով ավանդ ներդնելու համար Հաճախորդը պետք է նախապես հանդիսանա Բանկի հաշվետեր հաճախորդ և Բանկից ստացած լինի նշված համակարգ մտնելու գաղտնաբառը:'
            )}
          </li>
          <li>
            {t(
              'Ավանդների ներդրումը, դրանց դիմաց հաշվեգրված տոկոսագումարների վճարումը Ավանդատուի ցանկությամբ կարող է կատարվել ինչպես կանխիկ, այնպես էլ անկանխիկ եղանակով:'
            )}
          </li>
          <li>
            {t(
              'Ավանդ ներդնելու համար անհրաժեշտ է ներկայացնել անձը հաստատող փաստաթուղթ և սոցիալական քարտ (նույնականացման քարտի առկայության դեպքում սոցիալական քարտ չի պահանջվում):'
            )}
          </li>
          <li>
            {t(
              'Բանկի գործունեության վայրում ավանդ ներդնելու նպատակով Հաճախորդը լրացնում է հայտ-պայմանագիր, որում նշվում է Ավանդի տեսակը, արժույթը, գումարը, ժամկետը, տոկոսագումարների վճարման ցանկալի պարբերականությունը և ստորագրությամբ հավաստում է տվյալ ավանդի ներդրման պայմանների և սակագների վերաբերյալ իր համաձայն լինելու փաստը:'
            )}
          </li>
          <li>
            {t(
              'Բանկը, հաշվի առնելով Հաճախորդի կողմից ներկայացված տեղեկատվությունը և օրենսդրական պահանջները («Փողերի լվացման և ահաբեկչության ֆինանսավորման դեմ պայքարի մասին» ՀՀ օրենք, «Օտարերկրյա հաշիվների հարկային համապատասխանության ակտ» ԱՄՆ օրենք և այլն), կարող է Հաճախորդից պահանջել լրացուցիչ փաստաթղթեր, լրացնել այլ անհրաժեշտ ձևաթղթեր կամ հավաքագրել այլ պահանջվող տեղեկատվություն:'
            )}
          </li>
          <li>
            {t(
              'Ֆիզիկական անձանց ավանդները երաշխավորվում են համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի:'
            )}
          </li>
          <li>
            {t(
              'Ավանդի ներդրման համար Հաճախորդի համար բացվում է ավանդի արժույթով ընթացիկ հաշիվ, որի համար սպասարկման միջնորդավճար չի գանձվում։ Բացված ընթացիկ հաշիվը Հաճախորդի կողմից պետք է օգտագործվի միայն տվյալ Ավանդի գծով գործարքների (համալրում, տոկոսների վճարում և այլն) կատարման համար:'
            )}
          </li>
          <li>
            {t(
              'Ավանդի գումարի վերադարձը կատարվում է ավանդային պայմանագրի վերջին օրը, իսկ եթե տվյալ օրը ոչ աշխատանքային է, ապա հաջորդ աշխատանքային օրը:'
            )}
          </li>
          <li>
            {t(
              'Արտարժույթով ավանդների ներդրման դեպքում արտարժույթի փոխարժեքի տատանումների ռիսկը կրում է Հաճախորդը:'
            )}
          </li>
          <li>
            {t(
              'Ավանդների հետ կապված կանխիկ գործառնությունների միջնորդավճարները, բացառությամբ ՌԴ ռուբլով ավանդների, սահմանվում են Բանկի «Սակագներով և դրույքներով» (TRM14-0002-02/1):'
            )}
          </li>
          <li>
            {t(
              'Կանխիկ եղանակով ներդրված ավանդները կանխիկ եղանակով վերադարձվելու դեպքում կանխիկացման միջնորդավճարներ չեն գանձվում:'
            )}
          </li>
          <li>
            {t(
              'Անկանխիկ եղանակով ներդրված ավանդները (այլ ֆինանսական հաստատություններից փոխանցված գումարներ) կանխիկ եղանակով վերադարձնելու դեպքում Բանկի կողմից կիրառվում են կանխիկացման միջնորդավճարներ՝ համաձայն տվյալ օրվա դրությամբ Բանկի սակագներով սահմանված դրույքաչափերի:'
            )}
          </li>
          <li>
            {t(
              'Կանխիկ ՌԴ ռուբլով ներդրված Ավանդը անկանխիկ ՌԴ ռուբլով վերադարձնելու դեպքում գանձվում է վերադարձման օրը կանխիկ ՌԴ ռուբլու մուտքագրման համար սահմանված միջնորդավճարը:'
            )}
          </li>
          <li>
            {t(
              '25,000,000 ՀՀ դրամից, 50,000 ԱՄՆ դոլարից, 40,000 Եվրոյից և 3,000,000 ՌԴ ռուբլուց ավել գումար ներդնելու դեպքում սահմանվում են պայմանագրային տոկոսադրույքներ:'
            )}
          </li>
          <li>
            {t(
              'Ավանդատուն կարող է իր ներդրված ավանդի մինչև 90 % չափով ստանալ վարկ կամ օվերդրաֆտ՝ իր ժամկետային ավանդի ապահովվածությամբ։ Վարկը կամ օվերդրաֆտը տրամադրվում է ներդրված ավանդի արժույթով՝ ավանդի տոկոսադրույքը գումարած 2 % տարեկան տոկոսադրույքով։ Վարկը կամ օվերդրաֆտը պետք է ամբողջությամբ մարվի մինչև ժամկետային ավանդի պայմանագրի ժամկետի ավարտը:'
            )}
          </li>
          <li>
            {t(
              'Մինչև ավանդային պայմանագրի ժամկետի լրանալը Հաճախորդը կարող է ավանդի երկարաձգման կամ նոր ժամկետով վերակնքման իրավունքը լիազորել երրորդ անձի՝ Բանկի համապատասխան լիազոր ներկայացուցչի ներկայությամբ Բանկի տարածքում կազմված և ստորագրված լիազորագրի հիման վրա:'
            )}
          </li>
          <li>
            {t(
              'Ավանդատուն ավանդի և հաշվեգրված տոկոսների տնօրինման իրավունքը կարող է լիազորել այլ անձի՝ նոտարական կարգով վավերացված լիազորագրի, ՀՀ օրենսդրությամբ սահմանված կարգով նոտարի վավերացրած լիազորագրին հավասարեցված լիազորագրի և օտարերկրյա պետություններում ՀՀ հիվանպատակային հիմնարկների ղեկավարների (հիվանպատոսների) հաստատված լիազորագրի հիման վրա:'
            )}
          </li>
          <li>
            {t(
              'Եթե Ավանդատուն Ավանդի ժամկետի ավարտից հետո չի պահանջում վճարել Ավանդի գումարը և հաշվարկված տոկոսագումարները, ապա Բանկը Ավանդի գումարը և հաշվարկված տոկոսները փոխանցում է Ավանդատուի համար բացված ընթացիկ հաշվին կամ Ավանդատուի կողմից ավանդը ներդնելու ժամանակ հայտ-պայմանագրում այդ նպատակ համար նշված հաշվեհամարին:'
            )}
          </li>
          <li>
            {t(
              'Հաճախորդը կարող է ներդնել Ավանդ հօգուտ երրորդ անձի. երրորդ անձը Ավանդատուի իրավունքներ ձեռք է բերում այդ իրավունքների վրա հիմնված առաջին իսկ պահանջը Բանկի սահմանված ձևանմուշով Բանկ ներկայացնելու պահից, ընդ որում, եթե երրորդ անձը անչափահաս է, ապա նշված պահանջը նա կարող է Բանկ ներկայացնել 18 (տասնութ) տարին լրանալուց հետո, իսկ մինչ այդ՝ նման իրավունքները վերապահված է անչափահասի օրինական ներկայացուցիչներին: Մինչև երրորդ անձի կողմից ավանդատուի իրավունքների վրա հիմնված պահանջը Բանկ ներկայացնելը՝ ավանդը տնօրինում է ավանդը ներդնող անձը:'
            )}
          </li>
          <li>
            {t(
              'Բանկն իրավունք ունի հօգուտ երրորդ անձի ավանդ ներդրվելու դեպքում Ավանդատուից պահանջել երրորդ անձի նույնականացման համար բավարար տեղեկատվության տրամադրում: Գործարքի օրինականության վերաբերյալ կասկածների կամ երրորդ անձին նույնականացնելու անհնարինության դեպքում Բանկն իրավունք ունի հրաժարվել հօգուտ երրորդ անձանց Ավանդի պայմանագիր կնքելուց:'
            )}
          </li>
          <li>
            {t('Ավանդի գաղտնիությունը երաշխավորվում է ՀՀ օրենսդրությամբ սահմանված կարգով:')}
          </li>
          <li>
            {t(
              'Ավանդի պայմանագիրը կարող է վաղաժամկետ լուծվել ՀՀ օրենսդրության համաձայն իրավասու մարմինների պահանջով Ավանդի գումարի վրա բռնագանձում տարածելու կամ այլ կերպ Ավանդի գումարը ավանդային հաշվից ելքագրելու Բանկի համար պարտադիր պահանջ ստացվելու դեպքում:'
            )}
          </li>
          <li>
            {t(
              'Հեռակառավարման համակարգերի միջոցով ավանդի ներդրումը իրականացվում է Հաճախորդի ներկայացրած էլեկտրոնային հայտի հիման վրա (նշվում է ավանդի տեսակը, ավանդի գումարը, ավանդի արժույթը, ժամկետը, տոկոսադրույքը, տոկոսների վճարման պարբերականությունը և ավանդի ներդրման այլ էական պայմաններ): Հաճախորդի ներկայացրած Ավանդի Հայտի հիման վրա Բանկը ձևակերպում է սահմանված ձևի ավանդային պայմանագիր, որը էլեկտրոնային եղանակով հաստատվում է Հաճախորդի կողմից: Ավանդի մուտքը հավաստող փաստաթուղթ է համարվում Ավանդատուի անձնական օգտագործման հեռակառավարման համակարգում արտացոլված մուտքը հավաստող տվյալները:'
            )}
          </li>
          <li>
            {t(
              'Հեռակառավարման համակարգերի միջոցով նույն գործառնական օրվա ընթացքում ներկայացված ավանդի ներդրման հայտը Բանկի կողմից ընդունվում է ի կատարման տվյալ գործառնական օրվա ընթացքում և պայմանագիրը համարվում է կողմերի միջև կնքված տվյալ օրը:'
            )}
          </li>
        </ol>
      ),
    },
    {
      title: t('Ավանդների տոկոսագումարների հաշվարկման և վճարման կարգը'),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <ol className="list-decimal pl-4 sm:pl-5 space-y-2.5 sm:space-y-3">
            <li>
              {t(
                'Ավանդի դիմաց տոկոսագումարների հաշվարկը կատարվում է դրա փաստացի մնացորդի նկատմամբ՝ օրական կտրվածքով: Ներդրված ավանդի յուրաքանչյուր օրվա տոկոսադրույքը հաշվարկվում է սահմանված տոկոսադրույքի 1/365 հարաբերակցությամբ, իսկ նահանջ տարվա համար՝ 1/366 հարաբերակցությամբ:'
              )}
            </li>
            <li>
              {t(
                'Տոկոսագումարները հաշվարկվում են ավանդը ներդնելու օրվանից սկսած մինչև ավանդը վերադարձնելու օրվան նախորդող օրը: Ավանդադրման օր է համարվում Ավանդատուի անվամբ բացված ավանդային հաշվին դրամական միջոցների փաստացի մուտքագրման օրը:'
              )}
            </li>
            <li>
              {t(
                'Ավանդների դիմաց հաշվեգրված տոկոսագումարները վճարվում են կանխիկ և անկանխիկ եղանակով: Եթե վճարման օրը հանդիսանում է ոչ աշխատանքային օր, ապա վճարումը կատարվում է դրան հաջորդող աշխատանքային օրը:'
              )}
            </li>
            <li>
              {t(
                'Արտարժույթով ներդրված ավանդների դիմաց հաշվեգրված տոկոսագումարները ավանդատուի ցանկությամբ կարող են վճարվել ինչպես այն արտարժույթով, որով ներդրվել է ավանդը, այնպես էլ ՀՀ դրամով՝ փոխարկման համար հիմք ընդունելով վճարման օրը տվյալ արտարժույթի համար Բանկի կողմից սահմանված անկանխիկ առքի փոխարժեքը:'
              )}
            </li>
            <li>
              {t(
                'Հաճախորդին (ռեզիդենտներին և ոչ ռեզիդենտներին) վճարվող տոկոսագումարները ենթակա են հարկման՝ համաձայն ՀՀ Հարկային օրենսգրքի, ընդ որում Բանկը, հանդիսանալով հարկային գործակալ, համապատասխան եկամտային հարկի գումարները գանձում է Ավանդատուի հաշվեգրված և վճարման ենթակա տոկոսագումարներից:'
              )}
            </li>
            <li>
              {t(
                'Ավանդատուի պահանջով ավանդի գումարը ժամկետից շուտ վերադարձվելու դեպքում Բանկը կատարում է տոկոսների վերահաշվարկ: Ավանդի դիմաց հաշվեգրված տոկոսագումարները վճարվում են տվյալ պահին վերահաշվարկի համար Բանկի կողմից սահմանված տոկոսադրույքով և Ավանդի գումարից գանձվում է վճարված տոկոսագումարները, եթե Ավանդի տվյալ տեսակի համար Բանկի կողմից այլ պայմաններ նախատեսված չեն:'
              )}
            </li>
          </ol>

          <div className="bg-purple-50 p-3.5 sm:p-4 rounded-xl border border-purple-100 mt-4 text-xs sm:text-sm">
            <p className="font-bold text-purple-900 mb-1">{t('Ուշադրություն՝')}</p>
            <p>
              {t(
                'Ձեր հաշվին առկա միջոցների նկատմամբ տոկոսագումարները հաշվում ենք ԱՆՎԱՆԱԿԱՆ տոկոսադրույքի հիման վրա, իսկ տարեկան ՍՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆԸ ցույց է տալիս, թե որքան եկամուտ կստանաք դուք, եթե ձեր ավանդի դիմաց ստացված տոկոսագումարները վերանդրեք ավանդի տեսքով: Տարեկան տոկոսային եկամտաբերության հաշվարկման կարգին (Կանոնակարգ 8-02) կարող եք ծանոթանալ www.cba.am կայքում:'
              )}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: t('Ավանդային հաշվի վերաբերյալ տրամադրվող տեղեկատվություն'),
      content: (
        <ol className="list-decimal pl-4 sm:pl-5 space-y-2.5 sm:space-y-3 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <li>
            {t(
              'Պայմանագրի գործողության ընթացքում առնվազն երեսնօրյա պարբերականությամբ Բանկը Ավանդատուի կողմից նախընտրելի հաղորդակցման եղանակով վերջինիս կտրամադրի յուրաքանչյուր ավանդային հաշվի վերաբերյալ համապատասխան քաղվածք:'
            )}
          </li>
          <li>
            {t(
              'Այլ դեպքերում Ավանդատուի պահանջով Բանկը կտրամադրի քաղվածք, քաղվածքի կրկնօրինակ կամ այլ տեղեկատվության՝ համաձայն Բանկի կողմից սահմանված սակագների:'
            )}
          </li>
        </ol>
      ),
    },
    {
      title: t('Երաշխավորված ավանդների չափերը'),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <p>
            {t(
              '1. Ավանդի գումարի հատուցումը և հատուցման չափերը երաշխավորված են «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքով: Երաշխավորվող սահմանաչափերն են՝'
            )}
          </p>

          <div className="w-full max-w-full overflow-x-auto my-4 rounded-lg">
            <table className="w-full min-w-[680px] border-collapse border border-purple-200 text-xs text-center">
              <thead>
                <tr className="bg-purple-100/60 text-purple-900 font-semibold">
                  <th className="border border-purple-200 p-2 sm:p-3">
                    {t('Ավանդի արժութային կառուցվածքը')}
                  </th>
                  <th className="border border-purple-200 p-2 sm:p-3">
                    {t('Եթե նույն բանկում ունեք միայն դրամային ավանդ')}
                  </th>
                  <th className="border border-purple-200 p-2 sm:p-3">
                    {t('Եթե նույն բանկում ունեք միայն արտարժութային ավանդ')}
                  </th>
                  <th className="border border-purple-200 p-2 sm:p-3" colSpan={2}>
                    {t('Եթե նույն բանկում ունեք և ՀՀ դրամով, և արտարժույթով ավանդ')}
                  </th>
                </tr>
                <tr className="bg-purple-50/40 text-purple-900 text-xs font-medium">
                  <th className="border border-purple-200 p-2"></th>
                  <th className="border border-purple-200 p-2"></th>
                  <th className="border border-purple-200 p-2"></th>
                  <th className="border border-purple-200 p-2">
                    {t('Եթե դրամային ավանդը 7 միլիոն դրամից ավել է')}
                  </th>
                  <th className="border border-purple-200 p-2">
                    {t('Եթե դրամային ավանդը 7 միլիոն դրամից պակաս է')}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-purple-200 p-2 sm:p-3 font-semibold bg-purple-50/20">
                    {t('Ավանդի երաշխավորման առավելագույն չափը')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('16 միլիոն ՀՀ դրամ')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('7 միլիոն ՀՀ դրամ')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('16 միլիոն ՀՀ դրամ (երաշխավորվում է միայն դրամային ավանդը)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t(
                      '7 միլիոն ՀՀ դրամ (երաշխավորվում է դրամային ավանդն ամբողջությամբ և արտարժութային ավանդը՝ 7 միլիոն դրամի և հատուցման ենթակա դրամային ավանդի տարբերության չափով)'
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            {t(
              '2. Բանկում Հաճախորդի ունեցած բոլոր դրամային ավանդները համարվում են մեկ ավանդ, և բոլոր արտարժութային ավանդները՝ մեկ ավանդ:'
            )}
          </p>
        </div>
      ),
    },
    {
      title: t('Ավանդատուներին անվճար տրամադրվող վճարային քարտեր'),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <ol className="list-decimal pl-4 sm:pl-5 space-y-2.5 sm:space-y-3">
            <li>
              {t(
                'ՀՀ ռեզիդենտ հանդիսացող ավանդատուի ցանկության դեպքում Բանկը կարող է տրամադրել վճարային քարտ առանց տարեկան սպասարկման վճարի գանձման:'
              )}
            </li>
            <li>
              {t(
                'Տրամադրվող վճարային քարտի տեսակները, ըստ ներդրվող ավանդի գումարի սահմանվում է ստորև.'
              )}
            </li>
          </ol>

          <div className="w-full max-w-full overflow-x-auto my-4 rounded-lg">
            <table className="w-full min-w-[640px] border-collapse border border-purple-200 text-xs text-center">
              <thead>
                <tr className="bg-purple-100/60 text-purple-900 font-semibold">
                  <th className="border border-purple-200 p-2 sm:p-3">
                    {t('Ավանդի արժույթ/ Քարտի տեսակ *')}
                  </th>
                  <th className="border border-purple-200 p-2 sm:p-3">
                    {t('ArCa Classic/ Mastercard Standard/ Visa Classic')}
                  </th>
                  <th className="border border-purple-200 p-2 sm:p-3">
                    {t(
                      'Mastercard Gold/Evoca Travel/ Visa Platinum (ըստ հաճախորդի ընտրության)'
                    )}
                  </th>
                  <th className="border border-purple-200 p-2 sm:p-3">{t('VISA Infinite')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-purple-200 p-2 sm:p-3 font-semibold bg-purple-50/20">
                    {t('ՀՀ դրամ')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('500,000 - 10,000,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('10,000,000 - 40,000,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('40,000,000 և ավել')}
                  </td>
                </tr>
                <tr>
                  <td className="border border-purple-200 p-2 sm:p-3 font-semibold bg-purple-50/20">
                    {t('ԱՄՆ դոլար')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('1,000 - 25,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('25,000 - 100,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">{t('100,000 և ավել')}</td>
                </tr>
                <tr>
                  <td className="border border-purple-200 p-2 sm:p-3 font-semibold bg-purple-50/20">
                    {t('Եվրո')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('1,000 - 20,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('20,000 - 100,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">{t('100,000 և ավել')}</td>
                </tr>
                <tr>
                  <td className="border border-purple-200 p-2 sm:p-3 font-semibold bg-purple-50/20">
                    {t('ՌԴ ռուբլի')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('60,000 - 3,000,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('2,000,000 - 7,000,000 (ներառյալ)')}
                  </td>
                  <td className="border border-purple-200 p-2 sm:p-3">
                    {t('7,000,000 և ավել')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul className="list-disc pl-4 sm:pl-5 space-y-2.5 sm:space-y-3">
            <li>
              {t(
                'Քարտերը տրամադրվում են տվյալ քարտային պրոդուկտի համար հասանելի արժույթով ըստ հաճախորդի ցանկության:'
              )}
            </li>
            <li>
              {t(
                'Հաճախորդի ցանկությամբ վերջինիս ընտանիքի անդամներին (ծնողներ, ամուսին/կին, չափահաս երեխաներ) կարող է տրամադրվել նույն դասի քարտ 50% զեղչով՝ բացառությամբ Infinite քարտի:'
              )}
            </li>
            <li>
              {t(
                'Մեկ ավանդի շրջանակներում տրամադրվում է մեկ անվճար քարտ ավանդատուի անունով: Ավանդատուի կողմից 1-ից ավել ավանդներ ներդնելու դեպքում յուրաքանչյուր ավանդը դիտարկվում է առանձին:'
              )}
            </li>
            <li>
              {t(
                'Ավանդի ժամկետը լրանալու կամ ավանդատուի կողմից Ավանդի պայմանագիրը ժամկետից շուտ դադարեցվելու դեպքում, Ավանդի ներդրման դիմաց տրամադրված վճարային քարտի սպասարկումը շարունակվում է իրականացվել առանց տարեկան սպասարկման վճարի գանձման, մինչև վճարային քարտի սպասարկման ժամկետի ավարտը, բացառությամբ Ավանդի ներդրման դիմաց տրամադրված Visa Infinite վճարային քարտերի:'
              )}
            </li>
            <li>
              {t(
                'Visa Infinite վճարային քարտի քարտապանների կողմից Ավանդի պայմանագիրը ժամկետից շուտ դադարեցվելու կամ Ավանդի ժամկետը լրանալու դեպքում Բանկն իրավունք ունի փակել նաև այդ Ավանդի ներդրման դիմաց տրամադրված Visa Infiite վճարային քարտը կամ հաճախորդի ցանկության դեպքում սկսել կիրառել տվյալ պահին Բանկում գործող սակագները և դրույքները:'
              )}
            </li>
            <li>
              {t(
                'Տրամադրվող հասանելի քարտի դասը որոշվում է քարտի բացման պահին ավանդի գումարի չափով: Ավանդի համալրման դեպքում, եթե հաճախորդը ցանկանում է ավելի բարձր դասի քարտ, ապա գործող քարտը պետք է փակվի և բացվի նոր ավելի բարձր դասի քարտ:'
              )}
            </li>
            <li>
              {t('Քարտի վերաթողարկումը գործողության ժամկետը լրանալու կամ այլ պատճառով, իրականացվում է.')}
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 mt-2">
                <li>
                  {t(
                    'Անվճար, եթե հաճախորդի ավանդը գործում է, կամ եթե վերաթողարկման պահին հաճախորդի անունով գործում է համապատասխան սահմանաչափով այլ ավանդ, և որի շրջանակներում հաճախորդին արդեն չի տրամադրվել անվճար քարտ:'
                  )}
                </li>
                <li>
                  {t(
                    'Բանկի կողմից մատուցվող ծառայությունների սակագներով, եթե ավանդի ժամկետը լրացել է և չի երկարաձգվել:'
                  )}
                </li>
              </ul>
            </li>
            <li>
              {t(
                'Քարտերի սպասարկման այլ սակագները և պայմանները՝ համաձայն Բանկի կողմից մատուցվող ծառայությունների սակագների և պայմանների:'
              )}
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: t('Տոկոսագումարների հաշվարկման ներկայացուցչական օրինակներ'),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <p className="font-semibold text-gray-900">
            {t('1. Տոկոսագումարների հաշվարկման բանաձևն է`')}
          </p>

          <div className="bg-purple-50/50 p-3.5 sm:p-4 rounded-xl border border-purple-100 font-mono text-xs sm:text-sm overflow-x-auto">
            {t('I = (P x t / 365 x r) - 10% (եկամտային հարկ)')}
          </div>

          <div className="space-y-1">
            <p className="font-medium text-gray-900">{t('որտեղ՝')}</p>
            <ul className="list-disc pl-4 sm:pl-5 space-y-1">
              <li>
                <strong>I</strong>` {t('տոկոսագումար')}
              </li>
              <li>
                <strong>P</strong>` {t('ներդրված ավանդի գումար')}
              </li>
              <li>
                <strong>r</strong>` {t('տարեկան անվանական տոկոսադրույք')}
              </li>
              <li>
                <strong>t</strong>` {t('ավանդի ներդրման օրերի քանակ')}
              </li>
            </ul>
          </div>

          <p className="font-semibold text-gray-900 pt-2">
            {t('2. Տոկոսագումարների հաշվարկման օրինակ՝')}
          </p>
          <p>{t('Ենթադրնք ներդրվել է ժամկետային ավանդ հետևյալ պայմաններով`')}</p>
          <ul className="list-disc pl-4 sm:pl-5 space-y-1">
            <li>{t('Ներդրված ավանդի գումար` 1 000 000 (մեկ միլիոն) ՀՀ դրամ')}</li>
            <li>{t('Ավանդի ներդրման ժամկետ` 1 տարի (365 օր)')}</li>
            <li>{t('Տարեկան անվանական տոկոսադրույք` 12 %')}</li>
            <li>{t('Տոկոսագումարների վճարում` պայմանագրի ժամկետի վերջում')}</li>
          </ul>

          <p>
            {t(
              'Ելնելով վերոհիշյալ բանաձևից և ներդրվող ավանդի պայմաններից՝ հաշվարկենք տարեկան տոկոսագումարների չափը`'
            )}
          </p>

          <div className="bg-purple-50/50 p-3.5 sm:p-4 rounded-xl border border-purple-100 font-mono text-xs sm:text-sm overflow-x-auto">
            I = (1 000 000 x 363* / 365 x 0.12) - 10%
          </div>

          <div className="space-y-1">
            <p className="font-medium text-gray-900">{t('Որտեղից`')}</p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-purple-900">
              {t('I = 107 704.11 ՀՀ դրամ')}
            </p>
          </div>

          <p className="text-xs text-gray-500 italic">
            {t('*ավանդի ներդրման օրերի քանակից նվազեցված 1 օր՝ ավանդը վերադարձնելու օրը:')}
          </p>
        </div>
      ),
    },
    {
      title: t('Ավանդի տարեկան տոկոսային եկամտաբերության չափը'),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <p>
            {t(
              '8.1. Ավանդի տարեկան տոկոսային եկամտաբերության չափի հաշվարկման համար հիմք է ընդունվում ՀՀ ԿԲ «Բանկային ավանդների տարեկան տոկոսային եկամտաբերության հաշվարկումը» Կանոնակարգ 8/02-ով սահմանված հետևյալ բանաձևը`'
            )}
          </p>

          <div className="bg-purple-50/50 p-3.5 sm:p-4 rounded-xl border border-purple-100 font-mono text-xs sm:text-sm overflow-x-auto">
            APY=(1+r/n)<sup>n</sup>-1,
          </div>

          <div className="space-y-1">
            <p className="font-medium text-gray-900">{t('որտեղ՝')}</p>
            <ul className="list-disc pl-4 sm:pl-5 space-y-1">
              <li>
                <strong>APY</strong>` {t('տարեկան տոկոսային եկամտաբերությունն է:')}
              </li>
              <li>
                <strong>r</strong>` {t('տարեկան պարզ տոկոսադրույքն է:')}
              </li>
              <li>
                <strong>n</strong>`{' '}
                {t('մեկ տարվա ընթացքում տոկոսագումարների կապիտալացման հաճախականությունն է:')}
              </li>
            </ul>
          </div>

          <p className="font-semibold text-gray-900 pt-2">
            {t(
              '8.2. Տարեկան տոկոսային եկամտաբերության հաշվարկման օրինակ՝ տոկոսագումարների կանոնավոր ամսական կապիտալացմամբ'
            )}
          </p>
          <p>{t('Ենթադրնք ներդրվել է ժամկետային ավանդ հետևյալ պայմաններով`')}</p>
          <ul className="list-disc pl-4 sm:pl-5 space-y-1">
            <li>{t('Ավանդի ներդրման ժամկետ՝ 1 տարի (365 օր)')}</li>
            <li>{t('Տարեկան անվանական տոկոսադրույք՝ 12 %')}</li>
            <li>
              {t(
                'Տոկոսների կապիտալացումների հաճախականություն՝ ամսական՝ տարվա ընթացքում 12 անգամ, յուրաքանչյուր ամսվա ժամանակահատվածի վերջում:'
              )}
            </li>
          </ul>
          <p>{t('Ելնելով տոկոսային եկամտավերության հաշվարկման բանաձևից`')}</p>

          <div className="bg-purple-50/50 p-3.5 sm:p-4 rounded-xl border border-purple-100 font-mono text-xs sm:text-sm overflow-x-auto">
            APY=(1+0.12/12)<sup>12</sup>-1
          </div>

          <div className="space-y-1">
            <p className="font-medium text-gray-900">{t('Որտեղից`')}</p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-purple-900">
              APY=0.126825x100=12.7%
            </p>
          </div>

          <p className="font-semibold text-gray-900 pt-2">
            {t(
              '8.3. Տարեկան տոկոսային եկամտաբերության հաշվարկման օրինակ՝ տոկոսագումարների կապիտալացմամբ պայմանագրի վերջում'
            )}
          </p>
          <p>{t('Ենթադրնք ներդրվել է ժամկետային ավանդ հետևյալ պայմաններով`')}</p>
          <ul className="list-disc pl-4 sm:pl-5 space-y-1">
            <li>{t('Ավանդի ներդրման ժամկետ՝ 1 տարի (365 օր)')}</li>
            <li>{t('Տարեկան անվանական տոկոսադրույք՝ 12 %')}</li>
            <li>
              {t(
                'Տոկոսների կապիտալացումների հաճախականություն՝ պայմանագրի ժամկետի վերջում'
              )}
            </li>
          </ul>
          <p>
            {t(
              'Ելնելով վերոհիշյալ բանաձևից և ներդրվող ավանդի պայմաններից՝ հաշվարկենք տարեկան տոկոսային եկամտաբերության չափը`'
            )}
          </p>

          <div className="bg-purple-50/50 p-3.5 sm:p-4 rounded-xl border border-purple-100 font-mono text-xs sm:text-sm overflow-x-auto">
            APY=(1+0.12/1)<sup>1</sup>-1
          </div>

          <div className="space-y-1">
            <p className="font-medium text-gray-900">{t('Որտեղից`')}</p>
            <p className="font-mono text-xs sm:text-sm font-semibold text-purple-900">
              APY=0.12x100=12%
            </p>
          </div>
        </div>
      ),
    },
    {
      title: t(
        'Բանկի կողմից առաջարկվող ավանդատեսակների տարեկան տոկոսային եկամտաբերության աղյուսակներ'
      ),
      content: (
        <div className="space-y-6 text-gray-700 leading-relaxed text-xs sm:text-sm break-words">
          <p>
            {t(
              'Տարեկան տոկոսային եկամտաբերությունը ըստ ավանդատեսակների՝ հաշվարկված ՀՀ Կենտրոնական Բանկի կողմից սահմանված կարգով, կարող եք ծանոթանալ ստորև:'
            )}
          </p>

          <div className="text-xs text-gray-600 bg-purple-50/50 p-3 rounded-lg border border-purple-100 space-y-1">
            <p>
              <strong>{t('ԱՏ')}</strong> - {t('անվանական տոկոսադրույք')}
            </p>
            <p>
              <strong>{t('ՏՏԵ')}</strong> - {t('տարեկան տոկոսային եկամտաբերություն')}
            </p>
          </div>

          {/* 1. ԴԱՍԱԿԱՆ ԱՎԱՆԴԱՏԵՍԱԿ */}
          <div className="space-y-3">
            <h3 className="font-bold text-purple-900 text-sm sm:text-base">
              {t('ԴԱՍԱԿԱՆ ԱՎԱՆԴԱՏԵՍԱԿԻ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆ')}
            </h3>

            <div className="space-y-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների ամսական վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={classicMonthlyRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների եռամսյակային վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={classicQuarterlyRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների կիսամյակային վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={classicSemiAnnualRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների տարեկան կամ ժամկետի վերջում վճարելու դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={classicAnnualEndRows} />
            </div>
          </div>

          {/* 2. ՄԱՆԿԱԿԱՆ ԱՎԱՆԴԱՏԵՍԱԿ */}
          <div className="space-y-3 pt-4">
            <h3 className="font-bold text-purple-900 text-sm sm:text-base">
              {t('ՄԱՆԿԱԿԱՆ ԱՎԱՆԴԱՏԵՍԱԿԻ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆ')}
            </h3>
            <div className="w-full max-w-full overflow-x-auto rounded-lg">
              <table className="w-full min-w-[320px] border-collapse border border-purple-200 text-center text-xs">
                <thead>
                  <tr className="bg-purple-100/60 text-purple-900 font-semibold">
                    <th className="border border-purple-200 p-2">{t('Արժույթ')}</th>
                    <th className="border border-purple-200 p-2">{t('ԱՏ')}</th>
                    <th className="border border-purple-200 p-2">{t('ՏՏԵ')}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-purple-200 p-2 font-semibold bg-purple-50/20">
                      AMD
                    </td>
                    <td className="border border-purple-200 p-2">9.50%</td>
                    <td className="border border-purple-200 p-2">9.50%</td>
                  </tr>
                  <tr>
                    <td className="border border-purple-200 p-2 font-semibold bg-purple-50/20">
                      USD
                    </td>
                    <td className="border border-purple-200 p-2">4.50%</td>
                    <td className="border border-purple-200 p-2">4.50%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. ԷՎՈԿԱ ONLINE ԱՎԱՆԴԱՏԵՍԱԿ */}
          <div className="space-y-3 pt-4">
            <h3 className="font-bold text-purple-900 text-sm sm:text-base">
              {t('ԷՎՈԿԱ ONLINE ԱՎԱՆԴԱՏԵՍԱԿԻ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆ')}
            </h3>

            <div className="space-y-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների ամսական վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={onlineMonthlyRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների եռամսյակային վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={onlineQuarterlyRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների կիսամյակային վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={onlineSemiAnnualRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների տարեկան կամ ժամկետի վերջում վճարելու դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={onlineAnnualEndRows} />
            </div>
          </div>

          {/* 4. ՍԻՄՓՈՆԻԿ ԱՎԱՆԴԱՏԵՍԱԿ */}
          <div className="space-y-3 pt-4">
            <h3 className="font-bold text-purple-900 text-sm sm:text-base">
              {t('ՍԻՄՓՈՆԻԿ ԱՎԱՆԴԱՏԵՍԱԿԻ ՏԱՐԵԿԱՆ ՏՈԿՈՍԱՅԻՆ ԵԿԱՄՏԱԲԵՐՈՒԹՅՈՒՆ')}
            </h3>

            <div className="space-y-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների ամսական վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={symphonicMonthlyRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների եռամսյակային վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={symphonicQuarterlyRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների կիսամյակային վճարման դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={symphonicSemiAnnualRows} />
            </div>

            <div className="space-y-2 pt-2">
              <p className="font-semibold text-xs text-gray-800">
                {t('Տոկոսների տարեկան կամ ժամկետի վերջում վճարելու դեպքում')}
              </p>
              <DepositRateTable columns={standardColumns} rows={symphonicAnnualEndRows} />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: t(
        'Օտարերկրյա Հաշիվների Հարկման Համապատասխանության ակտի (FATCA) ծանուցում'
      ),
      content: (
        <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed break-words">
          <p className="font-medium text-gray-900">{t('Հարգելի Հաճախորդ,')}</p>
          <p>
            {t(
              '«ԷՎՈԿԱԲԱՆԿ» ԲԸ-ն Հայաստանի Հանրապետության և Ամերիկայի Միացյալ Նահանգների միջև «Օտարերկրյա հաշիվների հարկային համապատասխանության ակտի» կիրարկմանն օժանդակելու համագործակցության մասին համաձայնագրի պահանջներից ելնելով իրավասու է հաճախորդներից պահանջել լրացուցիչ տեղեկատվություն, մասնավորապես հաճախորդներից պահանջվում է լրացնել վերջինիս ԱՄՆ անձ կարգավիճակի նույնականացման համար պահանջվող հետևյալ ձևաթղթերը՝'
            )}{' '}
            <a
              href="#legal-entity"
              className="text-purple-700 underline hover:text-purple-900 font-medium break-words"
            >
              {t(
                'Իրավաբանական անձ հաճախորդների ինքնահայտարարագրման ձև՝ Մոդել 2-ի համաձայն (FATCA)'
              )}
            </a>{' '}
            {t('կամ')}{' '}
            <a
              href="#physical-person"
              className="text-purple-700 underline hover:text-purple-900 font-medium break-words"
            >
              {t(
                'Ֆիզիկական անձ (ներառյալ անհատ ձեռնարկատեր) հաճախորդների ինքնահայտարարագրման ձև FATCA նպատակների համար'
              )}
            </a>
            :
          </p>
        </div>
      ),
    },
  ];

  const documents = [
    t('Տեղեկատվական ամփոփագիր (Ավանդներ) 09.06.2026'),
    t('Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.'),
    t('Դեբետային և կրեդիտային քարտեր (Տեղեկատվական ամփոփագիր) 17.03.2026'),
  ];

  const generalTerms = [
    t(
      '«ԷՎՈԿԱԲԱՆԿ» ԲԸ-ն (այսուհետ՝ Բանկ) իրականացնում է իրավաբանական և ֆիզիկական անձանցից (ռեզիդենտ, ոչ ռեզիդենտ) ժամկետային ավանդների (այսուհետ՝ Ավանդ) ներգրավում:'
    ),
    t('Ավանդները ներգրավվում են ՀՀ դրամով, ԱՄՆ դոլարով, Եվրոյով և ՌԴ ռուբլով:'),
    t(
      'Ավանդներն ընդունվում են ինչպես կանխիկ, այնպես էլ անկանխիկ եղանակով։ Ավանդների դիմաց հաշվեգրվող տոկոսագումարների վճարումն իրականացվում է ինչպես կանխիկ, այնպես էլ անկանխիկ եղանակով:'
    ),
    t(
      'Ֆիզիկական անձ հաճախորդի կողմից Ավանդի ներդրումը ձևակերպվում է Բանկի կողմից սահմանված ձևի Հայտ-պայմանագիրը ստորագրելով և/կամ էլեկտրոնային ձևով ներկայացնելով։ Հայտ-պայմանագրում/ել. հայտում նշվում է Ավանդի տեսակը, գումարը, արժույթը, ժամկետը, տոկոսադրույքը և ըստ անհրաժեշտության այլ պայմաններ:'
    ),
  ];

  const generalTermsAfterFive = [
    t(
      'Ավանդների ներդրման և համալրման համար տվյալ գործառնական օրվա ընթացքում ներկայացված հայտերը կատարվում են միևնույն գործառնական օրվա ընթացքում:'
    ),
    t(
      'Ֆիզիկական անձ հանդիսացող Ավանդատուների ավանդները երաշխավորվում են համաձայն «Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին» ՀՀ օրենքի:'
    ),
    t(
      'Ավանդի գումարի վերադարձը կատարվում է Ավանդի պայմանագրի վերջին օրը, իսկ եթե տվյալ օրը ոչ աշխատանքային է, ապա հաջորդ աշխատանքային օրը:'
    ),
    t(
      'Հաշվեգրված տոկոսների վճարումն իրականացվում է համաձայն Հաճախորդի կողմից Հայտ-պայմանագրում/Պայմանագրում նշված տոկոսների վճարման պարբերականության:'
    ),
    t(
      'Ավանդների հետ կապված կանխիկ գործառնությունների միջնորդավճարները սահմանվում են Բանկի սակագներով և դրույքներով, բացառությամբ ՌԴ ռուբլով ավանդների:'
    ),
    t(
      'Արտարժույթով ներդրված ավանդների դիմաց հաշվեգրված տոկոսագումարները ավանդատուի ցանկությամբ կարող են վճարվել այն արտարժույթով, որով ներդրվել է ավանդը, ինչպես նաև ՀՀ դրամով՝ հիմք ընդունելով վճարման օրը տվյալ արտարժույթի համար Բանկի կողմից սահմանված անկանխիկ առքի փոխարժեքը:'
    ),
  ];

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <div className="w-full max-w-full overflow-x-clip min-w-0">
          <Header />
        </div>

        <div className="bg-purple-800 text-white shadow-sm w-full max-w-full overflow-x-clip">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 min-w-0">
            <nav className="flex items-center gap-4 sm:gap-8 min-h-12 py-1 text-xs sm:text-sm font-medium overflow-x-auto scrollbar-none">
              {navTabs.map((tab) => {
                const isTabActive = rawPath === tab.path;
                return (
                  <button
                    key={tab.path}
                    type="button"
                    onClick={() => handleNavigation(tab.path)}
                    className={`py-3 bg-transparent cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      isTabActive
                        ? 'text-white border-b-2 border-white border-t-0 border-x-0 font-semibold'
                        : 'text-purple-200 hover:text-white border-none'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-6 mb-10 sm:mb-16 min-w-0 overflow-x-clip">
          {/* Breadcrumbs + Ընթացիկ էջի ցուցիչ */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5 sm:mb-6 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:space-x-2 text-xs sm:text-sm text-gray-500 min-w-0">
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0 p-0"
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
                onClick={() => handleNavigation('/deposits')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer p-0"
              >
                {t('Ավանդներ')}
              </button>
              <span>›</span>
              <span className="text-gray-800 font-medium">{currentPageLabel}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold max-w-full">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{currentPageLabel}</span>
              <span className="text-purple-600 truncate">
                {location.pathname || '/deposits-important-information'}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 break-words">
            {currentPageLabel}
          </h1>

          {/* Ընդհանուր դրույթներ */}
          <div className="mb-10 sm:mb-12 space-y-4 sm:space-y-6 text-gray-700 text-xs sm:text-sm leading-relaxed break-words min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              {t('Ընդհանուր դրույթներ')}
            </h2>

            {generalTerms.map((itemText, idx) => (
              <p key={idx}>
                <span className="font-bold text-purple-900">{idx + 1}.</span> {itemText}
              </p>
            ))}

            <div>
              <p>
                <span className="font-bold text-purple-900">5.</span>{' '}
                {t('Ավանդների ներդրման համար գործառնական օր է համարվում՝')}
              </p>
              <ul className="list-decimal pl-5 sm:pl-6 space-y-2 mt-2">
                <li>
                  {t(
                    'Գլխամասում և մասնաճյուղերում ներդրվող ավանդների գծով՝ տվյալ ստորաբաժանման Հաճախորդների սպասարկման համար սահմանված ժամերը:'
                  )}
                </li>
                <li>
                  {t(
                    'Հեռակառավարման համակարգի միջոցով ներդրվող ավանդների համար՝ տվյալ օրացուցային օրվա 24-ժամյա ժամանակահատվածը:'
                  )}
                </li>
              </ul>
            </div>

            {generalTermsAfterFive.map((itemText, idx) => (
              <p key={idx + 6}>
                <span className="font-bold text-purple-900">{idx + 6}.</span> {itemText}
              </p>
            ))}
          </div>

          {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordions) */}
          <div className="mb-10 sm:mb-12 min-w-0">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">
              {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {accordionSections.map((section, index) => (
                <div
                  key={index}
                  className="border border-purple-200 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-sm transition-all min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(index)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer hover:bg-purple-50/50 transition-colors gap-3"
                  >
                    <span className="font-semibold text-gray-900 text-sm sm:text-lg break-words min-w-0">
                      {section.title}
                    </span>
                    {openSection === index ? (
                      <ChevronUp className="w-5 h-5 text-purple-700 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-700 shrink-0" />
                    )}
                  </button>
                  {openSection === index && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-purple-100 bg-purple-50/20 min-w-0 overflow-x-clip">
                      {section.content}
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
            <div className="space-y-2.5 sm:space-y-3">
              {documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3.5 sm:p-4 bg-purple-50/40 border border-purple-100 rounded-lg hover:bg-purple-50 transition-colors cursor-pointer group gap-3 min-w-0"
                >
                  <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0 flex-1">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-purple-700 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 break-words group-hover:text-purple-900">
                      {doc}
                    </span>
                  </div>
                  <Download className="w-4 h-4 text-purple-600 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <div className="w-full max-w-full overflow-x-clip min-w-0">
        <Footer />
      </div>
    </div>
  );
}