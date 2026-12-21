import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ru",
 path: "/pyatochnaya-shpora-artroz-kishinev",
 localized: false,
 alternatesLanguages: { ro: "/pinten-calcanean-artroza-chisinau/", ru: "/ru/pyatochnaya-shpora-artroz-kishinev/", "x-default": "/pinten-calcanean-artroza-chisinau/" },
 title: "Лечение пяточной шпоры, артроза и плечелопаточного периартрита в Кишинёве",
 description: "Физиотерапия при пяточной шпоре (плантарном фасциите), артрозе суставов и «замороженном плече» в Кишинёве (Чеканы), ультразвук, лазер, электрофорез 100 MDL / 30 мин. 022 60 50 60."
});

export default function RuPyatochnayaShporaArtrozKishinevPage() {
 return (
  <LocalConditionLanding
   lang="ru"
   path="/ru/pyatochnaya-shpora-artroz-kishinev"
   crumbLabel="Пяточная шпора и Артроз"
   h1="Лечение пяточной шпоры, артрозов и плечелопаточного периартрита в Кишинёве"
   lead="Прицельная физиотерапия (ультразвук, лазер, лекарственный электрофорез, магнитотерапия и сакские грязи) в медицинском центре Revimed PLUS+ (Чеканы), от 100 MDL / 30 мин."
   directAnswer="В медицинском центре Revimed PLUS+ (Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2) физиопроцедуры при пяточной шпоре, гонартрозе, сакроилеите и плечелопаточном периартрите (ультразвук, лазер, магнитотерапия, электрофорез, Амплипульс, вибро-инфракрасный массаж стоп) стоят 100 MDL / 30 мин, а первичная консультация врача, 500 MDL (цены ориентировочные). Запись: 022 60 50 60."
   introParagraph="Стартовая боль в пятке по утрам (плантарный фасциит / пяточная шпора), хруст и скованность в коленях при артрозе, а также ограничение подъёма руки при плечелопаточном периартрите («замороженном плече») требуют комплексного снятия локального воспаления."
   symptomsHeading="С какими суставными и сухожильными болями обращаются пациенты"
   symptoms={[
    "Острая боль в пятке при первых шагах утром или после длительной ходьбы (пяточная шпора)",
    "Боль в плече, усиливающаяся ночью, и невозможность свободно поднять руку (плечелопаточный периартрит)",
    "Гонартроз, коксартроз, артроз крестцово-подвздошного сустава и эпикондилит",
    "Утренняя скованность суставов и локальный отёк мягких тканей."
]}
   approachHeading="Комплекс физиотерапии: ультразвук + лазер + электрофорез"
   approachParagraphs={[
    "Ультразвуковая терапия улучшает эластичность подошвенной фасции, лазер (Спектр-ЛЦ) и магнитотерапия уменьшают воспалительный отёк, а лекарственный электрофорез доставляет препарат непосредственно в очаг боли (100 MDL / 30 мин).",
    "По назначению врача курс может дополняться сакскими грязевыми ваннами (150 MDL/сеанс), иглорефлексотерапией и мягкой разработкой сустава."
]}
   equipmentHeading="Аппараты для лечения пяточной шпоры и суставов"
   equipmentCards={[
    {
        "slug": "spectr-lc",
        "title": "Спектр-ЛЦ (Лазер и Магнит)",
        "image": "/images/equipment/spectr-lc.webp",
        "desc": "Лазеро-магнитная терапия при фасциите и артрозе, 100 MDL / 30 мин."
    },
    {
        "slug": "aparat-electroforeza-medicamentoasa",
        "title": "Электрофорез и Ультразвук",
        "image": "/images/equipment/aparat-electroforeza-medicamentoasa.webp",
        "desc": "Локальное снятие воспаления в пятке и плече, 100 MDL / 30 мин."
    },
    {
        "slug": "amplipuls-5",
        "title": "Амплипульс-5 и Массаж стоп",
        "image": "/images/equipment/amplipuls-5.webp",
        "desc": "Обезболивание и улучшение микроциркуляции стопы, 100 MDL / 30 мин."
    }
]}
   faqs={[
    {
        "q": "Сколько стоит лечение пяточной шпоры физиотерапией в Кишинёве?",
        "a": "Ориентировочная стоимость ультразвука, лазера, электрофореза и магнитотерапии в Revimed PLUS+ составляет 100 MDL / 30 мин."
    },
    {
        "q": "Сколько процедур обычно требуется?",
        "a": "Продолжительность курса (обычно 7-10 сеансов) подбирается врачом индивидуально в зависимости от выраженности воспаления."
    }
]}
   relatedLinks={[
    { href: "/ru/gonartroz-koksartroz-fizioterapiya-kishinev/", label: "Гонартроз и коксартроз (100 MDL)" },
    { href: "/ru/ultrazvukovaya-terapiya-fonoforez-epikondilit-kishinev/", label: "Ультразвук, Локоть и Плечо (100 MDL)" },
    {
        "href": "/ru/magnitoterapiya-lazer-kishinev/",
        "label": "Магнитотерапия и Лазер"
    },
    {
        "href": "/ru/elektroforez-amplipuls-kishinev/",
        "label": "Электрофорез и Амплипульс"
    },
    {
        "href": "/ru/solyanaya-peshchera-gryazevye-vanny-kishinev/",
        "label": "Грязевые ванны (150 MDL)"
    },
    {
        "href": "/ru/fizioterapiya-kishinev/",
        "label": "Физиотерапия Кишинёв"
    },
    {
        "href": "/ru/preturi/",
        "label": "Цены (96 услуг)"
    }
]}
  />
 );
}
