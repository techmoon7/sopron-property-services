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

## Folyamatban lévő feladat: a képgalériák átnézése

- **Branch:** `kepgaleriak-atnezese` (a `main`-ből). Merge a `main`-be csak az én engedélyemmel.
- **Terv és mind a 85 kép értékelése:** `docs/kepgaleriak-terv.md`.
- **Állapot (2026-12-01):** felmérés kész, a terv **jóváhagyásra vár**; a weboldalhoz még nem nyúltunk.
- **Szabály:** új képet nem töltünk le és nem találunk ki; csak a meglévő, Sopronhoz illő képek használhatók.

## Későbbi feladatok

- **Impressum-oldalak, tablet: a nyitott mobilmenü alja levágódik.** Az `impresszum.html` és a `hu/impresszum.html` oldalon magas képernyőn (pl. 820×1180) a menübeli telefongomb (`.nav-mobile-tools`) nem látszik és nem koppintható. Ok: a `.header` `backdrop-filter: blur(16px)` stílusa miatt a `position: fixed` `.nav` panel a fejléchez igazodik, nem a képernyőhöz. Nyitott menünél a `html`/`body` `overflow: hidden` (`styles.css`, `html.nav-menu-open, body.nav-menu-open`), és rövid oldalon a body (kb. 917 px) alacsonyabb a képernyőnél, ezért a panel a body aljánál levágódik. A hiba az 1. javítási kör előtt is megvolt.
