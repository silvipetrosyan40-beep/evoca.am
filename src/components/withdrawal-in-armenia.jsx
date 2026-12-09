import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Home, ArrowLeft } from 'lucide-react';

export default function EvocaDigitalCardsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between text-gray-900">
      <div className="w-full max-w-full overflow-x-clip">
        {/* Հեդեր */}
        <Header />

        {/* Հիմնական բովանդակություն */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10 space-y-8 sm:space-y-12 min-w-0">
          {/* Վերադարձ և Հացի փշրանքներ (Breadcrumbs) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full shadow-sm border border-gray-200 transition-colors w-fit shrink-0 cursor-pointer font-medium text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t('Վերադառնալ')}</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
            >
              <button
                type="button"
                onClick={() => handleNavigation('/')}
                aria-label={t('Գլխավոր')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0 p-0"
              >
                <Home className="w-4 h-4" />
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Նորություններ')}
              </button>
              <span className="shrink-0">›</span>
              <button
                type="button"
                onClick={() => handleNavigation('/news/products')}
                className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0 p-0"
              >
                {t('Պրոդուկտներ')}
              </button>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium break-words min-w-0">
                {t('Նորույթ Հայաստանում՝ Անքարտ կանխիկացում բանկոմատից')}
              </span>
            </nav>
          </div>

          {/* Վերնագրային բլոկ (Hero Section) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden min-w-0">
            <div className="space-y-4 sm:space-y-6 min-w-0">
              <Link to="/news/products" className="flex items-center space-x-2 group w-fit no-underline">
                <span className="w-3 h-3 bg-pink-500 rounded-sm inline-block shrink-0"></span>
                <span className="text-purple-700 font-bold text-xs sm:text-base group-hover:underline break-words">
                  {t('Պրոդուկտներ')}
                </span>
              </Link>

              <h1 className="text-2xl sm:text-5xl font-extrabold text-gray-900 leading-tight break-words">
                {t('Նորույթ Հայաստանում՝ Անքարտ կանխիկացում բանկոմատից')}
              </h1>

              <p className="text-gray-600 text-sm sm:text-lg leading-relaxed break-words">
                {t(
                  'Evocabank-ի հաճախորդներն այսուհետ կարող են Բանկի բանկոմատներից գումար կանխիկացնել ԱՌԱՆՑ քարտի առկայության։'
                )}
              </p>

              <div className="text-gray-400 text-xs sm:text-sm font-medium pt-1 sm:pt-2">
                25.05.2020
              </div>
            </div>

            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-neutral-900 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/16183890403386/780x585.png"
                alt={t('Նորույթ Հայաստանում՝ Անքարտ կանխիկացում բանկոմատից')}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed min-w-0">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md border border-purple-100 bg-neutral-950">
              <iframe
                className="w-full h-full block"
                src="https://www.youtube.com/embed/DXd9LJzeCgY"
                title={t('Անքարտ կանխիկացում բանկոմատից')}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <p className="font-semibold text-gray-950 break-words">
              {t('Բանկի թվային բիզնեսի վարչության պետ Արթուր Կարճիկյանը նշում է. «Այսուհետ ')}
              <strong className="text-purple-800">Evocabank</strong>
              {t('-ի հաճախորդները կարող են ')}{' '}
              <strong className="text-purple-800 font-bold">{t('24/7 ռեժիմով')}</strong>
              {t(', առանց քարտի առկայության ')}{' '}
              <strong className="text-purple-800">EvocaTOUCH</strong>{' '}
              {t(
                'հավելվածի միջոցով իրենց քարտային կամ այլ հաշիվներից գումար կանխիկացնել կամ ակնթարթորեն գումար փոխանցել իրենց մտերիմներին: Վերջիններս, ստանալով համապատասխան SMS հաղորդագրությունը, կարող են մոտենալ իրենց հարմար '
              )}
              <strong className="text-purple-800">Evoca</strong>{' '}
              {t('բանկոմատին, որի վրա առկա է ')}{' '}
              <strong className="text-purple-800">
                {t('Անքարտ կանխիկացում')}
              </strong>
              {t(' կոճակը, և վայրկյանական ստանալ ուղարկված գումարը»:')}
            </p>

            <p className="break-words">
              {t(
                'Սա օգտակար լուծում է կյանքի բազմաթիվ իրավիճակներում: Բոլորիս հայտնի են դեպքեր, երբ մոռացել ենք քարտը տանը, կամ ոչ աշխատանքային օրերին անհրաժեշտ է գումար կանխիկացնել հաշվարկային հաշվից, սակայն մասնաճյուղերը փակ են, կամ օրինակ անհրաժեշտ է արագ գումար փոխանցել ընկերներից մեկին:'
              )}
            </p>

            <div className="space-y-3 sm:space-y-4 pt-4 border-t border-purple-50 min-w-0">
              <p className="font-semibold text-purple-900 break-words">
                {t('Անքարտ կանխիկացում կամ փոխանցում կատարելու համար ընդամենը անհրաժեշտ է՝')}
              </p>

              <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
                <li>
                  {t('Ձեր ')}{' '}
                  <strong className="text-purple-800">EvocaTOUCH</strong>{' '}
                  {t('հավելվածում սեղմել ')}{' '}
                  <strong className="text-purple-800 font-medium">{t('Կանխիկացում')}</strong>
                </li>
                <li>
                  {t('Նշել անհրաժեշտ ')}{' '}
                  <strong className="text-purple-800">
                    {t('Գումարն ու Ստացողի հեռախոսահամարը')}
                  </strong>
                  {t(' (եթե հենց Դուք եք կանխիկացնելու, ապա Ձեր հեռախոսահամարը)')}
                </li>
                <li>
                  {t('Ընտրել ')}{' '}
                  <strong className="text-purple-800">
                    {t('ելքագրվող քարտը կամ հաշիվը')}
                  </strong>
                  {t(', սեղմել ')}{' '}
                  <strong className="text-purple-800 font-medium">{t('Հաստատել')}</strong>{' '}
                  {t('և վերջ:')}
                </li>
              </ul>
            </div>

            <p className="break-words">
              {t(
                'Համակարգը կգեներացնի ութնիշ կոդ, որը կարող եք օգտագործել ինքներդ կամ ուղարկել SMS հաղորդագրությամբ այն անձին, ում ցանկանում եք փոխանցել գումարը: Գումար ստացողը, մոտենալով Evocabank-ի մոտակա բանկոմատին, կկարողանա կանխիկացնել գումարը: '
              )}
              <strong className="text-purple-800">{t('Կանխիկացման համար անհրաժեշտ է՝')}</strong>
            </p>

            <ul className="list-disc pl-5 sm:pl-6 space-y-2 break-words">
              <li>
                {t('Բանկոմատի էկրանի հենց առաջին էջի ներքևի աջ անկյունից սեղմել ')}{' '}
                <strong className="text-purple-800 font-medium">
                  {t('Անքարտ կանխիկացում')}
                </strong>
              </li>
              <li>
                {t('Լրացնել ')}{' '}
                <strong className="text-purple-800">{t('Կանխիկացվող գումարը')}</strong>
                {t(', ')}{' '}
                <strong className="text-purple-800">
                  {t('Ստացողի հեռախոսահամարը')}
                </strong>
                {t(', ')}{' '}
                <strong className="text-purple-800">
                  {t('Հաստատման ութնիշ կոդը')}
                </strong>{' '}
                {t('և սեղմել ')}{' '}
                <strong className="text-purple-800 font-medium">{t('Կանխիկացնել')}</strong>
              </li>
            </ul>

            <p className="break-words">
              {t('Գումարը կարելի է կանխիկացնել կոդը գեներացնելուց հետո ')}{' '}
              <strong className="text-purple-800 font-bold">{t('30 րոպեի')}</strong>{' '}
              {t(
                'ընթացքում: Եթե անհրաժեշտ է հավելյալ ժամանակ, կարող եք կոդի գործողության ժամկետը երկարացնել ևս 30 րոպեով:'
              )}
            </p>

            <p className="break-words">
              {t('Կանխիկացման կամ փոխանցման համար կգանձվի ')}{' '}
              <strong className="text-purple-800 font-bold">
                {t('1% միջնորդավճար')}
              </strong>
            </p>

            <p className="break-words">
              {t('Ծառայությունը հասանելի է ')}{' '}
              <strong className="text-purple-800">
                {t('ֆիզիկական և իրավաբանական անձ')}
              </strong>{' '}
              {t('հաճախորդների համար:')}
            </p>

            <p className="pt-2 border-t border-purple-50 font-medium text-purple-900 break-words">
              {t(
                'Գումար փոխանցողը պետք է լինի Evocabank-ի հաճախորդ, իսկ ստացողը կարող է լինել ցանկացած անձ: Կանխիկացում կարելի է կատարել միայն Evocabank-ի բանկոմատներից: Բանկոմատների ցանկը շարունակաբար ավելանում է:'
              )}
            </p>

            <div className="pt-4 border-t border-purple-100 text-center">
              <a
                href="https://youtu.be/DXd9LJzeCgY"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-purple-700 hover:text-purple-900 font-semibold underline break-words"
              >
                <span>{t('Դիտել տեսանյութը YouTube-ում')}</span>
              </a>
            </div>
          </article>

          {/* 4. Այլ նորություններ (Other News Grid) */}
          <div className="pt-8 sm:pt-16 border-t border-gray-100 space-y-6 sm:space-y-8 min-w-0">
            <h2 className="text-xl sm:text-3xl font-black text-gray-950 tracking-tight break-words">
              {t('Այլ նորություններ')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-0">
              {/* Քարտ 1 */}
              <Link
                to="/products/evocabank-introduced-the-arca-unionpay-co-badged-card"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901528701371/428x321.png"
                    alt={t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evocabank-ը ներկայացրեց Arca-UnionPay համատեղ քարտը')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">23.09.2026</span>
                </div>
              </Link>

              {/* Քարտ 2 */}
              <Link
                to="/products/evocabank-participates-in-autoshow-2026"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17902383376936/428x321.png"
                    alt={t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Evoca-ն մասնակցում է Armenian Auto Show 2026-ին')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">22.09.2026</span>
                </div>
              </Link>

              {/* Քարտ 3 */}
              <Link
                to="/products/pay-with-evoca-cards-at-rien-a-porter-get-cashback"
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col group cursor-pointer min-w-0"
              >
                <div className="aspect-[439/320] w-full bg-gray-100 overflow-hidden">
                  <img
                    src="https://www.evoca.am/images-cache/news/1/17901523859882/428x321.png"
                    alt={t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-2 sm:space-y-3 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-lg group-hover:text-purple-700 transition-colors line-clamp-2 break-words">
                    {t('Թրենդային հագուստ Rien-a-Porter-ից, 15% cashback Evoca-ից')}
                  </h3>
                  <span className="text-xs text-gray-400 mt-auto pt-2">21.09.2026</span>
                </div>
              </Link>
            </div>
          </div>
        </main>
      </div>

      {/* Ֆութեր */}
      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}