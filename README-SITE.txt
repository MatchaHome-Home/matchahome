MATCHA HOME PUBLIC SITE, VERSION 2 (GitHub Pages)

FILES
  index.html       Home page
  safety.html      Trust & safety: how every Pro is verified, and the safety tools
  pros.html        Become a Pro: what is required to go live and how to get each item (with links)
  styles.css       One shared stylesheet for all pages (light and dark mode)
  site.js          Mobile menu and referral-code carry-over
  404.html         Friendly "page not found" page
  sitemap.xml      For search engines
  robots.txt       For search engines
  logo-transparent.png, logo-white.png   The logo (white version shows in dark mode)
Your existing terms.html, privacy.html, pro-agreement.html, hero.jpg, circle.jpg, og-image.jpg and favicon.png stay as they are.

HOW TO UPDATE GITHUB
  1. Open your GitHub Pages repository in a browser. Click Add file -> Upload files.
  2. Drag in EVERYTHING in this folder (it replaces index.html and the logos, and adds the new files). Commit.
  3. Wait a minute, then hard refresh (Ctrl+Shift+R) and click through all three pages on a phone and a computer.

ABOUT THE PICTURES
  Yes, most were removed on purpose in the last version: the faded hero background and the referral photo made the page
  busier and slower. For a trust business, though, real faces help, so this version brings photos back where they
  matter: the home page hero (hero.jpg) and the Circle section (circle.jpg). I could not see your images, so check how
  they crop (they are shown 4:3). If hero.jpg is missing, upload any 4:3 photo with that name.
  Best practice: replace stock photos with real photos of your Pros and families (with written permission). Keep each
  file under about 200 KB (use squoosh.app). Add a short description for each photo in the alt="" text.

BEFORE YOU PUBLISH (important)
  The site says every Pro is ID verified and background checked, and that child care Pros also have Live Scan (TrustLine)
  clearance, and that a profile stays hidden until each item is approved. These are promises. Publish only when:
   [ ] the app really hides a new Pro's profile until each item is approved (this is the next thing to build), and
   [ ] you have a process to review proof for each item, and
   [ ] at least some Pros already hold the badges.
  If you want to publish before that, change the wording on all three pages: replace "are ID-verified and
  background-checked before they go live" with "complete ID verification and a background check", and replace
  "stays hidden until" with "goes live after".
  LIVE SCAN NOTE: TrustLine fingerprint clearance exists for in-home CHILD CARE providers, so the site ties Live Scan to
  child care Pros. California sends Live Scan results only to agencies authorized by the Department of Justice, so a
  marketplace cannot simply collect fingerprint results for every Pro. Ask an attorney whether Matcha Home counts as a
  child care placement or listing service under California rules, and whether the comparison table and the
  "Parent Support" and overnight wording are acceptable.

SEO LAUNCH CHECKLIST (the site is hidden from Google until you do this)
  [ ] Delete the two "noindex" lines in index.html, safety.html and pros.html (leave them in 404.html).
  [ ] Google Search Console: add your site, verify it, and submit sitemap.xml.
  [ ] If you get a custom domain, find and replace "https://matchahome-home.github.io/matchahome/" with the new address in
      every page, sitemap.xml and robots.txt.
  [ ] Create a Google Business Profile as a service-area business for Granite Bay, Roseville, Folsom and Rocklin.
  [ ] Ask early families and Pros for reviews; add three real quotes to the home page when you have them.
  [ ] Add simple analytics (Plausible or Google Analytics) and watch which button gets clicked.
  [ ] Test speed at pagespeed.web.dev. The site uses no frameworks, so it should score well.
