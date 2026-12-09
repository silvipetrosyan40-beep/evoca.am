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
            <Link to="/news/csr" className="hover:text-purple-700 transition-colors shrink-0">
              {t('CSR')}
            </Link>
            <span className="text-gray-300 shrink-0">›</span>
            <span className="text-gray-900 font-semibold truncate max-w-[175px] sm:max-w-xs min-w-0">
              {t('120 մլն դրամ նվիրաբերություն Fab Lab Armenia-ին')}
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
                to="/news/csr"
                className="flex items-center gap-2.5 group cursor-pointer w-fit"
              >
                <span className="w-4 h-3.5 sm:w-5 sm:h-4 bg-[#76ff03] inline-block rounded-xs transition-transform group-hover:scale-110 shrink-0"></span>
                <span className="text-purple-900 font-bold text-xs sm:text-base tracking-wide uppercase group-hover:text-purple-700 transition-colors break-words">
                  {t('CSR')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight leading-tight break-words">
                {t('120 մլն դրամ նվիրաբերություն Fab Lab Armenia-ին')}
              </h1>

              <p className="text-gray-700 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Նորարարություն, ժամանակակից տեխնոլոգիաներ, թվային նոր լուծումներ. «խելացի ապագա» ունենալու համար Evocabank-ի ներդրումները շարունակվում են։'
                )}
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-medium">22.11.2023</p>
            </div>

            {/* Մեծ նկար */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-gray-900 aspect-[4/3]">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17006549253885/780x585.jpg"
                  alt={t('Evocabank-ը FinComm Armenia 2026-ի գլխավոր գործընկեր')}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        <article className="bg-white p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
          <div className="text-center space-y-1.5 sm:space-y-2 pb-1 sm:pb-2 min-w-0">
            <h2 className="text-lg sm:text-2xl font-bold text-purple-700 break-words">
              {t('Ավելի քան 120 մլն ՀՀ դրամ՝ Fab Lab Հայաստանին')}
            </h2>
            <p className="font-bold text-purple-700 text-sm sm:text-lg break-words">
              {t('«Հաջորդը՝ հիմա» խորագրով համաժողով Դիլիջանում')}
            </p>
          </div>

          <p className="break-words">
            {t('Նոյեմբերի 17-ին Կենտրոնական բանկի Դիլիջանի ուսումնահետազոտական կենտրոնում տեղի ունեցավ «Հաջորդը՝ հիմա» խորագրով համաժողով, որի ընթացքում ')}
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t('-ն ու ')}
            <strong className="text-gray-900">{t('Fab Lab Հայաստանը')}</strong>
            {t(' կնքեցին համագործակցության պայմանագիր: Բանկը նվիրաբերեց ավելի քան ')}
            <strong className="text-gray-900">{t('120 մլն ՀՀ դրամ')}</strong>
            {t(' Fab Lab Հայաստանին՝ Հայաստանում նոր fab lab-եր բացելու նպատակով:')}
          </p>

          <p className="break-words">
            {t(
              'Կոնֆերանսին իրենց խոսքն ասացին ՀՀ ԿԳՄՍ նախարար Ժաննա Անդրեասյանը, ՀՀ ԿԲ փոխնախագահ Արմեն Նուրբեկյանը, Learning Learning Architects GS և Fab Lab Հայաստանի խորհրդի անդամ Ժաքլին Կարասաւանյանը, ինչպես նաև Labster և UbiSim համագործակցությունների Եվրոպայի, Միջին Արևելքի և Աֆրիկայի տնօրեն Մայթթ Յթեխասը:'
            )}
          </p>

          {/* First image block */}
          <div className="my-4 sm:my-6 flex justify-center w-full min-w-0">
            <img
              src="https://www.evoca.am/file_manager/DAV_8826.jpg"
              alt={t('«Հաջորդը՝ հիմա» համաժողով Դիլիջանում')}
              className="rounded-2xl w-full max-w-2xl max-h-64 sm:max-h-80 object-cover shadow-sm border border-purple-50 block"
            />
          </div>

          <p className="break-words">
            {t(
              'Evocabank-ի Վարչության նախագահի տեղակալ Տաթևիկ Խաչատրյանը, ով Fab Lab Հայաստանի խորհրդի անդամ է, կոնֆերանսի պանելային քննարկման ժամանակ նշեց. '
            )}
            <em className="italic">
              {t(
                '«Բանկն ու Fab Lab-ն ունեն կրթության ապագայի նույն տեսլականը: Աջակցելով այս ծրագրին՝ մենք կկարողանանք ներդնել կրթության նոր ֆորմատ Հայաստանում, որի շրջանակներում կկարողանանք սովորեցնել երիտասարդներին՝ ինչպես փորձարկել ու իրականացնել իրենց ստեղծագործ գաղափարները»'
              )}
            </em>
          </p>

          {/* Second image block */}
          <div className="my-4 sm:my-6 flex justify-center w-full min-w-0">
            <img
              src="https://www.evoca.am/file_manager/DAV_8867.jpg"
              alt={t('Տաթևիկ Խաչատրյանը պանելային քննարկմանը')}
              className="rounded-2xl w-full max-w-2xl max-h-64 sm:max-h-80 object-cover shadow-sm border border-purple-50 block"
            />
          </div>

          <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-50 min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-purple-700 break-words">
              {t('Ի՞նչ է Fab lab-ը')}
            </h3>
            <p className="break-words">
              <strong className="text-gray-900">{t('Fab Lab-ը (fabrication laboratory)')}</strong>
              {t(
                ' «խելացի» լաբորատորիա, ԱՄՆ-ի Մասաչուսեթսի տեխնոլոգիական ինստիտուտի՝ MIT-ի ստեղծած արհեստանոց-լաբորատորիա է՝ հագեցած հատուկ սարքավորումներով ու նյութերով, որոնք հնարավորություն են տալիս ստեղծել «գրեթե ամեն ինչ»՝ «համարյա ոչնչից»: Fab lab-եր գործում են աշխարհի ավելի քան 34 երկրում՝ ԱՄՆ-ից մինչև Հարավային Աֆրիկա, Հնդկաստանից մինչև Նորվեգիա:'
              )}
            </p>
            <p className="break-words">
              {t(
                'Fab Lab-երը հիմնականում գործում են որևէ կրթական հաստատությանը կից և հնարավորություն են տալիս ուսուցիչներին, արվեստագետներին, գիտնականներին, ուսանողներին, մասնագետներին, մտածողներին և հետաքրքրասերներին կատարել տարբեր հետազոտություններ, փորձարկել և կյանքի կոչել իրենց գաղափարները: Fab Lab-ում կատարվող աշխատանքները կապված են ոչ միայն տեխնոլոգիական նորարարությունների, այլև նոր բիզնես մոտեցումների, ռոբոտաշինության, դիզայնի, ճարտարապետության, գյուղատնտեսության և առողջապահության հետ:'
              )}
            </p>
            <p className="break-words">
              {t(
                'Միանալով Fab lab-ի ցանցին՝ Հայաստանը դարձել է աշխարհի լավագույն տեխնոլոգիական բուհի՝ MIT-ի միջազգային կրթական հսկա ցանցի անդամ և հնարավորություն է ստացել օգտվել այն հմտություններից, գիտելիքից ու փորձից, որոնք ստեղծվել են ցանցի լաբորատորիաներում: Սա նաև հնարավորություն է՝ ցուցադրելու Հայաստանի տաղանդը աշխարհին:'
              )}
            </p>
          </div>

          {/* Third image block */}
          <div className="my-4 sm:my-6 flex justify-center w-full min-w-0">
            <img
              src="https://www.evoca.am/file_manager/DAV_9035.jpg"
              alt={t('Fab Lab Հայաստանի թիմը և հյուրերը')}
              className="rounded-2xl w-full max-w-2xl max-h-64 sm:max-h-80 object-cover shadow-sm border border-purple-50 block"
            />
          </div>

          <p className="break-words">
            {t('Լինելով նորարար թվային Բանկ՝ ')}
            <strong className="text-purple-700">{t('Evocabank')}</strong>
            {t(
              '-ը տարիներ շարունակ աջակցություն է ցուցաբերել տարբեր նախաձեռնություններին՝ նորագույն տեխնոլոգիաների զարգացման, կրթության, գիտության, մշակույթի ոլորտներում: Սա մեր կորպորատիվ սոցիալական պատասխանատվության կարևոր մասն է:'
            )}
          </p>

          {/* Fourth image block */}
          <div className="my-4 sm:my-6 flex justify-center w-full min-w-0">
            <img
              src="https://www.evoca.am/file_manager/DAV_8682.jpg"
              alt={t('Evocabank և Fab Lab Հայաստան')}
              className="rounded-2xl w-full max-w-2xl max-h-64 sm:max-h-80 object-cover shadow-sm border border-purple-50 block"
            />
          </div>
        </article>

        {/* 4. Այլ նորություններ (Other News Grid) */}
        <div className="pt-10 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
          <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
            {t('Այլ նորություններ')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 min-w-0">
            {/* Քարտ 1 */}
            <Link
              to="/news/allpage4/for-future-foundation"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17340920050867/780x585.png"
                  alt={t('Armenia-UK Business Forum')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('5 մլն դրամ «Երաժշտություն հանուն ապագայի» հիմնադրամին')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">13.12.2024</span>
              </div>
            </Link>

            {/* Քարտ 2 */}
            <Link
              to="/news/allpage5/etchmiadzin-book"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17237286203482/780x585.png"
                  alt={t('TRF 2026')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evoca-ն՝ Սուրբ Էջմիածնի Մայր Տաճարի մասին ժողովածուի հովանավոր')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">15.08.2024</span>
              </div>
            </Link>

            {/* Քարտ 3 */}
            <Link
              to="/news/allpage4/notre-dame-cathedral"
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
            >
              <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                <img
                  src="https://www.evoca.am/images-cache/news/1/17337499936685/780x585.jpg"
                  alt={t('AUA 35')}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                  {t('Evoca-ն աջակցել էր Փարիզի Աստվածամոր տաճարի վերականգնմանը')}
                </h3>
                <span className="text-xs text-gray-400 mt-auto pt-2">09.12.2024</span>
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