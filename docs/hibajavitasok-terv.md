# Későbbi feladatok javítása – terv és ellenőrzés

Állapot: **kész** (2026-12-03), jóváhagyva és ellenőrizve. Branch: `claude/focused-feynman-cvawxn` (a `main` `95eb8d0` commitjából). A fő kép és a takarítás-csúszka javítása a `budapest-property-services` repó PR #7-jét követi (`6975fd6`, csak olvasva).

## 1. A szolgáltatásoldalak fő képe nem töltötte ki a keretet

- **Hiba:** a `.service-hero-visual` keretnek csak `min-height`-je van, ezért a kép `height: 100%` értéke nem érvényesült, és a fekvő kép a saját arányában maradt. Alatta üres, színátmenetes sáv maradt a panel fölött.
- **Érintett:** nem csak a kertoldal, hanem mind az 5 fekvő képes oldalpár (karbantartás, kert, takarítás, Airbnb, külföldi tulajdonosok), mindkét nyelven. A sáv 1366×900-on 229–312 px, 1180×820-on 209–281 px volt. Az álló képes ezermester- és festésoldalon nem volt hiba.
- **Javítás (`styles.css`, a budapesti szerint):** `.service-hero-visual { display: flex; flex-direction: column; }` és `.service-hero-visual > img { flex: 1 1 auto; height: auto; }`.

## 2. A takarítás-csúszka

- **A két fél elcsúszott.** Asztalon az „utána” kép 330 px magas volt az 558 px-es keretben, mobilon az „előtte” réteg a panel alá is lenyúlt.
  - Javítás: a két kép, az osztóvonal, a címkék és a vezérlő egy `.cleaning-compare-media` dobozba került (`cleaning-services-sopron.html`, `hu/takaritas-sopron.html`). A doboz `aspect-ratio: 1600 / 1068; flex: 1 1 auto`, benne a két kép `position: absolute; inset: 0`.
  - Eltérés Budapesttől: a doboz `z-index: 1` (Budapesten 0), így a keret `::before` fénye nem kerül a címkékre és a vezérlő feliratára, és a kontrasztjuk a régi marad.
- **A csúszka megnyitotta a galériát** egérrel húzva vagy kattintva, illetve a csúszkán Szóközt vagy Entert nyomva.
  - Javítás (`script.js`): a `bindCleaningImageGallery` kihagyja a `.cleaning-compare-controls` elemből induló kattintást és billentyűt (`fromCompareControl`).
  - A képre kattintva, illetve a kép Enter billentyűjére a galéria továbbra is megnyílik.
  - A Szóköz a fókuszban lévő csúszkán az oldalt görgeti: ez minden csúszka (`input type="range"`) natív böngészős viselkedése.
- **JS nélkül a vezérlő látszott, de nem működött.** Most rejtve marad, amíg a `script.js` nem köti hozzá (`cleaning-compare-ready`).
- **A mobilos szabályok nem érvényesültek.** A csúszka mobilos CSS-e (a felirat külön sorban, a címkék helye) az alapszabályok előtt állt, ezért azok felülírták. Most mögöttük áll. A címkék mobilon a kép aljára kerültek, ahogy Budapesten.

## 3. A munkapélda-kártyák fázissora

- **Hiba:** a német átállításkor a `class="phases"` osztálynév is lefordult (`class="Phasen"`), ezért a fázisok formázás és szóköz nélkül, egybeírva jelentek meg.
- **Javítás:** `index.html`, `hu/index.html`, oldalanként 6 helyen.
- A HTML többi osztálynevét is összevetettem a CSS-sel és a JS-sel: más lefordított osztálynév nincs.

## 4. Az impresszum oldalain levágódott a nyitott mobilmenü alja

- **Hiba:** a fejléc `backdrop-filter` stílusa miatt a `position: fixed` `.nav` panel a fejléchez igazodott. Nyitott menünél a `body` `overflow: hidden`, és rövid oldalon a body alacsonyabb a képernyőnél, ezért a panel alja (a „Jetzt anrufen” / „Hívás” gomb) levágódott.
- **Mért méretek:** 768×1024, 820×1180 és 1024×1366.
- **Javítás (`styles.css`, az 1120 px alatti rész):** nyitott menünél (`html.nav-menu-open`) a fejlécen nincs `backdrop-filter`, a háttere nem áttetsző. A menü bezárásakor a homályosítás visszatér.

## Ellenőrzés

- `node scripts/seo-audit.mjs` és `node scripts/quote-form-tests.mjs`: hibátlan.
  - Az új ellenőrzések: fázissor-osztály, a fő kép kitöltése, közös képdoboz, a `cleaning-compare-ready` osztály, a `fromCompareControl` kivétel, a mobilos szabályok sorrendje és a menüs `backdrop-filter`.
  - Mindegyik új ellenőrzés hibát jelez a régi változaton.
- **Build** a `pages.yml` lépései szerint (esbuild, `__ASSET_VERSION__` csere, a workflow `grep`/`test` ellenőrzései), majd **linkbejárás** a `_site`-on. Az eredmény a lezáró összefoglalóban és a PR leírásában szerepel.
- **Fő kép:** mind a 14 szolgáltatásoldalon 1366×900-on, 1180×820-on és 820×1180-on a kép alja és a keret alja között 1 px (a szegély); 390×844-en a kép és a panel között 16 px. JS-sel és nélküle is.
  - A keretek magassága nem változott.
  - Az álló képes oldalak képernyőképe pixelre azonos a régivel.
- **Csúszka**, mindkét nyelven:
  - egérrel (húzás, kattintás), billentyűzettel (Home, nyilak, End; Szóköz és Enter nem nyit galériát) és érintéssel (húzás, koppintás, telefonon és tableten);
  - a két fél minden méretben ugyanazt a dobozt fedi.
- **Menü:** az összes oldalon (404 nélkül, az nem tölt be JS-t) 390×844-en, 768×1024-en, 820×1180-on és 1024×1366-on a telefongomb koppintható, a panel alja a képernyő alja. Bezárás után a fejléc homályosítása visszatér.
- **Falfestés (Airbnb, festés):** a vászon a megnőtt képet fedi, nincs JS-hiba, a festés nem nyit nagyítást.
- **Képernyőképek:** mobil, tablet és asztal, JS-sel és nélküle, a régi és az új változat egymás mellett.

## Ellenőrzés közben talált hiba – javítva (2026-12-03, külön PR)

- **Hiba:** a görgetett mobilmenüben a „Leistungen / Szolgáltatások” almenü linkjei a ragadós „Menü schließen / Menü bezárása” sáv (`.mobile-nav-chrome`, `z-index: 3`) fölé csúsztak, és a sáv gombja nem volt koppintható. A régi változatban is így volt.
- **Ok:** az almenü asztali `z-index: 70` értéke mobilon is érvényes maradt. Ott az almenü a panel rácsának eleme, és a rácselemekre a `z-index` akkor is hat, ha nincs pozicionálva.
- **Javítás (`styles.css`, az 1120 px alatti rész):** a mobilos `.nav-dropdown-menu` szabályba `z-index: auto` került. Az asztali lebegő almenü nem változott. A `quote-form-tests.mjs` ellenőrzi.
- **Ellenőrzés:**
  - 19 oldalon, 4 méreten (390×844, 768×1024, 820×1180, 1024×1366), nyitott és csukott almenüvel, 20 px-es görgetési lépésenként vizsgáltam a sáv címét és gombját (152 eset). Eddig 21 eset volt hibás, most 0. A sáv gombjára koppintás minden esetben bezárja a menüt.
  - Mobilon és tableten az almenü linkjei koppinthatók és navigálnak, az almenü ki-be csukható, a telefongomb és a nyelvválasztó elérhető.
  - Asztalon a lebegő almenü (`z-index: 70`) a tartalom fölött nyílik, minden linkje kattintható.
  - JS nélkül a menü sima linklista, nem változott.
