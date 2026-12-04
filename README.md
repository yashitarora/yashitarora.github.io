# Yashit Arora’s Space Portfolio

[View the live portfolio](https://yashitarora.github.io/) · [Selected projects](https://yashitarora.github.io/#work)

A Next.js portfolio for my software engineering and applied ML work. The site uses the App Router, Three.js through React Three Fiber for the animated starfield, and Framer Motion for the template’s original hero and skill animations. The site follows the original section order, including its animated lock interlude and three-column project layout.

| Project | Focus |
| --- | --- |
| [MeterIQ](https://github.com/aarushi2006/MeterIQ) | Smart-meter analytics, load forecasting, and investigations |
| [MedLens](https://github.com/aarushi2006/MedLens) | Applied ML research prototype evaluating seven independent models across three cohorts |
| CampusFind | Campus lost-and-found with explainable matching and claim tracking |
| CompliScan | OCR and rule-based checks for packaged-product labels |

## Run locally

Use Node.js 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Open [localhost:3000](http://localhost:3000/). Run `pnpm build` to export the production site to `out/`. The Pages workflow publishes that directory for each push to `main`.

| Directory | Purpose |
| --- | --- |
| `app/` | Next.js App Router entry points and global styles |
| `components/` | Adapted template sections, starfield, cards, and motion controls |
| `constants/` and `config/` | Project content, navigation, and site metadata |
| `public/` | Project illustrations and template artwork |

Adapted from [Space Portfolio by Sanidhya Kumar Verma](https://github.com/sanidhyy/space-portfolio/tree/72b1d53402ba392fb0d2869445b01b18599aecf3). The original copyright and [MIT license](LICENSE) are included.
