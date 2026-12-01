# Nyelvek szétválasztása – terv

Állapot: **kész** (2026-12-01): mindhárom lépés elkészült és ellenőrizve; a tulajdonos a lépéseket egyben engedélyezte. Branch: `nyelvek-szetvalasztasa` (a `main` `5398fd8` commitjából). Merge a `main`-be csak a tulajdonos kifejezett engedélyével.

Minta: a budapest-property-services repó azonos feladata (PR #6, `docs/nyelvek-szetvalasztasa-terv.md`). Ahol lehet, ugyanazt a megoldást követjük; az eltéréseket alább jelezzük.

**Cél:** minden URL csak a saját nyelvét tartalmazza a HTML-ben. A német oldalon ne legyen rejtett magyar szöveg, a magyaron ne legyen rejtett német. A nyelvváltó a pároldal URL-jére vigyen, JS nélkül is.

**Szabályok:**
- Az URL-ek nem változnak.
- A látható tartalom karakterre ugyanaz marad.
- A design, a menü, a WhatsApp-gombok, az ajánlatkérő űrlap és a telefonos működés a mostani marad.
- A `html lang`, a hreflang, a canonical, az `og:locale` és a schema nyelve minden oldalon a saját nyelvet jelzi, és a párok kölcsönösek.
- Nem nyúlunk hozzá: a `script.js` halott angol/ukrán/kínai szótáraihoz, a szövegek tartalmához, az e-mail-címhez, a title/description szövegekhez.

## 1. Érintett oldalak (mérés a `main`-en, 2026-12-01)

| Oldal(pár) | Saját / másik nyelvű panelek | Rejtett, másik nyelvű szöveg | Másik nyelvű `data-text-*` / `data-aria-*` |
|---|---|---|---|
| 7 német szolgáltatásoldal | 139–187 / 139–187 | 12 621 – 15 026 karakter (a látható szöveg 88–92%-a) | 10–13 |
| 7 magyar szolgáltatásoldal | 139–187 / 139–187 | 13 408 – 15 606 karakter (98–103%) | 10–13 |
| `impresszum.html` / `hu/impresszum.html` | 12 / 12 | 485 / 483 karakter | 4 / 4 |
| `hu/adatkezelesi-tajekoztato.html` (nincs német párja) | 55 / 55 | 6 992 karakter: a teljes német adatkezelési tájékoztató, sosem látszik | 4 |
| `index.html` / `hu/index.html` | 1 / 1 (statikus festés-tipp felirat) | 41 / 37 karakter | 8 / 8 |
| `404.html` | – | 0 | 0 |

Összesen kb. 197 000 karakter rejtett, másik nyelvű szöveg van a forrásban. JS-sel egyetlen oldalon sem jelenik meg másik nyelvű panel.

**Meta (mérve):** a `html lang`, a canonical, a hreflang (de / hu / x-default → de, kölcsönös) és az `og:locale` (`de_DE` / `hu_HU`) minden oldalon helyes. A schema szöveges mezői (description, Service, Breadcrumb, FAQ) már az oldal nyelvén vannak. Ezt az audit ezután oldalanként ellenőrzi.

## 2. A mostani nyelvi mechanizmus

- **HTML:** a szolgáltatás- és jogi oldalakon minden szöveg kétszer szerepel: `<span data-lang-panel="hu">…</span><span data-lang-panel="de" hidden aria-hidden="true">…</span>`. A rejtést a `hidden` attribútum és a `[data-lang-panel][hidden] { display: none }` szabály végzi (`styles.css:881`).
  - A fejléc linkjein `data-text-hu` / `data-text-de`, a nyelvgombon `data-aria-hu` / `data-aria-de` van.
- **`script.js` `applyPageLanguage()`:** a panelek láthatóságát az aktuális nyelv szerint váltja, és a `[data-text-hu]` / `[data-aria-hu]` elemek szövegét beállítja. Az aktuális nyelv mindig az oldal nyelve.
- **Nyelvváltó JS-sel:** a `#langBtn` gombból (főoldalon a `.language-selector`-ból) a JS menüt épít, a `setLanguage()` a `routePairs` alapján a pároldal URL-jére visz. Az adatkezelési tájékoztatónak nincs német párja, onnan a német főoldalra visz. JS nélkül a gomb nem működik.
- **JS által felépített rejtett másik nyelv:**
  - a `.paint-reveal-hint` felirat (főoldal, festés, Airbnb oldalpár) mind az 5 szótárnyelven készül (hu, en, de, uk, zh-CN), ebből 4 rejtett;
  - a JS-sel felépített menülinkek és a takarítás-link mindkét nyelvű `data-text-*` attribútumot kapnak.
- **Eltérés Budapesthez képest:** a főoldalakon a festés-tipp felirat a statikus HTML-ben is két nyelven van (`index.html`, `hu/index.html`). Ennek a másik nyelvű fele is törlődik.

## 3. Átalakítás

- **HTML** (oldalanként, egyszeri, nem commitolt scripttel, bájtra pontosan, újraformázás nélkül):
  - törölni kell a másik nyelvű `[data-lang-panel]` elemeket és a másik nyelvű `data-text-*` / `data-aria-*` attribútumokat;
  - a saját nyelvű panelek a `data-lang-panel` attribútummal együtt maradnak (a `.service-page [data-lang-panel] { overflow-wrap: anywhere }` szabály miatt, `styles.css:1307`);
  - ellenőrzés: az új fájl az eredeti részsorozata (csak törlés történt), és a beszúrt tartalék nyelvváltó link az egyetlen új elem.
- **Meta:** nem kell változtatni. A `WebSite` schema `"inLanguage": ["de-DE", "hu-HU"]` értéke a főoldalakon marad, mert a teljes kétnyelvű webhelyre vonatkozik (mint Budapesten). Az adatkezelési tájékoztató `og:locale:alternate` (`de_DE`) címkéje is marad (Budapesten is maradt).

## 4. Nyelvváltó

- **JS-sel:** változatlan. A menü a pároldal URL-jére visz, a horgonnyal. Az adatkezelési tájékoztatóról a német főoldalra visz.
- **JS nélkül, és ha a `script.js` nem indult el (tartalék nézet):**
  - a fejlécben egy link a pároldalra: a német oldalon „Magyar” (`hreflang="hu" lang="hu"`), a magyaron „Deutsch” (`hreflang="de" lang="de"`). Az adatkezelési tájékoztatón „Deutsch”, a német főoldalra;
  - a link közvetlenül a `#langBtn` (főoldalon a `.language-selector`) **elé** kerül, `class="lang lang-fallback"`;
  - csak a tartalék nézetben látszik (`html:not(.sps-reveal) .header[data-nav-enhanced="true"]:not([data-nav-events-bound])`), és ugyanekkor a működésképtelen gomb rejtett (`.lang-fallback ~ #langBtn`, `.lang-fallback ~ .language-selector`);
  - JS-sel a link rejtett (`display: none`), ezért a JS-es kép pixelre azonos marad.
- **`404.html`:** változatlan. Egyetlen fájl szolgál ki minden hiányzó címet, ezért szándékosan kétnyelvű, és már van benne link mindkét főoldalra.

## 5. `script.js` (a budapesti változtatások megfelelői)

1. **`applyPageLanguage()`** (`script.js:1597`):
   - egy panel csak akkor rejtődjön el, ha mellette van más nyelvű pár. Az egyetlen, saját nyelvű panel sosem tűnhet el;
   - a `[data-text-hu]` / `[data-aria-hu]` kezelés a `[data-text-de]` / `[data-aria-de]` elemeket is fedje le. Ha az aktuális nyelvű érték hiányzik, a meglévő szöveg marad;
   - az `aria-label` fordító ne nyúljon a `[data-aria-de]` elemekhez sem.
2. **JS-sel felépített elemek csak az aktuális nyelven:** a menü áttekintő- és szolgáltatáslinkjei (`script.js:1319–1335`) és a takarítás-link (`script.js:4455–4465`) egy új `setPageLanguageText()` segédfüggvénnyel csak az oldal nyelvű `data-text-*` attribútumot kapják.
3. **`.paint-reveal-hint`** (`script.js:2494`): csak az aktuális nyelvű felirat készül el. A szótárak (`hint: { hu, en, de, uk, zh-CN }`) változatlanok maradnak.

Változatlan marad: a menü, a WhatsApp, az űrlap, a telefon, a `routePairs` és a halott szótárak.

## 6. CSS (`styles.css` vége)

A budapesti szabályok `sps-reveal` előtaggal:
- `.lang-fallback` alapból rejtett;
- a tartalék nézetben látható (`inline-flex`);
- a tartalék nézetben a mögötte álló `#langBtn` / `.language-selector` rejtett.

## 7. A német adatkezelési szöveg megőrzése

A `hu/adatkezelesi-tajekoztato.html` rejtett német paneljei a teljes adatkezelési tájékoztató német fordítását tartalmazzák. Ezt a törlés **előtt**, már az 1. lépésben elmentjük a `docs/datenschutzhinweise-de-forras.md` fájlba:
- **Tartalom** (kb. 7 000 karakter): „Datenschutzerklärung” cím, bevezető, majd 9 fejezet:
  1. Verantwortlicher
  2. Kurz zusammengefasst
  3. Angebotsanfrage über das Formular (WhatsApp oder E-Mail)
  4. Direkte Kontaktaufnahme
  5. Empfänger
  6. Cookies und lokale Speicherung
  7. Ihre Rechte
  8. Beschwerderecht
  9. Änderungen (Stand-dátummal)
- **Két formában:**
  - olvasható Markdown szövegként;
  - a `<main>` pontos, csak német nyelvű HTML-jeként, hogy egy későbbi német adatkezelési oldal változtatás nélkül felhasználhassa (a nem panelben lévő közös részekkel együtt: név, e-mail, linkek).
- **Megjegyzés:** a szöveg tartalmazza a Csabdi címet. Ez megengedett, mert adatkezelési tájékoztató forrása, és a `docs/` mappa nem kerül ki a weboldalra. Német title/description még nincs hozzá.
- **Ellenőrzés:** a fájlból visszaállított német szöveg karakterre egyezik a jelenlegi oldal német nézetének szövegével.

## 8. Lépések

1. **Takarítás oldalpár** (`cleaning-services-sopron.html`, `hu/takaritas-sopron.html`):
   - a német adatkezelési szöveg mentése (7. pont);
   - a `script.js` 3 módosítása és a CSS;
   - a két oldal átalakítása, tartalék nyelvváltó link;
   - audit-ellenőrzés erre a két oldalra.

   A `script.js` minden oldalon fut, ezért **mind a 20 oldalon** ellenőrizni kell, hogy JS-sel semmi nem változott. Utána megállás a jóváhagyásig.
2. **A maradék 6 szolgáltatásoldalpár.**
3. **Impresszum-pár, adatkezelési tájékoztató, a főoldalak maradéka** (attribútumok, statikus festés-tipp, tartalék nyelvváltó). Az audit-ellenőrzés minden oldalra.

Minden lépés külön commit, push a branchre, és a CLAUDE.md állapotjelzése frissül.

## 9. Ellenőrzés (minden lépésben)

Minden teszt egy óránál rövidebb részekre bontva.
- **Látható szöveg:** oldalanként a régi és az új `innerText` karakterre azonos, JS-sel és JS nélkül, 4 eszközön: 390×844 álló, 844×390 fekvő, 820×1180 tablet, 1366×900.
- **Rejtett másik nyelv:** 0 a HTML-ben és a JS által felépített oldalon is.
- **Képernyőképek:** a régi és az új azonos (régi-régi kontrollal, animációk nélkül, teljes oldal), JS-sel és JS nélkül. **Elvárt kivétel:** JS nélkül az új nyelvváltó link a fejlécben (elemre pontosan ellenőrizve).
- **Nyelvváltó:** JS-sel és JS nélkül is a pároldalra visz (JS-sel a horgonnyal együtt).
- **Meta:** a hreflang és a canonical párok kölcsönösek, a `html lang` és az `og:locale` helyes.
- **Szokásos lépések:** `seo-audit.mjs` (új ellenőrzés, negatív teszttel), `quote-form-tests.mjs`, a `pages.yml` build-lépése és a teljes linkbejárás.

## 10. Budapesti tapasztalatok, amelyeket itt eleve alkalmazunk

- JS nélkül a tartalék link a pároldal tetejére visz (egy statikus link nem ismeri a horgonyt); JS-sel a horgony megmarad.
- A gombot csak ott rejtjük, ahol van helyette link (`.lang-fallback ~ …`), ezért a link a gomb **elé** kerül.
- Az átalakító script HTML-elemzővel, a forrásbeli pozíciók alapján vág, a részsorozat-ellenőrzéssel.
- JS nélküli képernyőképnél a görgetést a tesztvezérlő végzi, és felvétel előtt végig kell görgetni (lusta képek).
- A belső linkek száma csökkenhet: a törölt, sosem látható panelekben is voltak linkek.

## Tapasztalatok (Sopron)

- **Csak behúzást tartalmazó sorok:** ahol egy törölt panel egyedül állt a sorában, a sor behúzása is törlődött (az újsor marad). Ez is tiszta törlés, a megjelenés nem változik, és így a `git diff --check` sem jelez (Budapesten ezek a sorok bennmaradtak).
- **A főoldalakon a festés-tipp** a statikus HTML-ben is két nyelven volt; a másik nyelvű fele törlődött. JS-sel a `script.js` szótárából csak az aktuális nyelvű felirat készül.
- **A főoldali nyelvváltó** nem `#langBtn`, hanem `.language-selector`, JS nélkül „DE” / „Deutsch” (mobil / asztal) felirattal; a tartalék nézetben ennek a helyén áll a „Magyar” / „Deutsch” link. Az összevető szkriptnek ezt is el kell fogadnia kivételként.
- **A belső hivatkozások száma** 1530-ról 1473-ra csökkent (a törölt, sosem látható panelekben lévő linkek).

## Ellenőrzés eredménye (3. lépés, végső állapot)

- Képernyőképek: 20 oldal × 4 eszköz (390×844, 844×390, 820×1180, 1366×900), JS-sel és JS nélkül = 160 felvétel. JS-sel mind pixelre és szövegre azonos; JS nélkül az egyetlen eltérés a fejléc nyelvváltó-területe (a gomb / választó helyett a `.lang-fallback` link), a magasság mindenhol változatlan.
- Rejtett másik nyelv: 0 a HTML-ben és a JS futása után is (a 404 szándékosan kétnyelvű).
- Nyelvváltó: 19 oldal × (JS asztal + JS mobil + JS nélkül asztal + mobil) = 76 eset, mind a pároldalra visz, JS-sel a horgonnyal együtt.
- `seo-audit.mjs` (negatív teszttel), `quote-form-tests.mjs`, a `pages.yml` build-lépése és a teljes linkbejárás (214 URL) hibátlan.

## Állapot

Lezárva; az összefoglaló a CLAUDE.md „Lezárt feladat” részében van.
