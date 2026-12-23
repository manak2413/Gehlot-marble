GEHLOT MARBLE — SIGNATURE WHITE EDITION
===================================================

OPEN THE WEBSITE
1. Extract this ZIP.
2. Open index.html in Chrome, or use VS Code Live Server.
3. The website is built with separate HTML pages and separate CSS modules.

PAGES
- index.html          Home
- about.html          About
- marble-slabs.html   Marble Slabs
- temples.html        Marble Temples
- handicrafts.html    Marble Handicrafts
- inlay-work.html     Marble Inlay Work
- projects.html       Projects
- blog.html           Blog
- contact.html        Contact

DESIGN / RESPONSIVE UPDATES
- White, warm ivory, champagne-gold and charcoal visual palette.
- Full-bleed, edge-to-edge rectangular home video hero (no rounded video frame).
- Responsive navigation with mobile menu and collection dropdown.
- Fluid typography, flexible grids, responsive product galleries and contact/location layouts.
- Refined GPT monogram SVG logo.
- Reduced horizontal overflow and improved mobile spacing.
- Separate CSS files for header, hero, about, collections, cards, pages, testimonials,
  contact, footer and responsive-premium overrides.

VIDEO
Home page videos use assets/videos/video.mp4. To change it, replace that file
(same name) or edit <source src="..."> in index.html. Videos are muted, play on
their own and pause when scrolled away. Each of the four cards loops a 10 second
part, set by data-start / data-end (and #t= in the src). For a different video
per card, change the src and remove data-start, data-end and #t=.

EDIT CONTACT / SOCIAL LINKS
Open js/site.js and edit the CONFIG object:
- whatsapp: country code + phone digits
- phone, email, address, map
- instagram, facebook, youtube, pinterest

IMAGES
The current image URLs are sample online images used for layout preview.
Replace them with your own product, temple, handicraft and inlay photographs.

LOGO
assets/logo-mark.svg is the GPT monogram. Edit or replace it with your final brand mark.

IMPORTANT
- The contact form opens WhatsApp with a prepared enquiry message; it is not a server-side
  email form.
- Social profile links should be changed to the business's real profile URLs.
- Sample testimonials must be replaced with genuine customer-approved reviews.
- This is a static HTML/CSS/JavaScript project. It does not include a server-side CMS,
  inventory database or admin dashboard.

REVIEWS SLIDER
Edit js/reviews.js. Photos go in assets/reviews/. Use only real customer reviews.

SHOWROOM PHOTO
Save it as assets/images/showroom-photo.jpg (landscape works best).


--- DEC 2026 UPDATE ---
SEO: every page has its own title/description/keywords, canonical, Open Graph, Twitter card, JSON-LD (LocalBusiness, FAQ, Breadcrumb), favicons (favicon.ico + PNG icons), sitemap.xml, robots.txt.
BEFORE GOING LIVE: the live domain is set as https://www.gehlotmarble.com in canonical, og:url, sitemap.xml, robots.txt and JSON-LD.
If your real domain is different, find-and-replace "https://www.gehlotmarble.com" in all files.
Then add the site in Google Search Console, submit sitemap.xml, and claim/verify the Google Business Profile.
WhatsApp: number 917976914414 (js/site.js CONFIG). Every WhatsApp button opens a chat with a ready enquiry message.


SEO UPDATE — DECEMBER 2026
- Each HTML page now has a unique title, meta description, canonical URL and social preview metadata.
- Removed the obsolete meta keywords tag and non-essential geo meta tags.
- Added JSON-LD WebSite, LocalBusiness, WebPage and BreadcrumbList structured data.
- Added sitemap.xml and robots.txt in the website root.
- Homepage H1 and introductory text now clearly identify Makrana marble and the business offerings.

BEFORE PUBLISHING
- Confirm https://www.gehlotmarble.com is the final live domain and that HTTPS works. If not, update the domain consistently in canonical URLs, structured data, sitemap.xml and robots.txt.
- Verify the address, phone, email and map pin are accurate and consistent with the live Google Business Profile.
- Upload the complete gm_work folder contents to the domain document root so sitemap.xml and robots.txt are available at the domain root.
- Verify the domain in Google Search Console and submit https://www.gehlotmarble.com/sitemap.xml. Request indexing for the homepage and important collection pages.
- Google chooses the final displayed title/snippet and ranking; no code can guarantee an exact result or position.
