import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';

export default function NewsDetailFincomm() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-full overflow-x-clip min-h-screen bg-white flex flex-col justify-between font-sans text-gray-900">
      {/* Header */}
      <div className="w-full max-w-full overflow-x-clip">
        <Header />
      </div>

      {/* Հիմնական բովանդակություն */}
      <main className="flex-grow max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-12 w-full min-w-0">
        {/* 1. Վերադարձի կոճակ և Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-gray-100 pb-4 sm:pb-6 min-w-0">
          {/* «Վերադառնալ» կոճակ */}
          <Link
            to="/news/all"
            className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
          >
            <Link
              to="/news/other"
              aria-label={t('Այլ')}
              className="hover:text-purple-700 transition-colors flex items-center shrink-0"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/all" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Նորություններ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <Link to="/news/other" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Այլ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[160px] sm:max-w-xs min-w-0">
              {t('Իվետա Մուկուչյանի մենահամերգը')}
            </span>
          </nav>
        </div>

        {/* 2. Վերնագրի և մեծ նկարի բլոկ */}
        <div className="relative min-w-0">
          {/* Ձախ կողմի սոցիալական կոճակներ (Desktop-ի համար) */}
          <div className="hidden lg:flex flex-col space-y-2 absolute -left-14 top-0">
            <a
              href="#facebook"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">f</span>
            </a>
            <a
              href="#linkedin"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">in</span>
            </a>
            <a
              href="#instagram"
              className="w-9 h-9 bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-700 rounded-lg flex items-center justify-center transition-colors"
            >
              <span className="font-bold text-xs">ig</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center min-w-0">
            {/* Վերնագիր և կարճ նկարագրություն */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/other"
                className="flex items-center space-x-2.5 sm:space-x-3 group cursor-pointer w-fit"
              >
                <span className="w-4 sm:w-5 h-3.5 sm:h-4 bg-gray-500 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide group-hover:text-purple-700 transition-colors">
                  {t('Այլ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('Իվետա Մուկուչյանի մենահամերգը')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t('Սպասված մենահամերգ Ազատության հրապարակում')}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">17.09.2018</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/1611987211088/780x585.png"
                  alt={t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Հոդվածի հիմնական տեքստ */}
        <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <div className="text-center space-y-1.5 sm:space-y-2 pb-2">
            <h2 className="text-lg sm:text-2xl font-bold text-purple-700 break-words">
              {t('Իվետա Մուկուչյանի մենահամերգը՝ Evocabank-ի կազմակերպմամբ')}
            </h2>
            <p className="font-bold text-purple-700 text-sm sm:text-lg break-words">
              {t('Տպավորիչ համերգ և հանդիպում երկրպագուների հետ Ազատության հրապարակում')}
            </p>
          </div>

          <p className="break-words">
            {t('Սեպտեմբերի 14-ին Ազատության հրապարակում՝ Օպերայի և բալետի ազգային ակադեմիական թատրոնի բակում, տեղի ունեցավ')}{' '}
            <strong className="text-purple-700">Evocabank</strong>
            {t('-ի կողմից կազմակերպված')}{' '}
            <strong className="text-purple-700">{t('Իվետա Մուկուչյանի')}</strong>{' '}
            {t('մենահամերգը: Երգչուհին')}{' '}
            <strong className="text-purple-700">Evocabank</strong>
            {t('-ի գովազդային դեմքն է:')}
          </p>

          <div className="my-6 rounded-xl sm:rounded-2xl overflow-hidden shadow-md border border-purple-100 bg-gray-50 min-w-0">
            <div className="relative aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/_v2KdjNaA0s"
                title={t("Iveta Mukuchyan's concert by Evocabank (Kamoblog version)")}
                className="w-full h-full absolute inset-0 border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-3.5 sm:p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm min-w-0">
              <span className="font-medium text-purple-700 break-words min-w-0">
                {t("Iveta Mukuchyan's concert by Evocabank (Kamoblog version)")}
              </span>
              <a
                href="https://www.youtube.com/watch?v=_v2KdjNaA0s"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1 text-purple-700 hover:text-purple-900 font-medium shrink-0"
              >
                <span>{t('Դիտել այստեղ')}</span>
                <span>▶</span>
              </a>
            </div>
          </div>

          <p className="break-words">
            {t('Համերգը սկսվեց «Դեպի նոր իրականություն» երգի կատարմամբ, որի վերնագիրը')}{' '}
            <strong className="text-purple-700">Evocabank</strong>
            {t(
              '-ի կարգախոսն է: Համերգի ընթացքում Իվետան կատարեց իր լավագույն հիթերը, հայտնի երգերի cover-ներ, ինչպես նաև հայկական ժողովրդական երգեր, որոնք ուղեկցվեցին վառ պարերով և լուսային էֆեկտներով: Երգչուհին ներկայացրեց նաև "United" երգի պրեմիերան, որի հոլովակը շուտով ևս կներկայացվի:'
            )}
          </p>

          <p className="break-words">
            {t('Ինչպես իր խոսքի ընթացքում նշեց Իվետան, նա արդեն մի քանի տարի հանդիսանում է')}{' '}
            <strong className="text-purple-700">Evocabank</strong>
            {t('-ի հաճախորդ, և որպես մշտապես զբաղված և ճամփորդող անձ, իր բոլոր ֆինանսական գործարքները կատարում է')}{' '}
            <strong className="text-purple-700">EvocaTOUCH</strong>{' '}
            {t('հավելվածի միջոցով աշխարհի ցանկացած կետից և ցանկացած պահի: Բանկը շարունակաբար նոր ֆունկցիաներ է ավելացնում')}{' '}
            <strong className="text-purple-700">EvocaTOUCH</strong>{' '}
            {t('հավելվածին՝ դարձնելով այն ավելի հարմարավետ:')}
          </p>

          <p className="break-words">
            {t('Համերգը եզրափակվեց շքեղ հրավառությամբ, որն էլ ավելի բարձրացրեց հյուրերի տրամադրությունը:')}
          </p>

          <p className="break-words">
            {t(
              'Միջոցառման ավարտին տեղի ունեցավ Իվետա Մուկուչյանի կողմից խոստացված անակնկալը՝ հանդիպում երկրպագուների հետ: Մի քանի ժամ շարունակ երկրպագուները լուսանկարվում, զրուցում և ինքնագրեր էին վերցնում երգչուհուց:'
            )}
          </p>

          <p className="pt-4 border-t border-purple-50 break-words">
            {t('Միջոցառման լուսանկարներն կարող եք դիտել')}{' '}
            <a
              href="https://www.evoca.am"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 underline font-medium hover:text-purple-900"
            >
              {t('այստեղ')}
            </a>
            {t(':')}
          </p>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/news/allpage11/double-payments"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16183848935683/428x321.png"
                  alt={t('Armenia-UK Business Forum')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evoca-ն միանում է Զինծառայողների ապահովագրության…')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">22.11.2020</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/news/allpage11/fund-raising-concerts"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16929548288114/510x383.jpg"
                  alt={t('TRF 2026')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Բացօթյա բարեգործական համերգ-դրամահավաք')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">02.11.2020</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/news/allpage11/evocabank-customer-service-hours"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/16183878191416/510x383.png"
                  alt={t('AUA 35')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2.5 sm:space-y-3 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Փոփոխություններ Evocabank-ի հաճախորդների սպասարկման ժամերում')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">16.10.2020</span>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}