# Changelog

## v5, 24 Dec 2026 (live)
- 2 Jan 2027: fixed phone glitch in the hero where two rotating words showed on top of each other (gradient now on each word; rotation runs on the animation clock).
- 1 Jan 2027: "Internships" menu renamed to "Career". Career page shows the program fee (1 month ₹299, 45 days ₹449, 2 months ₹599, 3 months ₹799, 6 months ₹1,499 in two parts), what it covers and refund rules, with a clear line that it is a paid training program, not a job. Apply form shows the fee for the chosen duration. Terms/Refund/FAQ updated to match (no live classes, no attendance rule, final project review). Ported from PR #1 into the v5 design.
- 1 Jan 2027: live on https://sarthiitech.co.in (GitHub Pages custom domain, HTTPS). Removed the "under development" banner and the DRAFT tags on Terms/Refund/Privacy (Last updated: 1 January 2027). Added canonical/og tags, robots.txt and sitemap.xml.
- 25 Dec: own visit counter at the bottom of the footer: flag + number per country, +1 on every visit and refresh. Country comes from the browser time zone; no IP is stored and no third party is used. Flags are self-hosted (flag-icons, MIT, in assets/flags/). Counts are kept by the Apps Script (doGet ?action=hit). at the bottom of the footer, in the site's dark colours. Privacy Notice explains that Flag Counter receives the visitor's IP to count visits.
- 25 Dec: the 24 Dec look is back (Aditya preferred it). Only change: a service card now stays fully bright until the next card actually covers it (before, cards went dark while still in view).
- New design built from scratch. v4 is kept in `previous-version/v4-2026-12-24/`.
- Calm dark theme (ink, soft gold, aqua, lavender) with Instrument Serif, Manrope and JetBrains Mono.
- WebGL particle field (16,000 particles, 7,000 on phones) that morphs into a different shape for each section: sphere, cube, code brackets, knot, wave terrain, orbit rings and galaxy. Particles move away from the mouse.
- Intro loader, circular page transition from the click point, text-line reveals, word-by-word highlighted statement, stacked service cards with animated drawings, drawn process line, tilt and light on project cards, magnetic buttons, big footer wordmark.
- Full-screen menu on phones.
- Same content, legal text, projects, certificate check and Apply form (same Google Sheet) as v4.

## v4, 14 Dec 2026
- Terms: Aditya R Gupta named as Grievance Officer (contact sarthiitech@gmail.com).
- New Projects page and a projects section on Home: AI-driven attendance system, FazalERP, SangamStays, Smart Daily Planner and TaskBell, AI Trading Chart Transcriber, Tohfa restaurant website, and Sonu Kumar's VidZicAI, AI-Powered Financial Dashboard, Fruit Sales Dashboard, Crypto Wallet and Video Generation.
- On tall phone screens the empty space above the headline now shows the 3D cube and a moving strip of our projects.
- Company email sarthiitech@gmail.com added: Contact page, footer, client enquiry note, Terms (grievance, showcase opt-out, LinkedIn link), Refund and Privacy.
- New Apply page: applicants pick a track (domain) and duration, fill details and consent; applications are sent to a Google Sheet through Google Apps Script (`APPLY_URL` connected on 22 Dec 2026, live test passed). "Apply now" button in the menu, hero and Internships page.
- Terms, Refund and Privacy updated: certificate needs a LinkedIn post within 14 days of the program end, intern owns the project code, 18+ only, data retention periods. Programs page and FAQ show the LinkedIn rule.

## v3, 12 Dec 2026
- Fixed: clicking Services, Internships, About, Verify certificate or Contact showed a blank blue screen.
- Internship tracks are now a grid (3 + 3), no sideways movement while scrolling.
- Background: moving DNA helix and a live connecting network instead of plain dots.
- Custom cursor circle removed.

## v2, 12 Dec 2026
- Full redesign: calm dark theme in the logo colours.
- 3D logo cube (Three.js) that twists, breaks apart and reassembles while scrolling.
- Smooth scrolling, scroll animations, horizontal internship tracks, text reveals, page transitions.
- Technology strip: Python, Java, JavaScript, Flutter, C, C++, Go, Rust, Kotlin, PHP and more.
- Libraries are stored in `assets/vendor/` (Three.js r128, GSAP 3.12.5, Lenis 1.1.13).

## v1, 12 Dec 2026
- First website: home, services, internships, about, contact, terms, refund, privacy, certificate verification.
