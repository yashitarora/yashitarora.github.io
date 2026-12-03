# Yashit Arora’s Space Portfolio

[![Yashit Arora’s space portfolio banner](https://raw.githubusercontent.com/yashitarora/yashitarora/main/profile-banner.png)](https://yashitarora.github.io/)

[Live portfolio](https://yashitarora.github.io/) · [Selected projects](https://yashitarora.github.io/#work)

My portfolio for software engineering and applied ML placements. It features MeterIQ, MedLens, CampusFind, and CompliScan, with EmotionSense in More work.

The site adapts the animated black-hole hero, orbital illustration, and skills section from [Sanidhya Kumar Verma’s Space Portfolio](https://github.com/sanidhyy/space-portfolio/tree/72b1d53). The starfield responds to scrolling, and the motion control pauses the starfield and both videos. The page also respects the browser’s reduced-motion setting.

## Run locally

From the repository root, start a local server and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000
```

| File | Purpose |
| --- | --- |
| `index.html` | Portfolio content, project links, and page structure |
| `style.css` | Responsive layout, visual styling, and static fallback |
| `motion.js` | Starfield, video playback, scroll effects, and motion control |
| `assets/` | Licensed template illustrations, videos, and skill icons |

Built with HTML, CSS, and JavaScript. GitHub Pages serves the static files from the root of `main`.

The reference template and its reused assets are credited in the [MIT license](LICENSE).
