import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, FileText } from 'lucide-react';
import Header from './header';
import Footer from './footer';

export default function CardholdersLinksPage() {
  const { t } = useTranslation();

  const documentsList = [
    'Ինչ անել, եթե բողոք ունեք (01.09.2026թ.)',
    'Համալիր բանկային ծառայությունների մատուցման պայմաններ 16.05.2025թ.',
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden min-h-screen bg-white text-gray-800 font-sans flex flex-col justify-between">
      <Header />

      <main className="flex-grow min-w-0">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-8 min-w-0">
          {/* Breadcrumbs */}
          <nav className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Link
              to="/"
              className="hover:text-[#6200ee] flex items-center no-underline text-gray-600"
            >
              <span>🏠</span>
            </Link>
            <ChevronRight size={14} className="text-gray-400 shrink-0" />
            <span className="text-gray-700 font-medium break-words">
              {t('Հղումներ Բանկի քարտապանների համար')}
            </span>
          </nav>

          {/* Գլխավոր վերնագիր */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight break-words">
            {t('Հղումներ Բանկի քարտապանների համար')}
          </h1>

          {/* Փաստաթղթերի բաժին */}
          <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('Փաստաթղթեր')}
            </h2>

            <div className="space-y-2.5 sm:space-y-3 min-w-0">
              {documentsList.map((docTitle, index) => (
                <a
                  key={index}
                  href="#download"
                  className="flex items-center justify-between gap-3 p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-200 transition group shadow-sm min-w-0"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="p-2 bg-purple-50 text-[#6200ee] rounded-lg group-hover:bg-[#6200ee] group-hover:text-white transition shrink-0">
                      <FileText size={18} className="sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-xs sm:text-sm md:text-base font-medium text-gray-800 break-words leading-snug">
                      {t(docTitle)}
                    </span>
                  </div>
                  <div className="text-gray-400 group-hover:text-[#6200ee] transition shrink-0 text-sm sm:text-base">
                    ⬇
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}