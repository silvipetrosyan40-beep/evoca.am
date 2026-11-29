import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Footer from './footer';
import 'swiper/css';
import 'swiper/css/navigation';
import { Home, ChevronRight } from 'lucide-react';
import { Globe, Search, Menu, ChevronDown, MapPin, HelpCircle } from 'lucide-react';

export default function LoansPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [isOnlineAppsOpen, setIsOnlineAppsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  // Ստեղծում ենք վիճակ ակորդեոնների համար (դեֆոլտ բացված է 4-րդ ակորդեոնը)
  const [openIndex, setOpenIndex] = useState(3);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

const sections = [
    {
      title: t("Evoca Leasing"),
      content: (
        <div className="space-y-5 sm:space-y-6 text-gray-700 text-sm sm:text-base">
          <p className="leading-relaxed">
            {t("Լիզինգի առարկան կարող է ձեռք բերվել ինչպես ՀՀ-ից, այնպես էլ արտերկրից՝ առաջնային և երկրորդային շուկաներից: Լիզինգի առարկա կարող են հանդիսանալ՝")}
          </p>

          <ul className="list-disc pl-5 space-y-1.5 sm:space-y-2">
            <li>{t("Արտադրական/արդյունաբերական հաստոցներ/հոսքագծեր,")}</li>
            <li>{t("Բեռնատար/մարդատար ավտոմեքենաներ,")}</li>
            <li>{t("Շինարարական տեխնիկա,")}</li>
            <li>{t("Արևային կայաններ,")}</li>
            <li>{t("Բժշկական սարքավորումներ,")}</li>
            <li>{t("Կոմերցիոն անշարժ գույք,")}</li>
            <li>{t("և այլն:")}</li>
          </ul>

          <h4 className="text-base sm:text-lg font-bold text-gray-900 pt-2">{t("Լիզինգի առավելությունները")}</h4>
          <ul className="list-disc pl-5 space-y-1.5 sm:space-y-2">
            <li>{t("Առանց գրավի առկայության պրոդուկտ է,")}</li>
            <li>{t("Առանց նոտարական/կադաստրային ծախսերի,")}</li>
            <li>{t("Հնարավորություն է տալիս իրականացնել ԱԱՀ-ի հաշվանցումներ և ծախսագրումներ,")}</li>
            <li>{t("Լիզինգի առարկայի ձեռքբերում արտերկրից՝ առանց հաճախորդի մասնակցության գնման գործընթացին,")}</li>
            <li>{t("Ստանալ էսպերտային գնահատում և խորհրդատվություն լիզինգային նախագծի վերաբերյալ:")}</li>
          </ul>

          <div className="mt-6 sm:mt-8">
            <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">{t("Պայմաններ և սակագներ՝")}</h4>
            <div className="overflow-x-auto border border-purple-200 rounded-2xl">
              <table className="w-full min-w-[540px] text-left border-collapse bg-white text-xs sm:text-sm">
                <tbody>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 w-1/3 align-top">{t("Արժույթը")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top">{t("ՀՀ դրամ, ԱՄՆ դոլար, Եվրո")}</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգառունները")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top">{t("ՀՀ ռեզիդենտ և ոչ ռեզիդենտ իրավաբանական անձինք և անհատ ձեռնարկատերեր")}</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի առարկայի ձեռքբերման հնարավորությունները")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Լիզինգի առարկան կարող է ձեռք բերվել ինչպես ՀՀ-ից, այնպես էլ արտերկրից՝ առաջնային և երկրորդային շուկաներից")}</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի սահմանաչափերը")}</td>
                    <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("5,000,001-1,000,000,000 ՀՀ դրամ կամ համարժեք արտարժույթ")}</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Կանխավճար")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Նվազագույնը՝")} <strong className="text-purple-700">{t("10%")}</strong></td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մարման ժամկետը")}</td>
                    <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("6-72 ամիս՝ կախված ձեռքբերվող Լիզինգի առարկայից")}</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մարման եղանակը")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top">
                      <ul className="list-disc pl-5 space-y-1">
                        <li>{t("Անուիտետային")}</li>
                        <li>{t("Զուպանլակաձև")}</li>
                        <li>{t("Պայմանագրային")}</li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Տարեկան տոկոսադրույքը")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                      <p>• {t("ՀՀ դրամ՝ սկսած")} <strong className="text-purple-700">{t("10.5%-ից")}</strong></p>
                      <p>• {t("ԱՄՆ դոլար՝ սկսած")} <strong className="text-purple-700">{t("8%-ից")}</strong></p>
                      <p>• {t("Եվրո՝ սկսած")} <strong className="text-purple-700">{t("6%-ից")}</strong></p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի մարման ժամկետների ուշացման դեպքում վճարվող տույժեր")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                      <p>• {t("Ժամկետանց լիզինգի մայր գումարի դեպքում՝ օրական")} <strong className="text-purple-700">{t("0.015%-ի")}</strong> {t("չափով")}</p>
                      <p>• {t("Ժամկետանց տոկոսագումարների դեպքում՝ օրական")} <strong className="text-purple-700">{t("0.1%-ի")}</strong> {t("չափով")}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ժամկետից շուտ մարելու տուգանք")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                      <p>• {t("Մինչև պայմանագրի գործողության ժամկետի կեսը մարումների ժամանակացույցով սահմանված ամսական վարձավճարից ավելին մարելու դեպքում վճարում է տուգանք՝ մարումների ժամանակացույցով սահմանված ամսական Լիզինգի մայր գումարի չափը գերազանցող գումարի")} <strong className="text-purple-700">{t("5%-ի")}</strong> {t("չափով")}</p>
                      <p>• {t("Առանձին դեպքերում Բանկի լիազոր մարմնի որոշմամբ սահմանված տուգանքի չափը կարող է փոխվել")}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ապահովվածություն")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                      <p>• {t("Երաշխավորություններ՝ ըստ պահանջի")}</p>
                      <p>• {t("Գույքի/իրավունքի գրավ՝ ըստ պահանջի")}</p>
                      <p>• {t("Առանձին դեպքերում, բարձր ռիսկայնությամբ գործարքների դեպքում կարող է պահանջվել նաև այլ գրավ")}</p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Գանձվող վճարներ")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                      <p>• {t("Լիզինգային հայտի ուսումնասիրման միանվագ վճար՝")} <strong className="text-purple-700">{t("20,000 ՀՀ դրամ")}</strong></p>
                      <p>• {t("Լիզինգի գումարից միանվագ գանձվող միջնորդավճար՝")} <strong className="text-purple-700">{t("0.4-1%")}</strong>{t(", ոչ ավել քան")} <strong className="text-purple-700">{t("500,000 ՀՀ դրամ")}</strong></p>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Սեփականության իրավունքի փոխանցման վճար՝ յուրաքանչյուր պայմանագրի մասով անկախ դրա գույքերի քանակից")}</td>
                    <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("10,000 ՀՀ դրամ")}</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի պայմանների վերանայում")}</td>
                    <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("15,000 ՀՀ դրամ")}</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ենթավարձակալությամբ տրամադրելու համաձայնություն")}</td>
                    <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("50,000 ՀՀ դրամ")}</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50">
                    <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի առարկայի տարեկան ապահովագրություն")}</td>
                    <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Լիզինգի ողջ ժամկետի ընթացքում լիզինգի մնացորդային արժեքի հիման վրա")}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-500 text-xs sm:text-sm italic mt-4">
              {t("Լիզինգի տրամադրման վերջնական պայմանները, մասնավորապես մարման ժամկետը և տոկոսադրույքը կախված են Լիզինգի առարկայի տեսակից, մատակարարից, բիզնեսի առանձնահատկություններից և այլ ռիսկերից:")}
            </p>
          </div>
        </div>
      )
    },
    {
      title: t("ՀՀ Կառավարության Տնտեսության Արդիականացման նպատակային ծրագրի ներքո արտադրողականության խթանմանն ուղղված լիզինգ (գործելու է մինչև 31.12.2026թ.)"),
      content: (
        <div className="overflow-x-auto border border-purple-200 rounded-2xl">
          <table className="w-full min-w-[540px] text-left border-collapse bg-white text-xs sm:text-sm">
            <tbody>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 w-10 sm:w-12 text-center align-top">1.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 w-1/3 align-top">{t("Ֆինանսավորում")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Լիզինգ")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">2.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Արժույթ")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("ՀՀ դրամ, ԱՄՆ դոլար կամ Եվրո")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">3.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգառու")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("ՀՀ ռեզիդենտ իրավաբանական անձ և անհատ ձեռնարկատեր")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">4.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Նպատակ")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2 sm:space-y-3">
                  <p>• {t("Նոր (չօգտագործված) մեքենասարքավորումների գնում կամ ներմուծում, որոնք օգտագործվելու են Հայաստանի Հանրապետության տարածքում (ներառում է նաև մեքենասարքավորումների բաղկացուցիչ մասերը):")}</p>
                  <p>• {t("Կապիտալ շինարարության իրականացում՝ մեքենասարքավորման մոնտաժման և սպասարկման դեպքում, եթե կապալառուն ԱԱՀ հարկ վճարող է և տնտեսվարողը մեքենասարքավորումը ձեռք է բերել սույն Ծրագրի շրջանակում:")}</p>
                  <p>• {t("Բիզնես գործընթացների թվայնացման նպատակով թվային ծրագրերի կամ հարթակների ձեռքբերում:")}</p>
                  <p>• {t("Արտադրողականության բարձրացման նպատակով խորհրդատվական ծառայությունների և փորձագետների ներգրավում:")}</p>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">5.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Սուբսիդավորվող ոլորտները")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>{t("Մշակող արդյունաբերություն")}</li>
                    <li>{t("Հանքագործական արդյունաբերություն և բացահանքերի շահագործում")}</li>
                    <li>{t("Տեղեկատվություն և կապ")}</li>
                    <li>{t("Շինարարություն")}</li>
                    <li>{t("Փոխադրում և պահեստային տնտեսություն")}</li>
                    <li>{t("Մասնագիտական, գիտական և տեխնիկական գործունեություն")}</li>
                    <li>{t("Կրթություն")}</li>
                    <li>{t("Առողջապահություն և բնակչության սոցիալական սպասարկում")}</li>
                    <li>{t("Էլեկտրականության, գազի, գոլորշու և լավորակ օդի մատակարարում")}</li>
                    <li>{t("Ավտոմեքենաների տեխնիկական սպասարկում և նորոգում")}</li>
                    <li>{t("Վարձույթ և լիզինգ")}</li>
                    <li>{t("Կացության կազմակերպում (բացառությամբ Երևան քաղաքի վարչական սահմաններում կացության կազմակերպման գործունեություն իրականացնող տնտեսվարողների)")}</li>
                    <li>{t("Ստեղծագործական, արվեստի և հանդիսադիր ներկայացումների կազմակերպման բնագավառում գործունեություն")}</li>
                  </ul>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">6.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ֆինանսավորման առավելագույն չափ")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                  <p>• {t("Մեքենասարքավորումների և դրանց բաղկացուցիչ մասերի դեպքում՝")} <strong className="text-purple-700">{t("1 մլրդ ՀՀ դրամ")}</strong> {t("կամ համարժեք արտարժույթ (պայմանագրի ստորագրման պահի փոխարժեքով):")}</p>
                  <p>• {t("Կապիտալ շինարարության դեպքում՝ ձեռք բերված մեքենասարքավորման")} <strong className="text-purple-700">{t("30%")}</strong>{t("-ը:")}</p>
                  <p>• {t("Բիզնես գործընթացների թվայնացման ծրագրային ապահովման և արտադրողականության խորհրդատվության դեպքում՝")} <strong className="text-purple-700">{t("400 մլն դրամ")}</strong> {t("կամ համարժեք արտարժույթ (պայմանագրի ստորագրման պահի փոխարժեքով):")}</p>
                  <p className="text-xs sm:text-sm text-gray-500 italic">• {t("Յուրաքանչյուր լիզինգառու կարող է օգտվել Ծրագրի բոլոր նպատակներից, սակայն սուբսիդավորվող մասի առավելագույն գումարը չի կարող գերազանցել նշված չափը (ներառում է փոխկապակցված համարվող կազմակերպությունները):")}</p>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">7.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մարման ժամկետ")}</td>
                <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("Մինչև 120 ամիս")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">8.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Տարեկան տոկոսադրույք")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                  <p>• {t("ՀՀ դրամ՝")} <strong className="text-purple-700">{t("9%-14%")}</strong></p>
                  <p>• {t("ԱՄՆ դոլար, Եվրո՝")} <strong className="text-purple-700">{t("6%-10%")}</strong></p>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">9.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Կանխավճար")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Լիզինգի առարկայի արժեքի նվազագույնը՝")} <strong className="text-purple-700">{t("10%")}</strong></td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">10.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ապահովություն")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                  <p>• {t("Իրավաբանական անձի, ֆիզիկական անձի երաշխավորություն")}</p>
                  <p>• {t("Գույքի գրավ (ըստ պահանջի)")}</p>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">11.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Սուբսիդավորման ժամանակահատված")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                  <p className="font-semibold text-purple-700">{t("Մինչև 42 ամիս")}</p>
                  <p className="text-xs sm:text-sm">{t("Ընդ որում մատակարարման փուլի տոկոսագումարի սուբսիդավորումը կատարվում է մինչև 180 օր ժամկետի համար՝ սկսած լիզինգի պայմանագրի կնքման օրվանից, իսկ 180 օր ժամկետը գերազանցող ժամկետի համար տոկոսների վճարման պարտականությունը կրում է Լիզինգառուն:")}</p>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">12.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Վարկային միջոցի օգտագործում")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Անկանխիկ և բանկային փոխանցումներով")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">13.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Տոկոսադրույքի սուբսիդավորում")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                  <p>• {t("ՀՀ դրամ՝")} <strong className="text-purple-700">{t("8%")}</strong></p>
                  <p>• {t("ԱՄՆ դոլար, Եվրո՝")} <strong className="text-purple-700">{t("6%")}</strong></p>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">14.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի առարկայի արժեք")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Ներառում է լիզինգի առարկայի ձեռքբերման գինը, ՀՀ Ներմուծման հետ կապված ծախսերը։ Ներմուծման հետ կապված ծախսերն իրենց մեջ պետք է ներառեն տեղափոխման, մաքսազերծման, ավելացված արժեքի հարկի վճարման և տեղափոխման հետ կապված այլ ծախսերը՝ դրանց առկայության դեպքում։")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">15.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մարման եղանակը")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>{t("«Անուիտետային»")}</li>
                    <li>{t("«Զսպանակաձև»")}</li>
                    <li>{t("Պայմանագրային")}</li>
                  </ul>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">16.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մայր գումարի արտոնյալ ժամանակաշրջան")}</td>
                <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("Մինչև 6 ամիս")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">17.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                  <p>• {t("Ժամկետանց մայր գումարի դեպքում՝ օրական")} <strong className="text-purple-700">{t("0.015%-ի")}</strong> {t("չափով")}</p>
                  <p>• {t("Ժամկետանց տոկոսագումարների դեպքում՝ օրական")} <strong className="text-purple-700">{t("0.1%-ի")}</strong> {t("չափով")}</p>
                </td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">18.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ժամկետից շուտ մարելու տուգանք")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Չի կիրառվում")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">19.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Գանձվող միջնորդավճարներ, սպասարկման այլ վճարներ")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Չի կիրառվում")}</td>
              </tr>
              <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">20.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լրացուցիչ արտոնություն")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                  <p>{t("Փոխկապակցված կազմակերպությունների խմբի մեջ ներառված տնտեսվարողի կողմից օժանդակության համար դիմելուն նախորդող 12 ամսվա ընթացքում կանոնադրական կապիտալում 200 մլն ՀՀ դրամ և ավել ներդրում կատարելու դեպքում փոխկապակցված կազմակերպությունների խմբի մեջ ներառված տնտեսվարողների համար լիզինգի սուբսիդավորվող մասի առավելագույն գումարը յուրաքանչյուր տնտեսվարողի համար յուրաքանչյուր լիզինգի համար սահմանվում է կանոնադրական կապիտալում կատարված յուրաքանչյուր ներդրման հնգապատիկի չափով, բայց ոչ ավել, քան 10 մլրդ դրամ, իսկ արտարժույթով վարկավորման դեպքում՝ 5 մլրդ դրամին համարժեք/ փոխկապակցված կազմակերպությունների խմբի մեջ ներառված տնտեսվարողների՝ Նպատակային ծրագրի շրջանակներում տրամադրված լիզինգի սուբսիդավորվող մասի հանրագումարով:")}</p>
                  <p className="text-xs sm:text-sm italic text-gray-500">{t("Նշված արտոնությունը չի տարածվում էլեկտրականության, գազի, գոլորշու և լավորակ օդի մատակարարման, շինարարության ոլորտներում գործունեություն իրականացնող տնտեսվարողի վրա:")}</p>
                </td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">21.</td>
                <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Այլ պայմաններ")}</td>
                <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                  <p>• {t("Մնացած պայմանները գործում են համաձայն ՀՀ կառավարության 2020թ. մարտի 26-ի «Տնտեսության արդիականացման նպատակային ծրագրերը հաստատելու մասին» N 355-Լ որոշման:")}</p>
                  <p>• {t("Ծրագրի օժանդակությունը հասանելի է նաև Բանկի կողմից տրամադրվող նպատակային լիզինգի (ներառյալ Հայաստանի Հանրապետության կառավարության 2017 թվականի հունիսի 8-ի N 619-Ն որոշմամբ հաստատված Միջազգային զարգացման կազմակերպությունների հետ գործող ծրագրերի շրջանակներում տրամադրվող լիզինգների) համար:")}</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )
    },
   {
      title: t("Լիզինգ՝ գյուղատնտեսական տեխնիկայի ձեռքբերման նպատակով"),
      content: (
        <div className="space-y-4">
          <p className="text-xs sm:text-sm font-semibold text-purple-900 bg-purple-50 p-3 rounded-xl border border-purple-100">
            {t("(Կանխավճարի մասնակի սուբսիդավորումը գործելու է մինչև 30.12.2026թ. լիզինգի տրամադրման պայմանագիր կնքած շահառուների համար)")}
          </p>

          <div className="overflow-x-auto border border-purple-200 rounded-2xl">
            <table className="w-full min-w-[540px] text-left border-collapse bg-white text-xs sm:text-sm lg:text-base">
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 w-10 sm:w-12 text-center align-top">1.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 w-1/3 align-top">{t("Արժույթ")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("ՀՀ դրամ")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">2.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգառու")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Իրավաբանական անձ, Անհատ ձեռնարկատեր")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">3.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Գործունեության ոլորտ")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Գյուղատնտեսություն")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">4.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Նպատակ")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                    <p className="font-bold text-gray-800">{t("Գյուղատնտեսական տեխնիկայի ձեռքբերում՝")}</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>{t("տանտորներ՝ տարբեր մակնիշների")}</li>
                      <li>{t("կոմբայններ")}</li>
                      <li>{t("հավաքիչ-մամլիչներ")}</li>
                      <li>{t("շարքացաններ")}</li>
                      <li>{t("գութաններ")}</li>
                      <li>{t("խոտհնձիչներ")}</li>
                      <li>{t("կարտոֆիլատնկիչներ, կարտոֆիլաքաղիչներ")}</li>
                      <li>{t("կուլտիվատորներ, ֆրեզներ")}</li>
                      <li>{t("սրսկիչներ")}</li>
                      <li>{t("տրակտորային կցասայլակներ")}</li>
                      <li>{t("այլ գյուղատնտեսական տեխնիկա")}</li>
                    </ul>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">5.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի սահմանաչափ")}</td>
                  <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("5,100,000-500,000,000 ՀՀ դրամ")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">6.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Կանխավճար")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                    <p>{t("Լիզինգի առարկայի արժեքի")} <strong className="text-purple-700">{t("20%")}</strong></p>
                    <p className="text-xs text-gray-500 italic">{t("Ընդ որում Ծրագրի շրջանակներում նույն լիզինգառուի կողմից ձեռք բերվող լիզինգի առարկաների արժեքների հանրագումարը չպետք է գերազանցի 500 մլն դրամը:")}</p>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">7.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մարման ժամկետ")}</td>
                  <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("36-120 ամիս")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">8.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մարման եղանակ")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Մայր գումարի հավասարաչափ վճարում, տոկոսադրույքի հաշվարկ մայր գումարի մնացորդի հաշվով")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">9.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Տարեկան տոկոսադրույք և տոկոսադրույքի սուբսիդավորման չափ")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top leading-relaxed">
                    {t("Մինչև")} <strong className="text-purple-700">{t("14%")}</strong>{t(", որի մինչև 12 տոկոսային կետը սուբսիդավորվում է այնպիսի չափաքանակով, որ Լիզինգառուի կողմից վճարվող լիզինգի տարեկան տոկոսադրույքը կազմի")} <strong className="text-purple-700">{t("2%")}</strong>{t(", իսկ «Գյուղատնտեսական կոոպերատիվների մասին» օրենքի շրջանակում գրանցված գյուղատնտեսական կոոպերատիվների (լուծարման գործընթացում գտնվելու կամ գործունեությունը (գոյությունը) դադարեցված լինելու կարգավիճակ չունեցող), ՀՀ Կառավարության 2014 թվականի դեկտեմբերի 18-ի 1444-Ն որոշմամբ հաստատված սոցիալական աջակցություն ստացող սահմանամերձ բնակավայրերի տարածքներում գործունեություն իրականացնող տնտեսվարողների համար լիզինգի տոկոսադրույքի սուբսիդավորումը կիրականացվի այնպիսի չափաքանակով, որ լիզինգառուի կողմից վճարման ենթակա լիզինգի տարեկան տոկոսադրույքը կազմի")} <strong className="text-purple-700">{t("0%")}</strong>{t(":")}
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">10.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ապահովում")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Կարող է պահանջվել իրավաբանական անձի, ֆիզիկական անձի երաշխավորություն, այլ գրավ:")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">11.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Գումարի տրամադրման եղանակ")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Անկանխիկ՝ մատակարարի բանկային հաշվին:")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">12.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Մատակարար")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Եվրասիական տնտեսական միության անդամ և այլ երկրներում գյուղատնտեսական տեխնիկա արտադրող ընկերություններից Նոր, չօգտագործված տեխնիկա ներկրող մասնագիտացված կառույցներ, որոնք իրականացնում են նաև գյուղատնտեսական տեխնիկայի երաշխիքային և հետերաշխիքային սպասարկում:")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">13.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Սեփականության իրավունքի պետական գրանցման վճար (պետական տուրք)")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                    <p>• {t("Տրակտորների և կոմբայնների համար՝")} <strong className="text-purple-700">{t("5,000 դրամ")}</strong></p>
                    <p>• {t("Այլ գյուղատնտեսական տեխնիկայի համար՝ վճար չկա:")}</p>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">14.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի գումարների և տոկոսագումարների մարման ժամկետների ուշացման դեպքում վճարվող տույժեր")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top space-y-1">
                    <p>• {t("Ժամկետանց լիզինգի դեպքում՝ օրական")} <strong className="text-purple-700">{t("0.015%-ի")}</strong> {t("չափով")}</p>
                    <p>• {t("Ժամկետանց տոկոսագումարների դեպքում՝ օրական")} <strong className="text-purple-700">{t("0.1%-ի")}</strong> {t("չափով")}</p>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">15.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Լիզինգի գումարը պայմանագրով ամրագրված ժամանակացույցից շուտ մարելու համար վճարվող տուգանք")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Չի կիրառվում")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">16.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Հայտի ուսումնասիրության վճար")}</td>
                  <td className="p-3 sm:p-5 text-purple-700 font-bold align-top">{t("Միանվագ 20,000 ՀՀ դրամ")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">17.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Ապահովագրություն")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Լիզինգի առարկան լիզինգի պայմանագրի գործողության ամբողջ ժամանակահատվածի ընթացքում ապահովագրվում է վնասվածքի և կորստյան ռիսկերից (կասկո) Բանկի կողմից:")}</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">18.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Կանխավճարի մասնակի սուբսիդավորում")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top space-y-2">
                    <p>{t("Շահառու՝ «Գյուղատնտեսական կոոպերատիվների մասին» օրենքի շրջանակում գրանցված գյուղատնտեսական կոոպերատիվ:")}</p>
                    <p className="text-xs text-purple-800 font-semibold">{t("Գործելու է մինչև 30.12.2026թ. լիզինգի տրամադրման պայմանագիր կնքած շահառուների համար:")}</p>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50">
                  <td className="p-3 sm:p-5 font-medium text-gray-500 text-center align-top">19.</td>
                  <td className="p-3 sm:p-5 font-semibold text-gray-800 align-top">{t("Այլ պայմաններ")}</td>
                  <td className="p-3 sm:p-5 text-gray-700 align-top">{t("Մնացած պայմանները գործում են համաձայն ՀՀ Կառավարության 2022թ. հունվարի 27-ի «Հայաստանի Հանրապետությունում գյուղատնտեսական տեխնիկայի լիզինգի աջակցության ծրագիրը հաստատելու մասին» N 105-Լ որոշման:")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )
    },
    {
      title: t("Տրանսպորտային միջոցի լիզինգ"),
      content: (
        <div className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base">
          <p>
            <strong className="text-purple-700 font-bold">{t("Evoca-ի տրանսպորտային միջոցի լիզինգով")}</strong> {t("կարող եք ձեռք բերել մարդատար, ուղևորատար կամ բեռնատար տրանսպորտային միջոց՝ թե՛ Հայաստանից, թե՛ արտերկրից՝ առաջնային կամ երկրորդային շուկայից:")}
          </p>
          <p>
            {t("Ընտրության ազատությունը միայն տրանսպորտային միջոցին չի վերաբերում. կարող եք ընտրել նաև լիզինգի արժույթը, մարման եղանակն ու ժամկետը՝")} <strong className="text-purple-700 font-bold">{t("6-ից մինչև 72 ամիս")}</strong>{t(", իսկ ֆինանսավորման սահմանաչափը կարող է հասնել մինչև")} <strong className="text-purple-700 font-bold">{t("1 մլրդ ՀՀ դրամի կամ համարժեք արտարժույթի")}</strong>{t(":")}
          </p>
          <p>
            {t("Ընտրեք Ձեր բիզնեսին հարմար տրանսպորտային միջոցը, իսկ մենք կտրամադրենք Ձեզ ամենահարմար ֆինանսավորումը:")}
          </p>
        </div>
      )
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen font-sans flex flex-col justify-between overflow-x-hidden">
      <div>
        {/* ՀԵԴԵՐ (HEADER) */}
        <header className="w-full bg-white shadow-sm font-sans relative z-50">
          <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap xl:flex-nowrap justify-between items-center min-h-10 py-1.5 gap-y-1.5 gap-x-2 sm:gap-x-3 xl:gap-x-5 text-[11px] sm:text-xs xl:text-[15px] border-b border-gray-100">

              <nav className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 xl:gap-x-6 gap-y-1 min-w-0 overflow-visible">
                <button
                  type="button"
                  onClick={() => handleNavigation('/hy/loans')}
                  className="font-semibold text-purple-700 hover:text-purple-900 pb-0.5 border-b-2 border-purple-700 cursor-pointer bg-transparent border-t-0 border-x-0 whitespace-nowrap shrink-0"
                >
                  {t("Անհատ")}
                </button>
                <button type="button" onClick={() => handleNavigation('/hy/business')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Բիզնես")}</button>
                <button type="button" onClick={() => handleNavigation('/hy/akntartayinvcharumner')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Ակնթարթային վճարումներ")}</button>
                <button type="button" onClick={() => handleNavigation('/hy/about')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Մեր մասին")}</button>
                <button type="button" onClick={() => handleNavigation('/all-news')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Նորություններ")}</button>
                <button type="button" onClick={() => handleNavigation('/hy/blog')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Բլոգ")}</button>
                <button type="button" onClick={() => handleNavigation('/hy/career')} className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0">{t("Կարիերա")}</button>

                <div className="relative shrink-0 overflow-visible">
                  <button
                    type="button"
                    onClick={() => { setIsOnlineAppsOpen(!isOnlineAppsOpen); setIsContactOpen(false); setIsLangOpen(false); }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t("Առցանց հայտեր")}</span>
                    <ChevronDown className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform ${isOnlineAppsOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOnlineAppsOpen && (
                    <div className="absolute left-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-[9999]">
                      <button type="button" onClick={() => { handleNavigation('/online-apps/sme-lending'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("ՓՄՁ վարկավորում")}
                      </button>
                      <button type="button" onClick={() => { handleNavigation('/cards/visa-infinite'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("Visa Infinite")}
                      </button>
                      <button type="button" onClick={() => { handleNavigation('/cards/mastercard-gold'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("MasterCard Gold")}
                      </button>
                      <button type="button" onClick={() => { handleNavigation('/cards/visa-gold'); setIsOnlineAppsOpen(false); }} className="w-full text-left px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer">
                        {t("Visa Gold")}
                      </button>
                    </div>
                  )}
                </div>

                <div className="relative shrink-0 overflow-visible">
                  <button
                    type="button"
                    onClick={() => { setIsContactOpen(!isContactOpen); setIsOnlineAppsOpen(false); setIsLangOpen(false); }}
                    className="flex items-center space-x-1 font-semibold text-purple-700 hover:text-purple-900 transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap"
                  >
                    <span>{t("Հետադարձ կապ")}</span>
                    <ChevronDown className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform ${isContactOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isContactOpen && (
                    <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-4 px-2 z-[9999] space-y-2 text-sm">
                      <a href="tel:+37410605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 10 605555</a>
                      <a href="tel:+37498205555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 98 205555</a>
                      <a href="tel:+37499605555" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">+374 99 605555</a>
                      <a href="tel:8444" className="block px-4 py-2 font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-colors">8444</a>
                      <button type="button" onClick={() => { handleNavigation('/callback-order'); setIsContactOpen(false); }} className="w-full text-left px-4 py-2.5 font-bold text-purple-700 hover:bg-purple-50 rounded-xl transition-colors bg-transparent border-none cursor-pointer">
                        {t("Պատվիրել զանգ")}
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              <div className="flex items-center space-x-2.5 sm:space-x-4 xl:space-x-5 text-gray-700 shrink-0 ml-auto">
                <button type="button" onClick={() => handleNavigation('/branches')} aria-label={t("Մասնաճյուղեր")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <MapPin className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => handleNavigation('/help')} aria-label={t("Օգնություն")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <HelpCircle className="w-4 h-4" />
                </button>

                <div className="relative flex items-center">
                  <button
                    type="button"
                    onClick={() => { setIsLangOpen(!isLangOpen); setIsOnlineAppsOpen(false); setIsContactOpen(false); }}
                    aria-label={t("Լեզու")}
                    className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer flex items-center justify-center p-1"
                  >
                    <Globe className="w-4 h-4" />
                  </button>

                  {isLangOpen && (
                    <div className="absolute right-0 top-full mt-3 w-20 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100 py-1.5 z-50 flex flex-col items-center rounded-xl">
                      {[
                        { code: 'hy', label: 'ՀԱՅ', border: true },
                        { code: 'en', label: 'ENG', border: true },
                        { code: 'ru', label: 'РУС', border: false },
                      ].map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            i18n.changeLanguage(lang.code);
                            localStorage.setItem('i18nextLng', lang.code);
                            setIsLangOpen(false);
                          }}
                          className={`w-12 py-2.5 text-center text-xs tracking-wide transition-colors cursor-pointer bg-transparent border-t-0 border-x-0 ${
                            lang.border ? 'border-b border-[#6400DC]' : 'border-b-0'
                          } ${
                            (i18n.language || 'hy').startsWith(lang.code)
                              ? 'font-extrabold text-gray-950'
                              : 'font-medium text-gray-700 hover:text-[#6400DC]'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button type="button" onClick={() => handleNavigation('/search')} aria-label={t("Որոնել")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <Search className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => handleNavigation('/menu')} aria-label={t("Գլխավոր մենյու")} className="hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer p-1">
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

 {/* Հիմնական նավիգացիա (Main Navigation) */}
          <div className="w-full px-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between min-h-16 sm:min-h-20 py-2 gap-3 lg:gap-4">
              <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 sm:gap-5 xl:gap-8 min-w-0">
                <div onClick={() => handleNavigation('/')} className="flex items-center cursor-pointer shrink-0 select-none">
                  <span className="text-2xl sm:text-3xl xl:text-[34px] font-extrabold tracking-tight text-gray-700 leading-none">evoca</span>
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-600 rounded-full ml-0.5 mb-2.5 sm:mb-3"></span>
                </div>

                <nav className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 xl:gap-x-6 gap-y-1.5 text-xs sm:text-sm xl:text-[15px] min-w-0">
                  <button type="button" onClick={() => handleNavigation('/hy/business')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Վարկեր")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/leasing-evoca')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("լիզինգ")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/business-account-opening-and-services')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Հաշիվներ")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/business-classical-deposit')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Ավանդներ")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/business-investment-services')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Արժեթղթերի շուկա")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/guarantee')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Առևտրի ֆինանսավորում")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/v-pos-terminal')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Դիջիթալ")}</button>
                  <button type="button" onClick={() => handleNavigation('/hy/individual-safe-deposit-boxes')} className="text-gray-900 font-medium hover:text-purple-700 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0 py-1">{t("Այլ")}</button>
                </nav>
              </div>

              <div className="shrink-0 ml-auto">
                <button
                  type="button"
                  onClick={() => handleNavigation('/evoca-online')}
                  className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-4 py-2 sm:px-5 sm:py-2.5 2xl:px-6 2xl:py-3 text-xs sm:text-sm 2xl:text-[15px] rounded-2xl shadow-md transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer border-none whitespace-nowrap"
                >
                  {t("EvocaONLINE")}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Մանուշակագույն երկրորդային ենթաբաժինների բար */}
        <div className="bg-purple-800 text-white shadow-sm">
          <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8">
            <nav className="flex space-x-6 sm:space-x-8 h-12 items-center text-xs sm:text-sm font-medium overflow-x-auto">
              <button
                type="button"
                onClick={() => handleNavigation('/hy/leasing-evoca')}
                className="text-white hover:text-purple-200 transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t("Evoca Leasing")}
              </button>
              <button
                type="button"
                onClick={() => handleNavigation('/hy/special-offer')}
                className="text-purple-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                {t("Հատուկ առաջարկ")}
              </button>
            </nav>
          </div>
        </div>

        {/* ՀԱՑԻ ՓԽՈՒՐՆԵՐ (BREADCRUMBS) ԵՎ ԲՈՎԱՆԴԱԿՈՒԹՅՈՒՆ */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 mb-10 sm:mb-16 relative w-full">

          {/* Սոցիալական կոճակներ ձախ կողմում՝ SVG-ներով */}
          <div className="hidden xl:flex flex-col items-center justify-center bg-gray-100/80 rounded-lg p-2 space-y-3 absolute left-[-56px] top-28 shadow-xs">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-gray-600 hover:text-purple-700 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>

          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 overflow-x-auto pb-1">
            <button type="button" onClick={() => handleNavigation('/')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer flex items-center shrink-0">
              <Home className="w-4 h-4" />
            </button>
            <span className="shrink-0">›</span>
            <button type="button" onClick={() => handleNavigation('/hy/business')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t("Բիզնես")}</button>
            <span className="shrink-0">›</span>
            <button type="button" onClick={() => handleNavigation('/hy/leasing-evoca')} className="hover:text-purple-700 bg-transparent border-none cursor-pointer shrink-0">{t("Լիզինգ")}</button>
            <span className="shrink-0">›</span>
            <span className="text-gray-800 font-medium shrink-0">{t("Evoca Leasing")}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-10">{t("Evoca Leasing")}</h1>

          {/* ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ (Accordion Section) */}
          <div className="mt-6 sm:mt-8">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900 mb-4 sm:mb-6 uppercase tracking-wide">
              {t("ԱՆՀՐԱԺԵՇՏ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ")}
            </h2>

            <div className="space-y-3 sm:space-y-4">
              {sections.map((section, index) => (
                <div
                  key={index}
                  className="border border-purple-200 rounded-2xl overflow-hidden transition-all bg-white shadow-xs hover:border-purple-300"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center p-4 sm:p-5 text-left bg-transparent border-none cursor-pointer group space-x-3"
                  >
                    <ChevronDown className={`w-5 h-5 text-purple-700 transition-transform duration-300 shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} />
                    <span className="font-semibold text-gray-800 text-sm sm:text-base lg:text-lg group-hover:text-purple-700 transition-colors">
                      {section.title}
                    </span>
                  </button>

                  {openIndex === index && (
                    <div className="px-4 sm:px-5 pb-5 sm:pb-6 pt-2 text-sm sm:text-base border-t border-gray-100 animate-fadeIn">
                      {section.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* ՖՈՒԹԵՐ (FOOTER) */}
      <Footer />
    </div>
  );
}