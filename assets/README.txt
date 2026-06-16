CLIENT ASSETS GO HERE
=====================

Drop the client's real images in this folder, then point to them in config.js.
Until you do, the site renders fine using auto-generated placeholders
(coloured initials for people, gradient tiles for the gallery).

Recommended files (names are only a suggestion — match whatever you put in config.js):
  logo.png            -> brand.logoImage: "assets/logo.png"
  hero.jpg            -> hero.image: "assets/hero.jpg"   (a wide classroom / building shot, ~1600x900)
  topper-1.jpg ...    -> results.toppers[].photo
  faculty-1.jpg ...   -> faculty[].photo
  gallery-1.jpg ...   -> gallery[]  (square-ish, ~800x800)
  og.jpg              -> seo.ogImage (1200x630, the WhatsApp/Facebook share preview)

TIPS
- Compress images before adding them (squoosh.app or tinypng.com). Aim < 200 KB each.
  Fast load = better Google ranking and lower bounce on slow mobile data.
- Square photos for people, wide photos for hero, square-ish for gallery.
- If the client has no photos, the placeholders look clean — ship and add photos later.
