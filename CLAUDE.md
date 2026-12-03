# CLAUDE.md – Sopron Property Services

Ezek a szabályok minden munkamenetre érvényesek ebben a repóban.

## Munkamód

- Minden olyan feladat előtt, amely a weboldal tartalmát vagy kódját módosítja (HTML, CSS, JS, schema, sitemap, scriptek, workflow), először nézd át a releváns fájlokat, és írj tervet: mit, melyik fájlban, miért. Várd meg a jóváhagyásomat. Egyértelmű kis feladatoknál, amelyek nem módosítják a weboldalt (pl. a CLAUDE.md pontosítása), nem kell előre terv.
- Külön git branchen dolgozz. A `main`-be csak az én kifejezett engedélyemmel merge-ölj.
- Ne csinálj félmunkát. Ne állítsd, hogy valami kész, amíg nem ellenőrizted.
- A tesztek ne legyenek túl hosszúak: ha egy teszt egy óránál tovább tartana, bontsd kisebb részekre.
- A végén mindig adj összefoglalót: módosított fájlok, mit változtattál, hogyan ellenőrizted, mi maradt nyitva.

## Tartalom

- Ne találj ki tényeket (évszám, tapasztalat, garancia, ár, ügyfélszám, minősítés). Ha kell ilyen adat, kérdezz.
- Ne tegyél be kitalált véleményt, értékelést, `aggregateRating` vagy `Review` schemát.
- Minden oldal szövege legyen egyedi, ne sablonszöveg névcserével.
- Tartsd meg az oldal meglévő stílusát, nyelveit és szerkezetét.

## Cégadatok

- Cégnév: Sopron Property Services
- Telefonszám: a weboldalon jelenleg szereplő formában.
- E-mail: contactcreativefabrication@gmail.com. Ez a végleges cím, ne javasold a cseréjét.
- A Csabdi cím az impresszumban és az adatkezelési tájékoztatóban szerepelhet (ott jogilag kötelező), máshol tilos (schema, kapcsolat, lábléc, meta, térkép).
- A cég Sopronban és környékén dolgozik, szolgáltatási területtel, utcai cím nélkül.
- Google-profil link: [később adom meg]

## Lezárt feladat: a nyelvek szétválasztása

- **Állapot:** kész, mind a 3 lépés ellenőrizve (2026-12-01). Terv, ellenőrzés és tapasztalatok: `docs/nyelvek-szetvalasztasa-terv.md`.
- **Eredmény:** minden URL csak a saját nyelvét tartalmazza (nincs rejtett másik nyelvű `data-lang-panel`, `data-text-*` vagy `data-aria-*`). A nyelvváltó JS-sel a menüből, JS nélkül a `.lang-fallback` linkkel visz a pároldalra (az adatkezelési tájékoztatóról a német főoldalra). A `404.html` szándékosan kétnyelvű (egy fájl szolgál ki minden hiányzó címet).
- **A német adatkezelési szöveg** megmaradt: `docs/datenschutzhinweise-de-forras.md` (közzététel előtt egyeztetni kell a magyar változattal).
- **Szabály új oldalhoz:** csak az oldal nyelvén írj szöveget. Kell egy `.lang-fallback` link a pároldalra, közvetlenül a `#langBtn` / `.language-selector` **elé**. A `seo-audit.mjs` mindkettőt ellenőrzi minden oldalon, az `og:locale`-val együtt.

## Lezárt feladat: a képgalériák átnézése

- **Állapot:** kész (2026-12-01). Terv, döntések és mind a 85 kép értékelése: `docs/kepgaleriak-terv.md`.
- **Eredmény:** 13 nem Sopronhoz illő vagy ismétlődő kép törölve (fájlok, `scripts/image-manifest.json`, `docs/IMAGE_ASSET_REGISTER.md`); pótlás csak meglévő képekből. A galériák fejléce galériánként saját cím, a bevezető egyszer jelzi, hogy a képek különböző helyszínekről származó példák; fázis-címkék: Ausgangslage / Arbeitsschritt / Ergebnis (Kiindulás / Munkafázis / Eredmény); a munkapélda-kártyák helyjelölői „Sopron” nélkül.
- **Szabály:** új képet nem töltünk le és nem találunk ki. Új galériaképnél a `seo-audit.mjs` ellenőrzi a törölt képeket, a képszámlálókat, a fázis-címkéket és a helyjelölőket.

## Lezárt feladat: a korábban feljegyzett hibák javítása

- **Állapot:** kész és ellenőrizve (2026-12-03). Terv, okok és ellenőrzés: `docs/hibajavitasok-terv.md`. A fő kép és a takarítás-csúszka javítása a `budapest-property-services` PR #7-jét követi.
- **Eredmény:**
  - A szolgáltatásoldalak fő képe mind a 14 oldalon kitölti a keretét (nincs üres sáv a panel fölött).
  - A takarítás-csúszka két fele egy `.cleaning-compare-media` dobozban van, ezért minden méretben fedik egymást. A csúszka használata nem nyitja meg a galériát; JS nélkül a vezérlő rejtve marad.
  - A munkapélda-kártyák fázissora újra formázott (`class="phases"`).
  - Az impresszum oldalain a nyitott mobilmenü alja nem vágódik le: nyitott menünél a fejlécen nincs `backdrop-filter`.
  - Görgetett mobilmenüben az almenü nem takarja el a ragadós „Menü schließen / Menü bezárása” sávot: mobilon a `.nav-dropdown-menu` `z-index: auto` (2026-12-03, PR #6).
- **Szabály:** az osztálynevek kódok, nem szövegek: fordításkor ne változtasd őket. A `seo-audit.mjs` és a `quote-form-tests.mjs` ellenőrzi a fázissor osztályát, a fő kép kitöltését, a csúszka közös dobozát és galéria-kivételét, valamint a menüs `backdrop-filter` és a mobil almenü `z-index: auto` szabályát.

## Szezonális effekt: hulló hópelyhek

- **Mikor:** december 1. és február 6. között (a látogató helyi dátuma szerint, minden évben magától), **minden oldalbetöltéskor és újratöltéskor**.
- **Időtartam:** kb. 59 másodperc hóesés végig ugyanolyan sűrűn (a pelyhek folyamatosan újraindulnak felülről), utána 1 másodperc alatt elhalványul, és a réteg kikerül a DOM-ból. Összesen kb. 60 másodperc (2026-12-03, a korábbi 5,7 mp helyett; Budapesten 5,7 mp maradt).
- **Rejtett fül:** ha a látogató másik fülre vált, a pelyhek, a csillanások és a 60 mp-es óra is megáll (`visibilitychange`, `.sps-snow-paused`), visszatéréskor onnan folytatódik. Háttérben megnyitott lapon csak a lap megjelenésekor indul.
- **Hol:** minden oldalon, mindkét nyelven, a 404 kivételével (az nem tölti be a `script.js`-t).
- **Kinézet:**
  - asztalon 72, tableten 54, mobilon (700 px alatt) 36 pehely, három mélységi rétegben;
  - távoli: kicsi, halvány, lassú pötty; középső: nagyobb pötty; közeli: 15–32 px-es SVG-kristály, éles, gyorsabb, lassan forog;
  - minden pehely egyetlen elem egyetlen animációval: hullámzó pályán esik (három pályaváltozat), a kristályok közben lassan forognak;
  - a fehér pelyhek jeges kékesszürke kontúrt és puha fényt kapnak, hogy a krémszínű háttéren, a képeken és a sötétzöld paneleken is látszódjanak;
  - **csillogó kristályok:** a kristályok kb. 17%-a (asztalon 4, tableten 3, mobilon 2) 4,5–8 másodpercenként, véletlen ritmusban egy kb. fél másodperces, kis négyágú fénycsillaggal villan fel (`.sps-snow-glint`, a kristály gyermekeleme, vele együtt forog).
- **Nem jelenik meg:** `prefers-reduced-motion` mellett és JS nélkül. Böngészőtárolót nem használ.
- **Nem zavar:** a réteg, minden pehely és minden csillanás `aria-hidden` / `pointer-events: none`, így nem fog el kattintást vagy érintést. Csak `transform` és `opacity` animáció fut (a GPU-n), animált szűrő (`filter`) nincs. JS csak az induláskor, fülváltáskor és a végén fut.
- **Kód:** a `budapest-property-services` PR #8–#9 változata, `sps-` előtaggal, a 60 mp-es időtartammal, a fülváltásos szünettel és a csillanással kiegészítve.
  - `script.js`: `snowSeasonActive`, `SNOW_DURATION_MS` (59000), `initSeasonalSnow`, `scheduleSeasonalSnow`.
  - `styles.css`: `.sps-snow`, `.sps-snow-flake`, `.sps-snow-crystal`, `.sps-snow-glint`, `.sps-snow-paused`, `@keyframes sps-snow-path-1…3`, `@keyframes sps-snow-glint`.
  - Kikapcsolás: a `scheduleSeasonalSnow();` hívás törlése, vagy a dátumhatár módosítása a `snowSeasonActive`-ben. Időtartam: a `SNOW_DURATION_MS`.
- **Tesztek:** a `quote-form-tests.mjs` dátumokkal ellenőrzi az időszakot és a feltételeket, valamint a 60 mp-et, a `visibilitychange` szünetet és a csillogó kristályok számát; a `seo-audit.mjs` a réteg, a pelyhek és a csillanások `pointer-events`-jét, a csak-`transform`/`opacity` kulcskockákat (szűrő nélkül), a szüneteltető szabályt és a reduced-motion szabályt.

## Későbbi feladatok

Feljegyzett, még nem javított hibák. Mindegyikhez előbb terv kell. Jelenleg nincs nyitott tétel.
