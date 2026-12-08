# Suhail Khan — Personal Business Website v2

Real multi-page business site for Suhail Khan (website developer, USA + India),
with a working admin panel. **Not a demo, not a single page.** Built 8 Dec 2026.
Replaces nothing live — v1 (`suhailkhan-website/`) is untouched; this is a new
folder for a new repo.

## Design
Premium dark theme (near-black base), pink `#ff2d55` (DubbyGo brand colour),
gold highlights, big Poppins display type, gradient cards, generous imagery.
English only. **The word "pay" appears nowhere** — verified by grep across all
generated files (uses "advance" / "booking amount" instead). No fake
testimonials, reviews, client names or stats anywhere.

## Pages — 33 public + admin (34 HTML files)
| Group | Pages |
|---|---|
| Core | `index.html` (hero with founder photo, services, portfolio, DubbyGo strip, process, why-me, FAQ, contact), `about.html`, `services.html`, `contact.html`, `booking.html`, `faq.html`, `dubbygo.html` |
| Services (8) | `service-website-development`, `service-app-development`, `service-software-development`, `service-game-development`, `service-video-editing`, `service-logo-design`, `service-google-business`, `service-social-media` |
| Portfolio | `portfolio.html` (all 14 demos) + 6 case studies: `case-rasa-indian-grub`, `case-emilias-beauty-salon`, `case-daurins-hair-salon`, `case-bismillah-express`, `case-shagun-desi-kitchen`, `case-shaheen-beauty-salon` |
| Blog | `blog.html` (reads Supabase posts + static fallback), `post.html` (renders any admin post by `?slug=`), 6 full articles: why-business-needs-website, website-cost-india-usa, google-business-profile, salon-website-guide, restaurant-website-guide, website-vs-instagram |
| Legal | `privacy-policy.html`, `cookie-policy.html`, `terms.html` |
| Admin | `admin.html` — **not linked from nav or footer** (owner-only URL) |

## What the admin panel does
Supabase Auth email/password login (premium dark login screen). Dashboard tabs:
- **Posts & Articles** — create / edit / delete posts (title, slug, category,
  cover image, body, published flag). Published posts appear on the Blog page
  automatically and open via `post.html?slug=…`.
- **Bookings** — list of all booking-form submissions (name, WhatsApp, service,
  date, message) with tap-to-chat WhatsApp links.
- **Contact Messages** — list of all contact-form submissions.

## Backend — Supabase (₹0 free tier, DubbyGo project)
- Project URL: `https://jxbgyjcfunnhoyfzcidj.supabase.co` (Mumbai)
- Anon key is in `assets/config.js` (publishable by design; never a service key).
- No SDK dependency: `assets/supabase.js` is a small fetch-based REST + GoTrue
  client (`/rest/v1/…`, `/auth/v1/token`).
- `supabase-setup.sql` creates `site_posts`, `site_bookings`, `site_messages`
  + RLS (public reads published posts + inserts bookings/messages; only the
  signed-in admin can write posts or read bookings/messages) + 6 starter posts.
- Booking form saves to `site_bookings`; contact form saves to `site_messages`;
  both have a WhatsApp fallback button if saving fails.

## Shared pieces (every page)
Cookie banner (Accept / Decline, remembered in localStorage, links to the
cookie policy) · sticky nav with mobile menu · big footer · floating WhatsApp
button · mobile sticky WhatsApp / Book Now / Instagram bar (body padding keeps
it off footer and form buttons) · one shared `assets/style.css` + `assets/site.js`.

## Prices used (real only)
Websites USA $900–$2,500 / India from ₹4,999 · Google Business Profile India
from ₹999 · Logo India from ₹499 · App India from ₹9,999 · Website + App
₹12,999 · Social media India from ₹2,999/month · Advance ₹1,000 · Delivery
1–2 days after demo approval. (App/combo/social prices are from his recorded
pricing — correct them here and re-run `build.py` if they change.)

## Files
- `build.py` — regenerates all 34 pages from templates + content (run it after
  any content change; it also checks for the word "pay" and broken internal links).
- `verify.py` — headless-Chrome CDP check: console errors, broken images,
  overflow, screenshots. Needs Chrome on port 9222 (see AGENTS.md CDP method).
- `assets/` — `style.css`, `site.js`, `config.js`, `supabase.js`.
- `images/` — founder photo (`founder.jpg`, used on Home hero + About +
  DubbyGo sections) + the 14 demo photos copied from v1.
- `sitemap.xml` — all 33 public pages (admin excluded). Canonical base is
  `https://dubbygo.github.io/suhailkhan-v2/` — change `BASE` in `build.py` if
  the repo name changes, then re-run it.
- `shot-*.jpg` — verified screenshots (desktop full-page home, phone home,
  service, blog, booking phone, admin desktop + phone, article).

## Verification (8 Dec 2026, headless Chrome CDP)
- 8 pages rendered: home desktop + phone, service, blog, booking phone,
  admin desktop + phone, article. **0 console errors, 0 broken images,
  0 px horizontal overflow, cookie banner present on every page.**
- Screenshots visually inspected; one real bug found and fixed: the Decline
  button rendered as a white pill with unreadable white text (browser default
  button background on `<button class="btn-outline">`) — fixed by giving
  `.btn` a transparent background. DubbyGo sections now use the founder photo
  instead of a random salon photo.
- Admin login + booking submit tested: error paths work honestly (clear error
  message + WhatsApp fallback). See "Not yet proven" below.

## What the parent still needs to do (in order)
1. **Run `supabase-setup.sql`** in Supabase Dashboard → SQL Editor → New query
   → Run (project `jxbgyjcfunnhoyfzcidj`). Verified by curl that the project
   answers and the anon key is valid — the tables simply do not exist yet
   (REST returns `PGRST205: Could not find the table 'public.site_posts'`).
   Until this runs, booking/contact/blog live reads fail gracefully and the
   forms offer the WhatsApp fallback.
2. **Create the admin user** in Supabase Dashboard → Authentication → Users →
   Add user (email + password). No auth user was created by the builder.
   Then sign in at `admin.html` and publish a test post to confirm the loop.
3. **Publish to GitHub** (browser task, signed in as dubbygo): create public
   repo `suhailkhan-v2`, upload this whole folder, Settings → Pages → Deploy
   from a branch → main → `/` (root). Verify:
   `curl -s https://dubbygo.github.io/suhailkhan-v2/ | grep -i "Suhail Khan"`.
   Keep v1 (`suhailkhan` repo) live until Monis approves switching.
4. **Search Console**: add the sitemap
   `https://dubbygo.github.io/suhailkhan-v2/sitemap.xml` (property for
   `dubbygo.github.io/suhailkhan-v2/`), request indexing for the home page.
   Do NOT remove the v1 verification file.
5. Later, when a domain is bought (in the client's — here Monis's — own
   account), point it at the repo and update `BASE` in `build.py` + rebuild.

## Not yet proven / honest notes
- **Live form submission is unproven in this sandbox.** Headless Chrome here
  blocks `fetch()` to every host (even example.com fails the same way), so the
  booking/contact/admin-login success path could not be exercised in-browser.
  The code is standard Supabase REST + GoTrue, curl proves the endpoints and
  anon key work, and every failure path shows an honest error + WhatsApp
  fallback with zero uncaught console errors. Confirm with one real booking
  + one admin login after steps 1–3 above.
- **Admin login needs the admin user** (step 2). Until then it correctly
  refuses sign-in.
- Blog live posts appear only after step 1 (SQL) + an admin-published post;
  until then the 6 static articles show.
- The 6 starter-post rows in the SQL carry short summaries; full article text
  lives in the static article pages.
- No email address is shown anywhere (none on record — only WhatsApp +
  Instagram). Add one to `build.py` if Monis provides one.
