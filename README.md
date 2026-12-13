# Parseh Festival – homepage test build

Open `index.html` in a browser (Chrome/Edge/Safari). No build step, no dependencies.
Press **D** on the page to outline every asset that is still missing.

## How it works
- The page is the Figma frame `P-Desktop-Homepage-v2` (1440 × 7657) rebuilt with absolute positions in design pixels,
  then scaled to the browser width, so it matches the design at every desktop width.
- Effects: reveal-on-scroll, slow image parallax, banner lettering drifting with scroll, news row moving with scroll
  (arrows step it), card-image zoom, button/arrow/list hover states.
- Mont: installed copies are used automatically (`local("Mont …")`). Or put `Mont-Light/Regular/SemiBold/Bold.woff2` in `/fonts`.
  Montserrat (Google Fonts) is the fallback.

## Images already in /assets (PREVIEW QUALITY)
These were cut from the 484 px-wide overview JPG, with text/brackets removed and a little grain added, so the test build looks complete.
They are soft. Replace them with real Figma exports using the same file names (same sizes as the table below):
hero-photo.jpg, about-bg.jpg, team-hoda.jpg, team-majid.jpg, cfe-1/2/3.jpg, programme-still.jpg, news-1…5.jpg.

## Still missing (page shows a placeholder or a plain-text stand-in until you add them)
Raster: banner1-bg.jpg (1446×568), banner2-bg.jpg (1493×586), hero-overlay.png (1486×584), team-overlay.png (1440×1440, shown at 20 %).
Vector (export as SVG, outline text on):
| File | Size | Figma node |
|---|---|---|
| logo.svg | 253×62 | Hero logo "PĀRSEH" |
| logo-header.svg | 124×47 | Header logo (Group 42) |
| logo-footer.svg | 299×195 | Contact logo lock-up |
| banner1-lettering.svg | 829×354 | Banner 1 "Group 46" (large PĀRSEH + date/city text) |
| banner1-mark.svg | 395×98 | Banner 1 white flag shape |
| banner2-lettering.svg | 1195×365 | Banner 2 "Asset 2 1" (all text, white horse-head shape, brackets) |
| team-glyph.svg | 34×38 | Black mark on each team card |
| cfe-icon-1.svg | 60×41 | Call for Entries card 1 icon |
| cfe-icon-3.svg | 70×41 | Call for Entries card 3 icon |
| programme-icon.svg | 101×76 | Mark next to "PROGRAMMES" |
Until the SVGs exist, simple stand-ins (plain text, rough shapes) are drawn so the layout reads correctly. Once an SVG loads, its stand-in disappears automatically.

## Taken from the overview image (no longer guesses)
White News section with black cards and cyan dates; cyan straight arrows and white brackets in Programme; Contact text; full About paragraph; banner 2 text.

## Still inferred
Exact font sizes in Programme/News/Contact (Mont is narrower than the Montserrat fallback; news headlines use 20 px via `--news-size`),
the Programme photo-mask edge points, and the black header bar colour (`--header-bar`).


## Hero (updated; replaces the older hero entries above)
- assets/Hero_photo.jpg
- assets/Persian_Typography.png
- assets/pf_logo.svg (cropped, white)
- assets/pf_wordmark.svg (wordmark paths taken from pf_logo.svg)

## Static build
All animations, scroll effects, hover effects and transitions were removed. Layout, scaling and the news arrows (instant stepping) remain.

## Responsive baseline
- Hero: fills the screen height (main.js fitHero). Text and header scale by min(width/1440, height/960); the photo covers the screen and keeps the top (FOCUS_Y).
- Other sections: see "Layout system" below (they no longer use the old width-only scaling).

## About section (fluid, same standard as the hero)
- Lives outside the scaled `#page`, right after the hero. `fitAbout()` in main.js sets `--s = min(width/1440, screen height/1206)` (screen height is never taken below 700 px).
- A 1440 × 1206 stage is scaled by `--s` and centred; the section is exactly as tall as the scaled stage, so the whole frame is always visible and the black background runs edge to edge.
- The paragraph is set as 12 fixed justified lines, so line breaks always match the design.
- Assets: `assets/about-typography.png` (Persian lettering, shown 4033 × 1583 at left -1299, top -159), `assets/about-box.svg` (card, 511 × 751 at 468, 293), `assets/about-pattern.svg` (both cyan brackets, 608 × 688 at 416, 325).
- `assets/about-bg.jpg` (old preview image) is no longer used and can be deleted.

## Arrow
One symbol (`#i-arrow` in the sprite, the exact path of `Flash-Object-03.svg`, 27 × 23, square caps, `currentColor`) is used for every arrow: all buttons, the hero scroll cue, the Programme rows and the News arrows.

## Layout system (all sections after the hero)
- One scale for every section: `--c = min(width/1440, screen height/1206)` (screen height never below 700 px), set on `<html>` by `fit()` in main.js.
- Each section (`.fl`) is exactly as tall as its design height times `--c` (`--h` = design height in px) and holds a 1440 px stage (`.fl-stage`) centred in the window, so every section has the same content width and the same side margins (headings line up: About, Team, News, Contact).
- Backgrounds run edge to edge: black, cyan (Call for Entries), white (News).
- Banner 1 and Banner 2 (`.bn`): the photo (`.bnbg`) is full width and covers the band; the lettering sits in the centred stage.
- The News row keeps bleeding past both screen edges.

## Favicon and footer logo
- `favicon.svg` (supplied), plus `favicon.ico` (16/32/48) and `apple-touch-icon.png` (180), all in the repository root, linked in `<head>`.
- Footer logo: `assets/logo-footer.svg` (supplied logo.svg, 300 x 195, white) in Contact at left 1004, top 76; it links back to the top.

## Banner 1 (built from the original frame, 1440 x 575 stage)
- Assets: `assets/banner1-bg.jpg` (photo, 2576 x 813, shown 2144 x 677 at left -464, top -100), `assets/banner1-persian.png` (Persian line, shown 1635 x 642 at left -114, top -4.5), `assets/banner1-lettering.svg` (PARSEH lettering, white mark, date, city and tagline in one SVG, 829 x 355 at left 313, top 74).
- `banner1-mark.svg` is no longer needed: the mark is inside `banner1-lettering.svg`.
- Responsive: same shared scale as the other sections. The band is full width; the photo keeps its design position next to the lettering. On wide windows `fitBanner1()` enlarges the photo (max 1.15) around the figure so it reaches the screen edges; on ultra-wide screens the faded photo edges blend into the band colour (`--bg:#18181d`).

## Banner 2 (built from the original frame, 1440 x 586 stage)
- Assets: `assets/banner2-bg.jpg` (photo, 2576 x 644, shown 2669 x 667 at left -616, top 0) and `assets/banner2-lettering.svg` (all text, white mark and corner brackets outlined in one SVG, 1195 x 365 at left 123, top 111). There is no Persian typography file for this band: the cyan letters are part of the photo.
- Design height is 586 (the reference frame is 1048 px at 1.789 scale), not the 580 listed earlier.
- `.bn-shade` (inside the stage, between photo and lettering) darkens the photo about 10 % (about 22 % at the bottom) to match the design's tone. It is wider than any screen, so the lettering stays pure white.
- Responsive: same shared scale and the same `fitBanner()` helper as Banner 1 (now one function for both banners). The photo is enlarged up to 1.15 around the horse (stage x 720) on wide windows; beyond that the faded photo edges blend into the band gradient (`#2d2d2d` at left to `#a4a4a4` at right, sampled from the photo edges).
- The photo is a regenerated version of the one in the frame, so the horse and the cyan letters sit slightly differently from the reference. The photo is placed by the trees (same scale as the frame); its top edge is moved up 13 design px so the band is fully covered.

## Call for Entries (built from the original frame, 1440 x 1056 stage, cyan band)
- Assets: `assets/cfe-1.jpg`, `cfe-2.jpg`, `cfe-3.jpg` (final graded photos, no preview images left) and `assets/cfe-icon-1.svg` (film, 60 x 41), `cfe-icon-2.svg` (sound, 73 x 45), `cfe-icon-3.svg` (video art, 70 x 41).
- Photos are placed exactly as in the frame (found by image matching, error under 1 px). They already contain the fade to black, so the extra CSS gradient from the preview build was removed.
- Cards 380 x 621 at left 100 / 530 / 960, top 249. Title and caption are centred on the 1440 stage (so the wider Montserrat fallback cannot shift them); the labels are centred on the design positions with fixed line breaks ("Experimental / Film", "Experimental / Sound", "Video Art").
- The `i-bars` symbol is no longer used and was removed from the sprite.

## Motion (phase 2: replaces the "Static build" note above)
All motion is minimal, runs at normal speed (about 0.8 s, ease-out) and is driven by scroll. It plays again every time you scroll to a section, down or up, with no reload. It is switched off when the visitor's system asks for reduced motion, and content stays visible if scripting fails (see the small script in `<head>`).

| Effect | How | Where |
|---|---|---|
| Reveal (fade + 28 px rise) | `data-r="up"`; "fade", "down", "tl", "br" (bracket corners), "line" (divider grows) are variants. `data-d` staggers by 80 ms steps. The class `in` is added when the element is on screen and removed once it is well off screen, so it replays from either direction. | All sections |
| Drift | `data-px` / `data-py` (design px, runs from -n to +n while the section crosses the window; reverses on scroll back) | Hero lettering, About lettering, both banner photos (opposite to the Banner 1 lettering layer), banner lettering, Team overlay, News row |
| Settling zoom | `data-sc` (photo starts slightly enlarged and settles to 100 % as the section reaches the middle of the window) | CFE, Team, Programme and News photos |
| Hero | Photo moves slower than the page; text moves up and fades out as you leave the hero; the scroll cue fades first | `paint()` in main.js |
| News arrows | Slide one card in 0.7 s, then the row is moved back to the middle copy without a jump | main.js |
| Hover | Button/row arrows nudge 5 px, row text 4 px, photos zoom to 104 %, nav dims its neighbours | style.css |
| Anchor links | Smooth scrolling | main.js |

Only `opacity`, `translate` and `scale` are animated (the independent CSS properties, so they never fight with the layout transforms). The banner fitting now keeps a 40 px margin (`DRIFT`) so the drifting photos always reach the screen edges.
To change speed or distance: `.js [data-r]` in style.css (duration, 28 px rise); amplitudes are the numbers in the `data-px` / `data-py` / `data-sc` attributes in index.html.

## Team (built from the original frame, 1440 x 878 stage)
- Assets: `assets/team-hoda.jpg` (1080 x 1080, shown 248.1 x 248.1 at left -11.8, top 0.4 in its card), `assets/team-majid.jpg` (resized to 1200 x 1417, shown 363.4 x 429 at left -22.1, top -115.6) and `assets/team-glyph.svg` (the supplied `Object-01.svg` with its white fill changed to black, shown 34.2 x 38.3 at left 162.2, top 267.8 in every card). Photo placements were found by image matching against the frame (under 1 px).
- Cards 221 x 336 at left 200 / 478 / 756 / 1034, top 271; photo window 221 x 247; "more" button at 648, 686.
- Names and roles are still the design's placeholders (Hoda Sargordan and Majid Barzegar repeated); the side list repeats the About list as in the frame.
- Still missing: `assets/team-overlay.png` (the dust texture over the black band, 1440 x 1440, shown at 20 % at top -171). The page is ready for it: add the file under that name and it appears, with its slow scroll drift.

## Programme (built from the original frame, 1440 x 1139 stage)
- Assets: `assets/programme.gif` (500 x 888, 40 frames, 100 ms each, loops forever; plays on its own), `assets/programme-still.jpg` (frame 1 of the GIF, shown instead of the animation when the visitor's system asks for reduced motion) and `assets/programme-icon.svg` (supplied `logo-FE.svg`, 102 x 77 at left 1128.5, top 178.5).
- The GIF is shown 527.1 x 936 at left -2, top -127 inside the photo window (found by matching frame 1 against the design, under 1 px). It loads lazily (`loading="lazy"`), so it does not slow the first screen.
- Photo window: left 208, top 203, 524 wide, with the skewed edge measured from the frame: `clip-path: polygon(0 127px, 524px 1px, 524px 660.5px, 0 786px)`.
- Corner brackets (155, 236 and 686, 807), heading (830, 197) and the two row lists (832, 358 and 832, 678; 64 px pitch, 9 rows) are unchanged and match the frame.
- File size: the GIF is about 11.7 MB. An animated WebP of the same frames is about 2.9 MB (same look); an MP4 would be smaller still. Swap only if page speed becomes a problem.

## News (built from the original frame, 1440 x 808 stage, white)
- Assets: `assets/news-1.jpg` (projector), `news-2.jpg` (The Seashell and the Clergyman, 612 x 396), `news-3.jpg` (Bauhaus light play, neutral tone with a curve taken from the frame), `news-4.jpg` (audience and projected haiku), `news-5.jpg` (video installation). Each is cropped to the 397 x 257 photo window (3x, except news-2).
- Cards 397 x 371, pitch 415.5, first at x -310, top 256. Arrows 45 x 38 at 1313.5 / 1363, top 683.5.
- Headlines: the two lines and their design widths are in `NEWS` in main.js; letter spacing adjusts so Mont and the fallback both match. For new text use `t: 'headline'` instead of `l` and `w`.
- Dates, the three placeholder headlines and the card links are still placeholders.

## Unified layout (replaces "Layout system" and "Responsive baseline" above)
- One scale for the whole page, from the hero frame: `--u = min(width/1440, height/960)`. Hero and all sections use the same centred 1440 px container.
- Guides (design px): frame 55 / 1385, content 204, second column 415. Press **G** to see them.
- Section spacing: 120 above the title and below the content (footer: 120 above, compact below). `--h` is the section height, `--y` shifts its composition; coordinates inside a section stay the frame's.
- Anchor links centre a section that is taller than the screen.
- This replaces the positions listed in the per-section notes above where they differ.

## Mobile
`css/mobile.css` (screens up to 899 px, and portrait up to 1100 px). Card sizes come from `fitMobile()` in main.js. Desktop styles are unchanged.
