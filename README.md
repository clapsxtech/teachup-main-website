# TeachUp — main website

Static landing page for TeachUp by Skillvard. No build step: open `index.html` or upload the folder to any static host.

- `index.html` — page markup
- `assets/css/style.css` — styles
- `assets/js/main.js` — nav, scroll reveals, counters, parallax
- `assets/js/lang.js` — the മലയാളം / English switch (see below)
- `assets/fonts/` — Anek Malayalam (OFL), used for every Malayalam letter on the page
- `assets/img/` — TeachUp logo, favicon, share image and AI-generated photos

Outbound links: course `learn.skillvard.com`, course details `skillvard.com/teachup`, jobs `jobs.teachup.in`, practice lab `labs.teachup.in`.

## Checkout on this page

The Enroll buttons link to `https://learn.skillvard.com/course/teachup-online-teaching-ai-tools-malayalam?buy=1`, and
`https://learn.skillvard.com/embed/checkout.js` (loaded at the end of `index.html`) turns those links into a checkout on
this page: email, phone, coupon, then Razorpay. After paying, "Open your course" signs the buyer in on the LMS and opens
the course. A coupon in this page's address (`teachup.in/?coupon=CODE`) is applied, and so is an affiliate's `?ref=`.

It needs, on the LMS: `teachup.in` under Settings → Payments → Sell on your own website, and in Razorpay, `teachup.in`
under Account & Settings → Website and app settings → Business website detail. Until then (or if the script can't load) the buttons simply open
the LMS checkout. Any other link to `learn.skillvard.com/course/<slug>?buy=1` on this page behaves the same way.

## Analytics

Google Tag Manager container `GTM-T9C8TGT7` loads at the top of `<head>`; it holds the GA4 property `G-PB15PD41FY`.
The snippet defines `gtag()`, and the checkout script uses it to send `begin_checkout` (checkout opened) and
`purchase` (paid) to GA4, so those need no tags of their own in Tag Manager.

## Refund promise

The price card and the FAQ promise a full refund within 72 hours (3 days) of buying if the buyer has watched under 10
minutes. The LMS enforces and repeats this rule (its refund policy page, receipts and refund check) and counts the
window to the hour: Refund window (days) × 24 hours from payment. Keep the page in step with LMS Settings → Refund
window (days) and No refund after watching (minutes).

## Malayalam and English

The page is in Malayalam by default; the button in the top bar switches it to English and back. The Malayalam is a
mix, as teachers speak it: Malayalam sentences, with app names and tech words left in English (the wording follows the
Malayalam brochure). Every visitor starts in Malayalam; one who picks English keeps it on that device.
`teachup.in/?lang=en` (or `?lang=ml`) opens a language directly, which suits English or Malayalam ads.

The Malayalam is the page's own text, and each translated element carries its English in a `data-en` attribute:

```html
<h3 data-en="School teachers">സ്കൂൾ അധ്യാപകർ</h3>
```

To change a line, edit both. A new element that needs English gets its own `data-en`; anything without one stays
the same in both languages. The tab title for each language is in `assets/js/lang.js`. Malayalam letters are always
drawn in Anek Malayalam (`assets/fonts/`), English letters keep Baloo Chettan 2 and Plus Jakarta Sans.

## Course introduction video

The "See what the course is like" section, after the opening statement, plays the YouTube video
`https://youtu.be/Tu9Hz95ms1Y`. Until it's pressed it is only a picture (`assets/img/intro-1280.webp`, and
`intro-640.webp` for phones), so the page loads nothing from YouTube; pressing it swaps in the player
(`youtube-nocookie.com`, `assets/js/main.js`). Without JavaScript the picture is a link to the video on YouTube.

To change the video, edit the YouTube id in `href` and `data-yt` on `.intro__play` in `index.html` and replace the two
pictures (1280×720 and 640×360 WebP). The play button sits in the thumbnail's gap between its title and the face
(`.intro__btn` in `style.css`, `left` and `top`); move it if a new thumbnail puts something there.
