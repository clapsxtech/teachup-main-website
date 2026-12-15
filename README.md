# TeachUp — main website

Static landing page for TeachUp by Skillvard. No build step: open `index.html` or upload the folder to any static host.

- `index.html` — page markup
- `assets/css/style.css` — styles
- `assets/js/main.js` — nav, scroll reveals, counters, parallax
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
