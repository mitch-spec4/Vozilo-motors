# Image sources

Every image in this project comes from the existing Vozilo Motors website (https://vozilo.co.ke), as
supplied by the project owner. None are AI-generated or stock photography.

| Folder | Source |
| --- | --- |
| `stock/<listing-id>/` | The first eight photographs of each vehicle listing at `vozilo.co.ke/vehicles/<listing-id>` (snapshot of 30 November 2026), resized for the web |
| `brand/` | The Vozilo logo (`assets/uploads/Vozilo_Logo_Transparent_PNG.png`), cropped to the mark and resized. `src/app/icon.png` is the same mark |
| `site/import-behalf.jpg`, `site/asset-finance.jpg` | Banners from the Import on Behalf and Bank Asset Finance pages |
| `site/about-1.jpg` … `about-4.jpg` | Photographs from the About Us page (originally 220–228 px square, so they are shown small) |
| `blog/post1.jpg` … `post6.jpg` | The lead image of each article on the Vozilo Motors blog |

Instagram photography (instagram.com/vozilo_motors) is not included: the build environment cannot reach
Instagram. Export the chosen posts and place them in `public/images/instagram/`.
