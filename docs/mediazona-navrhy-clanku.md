# Mediazóna – 3 nové články ke schválení

Připraveno 3. 12. 2026 na větvi `mediazona-nahled`. Všechny tři články mají
`status: "pripraveno"`. Jsou vidět jen v náhledu (Vercel preview a lokálně),
na produkci se nezobrazí, dokud se status nezmění na `"publikovano"`.

| # | Článek | URL v náhledu | Typ |
|---|--------|---------------|-----|
| 1 | Zemní vruty místo betonu: jak vybrat délku a založit pergolu, plot nebo terasu | `/mediazona/zemni-vruty-misto-betonu` | Návod |
| 2 | TARUS TAPE: kterou lepicí pásku na parozábranu, difuzní fólii a fasádu | `/mediazona/tarus-tape-ktera-paska-na-co` | Recenze a porovnání |
| 3 | Nerez A2, nebo A4? Jaké vruty na terasu, molo a k bazénu | `/mediazona/nerez-a2-nebo-a4-terasa-molo-bazen` | Recenze a porovnání |

Zdroje: produktové stránky a technické listy na eshop.tarus.cz (popisy, rozměry,
UV odolnost, teploty), výkresy zemních vrutů TARUS M, YouTube kanál TARUS.
Ceny v článcích záměrně nejsou, aby nezastarávaly.

---

## 1. Zemní vruty místo betonu

**Proč tento článek:** Zemní vruty jsou na e-shopu samostatná kategorie a
je to téma, které lidé hledají (pergola, plot, zahradní domek bez betonu).
Navazuje na článek o kotevní patce sloupu.

**Média, která už v článku jsou:**
- Cover `public/images/mediazona/zemni-vruty-cover.jpg` (1200 × 630). Je složený
  z renderu vrutu z technického listu TARUS a z textu.
- Rámeček „video připravujeme“. Nejlepší cizí video na YouTube („Založení
  pergoly a plotu na zemní vruty“, Hustej Vercajk) má štítek placené propagace,
  nejspíš konkurenční značky vrutů, proto jsem ho nepoužil.
- Produktové karty se 4 délkami a odkazem na celou kategorii.

**Co nafotit (nahradí cover a doplní článek):**
| Soubor | Záběr | Alt text |
|--------|-------|----------|
| `zemni-vruty-cover.jpg` | Řada zemních vrutů TARUS opřených o paletu ve skladu, logo čitelné | Zemní vruty TARUS M různých délek ve skladu v Olomouci |
| `zemni-vruty-priruba.jpg` (1200 × 800) | Detail příruby shora s otvory a maticí | Šestihranná příruba zemního vrutu s otvory pro kotvení |
| `zemni-vruty-pergola.jpg` (1200 × 800) | Hotová pergola nebo terasa zákazníka na vrutech | Pergola založená na zemních vrutech TARUS bez betonu |

**Video k natočení (nutné, jinak zůstane rámeček):** 60–90 s, vertikálně i na šířku.
1. Robert drží vrut 1000 mm, řekne k čemu je (5 s).
2. Zašroubování montážní tyčí, kontrola vodováhou ze dvou stran (40 s).
3. Příruba v úrovni, nasazení patky pro sloup, přišroubování (20 s).
4. Závěr: „Délku vám poradíme, napište nám“ (5 s).

**Otázky na Roberta:**
- [ ] Co zákazníci montují na přírubu? Pasuje stavitelná patka BOVA 14-01 s M24 do středové matice vrutu, nebo se patka vrtá / používá adaptér? Podle odpovědi doplnit do článku konkrétní patku (teď tam záměrně žádná není).
- [ ] Půjčujete nebo prodáváte montážní tyč / instalační kříž? Na e-shopu jsem je nenašel. Když ano, přidat do produktů.
- [ ] Souhlasí orientační délky v tabulce (plot 800, pergola 1000, terasa 1200, svah 1600+)?
- [ ] Technický list `zemni-vrut.pdf` má u všech velikostí stejnou tabulku (délka 1200, tloušťka 3,5, frézování 610) a u 2500 mm je na výkresu M16 místo M24. Opravit na e-shopu? V článku jsem bral rozměry z názvů produktů a z výkresů.
- [ ] TL uvádí „8 velikostí“, e-shop má 6 × MTR M + samostatný vrut 68 × 650 (není skladem). Zmínit i ten?
- [ ] TL tvrdí, že stavby na vrutech „splňují status dočasné stavby“. Do článku jsem to nedal, je to právní tvrzení. Chcete ho tam?

---

## 2. TARUS TAPE: kterou pásku na co

**Proč tento článek:** Vlastní značka, 7 typů pásek, které se zákazníkům
pletou. Článek prodává celou řadu, ne jednu pásku, a navazuje na článek o
membránách (ten řeší fólie, tento spoje).

**Média, která už v článku jsou:**
- Cover `pasky-cover.jpg`: skutečná fotka střechy s fólií TARUS a kontralatěmi
  (z `public/images/realizace/roof.jpg`).
- Obrázek `pasky-rada.jpg` (1200 × 800): 6 pásek s popisky, složeno z
  produktových fotek e-shopu. AI obrázky z e-shopu (`gemini-generated-*`)
  jsem záměrně nepoužil.
- Video TARUS TAPE TOP z kanálu TARUS (`nU-5KWXMChg`, 29 s).
- 7 produktových karet ve dvou blocích (vnitřní / vnější strana).

**Co nafotit:**
| Soubor | Záběr | Alt text |
|--------|-------|----------|
| `pasky-roh-corner.jpg` (1200 × 800) | TAPE CORNER v koutě u okna, půlka papíru ještě na pásce | Přeložená páska TARUS TAPE CORNER při lepení parozábrany v rohu u okna |
| `pasky-thermo-kontralat.jpg` (1200 × 800) | TAPE THERMO na fólii, kontralať přiložená, hřebík prochází | Páska TARUS TAPE THERMO pod kontralatí utěsňuje průnik hřebíku |

**Videa k natočení (krátká, 20–30 s jako TAPE TOP):**
- TAPE THERMO pod kontralatí: nalepit na fólii, přiložit lať, přibít, ukázat řez.
- TAPE CORNER do rohu: sundat první půlku papíru, usadit, sundat druhou.
- TAPE EXTREME v zimě: lepení venku na lešení, bez krycího papíru (WHITE QUICK).

**Otázky na Roberta:**
- [ ] Od jaké teploty se dají pásky lepit (TOP, WIDE, CORNER, EXTREME)? E-shop u EXTREME uvádí „odolnost povětrnosti do −10 °C“, ne teplotu lepení. V článku teď píšu jen „podle technického listu“.
- [ ] Chybí na e-shopu technický list u TAPE WIDE a EXTREME WHITE QUICK. Doplnit?
- [ ] Zmínit i TARUS TAPE ROOF WHITE (je v doporučených u TAPE TOP)?

---

## 3. Nerez A2, nebo A4?

**Proč tento článek:** Podporuje specializaci Nerez na tarus.cz a odpovídá na
otázku, kterou zákazníci řeší u teras a bazénů. Na e-shopu je A2 i A4
(terasové vruty, bimetal CABRI, GleitFix AE).

**Média, která už v článku jsou:**
- Cover `nerez-cover.jpg`: molo (stejná fotka jako u specializace Nerez).
- Obrázek `nerez-a2-a4.jpg` (1200 × 800): vrut A2 a A4 vedle sebe s popisky,
  složeno z produktových fotek e-shopu.
- Rámeček „video připravujeme“, viz scénář níže.
- 6 produktových karet (A2 a A4).
- Pozor: vrut CABRI bimetal je podle e-shopu na spoj dřevo–ocel (ocel do 6 mm), ne do tvrdého dřeva. V článku je to tak popsané.

**Video k natočení (nutné, jinak zůstane rámeček):** asi 2 min, Robert ve skladu.
1. Úvod: „A2, nebo A4? Ukážu rozdíl na vzorcích“ (10 s).
2. V ruce vrut A2 a A4: na pohled stejné, rozdíl je v molybdenu (30 s).
3. Kam A2: terasa, fasáda, modřín (20 s). Kam A4: bazén, molo, sůl (20 s).
4. CABRI bimetal A4: prkno přímo na ocelový profil, provrtání bez předvrtání (30 s).
5. Nerez nemíchat s pozinkem, ukázka zrezivělého spoje, pokud je (20 s).
6. Závěr s odkazem na e-shop (10 s).

Po nahrání doplnit do článku `youtubeId`, `duration` a `uploadDate`.

**Co nafotit:**
| Soubor | Záběr | Alt text |
|--------|-------|----------|
| `nerez-cover.jpg` | Ideálně terasa u bazénu od zákazníka (místo stockového mola) | Terasa u bazénu přišroubovaná nerezovými vruty A4 |
| `nerez-ocel.jpg` (1200 × 800) | Prkno přišroubované vrutem CABRI k ocelovému profilu | Terasové prkno přišroubované k ocelovému nosníku vrutem CABRI bimetal A4 |

**Otázky na Roberta:**
- [ ] Jsou A2 vruty na e-shopu z oceli 1.4301, nebo jiné A2 (např. 1.4567)? Ať sedí tabulka.
- [ ] Máte A4 vruty skladem? Teď jsou všechny A4 s dodáním 4–5 dní.
- [ ] Chcete doplnit nerezové kování (úhelníky, patky A4), pokud ho vedete?

---

## Postup publikace po schválení

1. Zapracovat odpovědi z otázek výše do `data/mediazona.ts`.
2. Nahradit nebo doplnit fotky v `public/images/mediazona/` (stejné názvy souborů = není třeba měnit kód).
3. U článků 1 a 3 doplnit `youtubeId`, `duration` a `uploadDate` natočeného videa.
4. U schválených článků změnit `status: "pripraveno"` na `"publikovano"` a `published` na skutečný den vydání.
5. Commit, push, merge do `main`.
