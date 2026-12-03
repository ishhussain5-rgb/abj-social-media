# Pinterest pins (ABJ Kitchens & Bedrooms)

Profile: uk.pinterest.com, business account "ABJ Kitchens & Bedrooms Peterborough", website claimed
(Cloudflare DNS TXT `pinterest-site-verification=...` on the root; Ish signs in to Pinterest and Cloudflare himself).

## Make pins
1. `cd tools/pinterest && npm i @fontsource/cormorant-garamond @fontsource/dm-sans` (Playwright is pre-installed).
2. Work folder: `pins.json` + `img/<id>.jpg` (photo, any size; `pos` = CSS object-position for the crop).
3. `node tools/pinterest/render.js <workfolder>` -> `<workfolder>/out/abj-pin-<id>.jpg`, 1000x1500.
   Photo top 1130 px, dark green band, gold kicker, Cormorant headline (`<em>` = sage italic, `<br>` for 2 lines,
   keep the printed headline bottom under ~1400), footer "Designed, made & fitted in Peterborough" + logo roundel.
4. Check every pin by eye (headline wrap, crop), commit to `media/YYYY-MM/pinterest/` and push.

## pins.json fields
`id`, `pos`, `head` (HTML), `board` (board id below), `link` (site path), `title` (max 100 chars, keyword first),
`desc` (max 500, UK English, no hashtags, no phone/email), `alt` (plain description of the photo).
Link on Pinterest = `https://abjkitchensandbedrooms.co.uk<link>?utm_source=pinterest&utm_medium=social&utm_campaign=pins`.

## Boards (id)
| Board | id |
|---|---|
| TV Media Wall Ideas | 1101130246332598167 |
| Living Room Storage Ideas | 1101130246332360416 |
| Bespoke Kitchen Ideas | 1101130246332595365 |
| Kitchen Storage Ideas | 1101130246332360521 |
| Clever Home Storage Ideas | 1101130246332596646 |
| Fitted Wardrobe Ideas | 1101130246333960980 |
| Walk-in Wardrobe & Dressing Room Ideas | 1101130246333960981 |
| Fitted Bedroom Ideas | 1101130246333960982 |
| Under-Stairs Storage Ideas | 1101130246333960983 |
| Hallway Storage Ideas | 1101130246333960984 |
| Accessories | 1101130246332598872 (ABJ Accessories products - leave alone) |

## Scheduling
- Slot: 19:00 UK, one pin a day (about 5 a week is the target).
- Pinterest pin builder (uk.pinterest.com/pin-creation-tool/): upload, title, description, link, board, More options ->
  Alt text, tick "Publish at a later date", pick date + 07:00 PM, Schedule, confirm. Toast "Scheduled for <date> at 19:00".
- Pinterest's internal PinResource/create publishes immediately (it ignores scheduled_ts) - only use it for pins meant to go
  out now.
- Better if available: connect Pinterest in Metricool and schedule there like TikTok (only once Ish says Pinterest is allowed).

## Ideas not done yet
Video pins from the finished reels (Pinterest is not covered by the TikTok no-repost rules), price/planning infographic pins
linking the cost guides, January renovation-ideas push, board descriptions, profile cover, claim YouTube.
No Pinterest Tag (only needed for ads; Ish wants free tools).
