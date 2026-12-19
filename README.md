# Ragini Candles — Client Website

Static website for **Ragini Candles** (owner: Pawan Maddeshiya, Candle
Manufacturing, Rampur Karkhana, UP 274405) — English + हिंदी, dark purple +
gold premium theme, fully responsive (mobile + laptop/desktop). No backend,
no database, no build step: plain HTML / CSS / JS. Open `public/index.html`
in a browser and it works.

Orders go through **WhatsApp** (carton system, default 100 candles/carton,
bulk discount slabs, price calculator). Website made by **Anant Buddhi** —
the "Made by Anant Buddhi" box + footer credit link to
https://anantbuddhi.netlify.app/.

> **⚠️ SAMPLE DATA:** Product names, prices and discount % abhi **sample**
> hain (owner ne asli daam nahi diye). Live karne se pehle asli naam/daam
> SITE_DATA ya admin panel se badal do — neeche "Update kaise karein" dekho.

---

## What's inside

```
ragini_candles_website/
├── public/                 ← THE WEBSITE. Deploy only this folder.
│   ├── index.html          ← the whole site (single file)
│   ├── images/             ← logo, product photos, business card, gallery
│   ├── sitemap.xml         ← hosting ROOT par rehta hai
│   ├── robots.txt          ← hosting ROOT par rehta hai
│   ├── manifest.webmanifest← PWA file, ROOT par
│   └── sw.js               ← service worker, ROOT par
├── admin/                  ← LOCAL admin panel. NEVER deploy this folder.
│   └── admin.html          ← form editor for the site (see "Admin" below)
├── IMAGE_PROMPTS.md        ← Google Flow prompts for more product photos
└── README.md               ← this file
```

---

## Hosting — GitHub + Netlify (Anant Buddhi site jaisa)

1. Ek **private** GitHub repo banao, jaise `ragini-candles-website`.
2. Is folder ka saara content repo me upload karo (structure upar jaisa).
3. Netlify par "Add new site → Import from GitHub" → repo chuno.
4. **Publish directory: `public`** — build command khaali chhodo.
5. Deploy. Site live ho jayegi (jaise `raginicandles.netlify.app`).
6. **Domain badlo:** `public/sitemap.xml` aur `public/robots.txt` me
   `raginicandles.netlify.app` ki jagah apna asli domain Find & Replace
   karke commit kar do.
7. Admin folder repo me rahega par deploy **nahi** hoga — Netlify sirf
   `public/` folder uthata hai. Admin ka koi link site par nahi hai.

> Backup rule: poora folder laptop + Drive par bhi rakho, sirf GitHub par
> bharosa mat karo.

---

## Update kaise karein — SABSE JAROORI BAAT

Poori website ka content **ek hi jagah** hai: `public/index.html` ke andar
**SITE_DATA** block. Daam, product, discount, number, photo — sab wahi se
badalta hai. Do tareeke hain:

### Tareeka 1 — Admin panel (sabse asan, bina code)
1. `admin/admin.html` apne computer par kholo (double-click).
2. `public/index.html` file chuno (file picker).
3. Form se badlo: products, daam, **discount slabs**, festival banner,
   seasonal collections on/off, order form on/off + heading, factory
   video link, map, contact number, carton me candles, reviews.
4. **"Download updated index.html"** dabao.
5. GitHub me `public/index.html` ko nayi file se replace karke commit karo.
6. Netlify 1–2 minute me live site update kar dega.

Admin par password nahi hai — jaan-bujh kar. JS me likha password asli
suraksha nahi hota. Asli suraksha yahi hai ki admin folder internet par
hai hi nahi. Use sirf apne computer + private repo me rakho.

### Tareeka 2 — SITE_DATA haath se (VS Code)
1. `public/index.html` VS Code me kholo, `SITE_DATA` search karo.
2. Har section ke upar Hindi me likha hai kaunsi cheez kahan hai.
3. Naya product/FAQ/review jodna ho to ek `{ ... }` block copy-paste
   karke andar ka text badal do — card khud ban jayega.
4. Save → browser me khol kar check → `git add .` → commit → push.

Dhyaan: har block ke baad comma `,` zaroor lagana; text hamesha
`" "` double quotes ke andar.

---

## Khaas settings

- **Bulk discount slabs:** SITE_DATA → `calculator.discountSlabs`.
  `{ minCartons:10, percentOff:10 }` matlab 10+ carton par 10% off.
  Calculator khud sabse bada lagu slab chun leta hai. Admin panel se bhi
  slab jod/gata sakte ho.
- **Candles per carton:** SITE_DATA → `calculator.candlesPerCartonDefault`
  (default 100). Customer calculator me ise badal bhi sakta hai; daam usi
  hisaab se khud adjust ho jata hai.
- **Seasonal collections:** SITE_DATA → `collections` (Diwali, Christmas,
  Wedding, Rakhi). Har collection ka `enabled` true/false hai — band
  collection site par dikhta hi nahi. Admin panel me har collection ka
  on/off + uske products edit hote hain, naya collection bhi jod sakte ho.
- **Festival offer banner:** SITE_DATA → `festivalBanner` (enabled,
  text/textHi, link, endDate). Site ke upar offer patti + countdown
  dikhta hai; date nikal jaye to khud chhup jata hai. Admin se bhi badlo.
  Abhi date **sample** hai — asli offer ki last date likho.
- **Khushboo/size options (variants):** SITE_DATA → `showVariants`
  true/false. False karne par option poori site se chhup jate hain.
  Har product ke option usi ke block me `variants` me hain
  (`priceDiff` = us option par carton daam me kitna zyada ₹).
  Admin panel me checkbox + har product ke option edit hote hain.
- **Cart (tokri):** customer kai products ek saath chun kar poora order
  ek hi WhatsApp message me bhej sakta hai. Bulk discount **kul carton**
  par lagta hai (calculator wale hi slabs).
- **Order form:** SITE_DATA → `orderForm` (enabled, tag/title/sub EN+HI).
  Customer apni details (naam, mobile, pata, pin code) aur candles ka
  stock (kaunsi candle, kitne carton) site par hi bharta hai — stock ki
  list products + ON collections se khud banti hai, bulk discount kul
  carton par lagta hai, aur poora order ek hi WhatsApp message me jata
  hai (format: `messages.orderFormWhatsapp`). `enabled:false` karne par
  section + menu ka Order link chhup jata hai. Cart me chuna stock form
  me khud bhar jata hai (cart drawer ka "Fill order form" button).
  Admin panel me on/off + heading badal sakte ho.
- **Factory video:** SITE_DATA → `factoryVideo.youtubeLink` me YouTube
  link daalo, section khud dikhega. Link khaali ya `enabled:false` ho to
  section gayab. Admin panel se bhi link badal sakte ho.
- **Map:** SITE_DATA → `map.embedUrl` (Google Maps → Share → "Embed a
  map" → src wala link). "Get Directions" button `contact.mapsLink`
  par jata hai. Admin panel se bhi badal sakte ho.
  Agar Google embed load na ho (jaise kuch preview me block hota hai) to
  map wali jagah khaali nahi dikhti — pin, pata aur "Get Directions"
  button wala fallback khud aa jata hai.
- **WhatsApp number:** SITE_DATA → `contact.whatsapp`
  (91 + number, bina + aur bina space). Order button, cart, calculator,
  order form, wholesale form — sab yahi number use karte hain.
- **Reviews:** abhi 3 **SAMPLE** review photo ke saath lage hain (card par
  "Sample/नमूना" label dikhta hai). Asli customer feedback aaye to sample
  hata kar asli jodo (`sample:true` hata do). Fake review ko asli bolkar
  kabhi mat dikhao. List khaali `[]` kar do to section gayab.
- **Photos:** nayi photo `public/images/` me rakho, SITE_DATA me uska
  path likh do (jaise `"images/meri-photo.jpg"`). Aur photos banane ke
  prompts `IMAGE_PROMPTS.md` me hain.
- **Business card:** `images/business-card.jpg` — naya card bane to photo
  badal do, SITE_DATA → `businessCard.image` me path wahi rakho.

---

## Features

- English + हिंदी toggle, dark/light mode
- Festival offer banner with countdown (on/off + date editable)
- Products (2 regular) + seasonal collections — Diwali, Christmas,
  Wedding, Rakhi (har ek on/off)
- Fragrance/size selector per product with price difference
  (poori site se hide bhi ho sakta hai — `showVariants`)
- Cart (tokri): kai products ek saath, bulk discount kul carton par,
  poora order ek hi WhatsApp message me
- Price calculator: product + variant + cartons + candles/carton +
  bulk discount slabs → poora breakup WhatsApp order message me
- Order form: customer details (naam/mobile/pata/pin) + stock selection
  (har candle ke carton) ek hi form me → validation ke saath poora
  order ek WhatsApp message me; cart ka stock form me khud bhar jata hai
- Wholesale enquiry form → WhatsApp
- Gallery, factory video section (YouTube link daalte hi dikhta hai),
  About + owner business card, Delivery info, reviews with photos
  (sample labeled), FAQ, Google Map + Get Directions
- Search bar, floating WhatsApp button
- SEO meta + schema, sitemap/robots, PWA (manifest + service worker)
- "Made by Anant Buddhi" advertisement box + footer credit
- Fully responsive 320px–1920px+, 44px touch targets, reduced-motion
- Admin panel site par kahin linked nahi hai — sirf local/private
