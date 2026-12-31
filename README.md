# Sideways Seven website

Plain HTML, CSS and JavaScript. No build step, no packages, nothing to pay for.

Live at https://sidewayssevenband.com

- `config.js`: email, phone, shows, past shows, band members, merch, photos and form mode. Most edits happen here.
- `index.html`: pages and styles. `site.js`: how the pages work.
- `img/`, `fonts/`: artwork, photos and the two typefaces (Anybody and Archivo, open licence).

## Forms

With `formMode: 'email'`, a form writes the message and the visitor sends it from their own email. It never says "sent" on its own.
GitHub Pages can't receive forms. To have them send by themselves, make a free form at formspree.io with the booking email and paste its address into `formEndpoint` in `config.js`. Send a test. If sending ever fails, the visitor still gets the written message to email.

## Ads and measurement

Ads point to `/party/`, `/venues/`, `/stockyards/`, `/merch/` and `/songs/`. `land.css` and `land.js` run the first three. Add `?utm_source=...&utm_campaign=...` to an ad link and that label is added to the inquiry.
`ga4` and `metaPixel` in `config.js` are empty, so no trackers load. Fill them in and they start; the privacy page updates itself.

After changing `config.js` or `site.js`, raise the `?v=21` number at the bottom of `index.html` so phones load the new file at once.

To change the booking address, edit `email` at the top of `config.js`. The forms, contact page and footer all follow it.

The calendar on the Shows page draws itself from `shows` in `config.js`, so adding a show there adds it to the calendar. The questions on the home page are in `faq`.

The band votes on merch samples at `#samples`. It is not in the menu. To remove it, delete the `samples` section in `index.html` and the last block of `site.js`.

Song votes are counted by Abacus (abacus.jasoncameron.dev), a free public counter. It allows one vote per song per phone. A determined person could still add extra votes, so treat the totals as a guide.

Press kit: the page is the `press` section of `index.html`; its files are in `press/`. For a new show, add a calendar file in `cal/` (copy an existing one and change the times, which are in UTC) or leave `ics` out.
