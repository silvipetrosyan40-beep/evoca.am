import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './header';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home } from 'lucide-react';

export default function AlienatedPropertyPage() {
  const { t } = useTranslation();

  // Օտարվող գույքի ցանկը՝ ըստ նկարի տվյալների
  const propertyList = [
    {
      address: t('Կոտայքի մարզ, գ. Սոլակ 1-ին փող., 4-րդ նրբ., թիվ 2 հողամաս'),
      description: t('հողատարածք'),
      area: t('1340 քմ'),
      image: 'https://www.evoca.am/file_manager/Alienated-Property/solak.png',
    },
    {
      address: t('ք. Երևան, Արաբկիր, Բաղրամյան պողոտա 53շ, 69'),
      description: t('ոչ բնակելի տարածք'),
      area: t('180 քմ'),
      image:
        'https://www.evoca.am/file_manager/Alienated-Property/baghramyan-53.jpg',
    },
    {
      address: t('Պռոշյան գյուղ, Մայիլյան 4-րդ նրբանցք, 21 տուն'),
      description: t('բնակելի տուն'),
      area: t('1400 քմ'),
      image: 'https://www.evoca.am/file_manager/Alienated-Property/proshyan.jpg',
    },
    {
      address: t('Կոտայքի մարզ, գ. Մարմարիկ'),
      description: t('հողամաս'),
      area: t('7600 քմ'),
      image: 'https://www.evoca.am/file_manager/Alienated-Property/marmarik.jpg',
    },
    {
      address: t('Կոտայքի մարզ, Արտավազ համ., Կարմիր հովիտ'),
      description: t('հողամաս, (նպատակային նշ.` արոտավայր)'),
      area: t('10000 քմ'),
      image:
        'https://www.evoca.am/file_manager/Alienated-Property/karmir-hovit_0.jpg',
    },
    {
      address: t('ք. Գյումրի, Ղուկասյան փողոց 8 շարք, թիվ 33 բն.'),
      description: t('տուն'),
      area: t('115 քմ'),
      image: 'https://www.evoca.am/file_manager/Alienated-Property/Gyumri.jpg',
    },
  ];

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-gray-50 min-h-screen font-sans flex flex-col justify-between">
      <div className="w-full min-w-0">
        {/* Ներմուծված Հեդեր */}
        <Header />

        {/* ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-12 sm:mb-16 min-w-0">
         
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-5 sm:mb-8">
            <Link
              to="/"
              className="hover:text-purple-700 flex items-center no-underline text-gray-500"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
            <span>›</span>
            <span className="text-purple-800 font-semibold bg-purple-100 px-2 py-0.5 rounded-md">
              {t('Օտարվող գույք')}
            </span>
          </div>

          <div className="w-full bg-white rounded-2xl sm:rounded-[30px] p-4 sm:p-8 md:p-12 shadow-sm border border-gray-100 space-y-6 sm:space-y-8 min-w-0">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-tight break-normal">
              {t('Օտարվող գույք')}
            </h1>

            {/* Մոբայլ քարտեր (հեռախոսով սիրուն և առանց ցխվելու) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden min-w-0">
              {propertyList.map((item, index) => (
                <div
                  key={index}
                  className="w-full min-w-0 bg-gray-50/70 rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div className="w-full h-44 bg-gray-100 overflow-hidden border-b border-gray-100">
                    <img
                      src={item.image}
                      alt={item.description}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-3 flex-grow flex flex-col justify-between min-w-0">
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">
                        {t('ՀԱՍՑԵ')}
                      </span>
                      <p className="text-gray-900 text-xs font-semibold leading-relaxed break-normal m-0">
                        {item.address}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-gray-200/70 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 block">
                          {t('ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ')}
                        </span>
                        <span className="text-gray-700 text-xs leading-snug break-normal">
                          {item.description}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 block">
                          {t('ՄԱԿԵՐԵՍ')}
                        </span>
                        <span className="inline-block bg-purple-100 text-purple-800 font-bold text-xs px-2.5 py-0.5 rounded-lg mt-0.5">
                          {item.area}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Աղյուսակ (Table)՝ պլանշետի և համակարգչի համար */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 text-sm">
                    <th className="py-4 px-4 font-semibold w-[35%]">
                      {t('ՀԱՍՑԵ')}
                    </th>
                    <th className="py-4 px-4 font-semibold w-[30%]">
                      {t('ՆԿԱՐԱԳՐՈՒԹՅՈՒՆ')}
                    </th>
                    <th className="py-4 px-4 font-semibold w-[15%]">
                      {t('ՄԱԿԵՐԵՍ')}
                    </th>
                    <th className="py-4 px-4 font-semibold w-[20%]">
                      {t('ՆԿԱՐ')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {propertyList.map((item, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-6 px-4 text-gray-800 text-sm font-medium leading-relaxed">
                        {item.address}
                      </td>
                      <td className="py-6 px-4 text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </td>
                      <td className="py-6 px-4 text-gray-700 text-sm font-semibold whitespace-nowrap">
                        {item.area}
                      </td>
                      <td className="py-6 px-4">
                        <div className="w-52 h-36 rounded-xl overflow-hidden border border-gray-200 bg-gray-100 shadow-sm flex items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.description}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}