// ============================================================
// TARUS Mediazóna — články: novinky, návody, recenze a porovnání.
//
// Jak přidat článek: zkopíruj existující objekt v `articles`, změň `slug`
// a obsah. Žádná databáze ani CMS — článek je hotový po commitu a nasazení.
//
// Pravidla, aby článek fungoval pro Google i AI asistenty (ChatGPT,
// Perplexity, Google AI Overviews):
//  1. `answer` = přímá odpověď na otázku z titulku ve 2–3 větách. Asistenti
//     citují právě takové samostatné, konkrétní odstavce.
//  2. Nadpisy `h2` formuluj jako otázky, které lidé opravdu píšou do
//     vyhledávače ("Kdy použít parobrzdu?").
//  3. Konkrétní čísla, rozměry a podmínky — ne obecné fráze.
//  4. `faq` = 3–5 krátkých otázek a odpovědí. Generuje FAQPage schema.
//  5. Krátce: cíl 3–6 minut čtení. Delší téma rozděl na dva články.
//  6. Každý doporučený produkt jako blok `products` s odkazem přímo na
//     produkt v e-shopu (ne na homepage e-shopu).
// ============================================================

export type ProductRef = {
  name: string;
  // Přesná URL produktu nebo kategorie na eshop.tarus.cz.
  url: string;
  image?: string;
  // Jedna věta: proč / kdy právě tenhle produkt.
  note?: string;
};

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "image"; src: string; alt: string; caption?: string }
  // youtubeId = ID z odkazu youtube.com/watch?v=XXXX. Bez ID se zobrazí
  // rámeček "video připravujeme" (užitečné u konceptů).
  // uploadDate = datum nahrání videa na YouTube (do VideoObject schema).
  | { type: "video"; youtubeId?: string; title: string; duration?: string; uploadDate?: string }
  | { type: "tip"; title?: string; text: string }
  | { type: "products"; title?: string; items: ProductRef[] }
  | {
      type: "table";
      caption?: string;
      head: string[];
      rows: string[][];
    };

// Tři štítky — zobrazují se na kartičkách a slouží jako filtr v přehledu.
export type ArticleKind = "novinka" | "navod" | "recenze";

export const kindLabels: Record<ArticleKind, string> = {
  novinka: "Novinka",
  navod: "Návod",
  recenze: "Recenze a porovnání",
};

// Množné číslo pro filtr v přehledu.
export const kindFilterLabels: Record<ArticleKind, string> = {
  novinka: "Novinky",
  navod: "Návody",
  recenze: "Recenze a porovnání",
};

export type Article = {
  slug: string;
  kind: ArticleKind;
  title: string;
  // Meta description, max ~155 znaků.
  description: string;
  // Krátká odpověď nahoře článku (viz pravidlo 1).
  answer: string;
  author: { name: string; role: string };
  published: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD
  cover?: { src: string; alt: string };
  // Odkaz na související specializaci na tarus.cz (interní prolinkování).
  specializationId?: string;
  body: ArticleBlock[];
  faq?: { q: string; a: string }[];
  // "koncept" = rozpracováno: noindex, mimo sitemap, s upozorněním.
  // "pripraveno" = hotovo a čeká na schválení: vypadá jako finální článek, ale
  //   jen v náhledu. Na produkci se nezobrazí.
  // Publikace = změnit na "publikovano" a nastavit `published` na skutečný den.
  status: "publikovano" | "pripraveno" | "koncept";
};

export const mediazonaConfig = {
  name: "Mediazóna",
  title: "Mediazóna TARUS — novinky, návody, recenze a porovnání",
  description:
    "Novinky z TARUS, návody na montáž, recenze a porovnání materiálů pro dřevostavby od lidí, kteří je denně prodávají a řeší na stavbách.",
  // UTM parametry na odkazech do e-shopu — v analytice e-shopu je pak vidět,
  // kolik objednávek přivedla Mediazóna a který článek.
  utm: (slug: string) =>
    `utm_source=tarus.cz&utm_medium=mediazona&utm_campaign=${encodeURIComponent(slug)}`,
};

const robert = { name: "Robert Tatai", role: "jednatel TARUS" };

export const articles: Article[] = [
  {
    slug: "parozabrana-parobrzda-difuzni-folie-rozdil",
    kind: "recenze",
    title: "Parozábrana, parobrzda, nebo difuzní fólie? Jak vybrat správnou membránu",
    description:
      "Rozdíl mezi parozábranou, parobrzdou a difuzní fólií: hodnoty Sd, místo ve skladbě a srovnání konkrétních membrán TARUS.",
    answer:
      "Parozábrana a parobrzda patří na teplou stranu tepelné izolace a omezují pronikání vodní páry z interiéru. Parozábrana páru téměř nepustí (TARUS BLUE 200 má Sd nad 140 m), parobrzda ji pouští řízeně (TARUS Vapor White 5 má Sd od 4,5 m) a používá se v difuzně otevřených skladbách. Difuzní fólie patří na vnější stranu, chrání izolaci před vodou a větrem a páru propouští (TARUS 150 2SK má Sd 0,02 m).",
    author: robert,
    published: "2026-12-01",
    cover: {
      src: "/images/mediazona/membrany-cover.jpg",
      alt: "Střecha s difuzní fólií TARUS 150 2SK, kontralatěmi a latěmi před pokládkou krytiny",
    },
    body: [
      { type: "h2", id: "kam-patri", text: "Kam která membrána patří ve skladbě?" },
      {
        type: "p",
        text: "U dřevostaveb a šikmých střech platí, že zevnitř má být konstrukce těsná a zvenku difuzně otevřená. Vnitřní membrána brzdí páru dřív, než v izolaci zkondenzuje. Vnější membrána chrání izolaci před vodou a větrem a vlhkost, která se do konstrukce přesto dostane, pustí ven.",
      },
      {
        type: "p",
        text: "Schopnost brzdit páru udává hodnota Sd v metrech. Říká, jak silné vrstvě vzduchu membrána svým odporem odpovídá. Čím vyšší Sd, tím méně páry projde.",
      },
      {
        type: "table",
        caption: "Membrány ve srovnání (hodnoty z technických listů)",
        head: ["Membrána", "Typ", "Sd", "Umístění"],
        rows: [
          ["TARUS BLUE 200", "Parozábrana", "nad 140 m", "Vnitřní strana izolace"],
          ["TARUS NANO 120", "Parozábrana", "nad 100 m", "Vnitřní strana izolace"],
          ["TARUS Vapor White 5", "Parobrzda", "od 4,5 m", "Vnitřní strana izolace"],
          ["TARUS 150 2SK", "Difuzní fólie", "0,02 m", "Pod střešní krytinou, fasáda bez spár"],
          ["TARUS FASSADE PLUS 2SK", "Fasádní fólie", "0,04 m", "Větraná fasáda s otevřenými spárami"],
        ],
      },
      { type: "h2", id: "parozabrana-nebo-parobrzda", text: "Parozábrana, nebo parobrzda?" },
      {
        type: "p",
        text: "Rozhoduje celá skladba. Parozábrana patří do difuzně uzavřených skladeb, kde má páře v prostupu do izolace zabránit. Parobrzda patří do difuzně otevřených skladeb, kde se počítá s tím, že malé množství páry konstrukcí projde a odvětrá se ven.",
      },
      {
        type: "p",
        text: "Pozor u rekonstrukcí, kde na vnější straně zůstává málo propustná vrstva, například stará lepenka na bednění. Pára by se za ní mohla hromadit. Takovou skladbu nechte předem posoudit projektantem.",
      },
      {
        type: "image",
        src: "/images/mediazona/parozabrana-interier.jpg",
        alt: "Interiér dřevostavby s parozábranou na stěnách a stropě",
        caption: "Parozábrana tvoří souvislou vrstvu na stěnách i na stropě. Příčky se staví až před ni.",
      },
      {
        type: "products",
        title: "Membrány na vnitřní stranu",
        items: [
          {
            name: "Parozábrana TARUS BLUE 200 – 50 × 3,0 m, 150 m²",
            url: "https://eshop.tarus.cz/parozabrana-tarus-blue-200-50-x-3-0-m-150m2-1500-1500",
            image: "https://eshop.tarus.cz/uploads/variant/43/pic/452db3000.jpg",
            note: "Tloušťka 0,2 mm, 188 g/m². Lze ji pokládat oběma stranami.",
          },
          {
            name: "Parozábrana TARUS NANO 120 – 50 × 3,0 m, 150 m²",
            url: "https://eshop.tarus.cz/parozabrana-tarus-nano-50-x-3-0-m-150m2-1500-1500",
            image: "https://eshop.tarus.cz/uploads/variant/3019/pic/nano-1.jpg",
            note: "Lehčí varianta: tloušťka 0,12 mm, 115 g/m².",
          },
          {
            name: "Parobrzda TARUS Vapor White 5, 75 m²",
            url: "https://eshop.tarus.cz/parobrzda-tarus-vapor-white-5-75m2",
            image: "https://eshop.tarus.cz/uploads/variant/442/pic/333111.jpg",
            note: "Pro difuzně otevřené skladby. Potisk směřuje k tomu, kdo ji montuje.",
          },
        ],
      },
      { type: "h2", id: "jak-lepit-spoje", text: "Jak lepit spoje parozábrany?" },
      {
        type: "list",
        ordered: true,
        items: [
          "Na stěnách pokládejte fólii rovnoběžně s podlahou. Vznikne méně spojů.",
          "Každý spoj a prostup přelepte systémovou páskou, u BLUE 200 a Vapor White 5 páskou TARUS TAPE TOP.",
          "U podlahy a na štítových stěnách fólii přilepte lepidlem na parozábrany.",
          "U oken vytáhněte fólii až na venkovní stranu ostění.",
          "Profily instalační mezery podlepte těsnicí páskou TARUS TAPE ROOF.",
        ],
      },
      {
        type: "video",
        youtubeId: "nU-5KWXMChg",
        title: "TARUS TAPE TOP: lepicí páska na parozábrany a parobrzdy",
        duration: "0:29",
        uploadDate: "2026-11-20T08:21:31-08:00",
      },
      {
        type: "image",
        src: "/images/mediazona/lepeni-parozabrany.jpg",
        alt: "Lepení spoje parozábrany na stropě systémovou páskou TARUS",
        caption: "Pásku po nalepení celou plochou přitlačte. Podklad musí být suchý a čistý.",
      },
      {
        type: "products",
        title: "Na spoje a napojení",
        items: [
          {
            name: "TARUS TAPE TOP 60 mm × 25 m",
            url: "https://eshop.tarus.cz/tarus-tape-top-60-mm-x-25-m-10-ks-v-baleni",
            image:
              "https://eshop.tarus.cz/uploads/variant/3863/pic/gemini-generated-image-bsw1adbsw1adbsw1.jpeg",
            note: "Na spoje parozábran, parobrzd i OSB desek, uvnitř i venku.",
          },
          {
            name: "TARUS lepidlo na parozábrany 310 ml",
            url: "https://eshop.tarus.cz/tarus-lepidlo-na-parozabrany-310-ml",
            image: "https://eshop.tarus.cz/uploads/variant/1816/pic/lepidlo-na-parozabrany-2.jpg",
            note: "Na napojení fólie na omítku, beton, dřevo a OSB. Zpracování od −10 °C.",
          },
        ],
      },
      { type: "h2", id: "difuzni-folie", text: "Jakou difuzní fólii na střechu a jakou na fasádu?" },
      {
        type: "p",
        text: "Na střechu patří difuzní fólie jako doplňková hydroizolační vrstva. TARUS 150 2SK se pokládá od okapu nahoru s přesahem asi 10 cm a hodí se od sklonu 17°. Krytinou ji zakryjte co nejdřív, nejpozději do 3 týdnů. Není to náhradní střecha.",
      },
      {
        type: "p",
        text: "Na fasádě rozhodují spáry v obkladu. Za obklad bez mezer stačí TARUS 150 2SK. Za obklad s otevřenými spárami volte UV stabilní fasádní fólii. TARUS FASSADE PLUS 2SK snese vodorovné spáry do 30 mm (nejvýš 30 % plochy) a svislé do 20 mm (nejvýš 20 % plochy).",
      },
      {
        type: "image",
        src: "/images/mediazona/difuzni-folie-stena.jpg",
        alt: "Stěna dřevostavby s fólií TARUS 150 2SK a svislými latěmi",
        caption: "TARUS 150 2SK na stěně. Potisk směřuje do exteriéru a horní pás překrývá spodní.",
      },
      {
        type: "products",
        title: "Membrány na vnější stranu",
        items: [
          {
            name: "TARUS 150 2 SK difuzní fólie, 75 m²",
            url: "https://eshop.tarus.cz/tarus-150-2-sk-difuzni-folie-1-5-x-50-m-75m2-v-roli",
            image: "https://eshop.tarus.cz/uploads/variant/42/pic/2skpasky.jpg",
            note: "Dva samolepicí pásy, třídy těsnosti DHV 3 až 6.",
          },
          {
            name: "MDM VENTIA N COBALT PLUS difuzní fólie, 75 m²",
            url: "https://eshop.tarus.cz/mdm-r-ventia-n-cobalt-plus-difuzni-folie-1-5-x-50-m-75m2-v-roli",
            image: "https://eshop.tarus.cz/uploads/variant/12209/pic/53.jpg",
            note: "Třívrstvá, asi 170 g/m², vhodná i na plné bednění.",
          },
          {
            name: "Fasádní fólie TARUS FASSADE PLUS 2 SK, 75 m²",
            url: "https://eshop.tarus.cz/fasadni-folie-tarus-fassade-plus-2-sk-1-5-x-50-m-75m2-v-roli",
            image: "https://eshop.tarus.cz/uploads/variant/12187/pic/4169212151791aff.jpg",
            note: "Pro fasády s otevřenými spárami. Dočasně zakryje stavbu až na 12 týdnů.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Může být parozábrana na vnější straně izolace?",
        a: "Ne. Zachytila by vlhkost uvnitř konstrukce. Parotěsná vrstva patří vždy na teplou stranu izolace. U nadkrokevní izolace proto leží na bednění nad krokvemi, ale stále pod izolací.",
      },
      {
        q: "Záleží na tom, kterou stranou parozábranu položím?",
        a: "U TARUS BLUE 200 a NANO 120 ne, fungují oboustranně. U parobrzdy TARUS Vapor White 5 musí potisk směřovat k tomu, kdo ji montuje.",
      },
      {
        q: "Od jakého sklonu střechy lze použít TARUS 150 2SK?",
        a: "Od 17°. Při sklonu menším než 22° a třídě těsnosti DHV 4 a 3 výrobce doporučuje pásy navzájem slepit.",
      },
    ],
    status: "pripraveno",
  },
  {
    slug: "skryte-uchyceni-terasy-klipy-nebo-vruty",
    kind: "navod",
    title: "Skryté uchycení terasových prken: klipy, nebo vruty shora?",
    description:
      "Kdy na terasu použít skryté klipy a kdy terasové vruty. Rozměry prken, spotřeba na m² a montáž systémů HECO Clipper a GleitFix.",
    answer:
      "Skryté klipy se šroubují zespodu prkna, takže na terase nejsou vidět hlavy vrutů. HECO Clipper i SIHGA GleitFix fungují na prknech bez drážky, jen musí sedět šířka a tloušťka prkna. Terasové vruty shora jsou jednodušší a hodí se i na prkna mimo rozsah klipů, hlavy ale zůstanou vidět.",
    author: robert,
    published: "2026-12-01",
    specializationId: "terasove-systemy",
    cover: {
      src: "/images/mediazona/terasa-cover.jpg",
      alt: "Balení HECO Clipper, skryté klipy a nerezové vruty na terasových prknech",
    },
    body: [
      { type: "h2", id: "srovnani", text: "Čím se systémy liší?" },
      {
        type: "table",
        caption: "Skryté klipy a vruty ve srovnání",
        head: ["", "HECO Clipper", "SIHGA GleitFix GF CS", "Terasový vrut A2"],
        rows: [
          ["Šířka prkna", "120–150 mm", "90–150 mm", "Bez omezení klipem"],
          ["Tloušťka prkna", "20–24 mm", "19–40 mm podle varianty", "Podle délky vrutu"],
          ["Spára", "5 mm, dána klipem", "Volitelná", "Volitelná"],
          ["Spotřeba", "Asi 15 klipů na m²", "150 ks na 10 m²", "Podle rozteče roštu"],
          ["Nerez", "A2", "A4", "A2"],
          ["Viditelné hlavy", "Ne", "Ne", "Ano"],
        ],
      },
      { type: "h2", id: "kdy-klipy", text: "Kdy se vyplatí skryté klipy?" },
      {
        type: "list",
        items: [
          "Chcete povrch bez hlav vrutů, například u bazénu nebo na terase, kde se chodí naboso.",
          "Rozměr prkna spadá do rozsahu klipu.",
          "Chcete, aby prkno neleželo přímo na roštu. GleitFix ho drží 8 mm nad ním a dřevo pod prknem může vysychat.",
        ],
      },
      {
        type: "image",
        src: "/images/mediazona/gleitfix-schema.jpg",
        alt: "Schéma skrytého uchycení GleitFix pod terasovými prkny",
        caption: "GleitFix se třemi vruty přišroubuje zespodu prkna a zasune se pod předchozí řadu.",
      },
      { type: "h2", id: "jak-na-montaz", text: "Jak se montuje GleitFix?" },
      {
        type: "list",
        ordered: true,
        items: [
          "Rošt rozložte s osovou roztečí 350 mm, jak ukazuje návod výrobce.",
          "První prkno upevněte koncovými prvky GleitFix AE.",
          "Na spodní stranu dalšího prkna přišroubujte GleitFix třemi vruty.",
          "Prkno otočte, zasuňte pod předchozí řadu a vpředu přišroubujte k roštu.",
          "Nechte spáru alespoň 7 mm (6 % šířky prkna) a odstup od stěny alespoň 15 mm.",
          "Poslední prkno opět upevněte prvky GleitFix AE.",
        ],
      },
      {
        type: "video",
        youtubeId: "cUUaZBcS5Eo",
        title: "Montáž GleitFix GF a AE (video Georg Gunreben, německy)",
        duration: "2:30",
        uploadDate: "2023-02-05T23:02:40-08:00",
      },
      {
        type: "video",
        youtubeId: "3EZmak41R1A",
        title: "Montáž terasy s HECO Clipper (video bauXpertTV, německy)",
        duration: "2:25",
        uploadDate: "2016-02-03T23:35:58-08:00",
      },
      { type: "h2", id: "kdy-vruty", text: "Kdy stačí terasové vruty?" },
      {
        type: "p",
        text: "Když viditelné hlavy nevadí nebo prkno nespadá do rozsahu klipů. Volte nerez. Pozinkované vruty v kontaktu s tříslovinami v modřínu a exotických dřevinách zanechávají kolem hlavy tmavé skvrny.",
      },
      {
        type: "tip",
        title: "Jak zvolit délku vrutu",
        text: "U nerezového terasového vrutu 5 mm je minimum 4násobek průměru v roštu, tedy 20 mm. Podle dřeva se má dosáhnout až 8násobku, tedy 40 mm. K prknu 24 mm tak vychází vrut 5 × 70 mm.",
      },
      {
        type: "products",
        title: "Doporučené systémy",
        items: [
          {
            name: "HECO Clipper set – 50 klipů + 250 nerezových vrutů A2",
            url: "https://eshop.tarus.cz/62052-heco-clipper-set-50-ks-v-baleni-250-nerezovych-vrutu-a2",
            image: "https://eshop.tarus.cz/uploads/variant/2449/pic/zh-heco-clipperset-001.jpg",
            note: "Pro prkna bez drážky, šířka 120–150 mm. Balení vystačí asi na 3 m².",
          },
          {
            name: "GleitFix GF CS – pro prkna 24–29 mm, 150 ks",
            url: "https://eshop.tarus.cz/gleitfix-r-gf-12-cs-150-ks-v-baleni-tloustka-prkna-24-29mm-34549",
            image: "https://eshop.tarus.cz/uploads/variant/4294/pic/ha00020-800x800.png",
            note: "Včetně nerezových vrutů A4. Balení vystačí na 10 m².",
          },
          {
            name: "GleitFix GF 17 CS – pro prkna 19–23 mm, 150 ks",
            url: "https://eshop.tarus.cz/gleitfix-r-gf-17-cs-150-ks-v-baleni-tloustka-prkna-19-23mm-34519",
            image: "https://eshop.tarus.cz/uploads/variant/4289/pic/ha00020-800x800.png",
            note: "Pro tenčí prkna, na dřevěný i hliníkový rošt.",
          },
          {
            name: "Terasový vrut nerez A2 5 × 70 mm, 200 ks",
            url: "https://eshop.tarus.cz/terasovy-vrut-nerez-a2-cast-zavit-zapustna-hl-5-x-70-mm-tx-25-200-ks-v-baleni",
            image: "https://eshop.tarus.cz/uploads/variant/1895/pic/mar.png",
            note: "Malá zápustná hlava, vhodný i do exotických dřevin.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Musí mít prkna pro skryté klipy drážku?",
        a: "U HECO Clipper ani GleitFix ne. Oba se šroubují zespodu prkna. Drážku vyžadují jiné typy klipů, které se zasouvají z boku.",
      },
      {
        q: "Dá se jedno prkno později vyměnit?",
        a: "U GleitFixu výrobce uvádí, že při spáře 8 mm ano. HECO Clipper lze rozebrat bez poškození prken.",
      },
      {
        q: "Jaké vruty na modřínovou terasu?",
        a: "Nerezové. Pozinkované vruty reagují s tříslovinami v modřínu a kolem hlavy vznikají tmavé skvrny.",
      },
    ],
    status: "pripraveno",
  },
  {
    slug: "kotevni-patka-sloupu-jak-ukotvit",
    kind: "navod",
    title: "Jak ukotvit dřevěný sloup: kotevní patka krok za krokem",
    description:
      "Jak vybrat a osadit kotevní patku pro dřevěný sloup pergoly: patka do betonu nebo stavitelná na hotový základ, rozměry a spojovací materiál.",
    answer:
      "Dřevěný sloup nebetonujte přímo do země, pata by zůstala vlhká a začala hnít. Do čerstvého betonu použijte patku s tyčí (BOVA 14-02), na hotový základ výškově stavitelnou patku (BOVA 14-01). Obě jsou určené pro tlačené sloupy, takže pergola potřebuje ještě zavětrování, například vzpěry.",
    author: robert,
    published: "2026-12-01",
    specializationId: "tesarske-kovani",
    cover: {
      src: "/images/mediazona/patka-cover.jpg",
      alt: "Kotevní patka BOVA 14-02 zabetonovaná v základu a stavitelná patka BOVA 14-01 na základu",
    },
    body: [
      { type: "h2", id: "proc-patka", text: "Proč sloup nekotvit přímo do betonu?" },
      {
        type: "p",
        text: "Pata sloupu v betonu nebo v zemi nemá kam vyschnout a dřevo v trvalém vlhku hnije. Patka oddělí dřevo od země a po dešti může oschnout.",
      },
      { type: "h2", id: "ktera-patka", text: "Kterou patku vybrat?" },
      {
        type: "table",
        caption: "Dvě patky BOVA ve srovnání",
        head: ["", "BV/P 14-02 (tvar U)", "BV/P 14-01 (stavitelná)"],
        rows: [
          ["Uchycení k podkladu", "Zabetonováním tyče", "Šrouby nebo hmoždinkami 10 mm"],
          ["Kdy ji použít", "Základ se teprve betonuje", "Základ je hotový"],
          ["Výškové nastavení", "Ne", "Ano, závitová tyč M24"],
          ["Spoj se sloupem", "Hřebíky 4 mm, vruty, svorníky 12 mm", "Hřebíky 4 mm nebo vruty 10 mm"],
          ["Materiál", "Ocel S235JR, pozink", "Ocel S235JR, pozink"],
        ],
      },
      {
        type: "p",
        text: "U patky 14-02 první číslo označuje vnitřní šířku a druhé šířku bočnice. Patka 100 × 100 má vnitřní šířku 101 mm, takže do ní sloup 100 mm volně zapadne. Bočnice jsou vysoké 125 mm, tyč do betonu měří 250 mm a má průměr 16 nebo 20 mm podle rozměru.",
      },
      { type: "h2", id: "postup-14-02", text: "Jak osadit patku do betonu?" },
      {
        type: "list",
        ordered: true,
        items: [
          "Vyměřte osy sloupů a natáhněte provázek, aby všechny patky byly v jedné linii.",
          "Vybetonujte základ do nezámrzné hloubky podle projektu.",
          "Do čerstvého betonu zasuňte tyč patky. Dno U nechte nad betonem, aby pod sloupem nestála voda. Odsazení ověřte v katalogu únosnosti výrobce.",
          "Vodováhou zkontrolujte svislost bočnic a výšku patek mezi sebou a patky zajistěte, dokud beton neztuhne.",
          "Po vytvrdnutí betonu vložte sloup a spojte ho hřebíky, vruty nebo svorníky podle katalogového listu.",
        ],
      },
      {
        type: "image",
        src: "/images/mediazona/patka-14-02.jpg",
        alt: "Řez základem se zabetonovanou kotevní patkou BOVA 14-02",
        caption: "BOVA 14-02: žebírková tyč je v betonu, sloup drží bočnice. Zdroj: BOVA.",
      },
      { type: "h2", id: "postup-14-01", text: "Jak osadit stavitelnou patku na hotový základ?" },
      {
        type: "p",
        text: "Patku 14-01 přišroubujete k hotovému betonu a výšku srovnáte závitovou tyčí. Hodí se tam, kde základy nejsou ve stejné výšce. Osazení stejného typu patky ukazuje tesař z kanálu LHCH.",
      },
      {
        type: "video",
        youtubeId: "4okzSbmJs0w",
        title: "Montáž stavitelné patky pilíře na sloupek pergoly (video LHCH)",
        duration: "5:30",
        uploadDate: "2020-06-28T15:31:23-07:00",
      },
      {
        type: "image",
        src: "/images/mediazona/patka-14-01.jpg",
        alt: "Stavitelná patka pilíře BOVA 14-01 na betonovém základu",
        caption: "BOVA 14-01: dřevo je nad základem a výška jde srovnat. Zdroj: BOVA.",
      },
      {
        type: "tip",
        title: "Patka sama pergolu neudrží",
        text: "Obě patky jsou určené pro sloupy namáhané tlakem. Proti větru a bočnímu posunu musí konstrukci ztužit vzpěry, pásky nebo napojení na dům. U větších staveb nechte kotvení navrhnout statikem.",
      },
      {
        type: "products",
        title: "Kotevní patky a spojovací materiál",
        items: [
          {
            name: "BOVA Patka pilíře 14-01/200, stavitelná, M24",
            url: "https://eshop.tarus.cz/bova-patka-pilire-200-mm-s-matici-svarenou-110-x-110-m24-14-01-200",
            image: "https://eshop.tarus.cz/uploads/variant/2500/pic/14-01.webp",
            note: "Na hotový základ, s výškovým nastavením.",
          },
          {
            name: "BOVA Patka kotevní 14-02, 100 × 100 mm, tvar U",
            url: "https://eshop.tarus.cz/bova-patka-kotevni-bv-p-100-x-100-mm-zn-tvar-u-14-02-100x100",
            image: "https://eshop.tarus.cz/uploads/variant/6522/pic/14-02a.webp",
            note: "Do čerstvého betonu, tyč 16 mm.",
          },
          {
            name: "BOVA Patka kotevní 14-02, 120 × 120 mm, tvar U",
            url: "https://eshop.tarus.cz/bova-patka-kotevni-bv-p-120-x-120-mm-zn-tvar-u-14-02-120x120",
            image: "https://eshop.tarus.cz/uploads/variant/12423/pic/14-02a.webp",
            note: "Pro sloup 120 mm, tyč 20 mm.",
          },
          {
            name: "Vrut Pan Head 5 × 50, TX 20, 250 ks",
            url: "https://eshop.tarus.cz/vrut-do-tramovych-botek-pan-head-5-x-50-tx-20-250-ks-v-baleni",
            image: "https://eshop.tarus.cz/uploads/variant/2450/pic/wklc.png",
            note: "Plochá hlava do otvorů tesařského kování.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Jakou patku na sloup 100 × 100 mm?",
        a: "Do čerstvého betonu BOVA 14-02 v rozměru 100 × 100. Na hotový základ stavitelnou patku 14-01.",
      },
      {
        q: "Lze patku 14-02 přišroubovat na hotový beton?",
        a: "Ne, je určená k zabetonování. Na hotový základ zvolte patku 14-01, která se kotví šrouby nebo hmoždinkami.",
      },
      {
        q: "Jak vysoko nad terénem má být spodek sloupu?",
        a: "Tak, aby na něj nestříkala voda a nestál v louži. Přesnou výšku určuje typ patky a projekt.",
      },
    ],
    status: "pripraveno",
  },
  {
    slug: "vruty-nebo-hrebiky-do-tesarskeho-kovani",
    kind: "recenze",
    title: "Vruty, nebo kotevní hřebíky do tesařského kování?",
    description:
      "Čím připevnit úhelníky, trámové botky a patky: kroužkové kotevní hřebíky 4 mm, nebo vruty Pan Head 5 mm? Rozdíly a kdy použít co.",
    answer:
      "Použijte spojovací prostředek, který předepisuje výrobce kování nebo statik. Například úhelník BOVA 05-23 počítá s kroužkovými hřebíky 4 mm, vruty nebo svorníky. Hřebíky jsou levnější a ve velkém rychlejší, vruty se hodí do těsných míst a tam, kde se má spoj dát rozebrat.",
    author: robert,
    published: "2026-12-01",
    specializationId: "tesarske-kovani",
    cover: {
      src: "/images/mediazona/kovani-cover.jpg",
      alt: "Vzorek skrytého tesařského spoje s vruty v dřevěném nosníku",
    },
    body: [
      { type: "h2", id: "srovnani", text: "V čem se hřebíky a vruty liší?" },
      {
        type: "table",
        caption: "Kotevní hřebíky a vruty do kování",
        head: ["", "Kotevní hřebíky", "Vruty Pan Head"],
        rows: [
          ["Průměr", "4,0 mm", "5,0 mm"],
          ["Tvar", "Kroužkovaný dřík, hladká hlava", "Plochá hlava, TX 20"],
          ["Montáž", "Kladivo nebo hřebíkovačka", "Aku šroubovák, i v těsném místě"],
          ["Demontáž", "Obtížná", "Snadná"],
          ["Cena za kus", "Nižší", "Vyšší"],
          ["Vhodné pro", "Opakované spoje ve velkém", "Menší akce, opravy, rozebíratelné spoje"],
        ],
      },
      { type: "h2", id: "kdy-hrebiky", text: "Kdy použít kotevní hřebíky?" },
      {
        type: "p",
        text: "Když spojů děláte hodně. Kroužkovaný dřík drží v dřevě lépe než hladký hřebík. Na ruční práci se prodávají volně ložené, do hřebíkovačky páskované se sklonem 34°.",
      },
      {
        type: "image",
        src: "/images/mediazona/uhelnik-05-23.jpg",
        alt: "Úhelník BOVA 05-23 ve spoji dvou trámů",
        caption: "Úhelník BOVA 90 × 105 × 105 × 3 mm s prolisem. Zdroj: BOVA.",
      },
      { type: "h2", id: "kdy-vruty", text: "Kdy použít vruty?" },
      {
        type: "p",
        text: "Když se s kladivem nedostanete ke spoji, když ho chcete později rozebrat nebo když vrut předepisuje projekt. Plochá hlava Pan Head dosedne na plech kování celou plochou.",
      },
      {
        type: "image",
        src: "/images/mediazona/uhelnik-krov.jpg",
        alt: "Úhelník přišroubovaný na sloupku a vaznici krovu",
        caption: "Úhelník ve spoji sloupku a vaznice.",
      },
      { type: "h2", id: "co-nepouzivat", text: "Co do kování nepatří?" },
      {
        type: "p",
        text: "Běžné vruty do dřeva se zápustnou hlavou a hladké stavební hřebíky. Zápustná hlava na plech nedosedne a únosnosti v katalogu výrobce platí jen pro předepsaný spojovací materiál.",
      },
      {
        type: "tip",
        title: "Kolik otvorů obsadit",
        text: "Počet hřebíků nebo vrutů určuje katalog únosnosti nebo statický výpočet. Najdete ho u výrobku v e-shopu mezi dokumenty.",
      },
      {
        type: "products",
        items: [
          {
            name: "ANKER konvexní hřebík 4,0 × 40 mm, 5 kg",
            url: "https://eshop.tarus.cz/anker-konvexni-hrebik-4-0-4-5-x-40mm-pz-5-kg-v-baleni",
            image: "https://eshop.tarus.cz/uploads/variant/3273/pic/anker.png",
            note: "Kroužkovaný, pozinkovaný, na ruční montáž.",
          },
          {
            name: "Hřebík TARUS ANKER 4 × 40 Zn, páskovaný 34°, 1 400 ks",
            url: "https://eshop.tarus.cz/hrebik-tarus-anker-4-x-40-zn-1-400-ks-v-baleni-sklon-34-stupnu-paskovane",
            image: "https://eshop.tarus.cz/uploads/variant/12603/pic/anker3.jpg",
            note: "Do hřebíkovačky, hlava 8 mm.",
          },
          {
            name: "Vrut Pan Head 5 × 40, TX 20, 250 ks",
            url: "https://eshop.tarus.cz/vrut-do-tramovych-botek-pan-head-5-x-40-tx-20-250-ks-v-baleni",
            image: "https://eshop.tarus.cz/uploads/variant/2451/pic/wklc.png",
            note: "Pro úhelníky a trámové botky.",
          },
          {
            name: "BOVA Úhelník 90 × 105 × 105 × 3 mm s prolisem, 05-23/V",
            url: "https://eshop.tarus.cz/bova-uhelnik-90-x-105-x-105-x-3-mm-s-prolisem-05-23-v",
            image: "https://eshop.tarus.cz/uploads/variant/1025/pic/05-23v.png",
            note: "Pro spoje přenášející velké zatížení, ocel S280GD+Z275.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Můžu v jednom kování kombinovat hřebíky a vruty?",
        a: "Jen když to výrobce kování nebo statik výslovně připouští. Mají jinou tuhost a nemusí se na přenosu zatížení podílet stejně.",
      },
      {
        q: "Stačí do úhelníku obyčejné vruty do dřeva?",
        a: "Ne. Zápustná hlava v otvoru plechu správně nedosedne a únosnost z katalogu pro takový spoj neplatí.",
      },
    ],
    status: "pripraveno",
  },
  {
    slug: "centralni-sklad-olomouc-expedice-24-hodin",
    kind: "novinka",
    title: "Centrální sklad v Olomouci: jak zvládáme expedici do 24 hodin",
    description:
      "Jak funguje centrální sklad TARUS v Olomouci, co dodáme do 24 hodin a jak v e-shopu poznáte zboží skladem.",
    answer:
      "Materiál pro dřevostavby a šikmé střechy expedujeme z centrálního skladu v Olomouci. Zboží skladem doručíme po celé České republice do 24 hodin a kompletní objednávku připravíme na jednu paletu. Položky na objednávku mají v e-shopu uvedenou delší dobu dodání.",
    author: robert,
    published: "2026-12-01",
    cover: {
      src: "/images/mediazona/sklad-cover.jpg",
      alt: "Budova centrálního skladu TARUS",
    },
    body: [
      { type: "h2", id: "proc-jeden-sklad", text: "Proč jeden centrální sklad?" },
      {
        type: "p",
        text: "Nový centrální sklad jsme spustili v roce 2025. Když materiál leží na jednom místě, vychystáme celou objednávku najednou a odjede jako jedna zásilka. Realizační firma na stavbě přebírá jednou, místo aby čekala na několik dodávek v různých dnech.",
      },
      { type: "h2", id: "co-do-24-hodin", text: "Co doručíme do 24 hodin?" },
      {
        type: "p",
        text: "Zboží, které máme skladem, a to je 90 % sortimentu. V e-shopu ho poznáte podle označení „Skladem“ a „Odesíláme ihned“ i s počtem kusů. Položky na objednávku mají u sebe dobu dodání, nejčastěji 4 až 5 dnů.",
      },
      {
        type: "tip",
        title: "Jak objednat, aby to dorazilo včas",
        text: "Uveďte přesnou adresu stavby, kontakt na přebírajícího a omezení příjezdu, třeba šířku cesty, nosnost nebo čas. Ušetříte si telefonování a zdržení. Když je v objednávce položka s delším dodáním, napište nám, jestli má zbytek odjet dřív.",
      },
      { type: "h2", id: "osobni-odber", text: "Kde si materiál vyzvednout osobně?" },
      {
        type: "list",
        items: [
          "Olomouc: Pavelkova 1210/10b, telefon +420 778 505 327.",
          "Krnov: nám. Minoritů 2194/9, telefon +420 736 631 321.",
        ],
      },
    ],
    faq: [
      {
        q: "Doručujete po celé České republice?",
        a: "Ano. Z centrálního skladu v Olomouci rozvážíme po celé České republice.",
      },
      {
        q: "Jak poznám, že je zboží skladem?",
        a: "U produktu v e-shopu je označení „Skladem“ a počet kusů. Zboží na objednávku má uvedenou dobu dodání.",
      },
    ],
    status: "pripraveno",
  },
  {
    slug: "spoustime-mediazonu",
    kind: "novinka",
    title: "Spouštíme Mediazónu: rady z praxe, návody a novinky na jednom místě",
    description:
      "Nová sekce webu TARUS: porovnání materiálů, návody na montáž, recenze produktů a novinky z firmy. Krátce a s odkazem na produkt.",
    answer:
      "Mediazóna je nová sekce webu TARUS. Najdete v ní porovnání materiálů, návody na montáž, recenze produktů a novinky z firmy. Vycházíme z dotazů, které řešíme se zákazníky na prodejně a na stavbách.",
    author: robert,
    published: "2026-12-01",
    cover: {
      src: "/images/mediazona/mediazona-cover.jpg",
      alt: "Tým TARUS před prodejnou",
    },
    body: [
      { type: "h2", id: "co-najdete", text: "Co v Mediazóně najdete?" },
      {
        type: "list",
        items: [
          "Návody: jak vybrat a osadit kotevní patku nebo jak skrytě uchytit terasová prkna.",
          "Recenze a porovnání: parozábrana proti parobrzdě, vruty proti kotevním hřebíkům.",
          "Novinky: nové produkty skladem a dění v TARUS.",
        ],
      },
      {
        type: "p",
        text: "Každý článek začíná krátkou odpovědí. Technické hodnoty přebíráme z technických listů výrobců a u doporučených produktů najdete odkaz přímo do e-shopu.",
      },
      { type: "h2", id: "dotaz", text: "Máte téma, které bychom měli rozebrat?" },
      {
        type: "p",
        text: "Napište nám na obchod@tarus.cz. Z nejčastějších dotazů připravíme další články.",
      },
    ],
    status: "pripraveno",
  },
];

// Na produkci (Vercel, větev main) jsou vidět jen publikované články. V náhledu
// a lokálně se zobrazí všechny, aby šly zkontrolovat.
function isVisible(a: Article) {
  return a.status === "publikovano" || process.env.VERCEL_ENV !== "production";
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug && isVisible(a));
}

// Nejnovější první.
export function getArticles() {
  return articles.filter(isVisible).sort((a, b) => b.published.localeCompare(a.published));
}

export function withUtm(url: string, slug: string) {
  return `${url}${url.includes("?") ? "&" : "?"}${mediazonaConfig.utm(slug)}`;
}

// ~200 slov za minutu (český odborný text).
export function readingMinutes(article: Article) {
  const words = [
    article.answer,
    ...article.body.flatMap((b) => {
      if (b.type === "p" || b.type === "h2") return [b.text];
      if (b.type === "tip") return [b.text];
      if (b.type === "list") return b.items;
      if (b.type === "table") return b.rows.flat();
      return [];
    }),
    ...(article.faq ?? []).flatMap((f) => [f.q, f.a]),
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("cs-CZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
