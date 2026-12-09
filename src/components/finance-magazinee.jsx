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
            className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all w-fit cursor-pointer text-xs sm:text-sm shadow-xs shrink-0"
          >
            <span className="text-base leading-none">←</span>
            <span>{t('Վերադառնալ')}</span>
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 font-medium min-w-0"
          >
            <Link
              to="/"
              aria-label={t('Գլխավոր')}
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
            <Link to="/news/lifestyle" className="hover:text-purple-700 transition-colors shrink-0">
              {t('Մրցանակներ')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[175px] sm:max-w-xs min-w-0">
              {t('2 նոր մրցանակ Evocabank-ին Global Business & Finance-ի կողմից')}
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
                to="/news/awards"
                className="flex items-center gap-2.5 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-yellow-400 inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                  {t('Մրցանակներ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('2 նոր մրցանակ Evocabank-ին Global Business & Finance-ի կողմից')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Global Business & Finance հեղինակավոր ամսագրի կողմից Evoca-ն արժանացել է 2 նոր մրցանակի՝ Most Innovative Digital Bank և Best Mobile Banking։'
                )}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">30.01.2025</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17382449387143/780x585.png"
                  alt={t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <div className="text-center space-y-2 pb-2 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-purple-700 break-words">
              {t('2 նոր մրցանակ')}
            </h2>
            <p className="font-semibold text-gray-900 break-words">
              {t('Most Innovative Digital Bank in Armenia 2025')}
            </p>
            <p className="font-semibold text-gray-900 break-words">
              {t('Best Mobile Banking in Armenia 2025')}
            </p>
            <p className="font-bold text-purple-700 pt-1 break-words">
              {t('Global Business & Finance Magazine')}
            </p>
          </div>

          <p className="break-words">
            {t('Այս մրցանակները ևս մեկ անգամ ընդգծում են ')}
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t('-ի թվային մոտեցումը բանկային ոլորտում՝ առաջարկելով նորարարական, հարմարավետ և անվտանգ լուծումներ:')}
          </p>

          <div className="space-y-3 pt-2 min-w-0">
            <h3 className="font-bold text-gray-900 text-base sm:text-xl break-words">
              {t('Ինչու՞ "Most Innovative Digital Bank in Armenia"')}
            </h3>
            <p className="break-words">
              <strong className="text-purple-700">{t('Evocabank')}</strong>
              {t(
                '-ը մշտապես ներդրում է կատարում թվային տեխնոլոգիաների զարգացման մեջ՝ ապահովելով հաճախորդների համար լավագույն թվային բանկային փորձը: 2024 թվականի ընթացքում Evocabank-ը ներկայացավ նոր նախագծերով ու համագործակցություններով, որոնց արդյունքում իր հաճախորդներին առաջարկեց գերժամանակակից գործիքներ ու ինովացիոն պրոդուկտներ՝'
              )}
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
              <li className="break-words">{t('MasterCard Digital քարտը')}</li>
              <li className="break-words">
                {t('Հայաստանում առաջին միջազգային թվային նվեր քարտը՝ Mastercard Digital Gift Card-ը')}
              </li>
              <li className="break-words">
                {t('UnionPay Gold և UnionPay Business քարտեր – Հայաստանում նոր հնարավորություն միջազգային վճարումների համար')}
              </li>
              <li className="break-words">{t('Թվային հարթակներ ավտովարկավորման համար')}</li>
              <li className="break-words">
                {t('ArCa Pay-ի հետ համագործակցություն՝ հեշտ ու արագ վճարումների համար և այլն')}
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2 min-w-0">
            <h3 className="font-bold text-gray-900 text-base sm:text-xl break-words">
              {t('Ինչու՞ "Best Mobile Banking in Armenia"')}
            </h3>
            <p className="break-words">
              {t('Շատերին թվում է՝ դժվար ու անիրական է ֆինանսական ոլորտում լինել կրեատիվ, սակայն ')}
              <strong className="text-purple-700">{t('Evocabank')}</strong>
              {t('-ին տարիներ շարունակ հաջողվում է գտնել out of box լուծումներ: Այդ գաղափարների շարքից է ')}
              <strong className="text-purple-700">{t('EvocaTOUCH')}</strong>
              {t(' հավելվածը, որը թույլ է տալիս անմիջապես smartphone-ից օգտվել մի շարք բանկային ծառայություններից՝')}
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 marker:text-purple-700">
              <li className="break-words">{t('Փոխանցել գումար հաշիվներին ու քարտերին')}</li>
              <li className="break-words">{t('Վճարել կոմունալ ու այլ ծառայությունների համար')}</li>
              <li className="break-words">{t('Ստանալ արագ վարկեր և կառավարել ավանդները')}</li>
              <li className="break-words">
                {t('Օգտվել բանկային նորարարական գործիքներից, ինչպիսին է ')}
                <strong className="text-gray-900">{t('EvocaSHARE')}</strong>
                {t('-ը և այլն')}
              </li>
            </ul>
          </div>

          <p className="pt-3 sm:pt-2 border-t border-purple-50 break-words">
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t('-ը շարունակում է անցնել թվային բանկինգի սահմանները՝ ստեղծելով նոր, ինովացիոն իրականություն:')}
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
              to="/prizes/the-most-innovative-digital-bank-2026-by-global-business-and-finance-magazine"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17909253326841/428x321.png"
                  alt={t('Armenia-UK Business Forum')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank. Ամենանորարար թվային բանկը Հայաստանում 2026')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">02.10.2026</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/prizes/best-bank-in-armenia-2026-by-international-investor-magazine"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17847187625556/428x321.png"
                  alt={t('TRF 2026')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank՝ Լավագույն Բանկը Հայաստանում 2026')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">30.06.2026</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/prizes/new-award-best-sme-bank-by-digital-banker-2026"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17784860353078/428x321.png"
                  alt={t('AUA 35')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evocabank. Lավագույն ՓՄՁ բանկը Հայաստանում՝ երկրորդ տարին անընդմեջ')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">08.05.2026</span>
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