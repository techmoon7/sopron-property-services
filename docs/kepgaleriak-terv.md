# Képgalériák átnézése – felmérés és terv

Állapot: **kész** (2026-12-01): jóváhagyva a lent rögzített döntésekkel, megvalósítva és ellenőrizve. Branch: `kepgaleriak-atnezese` (a `main` `c766678` commitjából). A weboldalhoz még nem nyúltam. Merge a `main`-be csak a tulajdonos engedélyével.

## Mit néztem meg és hogyan

- **Mind a 85 egyedi képet** megnéztem saját szememmel, amely a weboldalon galériában, kártyán vagy fő képként szerepel. Számozott kontaktlapokon néztem át őket, a kétes képeket nagyítva is.
  - Forrásaik: a 19 oldal HTML-je mindkét nyelven, valamint a `script.js` galériaadatai (a főoldal 4 szolgáltatásgalériája és 6 munkapélda-galériája).
  - Egy további kép, a `paint-showcase-galaxy-night-mural.jpg`, csak a „fesd át a falat” interaktív effekt absztrakt textúrája; nem helyszínfotó, ezért marad.
- **Szempontok:**
  - illik-e Sopronhoz / Közép-Európához (építészet, növényzet, éghajlat, a konnektorok és ablakok típusa);
  - jó-e a minősége (élesség, fény, torzulás);
  - illik-e a galéria többi képéhez.
- **Gépi ellenőrzés:** megkerestem a képek közötti ismétlődéseket is.

## Összefoglaló

**13 kép kikerül, 72 marad.**

| Ok | Képek |
|---|---|
| Nem Sopron: trópusi / mediterrán | `garden-maintenance-hero-garden` (frangipáni, pálma; a kertoldal fő képe), `courtyard-garden-2` (banánpálma; a kerti galéria 9/10-es „Fertig” képe) |
| Nem Sopron: felhőkarcolós nagyváros | `airbnb-bedroom`, `gallery-airbnb-after-4` |
| Nem Sopron: amerikai ház / iroda | `finished-room-1` (a főoldal fő képe is!), `finished-room-2`, `gallery-drywall-after-1`, `gallery-handyman-before-2`, `gallery-office-before-2`, `office-before-touchup-matched` (ez ráadásul erősen zöld színtorzulású) |
| Nem illik a kártyához / galériához | `garden-maintenance-residential-hedge` (ipari magasnyomású mosás a „Wege und Pflaster reinigen” kártyán) |
| Ismétlés / gyenge tartalom | `gallery-drywall-process-3` (ugyanaz a jelenet, mint a process-2, közvetlenül utána), `gallery-drywall-process-5` (szinte üres fehér fal) |

**Megjegyzések a maradó képekhez:**
- A `gallery-airbnb-after-2` és az `office-finished-3` valószínűleg 3D-látványterv, nem fotó; stílusban illenek, ezért maradnak.
- Az `office-process-wall-touchup` és a `painting-wall-repairs-trowel-finish` ugyanaz a fotó, más vágással; különböző oldalakon szerepelnek, egy oldalon belül nem ismétlődnek.

## 1. A kieső képek pótlása – csak a meglévő, Sopronhoz illő képekből (új kép nincs)

| Hol | Most | Javasolt csere (meglévő kép) |
|---|---|---|
| Főoldal fő képe (DE+HU) | `finished-room-1` | `apartment-wall-refresh` (üres, frissen festett európai szoba; ez már most az oldal megosztási képe) |
| Kertoldal fő képe (DE+HU) | `garden-maintenance-hero-garden` | `courtyard-garden-1` (macskaköves, osztrák–magyar jellegű belső udvar) |
| Főoldal: Festés munkapélda- és galériakártya borító | `finished-room-1` | `cleaning-services-move-out-room` |
| Főoldal: Gipszkarton munkapélda- és galériakártya borító | `finished-room-2` | `property-maintenance-drywall-sanding` (már most a gipszkarton-szolgáltatás borítója) |
| Főoldal: Kert munkapélda- és galériakártya borító | `garden-maintenance-hero-garden` | `courtyard-garden-3` |
| Főoldal: Átadás munkapélda-kártya borító | `airbnb-bedroom` | `gallery-handyman-after-5` |
| Főoldal: „Büro … vor einem Besuch” helyzetkártya | `office-before-touchup-matched` | `gallery-office-before-1` |
| Airbnb oldal kis kártya „Schlafzimmer bereit für Gäste” | `airbnb-bedroom` | `gallery-airbnb-after-3` (kárpitozott ágy, európai konnektorok) |
| Kertoldal kis kártya „Wege und Pflaster reinigen” | `garden-maintenance-residential-hedge` | `courtyard-garden-3` (tiszta, kövezett udvar), vagy a kártya törlése – lásd a 4. kérdést |

A kicserélt helyeken a kép `alt` szövege a régi képet írta le, ezért az új képhez igazítom, mindkét nyelven.

## 2. Galériák a csere után (főoldal, „Visueller Arbeitsablauf” / „Képes munkafolyamat”)

| Galéria | Most | Kikerül | Pótlás meglévő képből | Utána (előtte / munka / kész) |
|---|---|---|---|---|
| Festés (szolgáltatáskártya + munkapélda) | 10 (2/4/4) | `finished-room-1`, `finished-room-2`, `airbnb-bedroom` | kész: `cleaning-services-move-out-room` | **8** (2/4/2) |
| Gipszkarton | 10 (3/6/1) | `gallery-drywall-after-1`, `-process-3`, `-process-5` | kész: `apartment-wall-refresh` (sima, kész fal konnektorokkal) | **8** (3/4/1) |
| Kert | 10 (3/4/3) | `courtyard-garden-2` | – | **9** (3/4/2) |
| Ezermester / Átadás | 10 (2/2/6) | `gallery-handyman-before-2` | előtte: `handyman-before-matched` | **10** (2/2/6) |
| Airbnb | 10 (1/1/8) | `finished-room-1`, `finished-room-2`, `airbnb-bedroom`, `gallery-airbnb-after-4` | előtte: `airbnb-before-turnover-matched`; munka: `cleaning-services-floor-sweeping`, `cleaning-services-apartment-counter` | **9** (2/3/4) |
| Iroda | 10 (2/2/6) | `gallery-office-before-2` | – | **9** (1/2/6) |

- **Egyik galéria sem ürül ki:** a legkisebb 8 képes marad. Az Airbnb-galéria pótlás nélkül 6 képre fogyna, és csak 1 „előtte” és 1 „munka közben” kép maradna benne, ezért ott 3 meglévő képet javaslok hozzá.
- **A képszámláló feliratok** („Galerie mit 11 Fotos”, „10 Fotos · 4 Arbeitsschritte” stb.) statikusan vannak a HTML-ben. Már most sem egyeznek: 3 galériakártya 11 képet ír, a galériák 10 képesek. A tényleges számra javítom őket, és a teszt ellenőrzi az egyezést.

## 3. Őszintébb címek és feliratok (javaslat, DE / HU)

A képek nem ugyanannak a helynek az előtte–utána sorozatai, hanem jellemző példák. Ahol a szöveg mást ígér:

| Hol | Most (DE / HU) | Javasolt (DE / HU) |
|---|---|---|
| Galéria fejléce (minden galéria) | „Visueller Arbeitsablauf” / „Képes munkafolyamat” | galériánként saját cím, lásd lent |
| Fázis-címke minden képen | „Vorher / Arbeitsschritt / Fertig” / „Előtte / Munkafolyamat / Kész állapot” | „Ausgangslage (Beispiel) / Arbeitsschritt (Beispiel) / Ergebnis (Beispiel)” / „Kiindulás (példa) / Munkafázis (példa) / Eredmény (példa)” |
| Új egysoros megjegyzés a galériában | – | „Die Bilder stammen aus verschiedenen Objekten und zeigen keinen einzelnen Auftrag.” / „A képek különböző helyszínekről származnak, nem egyetlen munkát mutatnak.” |
| Galériakártyák alszövege (Képes munkafolyamatok) | „Vorher, während der Arbeit und fertig – ausschließlich für diese Leistung zusammengestellt.” / „Kiindulás, munka közben és kész állapot – csak ehhez a munkatípushoz válogatva.” | „Beispielbilder zu Ausgangslage, Arbeitsschritten und Ergebnis – aus verschiedenen Objekten.” / „Példaképek a kiindulásról, a munkafázisokról és az eredményről – különböző helyszínekről.” |
| A szakasz bevezetője | „Stöbern Sie in Bildserien, sortiert nach Leistung. Jede Serie öffnet sich in einer eigenen Galerie – …” / „Böngéssze a szolgáltatások szerint csoportosított képsorozatokat. …” | „Stöbern Sie in Beispielbildern, sortiert nach Leistung. Jede Auswahl öffnet sich in einer eigenen Galerie; die Bilder stammen aus verschiedenen Objekten.” / „Böngésszen a szolgáltatások szerint csoportosított példaképek között. Mindegyik válogatás külön galériában nyílik meg; a képek különböző helyszínekről származnak.” |
| „Különbség” szakasz a főoldalon (1 kép, a változást ígéri) | „Vom verwilderten Hof zum einladenden Eingang. Eine realistische Veränderung im Außenbereich: Wo hohes Gras und müde Pflanzen standen, entsteht ein gepflegter erster Eindruck.” / „Az elburjánzott udvarból barátságos bejárat. Valószerű kültéri változás: a magas fű és a megfáradt növényzet helyén ápolt első benyomás.” | „Beispiel für einen gepflegten Außenbereich. So kann ein Hof oder Eingang nach Mähen, Rückschnitt und Aufräumen aussehen.” / „Példa rendezett kültérre. Így festhet egy udvar vagy bejárat nyírás, metszés és rendrakás után.” |
| Takarítás oldal csúszkája (az „előtte” ugyanaz a fotó, CSS-sel „koszosítva”) | „Vorher / Nachher” / „Előtte / Utána” | „Vorher (simuliert) / Nachher” / „Előtte (szimulált) / Utána” |

**Galériacímek** (a galéria fejlécében és a „Képes munkafolyamatok” kártyáin):

| Galéria | DE | HU |
|---|---|---|
| Festés | Beispiele: Wandreparatur und Anstrich | Példák: faljavítás és festés |
| Gipszkarton | Beispiele: Trockenbau und Spachteln | Példák: gipszkarton és glettelés |
| Kert | Beispiele für gepflegte Außenbereiche | Példák rendezett kültérre |
| Airbnb | Beispiele: Wohnungen vor der Gästeankunft | Példák: lakások vendégérkezés előtt |
| Iroda | Beispiele: Büroräume vor einem Besuch | Példák: irodák vendégfogadás előtt |
| Ezermester / Átadás | Beispiele: Kleinreparaturen und Montagen | Példák: apró javítások és szerelések |

A **munkapélda-kártyák** („Anschauliche Arbeitsbeispiele”) saját címe és szövege marad: a szakasz fejléce már kimondja, hogy ezek nem saját referenciamunkák. Lásd a 3. kérdést.

## 4. Kérdések

1. **Szövegek:** jók-e a 3. pont javasolt szövegei? (Alapértelmezés: igen, ahogy fent.)
2. **Pótlások:** jók-e az 1. és 2. pont cseréi, különösen a főoldal új fő képe (`apartment-wall-refresh`)? (Alapértelmezés: igen.)
3. **Munkapélda-kártyák:** a kártyákon olyan helyjelölők is vannak, mint „Hof und Eingang in Sopron” vagy „Mietwohnung in Sopron”. Ezek azt sugallhatják, hogy a képek soproni munkák. Maradjanak, vagy legyen belőlük pl. „Typisch: Hof und Eingang” / „Jellemző: udvar és bejárat”? (Alapértelmezés: maradnak, mert a szakasz fejléce már tisztázza.)
4. **„Wege und Pflaster reinigen” kártya:** csere a `courtyard-garden-3` képre, vagy a kártya törlése? (Alapértelmezés: csere.)
5. **A kieső képfájlok:** törlődjenek-e a repóból (a webp-változatokkal együtt, a `docs/IMAGE_ASSET_REGISTER.md` és a `scripts/image-manifest.json` frissítésével), hogy ne kerüljenek ki a weboldalra? (Alapértelmezés: törlés, mert a git-történetben megmaradnak.)

## Döntések (a tulajdonostól, 2026-12-01)

1. A szövegek a javaslat szerint, egy eltéréssel: a fázis-címkék mellé **nem** kerül „(Beispiel)” / „(példa)”, és külön megjegyzés-sor sincs. A galéria fejléce galériánként saját cím, a bevezető **egyszer** mondja ki, hogy a képek különböző helyszínekről származó példák. Fázis-címkék: „Ausgangslage / Arbeitsschritt / Ergebnis” és „Kiindulás / Munkafázis / Eredmény”. A takarítás csúszkán marad az „Vorher (simuliert)” / „Előtte (szimulált)”.
2. A pótlások a javaslat szerint, a főoldal új fő képével (`apartment-wall-refresh`) együtt. A fő kép „fesd át a falat” effektjének festhető területe az új kép falára lett igazítva, a konnektorok kizárva.
3. A munkapélda-kártyák helyjelölői általánosak, „Sopron” nélkül (pl. „Hof und Eingang” / „Udvar és bejárat”).
4. „Wege und Pflaster reinigen”: képcsere (`courtyard-garden-3`).
5. A kieső képfájlok törölve, a nyilvántartásokkal együtt.

## 5. Ellenőrzés (a jóváhagyás után)

- `seo-audit.mjs` bővítése:
  - a kikerült képek sehol nem szerepelhetnek;
  - a galériák képszámláló feliratai egyeznek a tényleges képszámmal;
  - minden galériakép létezik.

  A bővítést negatív teszttel is ellenőrzöm.
- `quote-form-tests.mjs`, `node --check`, `git diff --check`, a `pages.yml` build-lépése és a teljes linkbejárás.
- **Képernyőképek a régi és az új változatról**, mobilon (390×844, 844×390) és asztalon (1366×900), JS-sel és JS nélkül. Eltérés csak a cserélt képeknél és a módosított szövegeknél lehet.
- **Minden galériát megnyitok böngészőben**, mindkét nyelven: a képszám egyezik, minden kép betölt, és a feliratok a jóváhagyott szövegek.

## 6. A 85 kép részletes táblázata

Oszlopok: sorszám; fájl; hol szerepel (az oldalak DE és HU változata együtt; „főoldali … galéria” = a `script.js`-ből megnyíló galéria); mit ábrázol; illik-e Sopronhoz / Közép-Európához; minőség; illik-e a galériához; javaslat és indoklás.

| # | Fájl | Hol | Mit ábrázol | Sopron / KE | Minőség | Galériához | Javaslat |
|---|---|---|---|---|---|---|---|
| 1 | `airbnb-bedroom.jpg` | Airbnb kis kártya („Schlafzimmer bereit für…”); Főoldal munkapélda-kártya; főoldali Festés-galéria (kész); főoldali Airbnb-galéria (kész); Átadás munkapélda borító; Átadás munkapélda projektadat „utána” — mindkét nyelven | Hálószoba padlótól mennyezetig érő ablakkal, kint felhőkarcolós nagyvárosi látkép | NEM | jó | igen | **KIKERÜL** – A felhőkarcolós nagyvárosi kilátás nyilvánvalóan nem Sopron. |
| 2 | `airbnb-before-turnover-matched.jpg` | Airbnb nagy kártya („Vor dem Wechsel…”); Főoldal „Ismerős helyzetek” kártya; Airbnb-galéria projektadat „előtte” — mindkét nyelven | Gyűrött ágynemű, csíkos ruha egy ágyon | igen (semleges) | jó | igen | **MARAD** – Semleges belső, jól mutatja a vendégváltás előtti állapotot. |
| 3 | `airbnb-living-room.jpg` | Airbnb fő kép; Airbnb nagy kártya („Wohnzimmer bereit für…”); Főoldal munkapélda-kártya; Főoldal galériakártya (Képes munkafolyamatok); Külföldi tulajdonosok nagy kártya; főoldali Festés-galéria (kész); Airbnb-galéria borító; Airbnb-galéria projektadat „utána”; főoldali Airbnb-galéria (kész) — mindkét nyelven | Skandináv stílusú nappali szürke kanapéval, étkezőasztallal | igen | jó | igen | **MARAD** – Közép-európai lakásnak is hihető, rendezett „kész” kép. |
| 4 | `apartment-wall-refresh.jpg` | Főoldal „Ismerős helyzetek” kártya; Külföldi tulajdonosok fő kép — mindkét nyelven | Üres, világoskék falú szoba európai konnektorokkal, függönyös erkélyajtóval | igen | jó | igen | **MARAD** – Hiteles európai lakás; a kiesők pótlására is a legjobb jelölt. |
| 5 | `cleaning-services-apartment-counter.jpg` | Takarítás nagy kártya („Küche und Oberflächen…”) — mindkét nyelven | Kesztyűs kéz márvány pultot töröl | igen (semleges) | jó | igen | **MARAD** – Semleges, éles részletkép. |
| 6 | `cleaning-services-floor-sweeping.jpg` | Takarítás kis kártya („Böden und Staub…”) — mindkét nyelven | Porszívózás mintás szőnyegen | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis-kép. |
| 7 | `cleaning-services-hero-kitchen.jpg` | Takarítás kis kártya („Echte Wohnsituationen Kein…”) — mindkét nyelven | Régi tűzhely, csempe, polc növényekkel (álló kép) | igen | jó | igen | **MARAD** – Hétköznapi európai konyha. |
| 8 | `cleaning-services-interior.jpg` | Takarítás nagy kártya („Bevor Besuch kommt…”) — mindkét nyelven | Modern nappali betonmennyezettel, klímával, kanapéval | igen | jó | igen | **MARAD** – Közép-kelet-európai újépítésű lakásnak hihető. |
| 9 | `cleaning-services-move-out-room.jpg` | Takarítás fő kép (csúszka); Takarítás csúszka „előtte”; Külföldi tulajdonosok kis kártya — mindkét nyelven | Üres szoba sötét parkettával, erkélyajtóval | igen | jó | igen | **MARAD** – Hiteles európai lakás; pótlásra is jó. |
| 10 | `cleaning-services-office-desk.jpg` | Takarítás kis kártya („Details im Büro…”) — mindkét nyelven | Kéz ceruzatartót tesz egy asztalra | igen (semleges) | jó (sekély mélységélesség) | igen | **MARAD** – Semleges irodai részlet. |
| 11 | `cleaning-services-renovation-vacuum.jpg` | Takarítás kis kártya („Nach der Renovierung…”) — mindkét nyelven | Sárga ipari porszívó csempézett padlón | igen (semleges) | jó | igen | **MARAD** – Semleges felújítás utáni kép. |
| 12 | `courtyard-before-entrance.jpg` | Főoldal „Ismerős helyzetek” kártya; főoldali Kert-galéria (előtte); Kert munkapélda projektadat „előtte” — mindkét nyelven | Régi ház francia ablakai előtt elburjánzott kert | igen | jó | igen | **MARAD** – Közép-európai régi ház, jó „előtte” kép. |
| 13 | `courtyard-before-overgrown-lawn.jpg` | főoldali Kert-galéria (előtte) — mindkét nyelven (JS) | Magas, kiszáradt fű, háttérben cserepes tetők | igen | jó (hátsó fény) | igen | **MARAD** – Európai kertvárosi környezet. |
| 14 | `courtyard-before-overgrown-wall.jpg` | főoldali Kert-galéria (előtte) — mindkét nyelven (JS) | Benőtt ösvény kerítések között | igen | jó, kissé sötét | igen | **MARAD** – Semleges, hihető „előtte” kép. |
| 15 | `courtyard-garden-1.jpg` | Főoldal „Különbség” szakasz; Főoldal szolgáltatáskártya (galériát nyit); Külföldi tulajdonosok nagy kártya; Kert-galéria borító; főoldali Kert-galéria (kész); Kert munkapélda projektadat „utána” — mindkét nyelven | Macskaköves belső udvar boltívvel, cserepes növényekkel, kőkeretes ablakok | igen (nagyon) | jó | igen | **MARAD** – A legjobban illik Sopronhoz (osztrák–magyar udvar); pótlásra is ez a legjobb. |
| 16 | `courtyard-garden-2.jpg` | főoldali Kert-galéria (kész) — mindkét nyelven (JS) | Árkádos kapualj, mögötte udvar banánpálmával | NEM | jó | nem | **KIKERÜL** – A banánpálmás, mediterrán udvar nem Sopron (ez a kerti galéria 9/10-es „Fertig” képe). |
| 17 | `courtyard-garden-3.jpg` | főoldali Kert-galéria (kész) — mindkét nyelven (JS) | Fehér homlokzatú, kövezett udvar virágzó cserepes növényekkel | igen | jó | igen | **MARAD** – Közép-európai városi udvarnak is hihető. |
| 18 | `courtyard-process-green-waste.jpg` | főoldali Kert-galéria (munka közben) — mindkét nyelven (JS) | Rozsdás talicska levágott növényekkel, kék ég | igen | jó | igen | **MARAD** – Semleges, hiteles kerti munkakép. |
| 19 | `courtyard-process-hedge-trimming.jpg` | Karbantartás kis kártya; főoldali Kert-galéria (munka közben) — mindkét nyelven | Sövény nyírása kézi ollóval, közeli | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 20 | `courtyard-process-mowing.jpg` | főoldali Kert-galéria (munka közben) — mindkét nyelven (JS) | Piros fűnyíró zöld gyepen, közeli | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 21 | `courtyard-process-shrub-pruning.jpg` | főoldali Kert-galéria (munka közben) — mindkét nyelven (JS) | Cserje metszése zöld metszőollóval | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 22 | `drywall-before-matched.jpg` | főoldali Gipszkarton-galéria (előtte); Gipszkarton munkapélda projektadat „előtte” — mindkét nyelven (JS) | Nyers, vakolt falú folyosó, kilógó vezetékek | igen | jó | igen | **MARAD** – Európai lakás felújítás közben. |
| 23 | `finished-room-1.jpg` | Főoldal fő kép; Főoldal szolgáltatáskártya (galériát nyit); Főoldal munkapélda-kártya; Főoldal galériakártya (Képes munkafolyamatok); Festés-galéria borító; főoldali Festés-galéria (kész); Festés munkapélda borító; Festés munkapélda projektadat „utána”; főoldali Airbnb-galéria (kész) — mindkét nyelven | Üres szoba mennyezeti ventilátorral, toló-emelő ablakokkal, harmonikaajtós gardróbbal | NEM | jó | nem | **KIKERÜL** – Tipikus amerikai családi ház szobája (ventilátor, ablaktípus, amerikai konnektor). |
| 24 | `finished-room-2.jpg` | Főoldal munkapélda-kártya; Főoldal galériakártya (Képes munkafolyamatok); főoldali Festés-galéria (kész); Gipszkarton munkapélda borító; Gipszkarton munkapélda projektadat „utána”; főoldali Airbnb-galéria (kész) — mindkét nyelven | Hosszú, üres folyosó fapadlóval, faajtókkal | NEM | jó | részben | **KIKERÜL** – Amerikai konnektorok és ajtók, észak-amerikai lakás. |
| 25 | `gallery-airbnb-after-1.jpg` | főoldali Airbnb-galéria (kész) — mindkét nyelven (JS) | Nappali zöld bársonykanapéval, nagy ablakkal | igen | jó | igen | **MARAD** – Modern európai lakás. |
| 26 | `gallery-airbnb-after-2.jpg` | főoldali Airbnb-galéria (kész) — mindkét nyelven (JS) | Hálószoba lécezett falpanellel, ovális tükörrel | igen | jó, de valószínűleg 3D-render | igen | **MARAD** – Stílusban illik; megjegyzés: valószínűleg nem fotó, hanem látványterv. |
| 27 | `gallery-airbnb-after-3.jpg` | főoldali Airbnb-galéria (kész) — mindkét nyelven (JS) | Hálószoba kárpitozott ággyal, európai konnektorokkal | igen | jó | igen | **MARAD** – Hiteles európai szálláshely; pótlásra is jó. |
| 28 | `gallery-airbnb-after-4.jpg` | főoldali Airbnb-galéria (kész) — mindkét nyelven (JS) | Nappali sarokkanapéval, az ablakban felhőkarcolók | NEM | jó | igen | **KIKERÜL** – A felhőkarcolós kilátás nem Sopron. |
| 29 | `gallery-airbnb-before-1.jpg` | főoldali Airbnb-galéria (előtte) — mindkét nyelven (JS) | Félhomályos, rendetlen szállodai szoba | igen (semleges) | közepes (sötét) | igen | **MARAD** – Elfogadható „előtte” kép; kissé sötét. |
| 30 | `gallery-airbnb-process-1.jpg` | főoldali Airbnb-galéria (munka közben) — mindkét nyelven (JS) | Fapadló felmosása, mezítlábas láb | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 31 | `gallery-drywall-after-1.jpg` | főoldali Gipszkarton-galéria (kész) — mindkét nyelven (JS) | Napos szoba függönyökkel, fapadlóval, padlószegély-fűtőtesttel | NEM | jó | nem | **KIKERÜL** – Amerikai ház (padlószegély-fűtőtest, toló-emelő ablak). |
| 32 | `gallery-drywall-before-1.jpg` | főoldali Gipszkarton-galéria (előtte) — mindkét nyelven (JS) | Felújítás alatti konyha létrával, letakart padlóval | igen | jó | igen | **MARAD** – Európai lakás felújítás közben. |
| 33 | `gallery-drywall-before-2.jpg` | főoldali Gipszkarton-galéria (előtte) — mindkét nyelven (JS) | Nyers falak, ajtónyílások, lógó vezeték | igen | jó | igen | **MARAD** – Hiteles nyers állapot. |
| 34 | `gallery-drywall-process-1.jpg` | főoldali Gipszkarton-galéria (munka közben) — mindkét nyelven (JS) | Téglafalas szoba létrával, anyagokkal | igen | jó | igen | **MARAD** – Közép-európai téglaépület. |
| 35 | `gallery-drywall-process-2.jpg` | főoldali Gipszkarton-galéria (munka közben) — mindkét nyelven (JS) | Szalagos csavarbehajtó gipszkarton falon, lézervonal | igen (semleges) | jó | igen | **MARAD** – Jó munkafázis-kép. |
| 36 | `gallery-drywall-process-3.jpg` | főoldali Gipszkarton-galéria (munka közben) — mindkét nyelven (JS) | Ugyanaz a csavarbehajtós jelenet közelebbről | igen (semleges) | jó | ismétlés | **KIKERÜL** – Ugyanannak a jelenetnek második felvétele, közvetlenül a process-2 után áll a galériában. |
| 37 | `gallery-drywall-process-4.jpg` | főoldali Gipszkarton-galéria (munka közben) — mindkét nyelven (JS) | Egymásra rakott gipszkartonlapok egy áruházi kocsin | igen (semleges) | jó | részben | **MARAD** – Anyag-kép, elfogadható munkafázis. |
| 38 | `gallery-drywall-process-5.jpg` | főoldali Gipszkarton-galéria (munka közben) — mindkét nyelven (JS) | Szinte teljesen üres fehér fal két konnektorral | igen | gyenge (alig van rajta valami) | nem | **KIKERÜL** – Alig mutat valamit, és „munkafázis” címke alatt „kész fal” felirattal ellentmondásos. |
| 39 | `gallery-drywall-process-6.jpg` | főoldali Gipszkarton-galéria (munka közben) — mindkét nyelven (JS) | Munkás védőruhában glettel egy gipszkarton falat | igen | jó | igen | **MARAD** – Jó, hiteles munkafázis. |
| 40 | `gallery-handyman-after-1.jpg` | főoldali Ezermester-galéria (kész) — mindkét nyelven (JS) | Fehér fali polcrendszer dísztárgyakkal, növénnyel | igen (semleges) | jó | igen | **MARAD** – Semleges, rendezett eredmény. |
| 41 | `gallery-handyman-after-2.jpg` | főoldali Ezermester-galéria (kész) — mindkét nyelven (JS) | Lakás téglafallal, fa polcokkal; az ablakban panelházak | igen | jó | igen | **MARAD** – Közép-kelet-európai panellakás, hihető. |
| 42 | `gallery-handyman-after-3.jpg` | főoldali Ezermester-galéria (kész) — mindkét nyelven (JS) | Nappali fehér fali polcokkal, sárga párnákkal | igen | jó (kissé beállított) | igen | **MARAD** – Európai belső. |
| 43 | `gallery-handyman-after-4.jpg` | főoldali Ezermester-galéria (kész) — mindkét nyelven (JS) | Fém fali dobozpolcok futónövényekkel | igen (semleges) | jó | igen | **MARAD** – Semleges eredmény. |
| 44 | `gallery-handyman-after-5.jpg` | főoldali Ezermester-galéria (kész) — mindkét nyelven (JS) | Étkezősarok fekete asztallal, fali polcokkal, parkettával | igen | jó | igen | **MARAD** – Hiteles európai lakás; borítónak is jó. |
| 45 | `gallery-handyman-before-1.jpg` | főoldali Ezermester-galéria (előtte) — mindkét nyelven (JS) | Rendetlen, nyitott beépített szekrény függönnyel | igen (semleges) | jó | igen | **MARAD** – Semleges „előtte” kép. |
| 46 | `gallery-handyman-before-2.jpg` | főoldali Ezermester-galéria (előtte) — mindkét nyelven (JS) | Bontás alatti faszerkezetes ház, szabadon álló gerendák | NEM | jó | részben | **KIKERÜL** – Amerikai faházas bontás (gerendázat, ablakkeretek). |
| 47 | `gallery-handyman-process-1.jpg` | főoldali Ezermester-galéria (munka közben) — mindkét nyelven (JS) | Fa ülőke összeszerelése, közeli | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 48 | `gallery-handyman-process-2.jpg` | főoldali Ezermester-galéria (munka közben) — mindkét nyelven (JS) | Ütvecsavarozó bútorlapon, láthatósági kesztyű | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 49 | `gallery-office-after-1.jpg` | főoldali Iroda-galéria (kész) — mindkét nyelven (JS) | Tárgyaló hosszú asztallal, kék székekkel, angol felirat a falon | igen | jó | igen | **MARAD** – Modern iroda; az angol falfelirat zavaró lehet, de elfogadható. |
| 50 | `gallery-office-after-2.jpg` | főoldali Iroda-galéria (kész) — mindkét nyelven (JS) | Tárgyaló piros székekkel, akusztikus falpanelekkel | igen | jó | igen | **MARAD** – Semleges modern iroda. |
| 51 | `gallery-office-after-3.jpg` | főoldali Iroda-galéria (kész) — mindkét nyelven (JS) | Világos iroda fehér asztalokkal, kazettás álmennyezettel | igen | jó | igen | **MARAD** – Semleges modern iroda. |
| 52 | `gallery-office-before-1.jpg` | főoldali Iroda-galéria (előtte) — mindkét nyelven (JS) | Üres iroda nagy ablakokkal, reluxával, meleg fényben | igen (semleges) | jó | igen | **MARAD** – Semleges „előtte” kép; pótlásra is jó. |
| 53 | `gallery-office-before-2.jpg` | főoldali Iroda-galéria (előtte) — mindkét nyelven (JS) | Üres iroda álmennyezettel, padlóba épített szellőzőráccsal | NEM | jó | részben | **KIKERÜL** – Amerikai irodabelső (padlórács, amerikai konnektorok, ajtótípus). |
| 54 | `gallery-office-process-1.jpg` | főoldali Iroda-galéria (munka közben) — mindkét nyelven (JS) | Férfi ablakkeretet szerel csavarbehajtóval | igen | jó | igen | **MARAD** – Európai ablaktípus, hiteles munka. |
| 55 | `gallery-painting-before-1.jpg` | főoldali Festés-galéria (előtte) — mindkét nyelven (JS) | Lepergett vakolat egy kékre festett falon | igen (semleges) | jó | igen | **MARAD** – Jó „előtte” részlet. |
| 56 | `gallery-painting-before-2.jpg` | főoldali Festés-galéria (előtte) — mindkét nyelven (JS) | Foltos, javított, festetlen falfelület | igen (semleges) | jó | igen | **MARAD** – Jó „előtte” részlet. |
| 57 | `gallery-painting-process-1.jpg` | főoldali Festés-galéria (munka közben) — mindkét nyelven (JS) | Festő létrán maszkolja a falat, európai konnektorok | igen | jó | igen | **MARAD** – Hiteles munkafázis. |
| 58 | `gallery-painting-process-2.jpg` | főoldali Festés-galéria (munka közben) — mindkét nyelven (JS) | Festékes vödrök, eszközök egy felújított szobában | igen | jó | igen | **MARAD** – Hiteles munkafázis. |
| 59 | `gallery-painting-process-3.jpg` | főoldali Festés-galéria (munka közben) — mindkét nyelven (JS) | Festőtálcák, hengerek letakart padlón | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 60 | `gallery-painting-process-4.jpg` | főoldali Festés-galéria (munka közben) — mindkét nyelven (JS) | Ecsetes javítás konnektornyílások mellett | igen | jó | igen | **MARAD** – Semleges munkafázis. |
| 61 | `garden-maintenance-hedge-trimming.jpg` | Kert kis kártya („Heckenschnitt Wildes Grün…”) — mindkét nyelven | Sövénynyírás kézi ollóval, közeli | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 62 | `garden-maintenance-hero-garden.jpg` | Kert fő kép; Főoldal munkapélda-kártya; Főoldal galériakártya (Képes munkafolyamatok); Kert munkapélda borító — mindkét nyelven | Trópusi lakópark: frangipánifák, pálma, sárga házak | NEM | jó | nem | **KIKERÜL** – Egyértelműen trópusi/mediterrán növényzet és építészet; ráadásul ez a kertoldal fő képe. |
| 63 | `garden-maintenance-lawn-trimming.jpg` | Kert nagy kártya („Rasen und Kanten…”) — mindkét nyelven | Önjáró fűnyíró hátsó fényben, fák | igen | jó | igen | **MARAD** – Semleges, hangulatos munkakép. |
| 64 | `garden-maintenance-leaf-cleanup.jpg` | Kert kis kártya („Laub und Grünschnitt…”) — mindkét nyelven | Lombseprű száraz levelekkel aszfalton | igen | jó | igen | **MARAD** – Őszi, közép-európai hangulat. |
| 65 | `garden-maintenance-residential-front-garden.jpg` | Kert kis kártya („Rückschnitt und Sträucher…”) — mindkét nyelven | Cserje metszése kék metszőollóval, közeli | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 66 | `garden-maintenance-residential-hedge.jpg` | Kert kis kártya („Wege und Pflaster…”) — mindkét nyelven | Narancssárga védőruhás ember magasnyomású mosóval ipari/hajós környezetben | nem értelmezhető | jó, de sötét | nem | **KIKERÜL** – Nem kert és nem kerti út: ipari tisztítás, nem illik a „Wege und Pflaster reinigen” kártyához. |
| 67 | `handyman-before-matched.jpg` | Főoldal „Ismerős helyzetek” kártya; Átadás munkapélda projektadat „előtte” — mindkét nyelven | Üres szoba sárga falfelülettel, létrával, dobozokkal, klímával | igen | jó | igen | **MARAD** – Európai lakás; az ezermester-galéria „előtte” pótlására is jó. |
| 68 | `handyman-services-drywall-drill.jpg` | Ezermester kis kártya („Wände und Beschläge…”) — mindkét nyelven | Fúrás kesztyűs kézzel fehér falon | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 69 | `handyman-services-furniture-assembly.jpg` | Ezermester kis kártya („Möbelaufbau Möbel aus…”) — mindkét nyelven | Bútor összeszerelése imbuszkulccsal | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 70 | `handyman-services-hero-drilling.jpg` | Ezermester fő kép — mindkét nyelven | Csavarozás színes fadeszkákon, kesztyűs kéz (álló) | igen (semleges) | jó | igen | **MARAD** – Semleges fő kép. |
| 71 | `handyman-services-wall-fixtures.jpg` | Ezermester nagy kártya („Befestigen und Montieren…”); Főoldal szolgáltatáskártya (galériát nyit); Ezermester-galéria borító; főoldali Ezermester-galéria (kész) — mindkét nyelven | Nő képkeretet tart egy fehér falhoz | igen (semleges) | jó | igen | **MARAD** – Semleges, de inkább munkafázis, mint „kész”. |
| 72 | `office-before-touchup-matched.jpg` | Főoldal „Ismerős helyzetek” kártya; Iroda-galéria projektadat „előtte” — mindkét nyelven | Üres irodaszint zöld szőnyeggel, kazettás mennyezettel | NEM | gyenge (erős zöld színtorzulás) | nem | **KIKERÜL** – Amerikai irodaszint, és a zöld színtorzulás miatt minőségileg is gyenge. |
| 73 | `office-finished-1.jpg` | Főoldal munkapélda-kártya; Külföldi tulajdonosok kis kártya; Iroda-galéria borító; Iroda-galéria projektadat „utána”; főoldali Iroda-galéria (kész) — mindkét nyelven | Iroda üvegfalakkal, fekete forgószékekkel | igen | jó | igen | **MARAD** – Modern európai iroda. |
| 74 | `office-finished-2.jpg` | főoldali Iroda-galéria (kész) — mindkét nyelven (JS) | Iroda piros fallal, üvegasztallal, parkettával | igen | jó (kissé régies) | igen | **MARAD** – Európai iroda. |
| 75 | `office-finished-3.jpg` | főoldali Iroda-galéria (kész) — mindkét nyelven (JS) | Tárgyaló fa asztallal, szürke fallal, pálmaliliommal | igen | jó, de valószínűleg 3D-render | igen | **MARAD** – Stílusban illik; megjegyzés: valószínűleg látványterv. |
| 76 | `office-process-wall-touchup.jpg` | Airbnb kis kártya („Wandauffrischung Wandspuren und…”); Karbantartás nagy kártya; főoldali Iroda-galéria (munka közben) — mindkét nyelven | Spakli bézs falon, kéz | igen (semleges) | jó | igen | **MARAD** – Megjegyzés: ugyanaz a fotó, mint a painting-wall-repairs-trowel-finish (más vágás), de más oldalakon szerepelnek. |
| 77 | `painting-before-matched.jpg` | Főoldal „Ismerős helyzetek” kártya; Festés munkapélda projektadat „előtte” — mindkét nyelven | Rendetlen szoba régi öntöttvas radiátorral, fóliával, festékkel | igen | jó | igen | **MARAD** – Régi európai lakás, jó „előtte” kép. |
| 78 | `painting-wall-repairs-apartment-painting.jpg` | Festés nagy kártya — mindkét nyelven | Fa létra, festékes eszközök fehér szobában | igen | jó | igen | **MARAD** – Ugyanabból a sorozatból, mint a property-maintenance-hero-painting, de más oldalon. |
| 79 | `painting-wall-repairs-hero-roller.jpg` | Festés fő kép — mindkét nyelven | Fehér festékcsík henger nyomán sárga falon | igen (semleges) | jó | igen | **MARAD** – Semleges fő kép. |
| 80 | `painting-wall-repairs-plastering.jpg` | Festés kis kártya — mindkét nyelven | Glettelés simítóval fehér falon | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 81 | `painting-wall-repairs-roller-detail.jpg` | Festés kis kártya — mindkét nyelven | Sötét henger sötét falon | igen (semleges) | jó, sötét | igen | **MARAD** – Semleges részletkép. |
| 82 | `painting-wall-repairs-spackle-smoothing.jpg` | Festés kis kártya — mindkét nyelven | Kőműveskanál gletteléssel, kesztyű | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis. |
| 83 | `painting-wall-repairs-trowel-finish.jpg` | Festés kis kártya — mindkét nyelven | Spakli bézs falon (álló vágás) | igen (semleges) | jó | igen | **MARAD** – Ugyanaz a fotó, mint az office-process-wall-touchup, de az oldalon belül nem ismétlődik. |
| 84 | `property-maintenance-drywall-sanding.jpg` | Főoldal szolgáltatáskártya (galériát nyit); Karbantartás kis kártya; Gipszkarton-galéria borító — mindkét nyelven | Rezgőcsiszoló fehér falon, csíkos pulóveres kar | igen (semleges) | jó | igen | **MARAD** – Semleges munkafázis; a gipszkarton-borító pótlására is jó. |
| 85 | `property-maintenance-hero-painting.jpg` | Karbantartás fő kép — mindkét nyelven | Fa létra, takarófóliák, festékes vödör fehér szobában | igen | jó | igen | **MARAD** – Hiteles munka közbeni kép. |
