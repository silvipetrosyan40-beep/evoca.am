import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import { Home, ArrowLeft } from 'lucide-react';

export default function NewsArticlePage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="w-full max-w-full overflow-x-clip bg-gray-50 min-h-screen font-sans flex flex-col justify-between text-gray-900">
      <div className="w-full min-w-0">
        {/* ՀԵԴԵՐ */}
        <div className="w-full max-w-full overflow-x-clip">
          <Header />
        </div>

        {/* ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 mb-10 sm:mb-16 w-full min-w-0">
          {/* Breadcrumbs & Back Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3 sm:gap-4 min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 min-w-0"
            >
              <Link
                to="/"
                aria-label={t('Գլխավոր')}
                className="hover:text-purple-700 flex items-center shrink-0"
              >
                <Home className="w-4 h-4" />
              </Link>
              <span className="shrink-0">›</span>
              <Link to="/hy/news" className="hover:text-purple-700 shrink-0">
                {t('Լուրեր')}
              </Link>
              <span className="shrink-0">›</span>
              <Link to="/news/general" className="hover:text-purple-700 font-medium shrink-0">
                {t('Գլխավոր')}
              </Link>
              <span className="shrink-0">›</span>
              <span className="text-gray-800 font-medium break-words min-w-0">
                {t('Evocabank-ը և Norakaruyc.am-ը համագործակցության հուշագիր են ստորագրել')}
              </span>
            </nav>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center space-x-2 bg-white border border-gray-200 hover:border-purple-700 text-gray-700 px-3.5 py-2 sm:px-4 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer self-start shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-purple-700 shrink-0" />
              <span>{t('Վերադառնալ')}</span>
            </button>
          </div>

          {/* Հոդվածի գլխավոր հատված (Վերնագիր և նկար) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center bg-white p-4 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 mb-6 sm:mb-10 min-w-0">
            <div className="lg:col-span-6 space-y-4 sm:space-y-6 min-w-0">
              <Link
                to="/news/general"
                className="inline-block bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider hover:bg-purple-200 transition-colors"
              >
                {t('Գլխավոր')}
              </Link>
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight break-words">
                {t('Evocabank-ը և Norakaruyc.am-ը համագործակցության հուշագիր են ստորագրել')}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed break-words">
                {t(
                  'Նոր թվային լուծումը հնարավորություն կտա բնակարան ընտրել և հիփոթեքի հայտ ներկայացնել մեկ հարթակից:'
                )}
              </p>
              <div className="text-xs sm:text-sm font-semibold text-purple-700">
                22.06.2026
              </div>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <img
                src="https://www.evoca.am/images-cache/news/1/1782137837549/780x585.jpg"
                alt={t('Evocabank և Norakaruyc.am համագործակցություն')}
                className="w-full h-auto rounded-xl sm:rounded-2xl shadow-md object-cover block max-w-full"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80';
                }}
              />
            </div>
          </div>

          {/* Հոդվածի տեքստային բովանդակություն */}
          <article className="bg-white p-4 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl shadow-sm border border-purple-100 space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed min-w-0">
            <p className="break-words">
              <strong>Evocabank</strong>-ը և <strong>Norakaruyc.am</strong> հարթակը ստորագրել են համագործակցության հուշագիր՝ նպատակ ունենալով պարզեցնել և արագացնել բնակարանի գնման ու հիփոթեքային ֆինանսավորման գործընթացները:
            </p>

            <p className="break-words">
              {t(
                'Համագործակցության արդյունքում Norakaruyc.am-ի օգտատերերը կկարողանան ոչ միայն ծանոթանալ նորակառույց շենքերի բնակարանների մասին ամբողջական տեղեկատվությանը, այլ նաև անմիջապես հարթակից կապ հաստատել կառուցապատողի և Բանկի հետ, ստանալ խորհրդատվություն և ներկայացնել հիփոթեքային վարկի հայտ:'
              )}
            </p>

            <p className="break-words">
              {t(
                'Հարթակում ներկայացված են բնակարանների հատակագծերը, ֆինանսավորման հնարավոր տարբերակները, ամսական վճարների չափը և մարման գրաֆիկները: Օգտատերերը, լրացնելով անհրաժեշտ տվյալները, կարող են իրենց հայտն ավտոմատ կերպով փոխանցել ինչպես կառուցապատողին, այնպես էլ Evocabank-ին:'
              )}
            </p>

            <blockquote className="border-l-4 border-purple-700 pl-4 my-5 sm:my-6 italic text-gray-800 bg-purple-50 p-3.5 sm:p-4 rounded-r-xl break-words">
              {t(
                '«Այս նորարարական լուծումը հնարավորություն է տալիս մեկտեղել անշարժ գույքի ընտրության ու ֆինանսավորման բոլոր փուլերը մեկ միասնական թվային հարթակում: Դրա շնորհիվ մենք կարողանում ենք առավելագույնս կրճատել թե՛ հաճախորդի ծախսած ժամանակը, թե՛ թղթաբանությունը»,- նշել է Evocabank-ի Սպառողական վարչության ղեկավար Ստեփան Ավետիսյանը:'
              )}
            </blockquote>

            <p className="break-words">
              {t(
                '«Այսուհետ Norakaruyc.am հարթակի օրական ավելի քան 2,500 օգտատերեր կկարողանան մեկ հարթակում ընտրել իրենց նախընտրած բնակարանը, անցնել նույնականացման գործընթացը և անմիջապես առցանց դիմել հիփոթեքային վարկի համար»,- նշել է Norakaruyc.am հարթակի հիմնադիր Սերգեյ Խաչատրյանը:'
              )}
            </p>

            <div className="pt-5 sm:pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
              <span className="text-xs sm:text-sm font-semibold text-gray-500 break-words">
                {t('Նոր թվային լուծում անշարժ գույքի շուկայում')}
              </span>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/news')}
                className="px-5 py-2.5 sm:px-6 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded-xl transition-colors cursor-pointer border-none text-xs sm:text-sm self-start sm:self-auto shrink-0"
              >
                {t('Բոլոր նորությունները')}
              </button>
            </div>
          </article>
        </main>
      </div>

      <div className="w-full max-w-full overflow-x-clip">
        <Footer />
      </div>
    </div>
  );
}