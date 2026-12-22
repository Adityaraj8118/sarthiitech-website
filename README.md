# SarthiiTECH Website

Company website for SarthiiTECH Solutions, an IT company that builds websites, web and mobile apps, and data and AI solutions, and runs a virtual, project-based internship program.

- **Live site:** https://adityaraj8118.github.io/sarthiitech-website/
- **Email:** sarthiitech@gmail.com
- **LinkedIn:** https://www.linkedin.com/company/104817126/

## Pages

The site is a single `index.html`. Each page is a section, and the URL hash decides which one is shown (for example `#services` or `#verify`).

| Hash | Page |
|---|---|
| `#home` | Introduction, 3D logo cube and a strip of projects |
| `#projects` | Projects built by the team |
| `#services` | Services offered to clients |
| `#programs` | Internship tracks: Web Development, Python Full Stack, AI / ML, Data Analyst, App Development (BBA / MBA Marketing marked as coming soon) |
| `#how` | How the internship works |
| `#about` | About the company |
| `#apply` | Internship application form |
| `#verify` | Certificate verification by certificate ID |
| `#contact` | Contact details |
| `#terms`, `#refund`, `#privacy` | Policies |

## Tech stack

- HTML, CSS and vanilla JavaScript in one file. No framework or build step.
- [Three.js](https://threejs.org/) r128 for the 3D logo cube and background.
- [GSAP](https://gsap.com/) 3.12.5 with ScrollTrigger for scroll animations.
- [Lenis](https://github.com/darkroomengineering/lenis) 1.1.13 for smooth scrolling.
- The libraries are stored locally in `assets/vendor/`, so the site does not depend on a CDN.
- Hosted on GitHub Pages from the `main` branch.

## Project structure

```
sarthiitech-website/
├── index.html        # All pages, styles and scripts
├── favicon.ico
├── assets/
│   ├── icon.png
│   ├── favicon-32.png
│   └── vendor/       # three.min.js, gsap.min.js, ScrollTrigger.min.js, lenis.min.js
├── apps-script/
│   └── Code.gs       # Google Apps Script that saves Apply form entries to a Google Sheet
├── CHANGELOG.md      # What changed in each version
├── .nojekyll         # Serve files as-is on GitHub Pages
└── README.md
```

## Running locally

```bash
git clone https://github.com/Adityaraj8118/sarthiitech-website.git
cd sarthiitech-website
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Configuration

Both settings are in the script near the bottom of `index.html`.

| Setting | What it does | Current state |
|---|---|---|
| `APPLY_URL` | Web app URL of the Google Apps Script in `apps-script/Code.gs`, which receives applications from the Apply form and saves them to a Google Sheet. Notes are at the top of that file. | Set (since 22 Dec 2026). Applications go to the "SarthiiTECH Applications" Google Sheet in the company account. If it is emptied, the form shows "Online applications are being switched on" and nothing is sent. |
| `certs` | List of issued certificates, keyed by ID in the format `ST-YY-TRACK-NNNN` (for example `ST-27-WD-0001`) with name, track and dates | Empty. Every ID entered on the Verify page currently returns "Not found". |

## Version history

See [CHANGELOG.md](CHANGELOG.md).
