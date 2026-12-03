import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, Globe, ChevronDown, MapPin, HelpCircle, Search, Menu } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'hy', label: 'Հայերեն' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
];

const DownloadIcon = () => (
  <svg
    className="w-5 h-5 text-purple-700 shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
    />
  </svg>
);

const DocumentIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const ArchiveYearGroup = ({ year, items, t }) => (
  <div className="min-w-0">
    <h4 className="font-bold text-purple-900 mb-2">{year}</h4>
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between gap-3 p-3 bg-purple-50/30 border border-purple-100 rounded-lg hover:border-purple-300 transition-colors cursor-pointer min-w-0"
        >
          <span className="text-purple-800 font-medium text-xs md:text-sm break-words min-w-0">
            {t(item)}
          </span>
          <DownloadIcon />
        </div>
      ))}
    </div>
  </div>
);

export default function GeneralInformationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  // Պահում ենք բացված ակորդեոնների վիճակը ըստ ինդեքսների
  const [openSections, setOpenSections] = useState({ 0: true });
  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'hy').slice(0, 2);
  const currentPath = location.pathname;

  // Ամենավերևի մենյուի ակտիվ բաժինների ստուգում
  const isIndividualActive =
    currentPath.includes('/loans') || currentPath.includes('/individual');
  const isBusinessActive = currentPath.includes('/business');
  const isInstantPaymentsActive =
    currentPath.includes('/instant-payments') ||
    currentPath.includes('/akntartayinvcharumner');
  const isAboutActive = currentPath.includes('/about');
  const isNewsActive =
    currentPath.includes('/news') || currentPath.includes('/all-news');
  const isBlogActive = currentPath.includes('/blog');
  const isCareerActive = currentPath.includes('/career');

  // Երկրորդ սպիտակ մենյուի ակտիվ բաժինների ստուգում
  const isTariffsActive = currentPath.includes('/about/tariffs');
  const isReportsActive = currentPath.includes('/about/reports');
  const isAnnouncementsActive = currentPath.includes('/about/announcements');
  const isAboutEvocaActive =
    isAboutActive && !isTariffsActive && !isReportsActive && !isAnnouncementsActive;

  // Մանուշակագույն բարի ակտիվ բաժինների ստուգում
  const isCorporateLoans = currentPath.includes('/corporate-loans');
  const isDeposits = currentPath.includes('/deposits');
  const isArchive = currentPath.includes('/archive');
  const isCommissions =
    currentPath.includes('/commissions') ||
    currentPath.includes('/cards/') ||
    currentPath.includes('/accounts/') ||
    currentPath.includes('/transfers/') ||
    currentPath.includes('/other/');
  const isIndividualLoans =
    !isCorporateLoans && !isDeposits && !isArchive && !isCommissions;

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleSelectLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('i18nextLng', langCode);
    document.documentElement.lang = langCode;
    setIsLangOpen(false);
  };

  const toggleSection = (index) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const getTopNavClass = (isActive) =>
    `pb-0.5 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0 transition-colors ${
      isActive
        ? 'font-semibold text-purple-700 hover:text-purple-900 border-b-2 border-purple-700'
        : 'text-gray-600 hover:text-gray-900 border-b-2 border-transparent'
    }`;

  const complexServiceGroups = [
    {
      year: '2025',
      items: [
        '16.05.2025- Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      ],
    },
    {
      year: '2023',
      items: [
        '01.11.2023- Համալիր բանկային ծառայությունների մատուցման պայմաններ',
        '10.04.2023 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      ],
    },
    {
      year: '2022',
      items: [
        '21.11.2022 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
        '11.07.2022 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
        '20.06.2022 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
        '11.04.2022 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      ],
    },
    {
      year: '2021',
      items: [
        '12.07.2021 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      ],
    },
    {
      year: '2020',
      items: [
        '01.05.2020 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      ],
    },
    {
      year: '2018',
      items: [
        '23.06.2018 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
        '08.05.2018 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      ],
    },
    {
      year: '2017',
      items: [
        '30.09.2017 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
        '30.06.2017 - Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      ],
    },
  ];

  const lendingGroups = [
    {
      year: '2026',
      items: [
        '21.08.2026 - Վարկավորման պայմաններ և սակագներ',
        '15.07.2026 - Վարկավորման պայմաններ և սակագներ',
        '01.07.2026 - Վարկավորման պայմաններ և սակագներ',
        '09.06.2026 - Վարկավորման պայմաններ և սակագներ',
        '06.04.2026 - Վարկավորման պայմաններ և սակագներ',
        '16.03.2026 - Վարկավորման պայմաններ և սակագներ',
        '06.03.2026 - Վարկավորման պայմաններ և սակագներ',
        '18.02.2026 - Վարկավորման պայմաններ և սակագներ',
        '02.02.2026 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2025',
      items: [
        '23.12.2025 - Վարկավորման պայմաններ և սակագներ',
        '28.11.2025 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2024',
      items: [
        '22.02.2024 - Վարկավորման պայմաններ և սակագներ',
        '22.01.2024 - Վարկավորման պայմաններ և սակագներ',
        '03.01.2024 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2023',
      items: [
        '09.10.2023 - Վարկավորման պայմաններ և սակագներ',
        '09.10.2023 - Վարկավորման պայմաններ և սակագներ',
        '25.09.2023 - Վարկավորման պայմաններ և սակագներ',
        '18.09.2023 - Վարկավորման պայմաններ և սակագներ',
        '18.09.2023 - Վարկավորման պայմաններ և սակագներ',
        '04.09.2023 - Վարկավորման պայմաններ և սակագներ',
        '28.08.2023 - Վարկավորման պայմաններ և սակագներ',
        '14.07.2023 - Վարկավորման պայմաններ և սակագներ',
        '30.06.2023 - Վարկավորման պայմաններ և սակագներ',
        '15.06.2023 - Վարկավորման պայմաններ և սակագներ',
        '14.05.2023 - Վարկավորման պայմաններ և սակագներ',
        '14.05.2023 - Վարկավորման պայմաններ և սակագներ',
        '24.03.2023 - Վարկավորման պայմաններ և սակագներ',
        '24.03.2023 - Վարկավորման պայմաններ և սակագներ',
        '14.03.2023 - Վարկավորման պայմաններ և սակագներ',
        '24.02.2023 - Վարկավորման պայմաններ և սակագներ',
        '20.01.2023 - Վարկավորման պայմաններ և սակագներ',
        '12.12.2022 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2022',
      items: [
        '25.11.2022 - Վարկավորման պայմաններ և սակագներ',
        '21.11.2022 - Վարկավորման պայմաններ և սակագներ',
        '14.11.2022 - Վարկավորման պայմաններ և սակագներ',
        '25.10.2022 - Վարկավորման պայմաններ և սակագներ',
        '18.10.2022 - Վարկավորման պայմաններ և սակագներ',
        '26.09.2022 - Վարկավորման պայմաններ և սակագներ',
        '01.09.2022 - Վարկավորման պայմաններ և սակագներ',
        '15.08.2022 - Վարկավորման պայմաններ և սակագներ',
        '01.08.2022 - Վարկավորման պայմաններ և սակագներ',
        '11.07.2022 - Վարկավորման պայմաններ և սակագներ',
        '20.06.2022 - Վարկավորման պայմաններ և սակագներ',
        '01.06.2022 - Վարկավորման պայմաններ և սակագներ',
        '18.05.2022 - Վարկավորման պայմաններ և սակագներ',
        '14.04.2022 - Վարկավորման պայմաններ և սակագներ',
        '11.04.2022 - Վարկավորման պայմաններ և սակագներ',
        '23.03.2022 - Վարկավորման պայմաններ և սակագներ',
        '04.04.2022 - Վարկավորման պայմաններ և սակագներ',
        '16.03.2022 - Վարկավորման պայմաններ և սակագներ',
        '01.03.2022 - Վարկավորման պայմաններ և սակագներ',
        '14.02.2022 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2021',
      items: [
        '20.12.2021 - Վարկավորման պայմաններ և սակագներ',
        '15.12.2021 - Վարկավորման պայմաններ և սակագներ',
        '16.09.2021 - Վարկավորման պայմաններ և սակագներ',
        '16.08.2021 - Վարկավորման պայմաններ և սակագներ',
        '12.07.2021 - Վարկավորման պայմաններ և սակագներ',
        '01.06.2021 - Վարկավորման պայմաններ և սակագներ',
        '17.05.2021 - Վարկավորման պայմաններ և սակագներ',
        '10.05.2021 - Վարկավորման պայմաններ և սակագներ',
        '05.04.2021 - Վարկավորման պայմաններ և սակագներ',
        '15.02.2021 - Վարկավորման պայմաններ և սակագներ',
        '08.02.2021 - Վարկավորման պայմաններ և սակագներ',
        '01.02.2021 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2020',
      items: [
        '01.11.2020 - Վարկավորման պայմաններ և սակագներ',
        '13.10.2020 - Վարկավորման պայմաններ և սակագներ',
        '17.08.2020 - Վարկավորման պայմաններ և սակագներ',
        '03.08.2020 - Վարկավորման պայմաններ և սակագներ',
        '06.07.2020 - Վարկավորման պայմաններ և սակագներ',
        '24.06.2020 - Վարկավորման պայմաններ և սակագներ',
        '09.06.2020 - Վարկավորման պայմաններ և սակագներ',
        '07.05.2020 - Վարկավորման պայմաններ և սակագներ',
        '27.04.2020 - Վարկավորման պայմաններ և սակագներ',
        '25.03.2020 - Վարկավորման պայմաններ և սակագներ',
        '16.03.2020 - Վարկավորման պայմաններ և սակագներ',
        '01.03.2020 - Վարկավորման պայմաններ և սակագներ',
        '20.01.2020 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2019',
      items: [
        '09.12.2019 - Վարկավորման պայմաններ և սակագներ',
        '04.12.2019 - Վարկավորման պայմաններ և սակագներ',
        '22.11.2019 - Վարկավորման պայմաններ և սակագներ',
        '05.11.2019 - Վարկավորման պայմաններ և սակագներ',
        '01.11.2019 - Վարկավորման պայմաններ և սակագներ',
        '01.10.2019 - Վարկավորման պայմաններ և սակագներ',
        '01.09.2019 - Վարկավորման պայմաններ և սակագներ',
        '19.07.2019 - Վարկավորման պայմաններ և սակագներ',
        '08.07.2019 - Վարկավորման պայմաններ և սակագներ',
        '03.06.2019 - Վարկավորման պայմաններ և սակագներ',
        '27.05.2019 - Վարկավորման պայմաններ և սակագներ',
        '13.05.2019 - Վարկավորման պայմաններ և սակագներ',
        '25.04.2019 - Վարկավորման պայմաններ և սակագներ',
        '01.04.2019 - Վարկավորման պայմաններ և սակագներ',
        '04.03.2019 - Վարկավորման պայմաններ և սակագներ',
        '25.02.2019 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2018',
      items: [
        '26.11.2018 - Վարկավորման պայմաններ և սակագներ',
      ],
    },
  ];

  const depositGroups = [
    {
      year: '2026',
      items: [
        '09.06.2026 - Ավանդների ներգրավման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2022',
      items: [
        '01.02.2022 - Ավանդների ներգրավման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2021',
      items: [
        '01.09.2021 - Ավանդների ներգրավման պայմաններ և սակագներ',
        '17.05.2021 - Ավանդների ներգրավման պայմաններ և սակագներ',
        '10.05.2021 - Ավանդների ներգրավման պայմաններ և սակագներ',
        '05.04.2021 - Ավանդների ներգրավման պայմաններ և սակագներ',
        '01.02.2021 - Ավանդների ներգրավման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2020',
      items: [
        '25.03.2020 - Ավանդների ներգրավման պայմաններ և սակագներ',
        '20.02.2020 - Ավանդների ներգրավման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2019',
      items: [
        '20.12.2019 - Ավանդների ներգրավման պայմաններ և սակագներ',
        '01.07.2019 - Ավանդների ներգրավման պայմաններ և սակագներ',
        '11.02.2019 - Ավանդների ներգրավման պայմաններ և սակագներ',
      ],
    },
    {
      year: '2018',
      items: [
        '05.06.2018 - Ավանդների ներգրավման պայմաններ և սակագներ',
      ],
    },
  ];

  const cardGroups = [
    {
      year: '2022',
      items: [
        '21.11.2022 - Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
        '25.05.2022 - Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
      ],
    },
    {
      year: '2021',
      items: [
        '09.02.2021 - Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
      ],
    },
    {
      year: '2020',
      items: [
        '31.01.2020 - Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
        '20.01.2020 - Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
      ],
    },
    {
      year: '2019',
      items: [
        '01.07.2019 - Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
      ],
    },
    {
      year: '2018',
      items: [
        '16.07.2018 - Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
      ],
    },
  ];

  const tariffRateGroups = [
    {
      year: '2026',
      items: [
        '15.09.2026 - Սակագներ և դրույքներ',
        '28.08.2026 - Սակագներ և դրույքներ',
        '13.07.2026 - Սակագներ և դրույքներ',
        '10.07.2026 - Սակագներ և դրույքներ',
        '01.07.2026 - Սակագներ և դրույքներ',
        '01.06.2026 - Սակագներ և դրույքներ',
        '15.05.2026 - Սակագներ և դրույքներ',
        '15.04.2026 - Սակագներ և դրույքներ',
        '30.03.2026 - Սակագներ և դրույքներ',
        '01.02.2026 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2025',
      items: [
        '16.12.2025 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2024',
      items: [
        '30.09.2024 - Սակագներ և դրույքներ',
        '01.01.2024 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2023',
      items: [
        '01.11.2023 - Սակագներ և դրույքներ',
        '08.09.2023 - Սակագներ և դրույքներ',
        '14.08.2023 - Սակագներ և դրույքներ',
        '03.07.2023 - Սակագներ և դրույքներ',
        '01.06.2023 - Սակագներ և դրույքներ',
        '13.04.2023 - Սակագներ և դրույքներ',
        '27.03.2023 - Սակագներ և դրույքներ',
        '17.02.2023 - Սակագներ և դրույքներ',
        '01.02.2023 - Սակագներ և դրույքներ',
        '16.11.2022 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2022',
      items: [
        '30.08.2022 - Սակագներ և դրույքներ',
        '08.08.2022 - Սակագներ և դրույքներ',
        '01.08.2022 - Սակագներ և դրույքներ',
        '11.07.2022 - Սակագներ և դրույքներ',
        '13.06.2022 - Սակագներ և դրույքներ',
        '01.06.2022 - Սակագներ և դրույքներ',
        '13.05.2022 - Սակագներ և դրույքներ',
        '04.04.2022 - Սակագներ և դրույքներ',
        '04.04.2022 - Սակագներ և դրույքներ',
        '04.04.2022 - Սակագներ և դրույքներ',
        '21.03.2022 - Սակագներ և դրույքներ',
        '09.03.2022 - Սակագներ և դրույքներ',
        '27.02.2022 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2021',
      items: [
        '24.08.2021 - Սակագներ և դրույքներ',
        '22.06.2021 - Սակագներ և դրույքներ',
        '31.05.2021 - Սակագներ և դրույքներ',
        '27.04.2021 - Սակագներ և դրույքներ',
        '15.03.2021 - Սակագներ և դրույքներ',
        '09.02.2021 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2020',
      items: [
        '30.11.2020 - Սակագներ և դրույքներ',
        '06.10.2020 - Սակագներ և դրույքներ',
        '29.09.2020 - Սակագներ և դրույքներ',
        '01.09.2020 - Սակագներ և դրույքներ',
        '20.08.2020 - Սակագներ և դրույքներ',
        '03.08.2020 - Սակագներ և դրույքներ',
        '01.06.2020 - Սակագներ և դրույքներ',
        '25.05.2020 - Սակագներ և դրույքներ',
        '27.04.2020 - Սակագներ և դրույքներ',
        '01.03.2020 - Սակագներ և դրույքներ',
        '18.02.2020 - Սակագներ և դրույքներ',
        '20.01.2020 - Սակագներ և դրույքներ',
        '01.01.2020 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2019',
      items: [
        '01.10.2019 - Սակագներ և դրույքներ',
        '05.08.2019 - Սակագներ և դրույքներ',
        '01.07.2019 - Սակագներ և դրույքներ',
        '11.06.2019 - Սակագներ և դրույքներ',
        '13.05.2019 - Սակագներ և դրույքներ',
      ],
    },
    {
      year: '2018',
      items: [
        '26.11.2018 - Սակագներ և դրույքներ',
      ],
    },
  ];

  // 6 անհրաժեշտ տեղեկատվության բաժինները՝ իրենց համապատասխան բովանդակությամբ
  const archiveSections = [
    {
      title: 'Կանխիկ մուտքի համար Բանկի կողմից սահմանված դրույքաչափեր',
      content: (
        <div className="space-y-4">
          <ArchiveYearGroup
            year="2024"
            items={[
              'Կանխիկ մուտքի համար Բանկի կողմից սահմանված դրույքաչափեր (ՌԴ ռուբլի RUB, Բրիտանական ֆունտ GBP, Շվեյցարական ֆրանկ CHF)',
            ]}
            t={t}
          />
        </div>
      ),
    },
    {
      title: 'Համալիր բանկային ծառայությունների մատուցման պայմաններ',
      content: (
        <div className="p-4 space-y-6 border-t border-purple-100 bg-white">
          {complexServiceGroups.map((group) => (
            <ArchiveYearGroup key={group.year} year={group.year} items={group.items} t={t} />
          ))}
        </div>
      ),
    },
    {
      title: 'Վարկավորման պայմաններ և սակագներ',
      content: (
        <div className="p-4 space-y-6 border-t border-purple-100 bg-white">
          {lendingGroups.map((group) => (
            <ArchiveYearGroup key={group.year} year={group.year} items={group.items} t={t} />
          ))}
        </div>
      ),
    },
    {
      title: 'Ավանդների ներգրավման պայմաններ և սակագներ',
      content: (
        <div className="p-4 space-y-6 border-t border-purple-100 bg-white">
          {depositGroups.map((group) => (
            <ArchiveYearGroup key={group.year} year={group.year} items={group.items} t={t} />
          ))}
        </div>
      ),
    },
    {
      title: 'Վճարային քարտերի տրամադրման և օգտագործման պայմաններ',
      content: (
        <div className="p-4 space-y-6 border-t border-purple-100 bg-white">
          {cardGroups.map((group) => (
            <ArchiveYearGroup key={group.year} year={group.year} items={group.items} t={t} />
          ))}
        </div>
      ),
    },
    {
      title: 'Սակագներ և դրույքներ',
      content: (
        <div className="p-4 space-y-6 border-t border-purple-100 bg-white">
          {tariffRateGroups.map((group) => (
            <ArchiveYearGroup key={group.year} year={group.year} items={group.items} t={t} />
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* ՀԵԴԵՐ */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
          {/* ԱՄԵՆԱՎԵՐԻՆ ՄԵՆՅՈՒ */}
          <div className="w-full px-3 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center min-h-10 py-1.5 text-xs border-b border-gray-100 gap-2 sm:gap-4">
              <nav className="flex items-center flex-wrap gap-x-3 sm:gap-x-4 lg:gap-x-5 gap-y-1 min-w-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className={getTopNavClass(isIndividualActive)}
                >
                  {t('Անհատ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/business')}
                  className={getTopNavClass(isBusinessActive)}
                >
                  {t('Բիզնես')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/akntartayinvcharumner')}
                  className={getTopNavClass(isInstantPaymentsActive)}
                >
                  {t('Ակնթարթային վճարումներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className={getTopNavClass(isAboutActive)}
                >
                  {t('Մեր մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/all-news')}
                  className={getTopNavClass(isNewsActive)}
                >
                  {t('Նորություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/blog')}
                  className={getTopNavClass(isBlogActive)}
                >
                  {t('Բլոգ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/career')}
                  className={getTopNavClass(isCareerActive)}
                >
                  {t('Կարիերա')}
                </button>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOnlineAppsOpen(!isOnlineAppsOpen);
                      setIsContactOpen(false);
                      setIsLangOpen(false);
                    }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t('Առցանց հայտեր')}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isOnlineAppsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOnlineAppsOpen && (
                    <div className="fixed sm:absolute left-2 right-2 sm:left-0 sm:right-auto mt-2 w-auto sm:w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/online-apps/sme-lending');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('ՓՄՁ վարկավորում')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/cards/visa-infinite');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('Visa Infinite')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/cards/mastercard-gold');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('MasterCard Gold')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/cards/visa-gold');
                          setIsOnlineAppsOpen(false);
                        }}
                        className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('Visa Gold')}
                      </button>
                    </div>
                  )}
                </div>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsContactOpen(!isContactOpen);
                      setIsOnlineAppsOpen(false);
                      setIsLangOpen(false);
                    }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t('Հետադարձ կապ')}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        isContactOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isContactOpen && (
                    <div className="fixed sm:absolute left-2 right-2 sm:left-0 sm:right-auto mt-2 w-auto sm:w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-50 space-y-2 text-sm">
                      <a
                        href="tel:+37410605555"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        +374 10 605555
                      </a>
                      <a
                        href="tel:+37498205555"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        +374 98 205555
                      </a>
                      <a
                        href="tel:+37499605555"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        +374 99 605555
                      </a>
                      <a
                        href="tel:8444"
                        className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors"
                      >
                        8444
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          handleNavigation('/callback-order');
                          setIsContactOpen(false);
                        }}
                        className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer"
                      >
                        {t('Պատվիրել զանգ')}
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              <div className="flex items-center gap-2.5 sm:gap-4 text-gray-700 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/branches')}
                  aria-label={t('Մասնաճյուղեր')}
                  className="hidden sm:inline-flex hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/help')}
                  aria-label={t('Օգնություն')}
                  className="hidden sm:inline-flex hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>

                {/* ԳԼՈԲՈՒՍ՝ ԼԵԶՈՒՆԵՐԻ ԲԱՑՎՈՂ ՑՈՒՑԱԿՈՎ */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLangOpen(!isLangOpen);
                      setIsOnlineAppsOpen(false);
                      setIsContactOpen(false);
                    }}
                    aria-label={t('Լեզու')}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer flex items-center space-x-1"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="text-[11px] sm:text-xs font-semibold uppercase">
                      {currentLang}
                    </span>
                  </button>

                  {isLangOpen && (
                    <div className="absolute right-0 mt-2 w-36 sm:w-40 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-xs sm:text-sm">
                      {LANGUAGE_OPTIONS.map((option) => (
                        <button
                          key={option.code}
                          type="button"
                          onClick={() => handleSelectLanguage(option.code)}
                          className={`w-full text-left px-3.5 sm:px-4 py-2 font-medium transition-colors bg-transparent border-none cursor-pointer flex items-center justify-between ${
                            currentLang === option.code
                              ? 'text-purple-700 bg-purple-50 font-bold'
                              : 'text-gray-800 hover:bg-purple-50 hover:text-purple-700'
                          }`}
                        >
                          <span>{option.label}</span>
                          <span className="text-[10px] sm:text-xs uppercase opacity-70">
                            {option.code}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigation('/search')}
                  aria-label={t('Որոնել')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/menu')}
                  aria-label={t('Գլխավոր մենյու')}
                  className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Վերին սպիտակ հեդերի հատված */}
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
            <div className="flex items-center gap-6 sm:gap-10 lg:gap-12 min-w-0">
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                className="bg-transparent border-none cursor-pointer flex items-center shrink-0"
              >
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-neutral-600">
                  evoca
                </span>
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
              </button>

              <nav className="hidden md:flex items-center gap-5 lg:gap-8 text-xs lg:text-sm font-semibold min-w-0">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about')}
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isAboutEvocaActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
                >
                  {t('Evoca-ի մասին')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs')}
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isTariffsActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
                >
                  {t('Սակագներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/reports')}
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isReportsActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
                >
                  {t('Հաշվետվություններ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/announcements')}
                  className={`bg-transparent border-none cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isAnnouncementsActive
                      ? 'text-purple-700 font-bold hover:text-purple-900'
                      : 'text-gray-700 hover:text-purple-700'
                  }`}
                >
                  {t('Հայտարարություններ')}
                </button>
              </nav>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/evocaonline')}
                className="px-4 py-2 sm:px-6 sm:py-2.5 bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold rounded-full transition-colors shadow-sm cursor-pointer border-none whitespace-nowrap"
              >
                {t('EvocaONLINE')}
              </button>
            </div>
          </div>

          {/* Երկրորդային մանուշակագույն բար */}
          <div className="bg-purple-800 text-white shadow-sm">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
              <nav className="flex flex-wrap gap-x-3 sm:gap-x-6 lg:gap-x-8 gap-y-1.5 py-2.5 sm:py-3 items-center text-xs sm:text-sm font-medium">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isIndividualLoans
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Վարկեր ֆիզիկական անձանց')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/corporate-loans')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isCorporateLoans
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Վարկեր իրավաբանական անձանց')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/commissions')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isCommissions
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Միջնորդավճարների սակագները')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/deposits')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isDeposits
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Ավանդների սակագներ')}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/about/tariffs/archive')}
                  className={`px-3 py-1 rounded-lg transition-colors border-none cursor-pointer whitespace-nowrap shrink-0 ${
                    isArchive
                      ? 'text-white font-bold bg-purple-900 shadow-inner'
                      : 'text-purple-200 hover:text-white bg-transparent'
                  }`}
                >
                  {t('Արխիվ')}
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-10 sm:mb-16 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/about')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Մեր մասին')}
            </button>
            <span>›</span>
            <button
              type="button"
              onClick={() => handleNavigation('/hy/about/tariffs')}
              className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0"
            >
              {t('Սակագներ')}
            </button>
            <span>›</span>
            <span className="text-purple-700 font-semibold break-words">
              {t('Արխիվ')}
            </span>
          </div>

          <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-6 sm:py-12 text-[#1d2b36] space-y-6 sm:space-y-8 text-xs sm:text-sm md:text-base min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-purple-900 break-words">
              {t('Արխիվ')}
            </h1>

            <div className="space-y-4 sm:space-y-6 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-purple-900 break-words">
                {t('ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ')}
              </h3>

              <div className="space-y-3 min-w-0">
                {archiveSections.map((section, index) => {
                  const isOpen = !!openSections[index];
                  return (
                    <div
                      key={index}
                      className={`bg-white border rounded-xl shadow-sm overflow-hidden transition-all min-w-0 ${
                        isOpen ? 'border-purple-200' : 'border-purple-100 hover:border-purple-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSection(index)}
                        className={`w-full flex items-center justify-between gap-2 p-3.5 sm:p-4 text-left cursor-pointer select-none transition-colors border-none ${
                          isOpen
                            ? 'bg-purple-50/50 text-purple-900 font-semibold'
                            : 'bg-white text-gray-700 font-medium hover:bg-gray-50'
                        }`}
                      >
                        <span className="min-w-0 break-words">{t(section.title)}</span>
                        <svg
                          className={`w-5 h-5 text-purple-700 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      {isOpen && (
                        <div className="p-3 sm:p-4 space-y-4 border-t border-purple-100 animate-fadeIn bg-white min-w-0">
                          {section.content}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-200 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-purple-900 break-words">
                {t('Փաստաթղթեր')}
              </h3>

              <div className="flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-purple-50/50 border border-purple-100 rounded-xl shadow-sm min-w-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 bg-purple-100 text-purple-700 rounded-lg shrink-0">
                    <DocumentIcon />
                  </div>
                  <span className="text-gray-800 font-medium text-xs sm:text-sm md:text-base break-words min-w-0">
                    {t('Տեղեկատվական ամփոփագիր (Վարկային պրոդուկտներ) 01.10.2026')}
                  </span>
                </div>
                <div className="p-2 text-purple-700 hover:text-purple-900 transition-colors cursor-pointer shrink-0">
                  <DownloadIcon />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}