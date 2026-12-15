# draft-v6-final (experimental)

draft-v6 dark plum/gold opera design applied to draft-final content, icons, six languages and product pages. draft-final and draft-v6 untouched.

# draft-final

Production candidate homepage. Copied from draft-v7 on 2026-12-14 with fixes applied.
Comparison pages and links removed. Company logo V6 applied. Icon direction A, ivory symbols, existing background colours.
German hero uses Noten besorgen. Typography rules for line spacing and breaks are at the end of app-icons.css.
Korean word-break keep-all, German and English hyphenation, balanced headings, pretty paragraphs.

## Swap in
Claude to move draft-final contents to site root when Lee approves. Keep legal links pointing to existing impressum, datenschutz, terms and privacy folders.
Check relative links after move, especially product pages and en/de pages. Prices are still placeholders.

## Open decisions
Actual prices for Leggii Pro and Plus and Prova Plus. Nomio symbol file still missing, temporary drawing in use.
Pausa homepage publication not decided, Pausa stays off the product row. Remaining product pages in English and German.
Screenshot reshoots. Production webfonts. welegato terms page. Company intro page.

## Icon assets
Final icon files live in draft-v7/icons/final in this repo and in the zip Lee received.
App Store 1024, Google Play 512, SVG, PNG sizes and Icon Composer .icon bundles are included there.

## Footer and legal structure
Footer on every draft-final page has five groups. Company block with owner Jeong-Hwan Lee and Dortmund, as already public in the Impressum, plus contact@vicinolabs.com and welegato.com. App links. Legal links to the existing impressum and datenschutz folders. App terms links to each existing terms folder. App privacy links to each existing privacy folder. Bottom row has the copyright year, Spielen wir legato, and the draft note.
Existing legal folders in the repo. impressum, datenschutz, and terms plus privacy for Leggii, Chiave, Prova, Squillo, Appoggio, Pianino and Nomio. Pausa and caffevicino legal folders also exist but stay off the homepage footer while unpublished.
Missing legal items. welegato has no terms or privacy folder in this repo, so the footer links out to welegato.com only. A dedicated company intro page does not exist yet, so the company block does not link to one. Contact uses the public mail address from the current footer and Impressum. The welegato.com footer itself could not be verified in this pass, so no welegato legal URLs were guessed.

## Languages
The homepage will expand to eight languages like the current site. Korean, English, German, Italian, French, Spanish, Russian and Simplified Chinese. Only Korean, English and German pages exist in draft-final now. No empty language pages were added.
The header language selector is a globe menu with the current language code, following the current vicinolabs.com selector instead of the three language pill. The menu lists native language names and marks the current language. Adding a language means adding one menu entry and one footer language entry per page, in the same order as the current site.
Each language is written natively for its readers. Exact translation across languages is not the goal. Facts, story and hierarchy stay the same, sentences are written from scratch.
Legal links per language. Impressum and Datenschutzerklärung stay the German legal pages for every language, with the label translated where a native label exists. App terms and app privacy link to the existing folders until localized legal pages exist. Do not invent localized legal URLs.


## Footer principle

Landing and Famiglia footers are company level only, with the slogan in the spirit of Apps für Musik und Alltag, contact, Impressum, privacy and language. Each app page footer stands alone so the page can move to its own domain as a complete homepage, with only that app terms and privacy, company Impressum and privacy, contact, store names and a link back to Vicino Labs. No representative or city lines in footers. Spielen wir legato? stays.

## Language routing (mirrors welegato.com)
welegato.com structure checked 2026-12-14. The root serves German, other languages live under a prefix such as /ko/ and /en/. Vicino Labs follows the same shape because the company is German. German is the default, the visitor language comes first where a page exists, and an unknown language falls back to German. In Korea the Korean page comes first.
draft-final root index.html is the German landing with a small detection script in the head. It reads the stored manual choice localStorage vicinolabs-lang first, then navigator.languages. Korean goes to ko/, English to en/, German stays on the root. Italian, French, Spanish, Russian and Chinese have no pages yet and fall back to German for now. When those pages exist, add them to the available list in the script and they route the same way, giving eight languages in total. The language selector on the landing pages stores the manual choice, so a chosen language is not overridden and there is no redirect loop. Detection runs only on the root.
Korean landing lives at ko/index.html. Korean product pages stay in their app folders. English and German landings stay at en/ and de/. Root canonical points to itself with hreflang de, en, ko and x-default de.
GitHub Pages is static, so detection is client side JavaScript from the browser language. A visitor in Korea with a Korean browser lands on Korean. True country detection needs server side Accept-Language or geo routing in production, which a static host cannot do. Keep the German root as the fallback either way.


## Store link rules

Two kinds of store links. Company pages link to the developer page. Product pages link to that app in the store country of the page language.

Availability, confirmed by Lee on 2026-12-15. welegato is Europe and Korea only, not the USA, China or Russia. The other apps are available in 174 countries, everywhere except China. Unsupported countries fall back to the German store.

Company landing and Famiglia developer page links stay as they are now. Korean pages link the Korean developer page, German and English pages link the German developer page. English never links the US store, because welegato is not serviced there.

Product page store links follow the page language country.

| Page language | App Store country | welegato | Other apps |
| --- | --- | --- | --- |
| Korean | kr | kr | kr |
| German | de | de | de |
| English | gb | gb, Europe | gb |
| Italian, future | it | it | it |
| French, future | fr | fr | fr |
| Spanish, future | es | es | es |
| Russian, future | de fallback | de, not serviced in Russia | ru |
| Simplified Chinese, future | de fallback | de, not serviced in China | de, not available in China |

Google Play product links use the app package name with the same country intent. Play has no country path segment, the storefront follows the visitor account country, so the package link itself is the same for every language. Do not add a country parameter that Play does not use.

Current state. Product page badges still link the company developer page for most apps. App specific Apple IDs are known for welegato, Leggii and Prova and those product badges now link the app itself in the page country. Apple IDs for Chiave, Squillo, Appoggio, Pianino and Nomio are 미확인, and Google Play package names for every app are 미확인. Do not invent app IDs or package names. When Lee supplies them, replace the developer page badge links on product pages with app links following the table above. Squillo is unreleased, its store link waits for release.

## Landing app section positioning, 2026-12-15

Lee corrected the landing app cards in Korean, English and German. No main app or supporting app labels in user facing copy, and no internal strategy wording such as the weekly listings being an entry door. The weekly job, audition and competition information on welegato is written only as a user benefit.

Positioning to keep. welegato finds teachers, musicians and accompanists. Leggii is first a score reading app with free scores and IMSLP search importing into the app, recording and notes are secondary and also serve professionals in ensemble and orchestra rehearsals. Prova is lesson and student centred, records audio and video, and analysis sends audio only to the server. Chiave is first a score editor that began from transposition. Squillo covers Panofka, Concone for entrance exams, Vaccai and Marchesi, MusicXML from Chiave and choir part practice. Appoggio is the breathing method Lee learned from his teacher and teaches his students. Pianino stays simple against complex, ad filled, game like piano apps. Nomio was Lee's first app, begun before the company, combining several currencies in one view.

Edition welegato is a paid feature in Leggii, Chiave and Squillo with scores Lee edited himself, German and Italian songs first. Leggii reads them as PDF, Chiave edits and transposes them, Squillo practices them.

## Italian, French and Spanish landings, 2026-12-15

Landing pages only in it/, fr/ and es/, written natively per language with local matching phrasing patterns (vicino a te / in presenza o online, près de chez vous / en présentiel ou par webcam, cerca de ti / presencial u online). No product pages in these languages yet. App cards and Famiglia link to the English product pages where they exist (welegato, Leggii, Chiave, Squillo, Famiglia) and to the existing root product pages for Prova, Appoggio, Pianino and Nomio. Store badges still use the English badge images, developer page links follow the page country (it/fr/es). Language selector, mobile menu and footer language links on all landings now list Korean, English, German, Italian, French and Spanish. Russian and Simplified Chinese are still to come.
