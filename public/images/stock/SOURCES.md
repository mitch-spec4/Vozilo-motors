# Representative vehicle photos

These are **labelled stock/representative photos** for specific catalogue listings — a real photo of the
same make, model and generation, used only until the admin uploads a real photo of the actual vehicle (Admin
→ Stock). Every page that shows one displays a "Stock photo" / "Stock photo — not the actual vehicle" badge
(`isRepresentativePhoto()` in `src/components/ui/PlaceholderPhoto.tsx`, wired to each listing in
`src/lib/stock/seed.ts`'s `representativePhotos` map). This is a deliberate exception to the project's usual
rule that a numbered listing never shows a different real car (see `public/images/scenes/SOURCES.md`) — made
only with an explicit, informed site-owner decision to accept that tradeoff in exchange for the disclaimer.

All are CC0 1.0 or explicit Public Domain from Wikimedia Commons (no attribution-required licence was used
anywhere in this set), resized, stripped of EXIF, and with every visible licence plate — on the photographed
vehicle and on any other identifiable vehicle in frame — locally blurred in place. None show a readable
dealer/business name, a storefront, or an identifiable face; several candidates were rejected specifically
for one of those reasons (see "Not used" below).

| File | Listing | Shows | Source | Licence |
| --- | --- | --- | --- | --- |
| `toyota-harrier-2019-premium.jpg` | 2019 Toyota Harrier Premium | 2017–2020 facelift Harrier Hybrid Premium, white (listing is black) | [Commons](https://commons.wikimedia.org/wiki/File:2017-2020_Toyota_Harrier_Hybrid_Premium_front_left.jpg) | CC0 1.0 |
| `nissan-xtrail-2018-4wd.jpg` | 2018 Nissan X-Trail 4WD | 2017–2020 facelift X-Trail (T32) 20X, white (listing is silver), aftermarket roof box | [Commons](https://commons.wikimedia.org/wiki/File:2017-2020_Nissan_X-Trail_20X.jpg) | CC0 1.0 |
| `mitsubishi-pajero-2017-exceed.jpg` | 2017 Mitsubishi Pajero Exceed | 4th-generation Pajero Exceed, white — exact trim and colour match | [Commons](https://commons.wikimedia.org/wiki/File:Mitsubishi_Pajero_Exceed.jpg) | Public domain (self) |
| `toyota-fielder-2016-wagon.jpg` | 2016 Toyota Fielder | 2015–2017 Corolla Fielder Hybrid (E160), silver (listing is white) | [Commons](https://commons.wikimedia.org/wiki/File:2015-2017_Toyota_Corolla_Fielder_Hybrid.jpg) | CC0 1.0 |
| `subaru-forester-2018-awd.jpg` | 2018 Subaru Forester AWD | 2018 Forester 2.5i Touring (SJ), dark grey; the vehicle's own plate and a second car's plate in the background both locally blurred | [Commons](https://commons.wikimedia.org/wiki/File:2018_Subaru_Forester_2.5i_Touring_in_Dark_Gray_Metallic,_front_left,_07-04-2026.jpg) | CC0 1.0 |
| `toyota-vitz-2016-citycar.jpg` | 2016 Toyota Vitz | Toyota Vitz/Yaris (XP130), red — exact colour match | [Commons](https://commons.wikimedia.org/wiki/File:Toyota_Vitz_U_'11_(1).jpg) | CC0 1.0 |
| `nissan-sylphy-2017-saloon.jpg` | 2017 Nissan Sylphy | Nissan Sylphy/Sentra (B17), dark grey (listing is black), rear 3/4 view | [Commons](https://commons.wikimedia.org/wiki/File:Nissan_SYLPHY_X_(B17)_right.JPG) | CC0 1.0 |
| `subaru-outback-2017-wagon.jpg` | 2017 Subaru Outback | 2017 Outback 2.5 (5th gen), dark grey; the vehicle's own plate and a second, parked car's plate both locally blurred | [Commons](https://commons.wikimedia.org/wiki/File:Subaru_Outback_(49098181523).jpg) | CC0 1.0 |

## Not used

Checked and rejected, or no licence-clean match exists — these listings keep their generated placeholder
art, same as the Wagon/Pickup category tiles before a suitable photo was found for Wagon (see
`public/images/scenes/SOURCES.md`):

- **toyota-landcruiser-prado-txl-2020** — the only CC0 J150 Prado photo found is the pre-2017 facelift
  (round headlamps, chrome-slat grille); the 2020 TX-L wears the later facelift face. Different enough to
  risk misleading a buyer, so rejected rather than passed off as the same car.
- **nissan-note-2017-efficient** — otherwise a good match (E12, correct colour), but shot through a
  dealership's glass storefront with a staff member visible at a desk and a promotional poster behind the
  car. Reads too clearly as "photographed at a dealership."
- **toyota-premio-2015-saloon** — correct chassis (ZRT261) and year, but shot inside a Toyota showroom with
  a model placard, another car, and two bystanders. Same reasoning as the Note.
- **ford-ranger-2019-wildtrak** — the only CC0 2019 Wildtrak photo found is from a Ford promotional display
  (large "Co-Pilot 360" door decal, branded placard, event backdrop). Too obviously promotional/staged to
  pass as a neutral representative photo.
- **mazda-cx5-2019-sport**, **toyota-landcruiser-zx-v8-2016**, **honda-fit-2015-hybrid**,
  **toyota-axio-2016-saloon** — every Commons photo of the right generation is CC BY or CC BY-SA; no CC0 or
  Public Domain option exists for these.
