# Image Asset Register

Phase: Image Quality & Before/After Recovery V1  
Build ID: `compare-slider-v1-2026-08-04-01`
Date: 2026-08-04  

This register documents the image assets replaced or edited during this phase. The website continues to state that images are illustrative examples of typical work processes and expected results, not completed client projects.

## Source Notes

- No new third-party stock download was added in this phase.
- Reworked assets were derived from existing repository images and saved in place to preserve page layout, paths, alt text, and deployment behaviour.
- The original source/licence metadata for the pre-existing repository images was not present in the repository at the start of this phase.
- AI generation was not used in this phase. Before-state recovery images were created with local procedural image editing from matching after-state assets, then manually reviewed.
- New files were saved as optimized progressive JPGs to preserve existing browser compatibility and avoid broad markup changes.
- 2026-08-05 follow-up: the generated garden before image was removed because it did not meet the required natural visual quality. The garden/outdoor pair now uses the existing real-looking `assets/courtyard-before-entrance.jpg` image as the before state.

## Replaced Or Edited Assets

| Local file | Usage | Source basis | Licence / usage basis | AI-assisted? | Edit summary | Old size | New size |
|---|---|---|---|---|---|---:|---:|
| `assets/painting-before-matched.jpg` | Homepage and modal painting before image | Existing repository asset `assets/apartment-wall-refresh.jpg` | Existing project asset; original source not documented | No | Replaced the artificial wall-mark edit with a real renovation-room photo showing patching and preparation. | 276,854 B | 197,396 B |
| `assets/finished-room-1.jpg` | Homepage hero, painting after image, gallery | Existing repository asset | Existing project asset; original source not documented | No | Mild contrast, colour and sharpness optimization for clearer finished state. | 208,500 B | 280,478 B |
| `assets/drywall-before-matched.jpg` | Homepage and modal drywall before image | Existing repository asset `assets/painting-wall-repairs-spackle-smoothing.jpg` | Existing project asset; original source not documented | No | Replaced the artificial wall-mark edit with a real close-up wall repair and smoothing photo. | 193,581 B | 153,151 B |
| `assets/finished-room-2.jpg` | Drywall after image and gallery | Existing repository asset | Existing project asset; original source not documented | No | Mild contrast, colour and sharpness optimization for clearer finished state. | 147,763 B | 197,962 B |
| `assets/courtyard-before-entrance.jpg` | Homepage and modal garden before image | Existing repository asset | Existing project asset; original source not documented | No | Replaced the artificial garden before image with a more credible overgrown Sopron courtyard image. | Existing | Existing |
| `assets/courtyard-garden-1.jpg` | Garden after image, homepage service imagery, gallery | Existing repository asset | Existing project asset; original source not documented | No | Mild contrast, colour and sharpness optimization for clearer maintained-garden result. | 311,705 B | 401,576 B |
| `assets/airbnb-before-turnover-matched.jpg` | Homepage and modal Airbnb before image | Existing repository asset `assets/cleaning-services-move-out-room.jpg` | Existing project asset; original source not documented | No | Replaced the too-subtle same-room edit with a real empty move-out room photo for a clearer turnover story. | 256,529 B | 130,087 B |
| `assets/airbnb-living-room.jpg` | Airbnb after image, foreign-owner support imagery, gallery | Existing repository asset | Existing project asset; original source not documented | No | Mild contrast, colour and sharpness optimization for clearer guest-ready state. | 194,985 B | 265,440 B |
| `assets/office-before-touchup-matched.jpg` | Homepage and modal office before image | Existing repository asset `assets/office-process-wall-touchup.jpg` | Existing project asset; original source not documented | No | Replaced the artificial scuff edit with a real office wall touch-up process photo. | 244,799 B | 178,938 B |
| `assets/office-finished-1.jpg` | Office after image, foreign-owner support imagery, gallery | Existing repository asset | Existing project asset; original source not documented | No | Mild contrast, colour and sharpness optimization for clearer finished office state. | 173,263 B | 237,322 B |
| `assets/handyman-before-matched.jpg` | Homepage and modal handyman before image | Existing repository asset `assets/handyman-services-hero-drilling.jpg` | Existing project asset; original source not documented | No | Replaced the artificial bedroom defect edit with a real wall drilling/fixing photo. | 221,900 B | 266,064 B |
| `assets/airbnb-bedroom.jpg` | Handyman after image, Airbnb gallery | Existing repository asset | Existing project asset; original source not documented | No | Mild contrast, colour and sharpness optimization for clearer handover-ready state. | 169,410 B | 228,000 B |
| `assets/garden-maintenance-hero-garden.jpg` | Garden Maintenance EN/HU hero and social image | Existing repository asset derived from `assets/courtyard-garden-3.jpg` | Existing project asset; original source not documented | No | Replaced foreign-looking modern house with Sopron-style apartment courtyard greenery. | 547,883 B | 504,689 B |
| `assets/property-maintenance-drywall-sanding.jpg` | Homepage drywall service card and service-page support imagery | Existing repository asset | Existing project asset; original source not documented | No | Optimized contrast, colour and sharpness for local homepage usage. | 129,734 B | 166,605 B |
| `assets/handyman-services-wall-fixtures.jpg` | Homepage handyman service card and handyman service imagery | Existing repository asset | Existing project asset; original source not documented | No | Optimized contrast, colour and sharpness for local homepage usage. | 87,245 B | 119,911 B |

## Before / After Pair Register

| Pair | Before asset | After asset | Recovery decision |
|---|---|---|---|
| Painting / wall repair | `assets/painting-before-matched.jpg` | `assets/finished-room-1.jpg` | Real renovation-room before photo with patched walls; after remains a clean Sopron apartment-style finish. |
| Drywall / ceiling | `assets/drywall-before-matched.jpg` | `assets/finished-room-2.jpg` | Real wall smoothing before detail; after shows a clean paint-ready room. |
| Garden / outdoor | `assets/courtyard-before-entrance.jpg` | `assets/courtyard-garden-1.jpg` | Replaced the artificial garden before image with a more credible overgrown Sopron courtyard before image. |
| Airbnb / tenant turnover | `assets/airbnb-before-turnover-matched.jpg` | `assets/airbnb-living-room.jpg` | Real empty move-out room before; after shows a furnished, guest-ready apartment interior. |
| Office touch-up | `assets/office-before-touchup-matched.jpg` | `assets/office-finished-1.jpg` | Real wall touch-up process before; after shows a tidy office/representative room. |
| Handyman / small fixes | `assets/handyman-before-matched.jpg` | `assets/airbnb-bedroom.jpg` | Real wall drilling/fixing before; after shows a tidy prepared apartment room. |

## 2026-08-08 Before / After Visual Recovery V2

Baseline commit: `4df087a8641ff02b8f8e6d84b09d483536fe99de`

Backup branch: `backup-before-before-after-recovery-v2`

This pass replaced weak or nearly identical before states with stronger same-scene illustrative edits. No new third-party stock downloads were added. The edited before images are derived from the corresponding existing after image so that room geometry, camera position, windows, doors, radiators, flooring and fixed furniture stay aligned. The images remain illustrative examples only and are not presented as completed client projects.

| Local file | Component/page | Source platform / source URL / creator | Usage basis | AI-assisted? | What changed | Final dimensions | Final file size |
|---|---|---|---|---|---|---:|---:|
| `assets/painting-before-matched.jpg` | Homepage EN/HU transformation card, work example card, project modal and full comparison | Existing repository asset `assets/finished-room-1.jpg`; original source URL and creator not present in repository | Existing project asset, edited locally for same-scene illustrative comparison | No | Added visible wall cracks, uneven old paint, repair patches, protective floor/furniture covering and masking tape while preserving the same Sopron apartment room geometry. | 1600x1067 | 269,657 B |
| `assets/drywall-before-matched.jpg` | Homepage EN/HU work example card, project modal and full comparison | Existing repository asset `assets/finished-room-2.jpg`; original source URL and creator not present in repository | Existing project asset, edited locally for same-scene illustrative comparison | No | Added unfinished drywall seams, repair patches, cracks and protective covering while preserving the same room, window, radiator and floor alignment. | 1600x1067 | 198,051 B |
| `assets/airbnb-before-turnover-matched.jpg` | Homepage EN/HU transformation card, situation card, work example card, project modal and full comparison | Existing repository asset `assets/airbnb-living-room.jpg`; original source URL and creator not present in repository | Existing project asset, edited locally for same-scene illustrative comparison | No | Added guest-left soft furnishings, used cups, a small bin and wall marks while preserving the same living room composition. | 1600x1067 | 249,191 B |
| `assets/office-before-touchup-matched.jpg` | Homepage EN/HU situation card, work example card, project modal and full comparison | Existing repository asset `assets/office-finished-1.jpg`; original source URL and creator not present in repository | Existing project asset, edited locally for same-scene illustrative comparison | No | Added central wall marks, desk/table clutter, papers and a less visitor-ready office impression while preserving the same office geometry. | 1600x1067 | 223,903 B |
| `assets/handyman-before-matched.jpg` | Homepage EN/HU situation card, work example card, project modal and full comparison | Existing repository asset `assets/airbnb-bedroom.jpg`; original source URL and creator not present in repository | Existing project asset, edited locally for same-scene illustrative comparison | No | Added a loose curtain rail, mounting holes, small wall marks and a less prepared handover state while preserving the same bedroom composition. | 1600x1067 | 213,252 B |

## 2026-08-08 Pair Review

| Pair | Decision | Reason |
|---|---|---|
| Painting / wall repair | Replaced | Previous before state was too close to the after state. The new pair keeps the same room and shows visible cracks, repair preparation and protective covering. |
| Drywall / ceiling | Replaced | Previous before state did not clearly show an unfinished surface. The new pair keeps the same room and shows seams, cracks and paint-ready preparation. |
| Garden / outdoor | Retained | The pair already communicates neglected courtyard to maintained courtyard clearly, with a believable Sopron-style outdoor setting. |
| Airbnb / tenant turnover | Replaced | Previous before state was nearly identical to the after state. The new pair keeps the same living room and shows a guest-left condition before cleaning and preparation. |
| Office / representative space | Replaced | Previous before state was too subtle. The new pair keeps the same office and adds visible wall marks and untidy work surfaces. |
| Small fixes / handover | Replaced | Previous before state was too subtle. The new pair keeps the same bedroom and shows a loose fitting and small wall defects before handover. |

## 2026-10-10 – Image optimisation (no change to what the images show)

- `scripts/optimize-images.py` re-encodes every `assets/*.jpg` master to at most 1600 px on the long side (progressive, metadata-free sRGB JPG, quality 80) and writes responsive WebP variants `<name>-<width>w.webp` (480/800/1200/1600 px).
- Processed masters are recorded in `scripts/image-manifest.json` by content hash, so running the script again only touches new or replaced images. To replace an image: overwrite the JPG with the new original, run `python scripts/optimize-images.py`, and commit the JPG, the new WebP variants and the manifest.
- Pages reference the variants through `srcset`/`sizes` (sizes measured from the rendered layout at 390, 1024 and 1440 px); the JPG stays as `src` fallback, lightbox source and `og:image`.
- The deploy hash (`__ASSET_VERSION__`) now also covers `assets/*`, so replaced images bust browser caches automatically.
- (Resolved 2026-10-10: the images previously shared with the Budapest site were replaced – see below.)

## 2026-10-10 – Replacement of all illustrative images with Pexels stock photos

Every work image previously shared with the Budapest Property Services site was replaced with a different photo from [Pexels](https://www.pexels.com). All photos are used under the [Pexels License](https://www.pexels.com/license/): free for commercial use, attribution not required; they may be modified (they were cropped to the slot aspect ratio and re-encoded by `scripts/optimize-images.py`). Selection rules: no photo used by the Budapest site (checked by Pexels ID and by perceptual hash against every Budapest asset), no clearly recognisable faces, topic matching the section. Downloaded and checked on 2026-10-10.

The gallery photos (`gallery-*.jpg`) were previously hotlinked from the Pexels CDN by numeric ID (the same IDs as on the Budapest site); they are now hosted locally.

The before/after sliders on the home page (6 project cards, the modal comparisons and the split "before | after" card in the first home section) were replaced by a single image each, because no stock photo pairs showing the same place before and after the work were available. The cleaning-page slider stays: it uses one photo and simulates the "before" state with a CSS filter.

| Local file | Replaces | Pexels photo | Photographer | Licence |
|---|---|---|---|---|
| `assets/airbnb-bedroom.jpg` | previous image (shared with Budapest) | [7635919](https://www.pexels.com/photo/a-white-linen-on-the-bed-near-the-glass-window-with-a-view-7635919/) | Andrea Davis | Pexels License |
| `assets/airbnb-before-turnover-matched.jpg` | previous image (shared with Budapest) | [37073368](https://www.pexels.com/photo/cozy-and-unmade-bed-with-striped-sheet-37073368/) | Griselda Belba | Pexels License |
| `assets/airbnb-living-room.jpg` | previous image (shared with Budapest) | [19899076](https://www.pexels.com/photo/modern-interior-design-of-living-room-19899076/) | Lisa Anna | Pexels License |
| `assets/apartment-wall-refresh.jpg` | previous image (shared with Budapest) | [7166569](https://www.pexels.com/photo/spacious-room-with-curtains-under-shiny-lamps-7166569/) | Max Vakhtbovych | Pexels License |
| `assets/cleaning-services-apartment-counter.jpg` | previous image (shared with Budapest) | [15293006](https://www.pexels.com/photo/man-cleaning-a-counter-top-15293006/) | Jason Deines | Pexels License |
| `assets/cleaning-services-floor-sweeping.jpg` | previous image (shared with Budapest) | [4107284](https://www.pexels.com/photo/black-vacuum-cleaner-on-area-rug-4107284/) | cottonbro studio | Pexels License |
| `assets/cleaning-services-hero-kitchen.jpg` | previous image (shared with Budapest) | [4099350](https://www.pexels.com/photo/kitchen-room-design-4099350/) | Taryn Elliott | Pexels License |
| `assets/cleaning-services-interior.jpg` | previous image (shared with Budapest) | [7614612](https://www.pexels.com/photo/throw-pillows-on-a-gray-sofa-7614612/) | Max Vakhtbovych | Pexels License |
| `assets/cleaning-services-move-out-room.jpg` | previous image (shared with Budapest) | [7031621](https://www.pexels.com/photo/empty-room-with-balcony-and-parquet-floor-7031621/) | Max Vakhtbovych | Pexels License |
| `assets/cleaning-services-office-desk.jpg` | previous image (shared with Budapest) | [9462092](https://www.pexels.com/photo/hand-cleaning-desk-9462092/) | Liliana Drew | Pexels License |
| `assets/cleaning-services-renovation-vacuum.jpg` | previous image (shared with Budapest) | [6196579](https://www.pexels.com/photo/vacuum-cleaner-on-tiled-floor-6196579/) | Tima Miroshnichenko | Pexels License |
| `assets/courtyard-before-entrance.jpg` | previous image (shared with Budapest) | [9722645](https://www.pexels.com/photo/uncultivated-plants-growing-in-front-of-a-building-9722645/) | Kris Møklebust | Pexels License |
| `assets/courtyard-before-overgrown-lawn.jpg` | previous image (shared with Budapest) | [12949420](https://www.pexels.com/photo/brown-grass-field-12949420/) | Feyza Tuğba | Pexels License |
| `assets/courtyard-before-overgrown-wall.jpg` | previous image (shared with Budapest) | [1084361](https://www.pexels.com/photo/green-grass-field-pathway-1084361/) | Brett Sayles | Pexels License |
| `assets/courtyard-garden-1.jpg` | previous image (shared with Budapest) | [20588914](https://www.pexels.com/photo/cobblestone-alley-in-town-20588914/) | Thomas P | Pexels License |
| `assets/courtyard-garden-2.jpg` | previous image (shared with Budapest) | [4946746](https://www.pexels.com/photo/arched-passage-in-old-building-4946746/) | Maria Orlova | Pexels License |
| `assets/courtyard-garden-3.jpg` | previous image (shared with Budapest) | [4947117](https://www.pexels.com/photo/house-decorated-with-potted-flowers-and-plants-4947117/) | Maria Orlova | Pexels License |
| `assets/courtyard-process-green-waste.jpg` | previous image (shared with Budapest) | [6363970](https://www.pexels.com/photo/close-up-of-wheelbarrow-6363970/) | Magda Ehlers | Pexels License |
| `assets/courtyard-process-hedge-trimming.jpg` | previous image (shared with Budapest) | [38936350](https://www.pexels.com/photo/gardener-pruning-hedge-with-shears-outdoors-38936350/) | Magda Ehlers | Pexels License |
| `assets/courtyard-process-mowing.jpg` | previous image (shared with Budapest) | [4162016](https://www.pexels.com/photo/red-and-black-push-lawn-mower-on-green-grass-4162016/) | Magda Ehlers | Pexels License |
| `assets/courtyard-process-shrub-pruning.jpg` | previous image (shared with Budapest) | [12142540](https://www.pexels.com/photo/a-person-using-pruning-shears-12142540/) | Tamara Elnova | Pexels License |
| `assets/drywall-before-matched.jpg` | previous image (shared with Budapest) | [7937303](https://www.pexels.com/photo/interior-of-unfinished-building-with-white-paint-7937303/) | Pavel Danilyuk | Pexels License |
| `assets/finished-room-1.jpg` | previous image (shared with Budapest) | [3958956](https://www.pexels.com/photo/white-wooden-door-closet-3958956/) | Curtis Adams | Pexels License |
| `assets/finished-room-2.jpg` | previous image (shared with Budapest) | [7865621](https://www.pexels.com/photo/empty-interior-with-white-walls-and-wooden-floor-7865621/) | Gustavo Galeano Maz | Pexels License |
| `assets/garden-maintenance-hedge-trimming.jpg` | previous image (shared with Budapest) | [38936348](https://www.pexels.com/photo/gardener-trimming-hedge-with-pruning-shears-38936348/) | Magda Ehlers | Pexels License |
| `assets/garden-maintenance-hero-garden.jpg` | previous image (shared with Budapest) | [34056718](https://www.pexels.com/photo/modern-apartment-exterior-with-lush-garden-34056718/) | Thang Nguyen | Pexels License |
| `assets/garden-maintenance-lawn-trimming.jpg` | previous image (shared with Budapest) | [6728925](https://www.pexels.com/photo/a-person-cutting-grass-with-a-lawn-mower-6728925/) | Magic K | Pexels License |
| `assets/garden-maintenance-leaf-cleanup.jpg` | previous image (shared with Budapest) | [9735037](https://www.pexels.com/photo/close-up-shot-of-a-red-rake-on-a-concrete-floor-9735037/) | Natalya Sh | Pexels License |
| `assets/garden-maintenance-residential-front-garden.jpg` | previous image (shared with Budapest) | [7854134](https://www.pexels.com/photo/hands-cutting-the-plant-using-a-pruner-7854134/) | Kampus Production | Pexels License |
| `assets/garden-maintenance-residential-hedge.jpg` | previous image (shared with Budapest) | [32520873](https://www.pexels.com/photo/worker-in-yellow-protective-gear-using-pressure-washer-32520873/) | Mikail Firat | Pexels License |
| `assets/handyman-before-matched.jpg` | previous image (shared with Budapest) | [9908376](https://www.pexels.com/photo/renovation-of-an-apartmetn-flat-9908376/) | Pietro Greco | Pexels License |
| `assets/handyman-services-drywall-drill.jpg` | previous image (shared with Budapest) | [4981794](https://www.pexels.com/photo/a-man-using-power-tool-4981794/) | Antoni Shkraba | Pexels License |
| `assets/handyman-services-furniture-assembly.jpg` | previous image (shared with Budapest) | [5217124](https://www.pexels.com/photo/unrecognizable-man-hands-assembling-baby-cot-5217124/) | Yan Krukau | Pexels License |
| `assets/handyman-services-hero-drilling.jpg` | previous image (shared with Budapest) | [9778302](https://www.pexels.com/photo/person-in-yellow-and-blue-knit-gloves-holding-black-and-gray-bottle-9778302/) | Mieke Boogert | Pexels License |
| `assets/handyman-services-wall-fixtures.jpg` | previous image (shared with Budapest) | [8947560](https://www.pexels.com/photo/photo-of-a-person-hanging-an-empty-picture-frame-8947560/) | Kaboompics (kaboompics.com) | Pexels License |
| `assets/office-before-touchup-matched.jpg` | previous image (shared with Budapest) | [37241151](https://www.pexels.com/photo/empty-modern-office-space-with-fluorescent-lighting-37241151/) | DΛVΞ GΛRCIΛ | Pexels License |
| `assets/office-finished-1.jpg` | previous image (shared with Budapest) | [7534168](https://www.pexels.com/photo/interior-of-spacious-modern-office-7534168/) | Max Vakhtbovych | Pexels License |
| `assets/office-finished-2.jpg` | previous image (shared with Budapest) | [7173673](https://www.pexels.com/photo/interior-of-modern-apartment-with-table-and-chair-7173673/) | Max Vakhtbovych | Pexels License |
| `assets/office-finished-3.jpg` | previous image (shared with Budapest) | [20390772](https://www.pexels.com/photo/furniture-in-a-minimalist-conference-room-20390772/) | Paul Seling | Pexels License |
| `assets/office-process-wall-touchup.jpg` | previous image (shared with Budapest) | [5583128](https://www.pexels.com/photo/hand-with-trowel-renovating-wall-5583128/) | Polina Tankilevitch | Pexels License |
| `assets/paint-showcase-galaxy-night-mural.jpg` | previous image (shared with Budapest) | [2838545](https://www.pexels.com/photo/contemporary-art-2838545/) | Ann H | Pexels License |
| `assets/painting-before-matched.jpg` | previous image (shared with Budapest) | [5317154](https://www.pexels.com/photo/a-room-under-renovation-5317154/) | Karl Solano | Pexels License |
| `assets/painting-wall-repairs-apartment-painting.jpg` | previous image (shared with Budapest) | [7217930](https://www.pexels.com/photo/brown-wooden-stepladder-in-a-room-7217930/) | Blue Bird | Pexels License |
| `assets/painting-wall-repairs-hero-roller.jpg` | previous image (shared with Budapest) | [10533141](https://www.pexels.com/photo/painting-with-paint-roller-10533141/) | Ron Lach | Pexels License |
| `assets/painting-wall-repairs-plastering.jpg` | previous image (shared with Budapest) | [5691622](https://www.pexels.com/photo/crop-man-preparing-wall-for-painting-5691622/) | Ksenia Chernaya | Pexels License |
| `assets/painting-wall-repairs-roller-detail.jpg` | previous image (shared with Budapest) | [11299009](https://www.pexels.com/photo/close-up-shot-of-a-paint-roller-11299009/) | Luis Quintero | Pexels License |
| `assets/painting-wall-repairs-spackle-smoothing.jpg` | previous image (shared with Budapest) | [38561969](https://www.pexels.com/photo/close-up-of-hand-applying-plaster-with-trowel-38561969/) | David Antonio Cruz Naira | Pexels License |
| `assets/painting-wall-repairs-trowel-finish.jpg` | previous image (shared with Budapest) | [5583119](https://www.pexels.com/photo/hand-holding-renovation-tool-near-wall-5583119/) | Polina Tankilevitch | Pexels License |
| `assets/property-maintenance-drywall-sanding.jpg` | previous image (shared with Budapest) | [5767957](https://www.pexels.com/photo/repairman-polishing-wall-with-construction-tool-5767957/) | Ksenia Chernaya | Pexels License |
| `assets/property-maintenance-hero-painting.jpg` | previous image (shared with Budapest) | [7217928](https://www.pexels.com/photo/a-wooden-stepladder-inside-a-room-7217928/) | Blue Bird | Pexels License |
| `assets/gallery-painting-before-1.jpg` | hotlinked Pexels ID 12036084 | [9617552](https://www.pexels.com/photo/hole-left-after-fallen-plaster-on-painted-wall-9617552/) | Diana ✨ | Pexels License |
| `assets/gallery-painting-before-2.jpg` | hotlinked Pexels ID 804392 | [3616762](https://www.pexels.com/photo/unfinished-painted-wall-3616762/) | La Miko | Pexels License |
| `assets/gallery-painting-process-1.jpg` | hotlinked Pexels ID 3616757 | [5691471](https://www.pexels.com/photo/faceless-house-painter-undercoating-wall-in-bright-room-5691471/) | Ksenia Chernaya | Pexels License |
| `assets/gallery-painting-process-2.jpg` | hotlinked Pexels ID 3615721 | [5495064](https://www.pexels.com/photo/paint-equipments-inside-the-home-5495064/) | Anastasia Shuraeva | Pexels License |
| `assets/gallery-painting-process-3.jpg` | hotlinked Pexels ID 6474471 | [26736629](https://www.pexels.com/photo/paint-supplies-and-tools-on-floor-near-a-painted-wall-26736629/) | Gezer Amorim | Pexels License |
| `assets/gallery-painting-process-4.jpg` | hotlinked Pexels ID 6473978 | [8481711](https://www.pexels.com/photo/person-painting-white-wall-8481711/) | Sergey Meshkov | Pexels License |
| `assets/gallery-drywall-before-1.jpg` | hotlinked Pexels ID 15798783 | [36035072](https://www.pexels.com/photo/modern-home-renovation-scene-with-ladders-36035072/) | Valentin Ivantsov | Pexels License |
| `assets/gallery-drywall-before-2.jpg` | hotlinked Pexels ID 5606879 | [7937304](https://www.pexels.com/photo/a-room-under-construction-7937304/) | Pavel Danilyuk | Pexels License |
| `assets/gallery-drywall-process-1.jpg` | hotlinked Pexels ID 3990359 | [15798786](https://www.pexels.com/photo/ladder-in-building-undergoing-refurbishment-15798786/) | Francesco Ungaro | Pexels License |
| `assets/gallery-drywall-process-2.jpg` | hotlinked Pexels ID 6474313 | [6473980](https://www.pexels.com/photo/drilling-hole-on-the-wall-6473980/) | Tima Miroshnichenko | Pexels License |
| `assets/gallery-drywall-process-3.jpg` | hotlinked Pexels ID 6474202 | [6473968](https://www.pexels.com/photo/close-up-shot-of-a-person-using-a-hand-drill-6473968/) | Tima Miroshnichenko | Pexels License |
| `assets/gallery-drywall-process-4.jpg` | hotlinked Pexels ID 6474343 | [27728635](https://www.pexels.com/photo/drywall-plasterboard-wallboard-27728635/) | Pablo Fernandez | Pexels License |
| `assets/gallery-drywall-process-5.jpg` | hotlinked Pexels ID 6474300 | [8469943](https://www.pexels.com/photo/unfinished-wall-plugs-and-switch-on-a-white-wall-8469943/) | Thirdman | Pexels License |
| `assets/gallery-drywall-process-6.jpg` | hotlinked Pexels ID 6474129 | [5493673](https://www.pexels.com/photo/a-construction-worker-working-at-site-5493673/) | Antoni Shkraba | Pexels License |
| `assets/gallery-drywall-after-1.jpg` | hotlinked Pexels ID 9826455 | [16333971](https://www.pexels.com/photo/sunlight-on-wooden-floor-in-empty-room-16333971/) | NITIN CHAUHAN | Pexels License |
| `assets/gallery-handyman-before-1.jpg` | hotlinked Pexels ID 13909112 | [8454347](https://www.pexels.com/photo/photo-of-an-untidy-and-messy-white-wooden-closet-8454347/) | Ron Lach | Pexels License |
| `assets/gallery-handyman-before-2.jpg` | hotlinked Pexels ID 13588248 | [4756490](https://www.pexels.com/photo/interior-of-a-building-during-renovations-4756490/) | Monica Silvestre | Pexels License |
| `assets/gallery-handyman-process-1.jpg` | hotlinked Pexels ID 23224978 | [31755424](https://www.pexels.com/photo/close-up-of-hands-assembling-wooden-furniture-31755424/) | Sóc Năng Động | Pexels License |
| `assets/gallery-handyman-process-2.jpg` | hotlinked Pexels ID 4981802 | [1249611](https://www.pexels.com/photo/person-using-dewalt-cordless-impact-driver-on-brown-board-1249611/) | Bidvine | Pexels License |
| `assets/gallery-handyman-after-1.jpg` | hotlinked Pexels ID 19109111 | [19955736](https://www.pexels.com/photo/white-shelves-with-potted-plants-on-a-wall-19955736/) | Alex Tyson | Pexels License |
| `assets/gallery-handyman-after-2.jpg` | hotlinked Pexels ID 9565966 | [5712154](https://www.pexels.com/photo/dining-area-near-a-gray-sofa-5712154/) | Arina Krasnikova | Pexels License |
| `assets/gallery-handyman-after-3.jpg` | hotlinked Pexels ID 5824546 | [5673447](https://www.pexels.com/photo/interior-design-of-a-living-room-5673447/) | Serena Koi | Pexels License |
| `assets/gallery-handyman-after-4.jpg` | hotlinked Pexels ID 19109111 | [5337506](https://www.pexels.com/photo/arrangement-of-houseplants-on-shelves-on-the-wall-5337506/) | ROMAN ODINTSOV | Pexels License |
| `assets/gallery-handyman-after-5.jpg` | hotlinked Pexels ID 5824575 | [19836796](https://www.pexels.com/photo/interior-design-of-room-19836796/) | Lisa Anna | Pexels License |
| `assets/gallery-airbnb-before-1.jpg` | hotlinked Pexels ID 5102904 | [32790956](https://www.pexels.com/photo/cozy-sunlit-bedroom-with-unmade-bed-32790956/) | Ayunia Aprilliyani | Pexels License |
| `assets/gallery-airbnb-process-1.jpg` | hotlinked Pexels ID 6195959 | [9462140](https://www.pexels.com/photo/a-person-holding-green-floor-sweeper-9462140/) | Liliana Drew | Pexels License |
| `assets/gallery-airbnb-after-1.jpg` | hotlinked Pexels ID 6764827 | [6580396](https://www.pexels.com/photo/modern-design-of-an-apartment-flat-6580396/) | Max Vakhtbovych | Pexels License |
| `assets/gallery-airbnb-after-2.jpg` | hotlinked Pexels ID 8135495 | [12289355](https://www.pexels.com/photo/bedroom-interior-design-12289355/) | dada _design | Pexels License |
| `assets/gallery-airbnb-after-3.jpg` | hotlinked Pexels ID 19899060 | [6782468](https://www.pexels.com/photo/apartment-interior-with-bed-near-curtains-on-windows-6782468/) | Max Vakhtbovych | Pexels License |
| `assets/gallery-airbnb-after-4.jpg` | hotlinked Pexels ID 271624 | [30554297](https://www.pexels.com/photo/modern-dubai-living-room-with-cozy-interiors-30554297/) | AJ Ahamad | Pexels License |
| `assets/gallery-office-before-1.jpg` | hotlinked Pexels ID 5483236 | [19837082](https://www.pexels.com/photo/empty-room-interior-19837082/) | Molnár Tamás Photography | Pexels License |
| `assets/gallery-office-before-2.jpg` | hotlinked Pexels ID 8477444 | [35539060](https://www.pexels.com/photo/spacious-modern-office-with-natural-light-35539060/) | Peter Vang | Pexels License |
| `assets/gallery-office-process-1.jpg` | hotlinked Pexels ID 5511098 | [5691503](https://www.pexels.com/photo/anonymous-man-installing-window-in-room-5691503/) | Ksenia Chernaya | Pexels License |
| `assets/gallery-office-after-1.jpg` | hotlinked Pexels ID 7534216 | [7511754](https://www.pexels.com/photo/table-with-plants-in-boardroom-7511754/) | Max Vakhtbovych | Pexels License |
| `assets/gallery-office-after-2.jpg` | hotlinked Pexels ID 36631699 | [6794968](https://www.pexels.com/photo/chairs-and-table-in-stylish-office-6794968/) | Max Vakhtbovych | Pexels License |
| `assets/gallery-office-after-3.jpg` | hotlinked Pexels ID 1181406 | [7750129](https://www.pexels.com/photo/white-desks-and-swivel-chairs-in-the-office-7750129/) | Max Vakhtbovych | Pexels License |
| `assets/paint-showcase-galaxy-night-mural.webp` | previous image (shared with Budapest) | [2838545](https://www.pexels.com/photo/contemporary-art-2838545/) | Ann H | Pexels License |
