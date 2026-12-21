# Yashit Arora’s portfolio

[Live portfolio](https://yashitarora.github.io/) · [Project showcase](https://yashitarora.github.io/#projects)

A scroll-driven engineering portfolio with an interactive editor, keyboard project search, a rotating electricity meter, and project chapters. The editorial sequence takes inspiration from [Rohith Pranov’s cinematic portfolio](https://github.com/Rohithpranov07/Portfolio-cinematic). The scenes are implemented locally using React and CSS transforms. Mobile and reduced-motion layouts expose the same content in reading order.

MeterIQ, MedLens, CampusFind and CompliScan are defined in `constants/index.ts`. The résumé and project illustrations live in `public/`.

## Development

Use Node.js 24 and pnpm 11.25.0. Run `pnpm install --frozen-lockfile --ignore-scripts`, followed by `pnpm dev`. Run `pnpm build` to export to `out/`.

To check search locally, install Chromium with `pnpm exec playwright install --only-shell chromium` and run `pnpm test:search` against the export. The test server uses Python 3. GitHub Actions checks search, project links and keyboard navigation to the MeterIQ benchmarks on desktop and mobile with reduced motion both on and off. These 12 checks run on pull requests to `main` and before publishing changes from `main`.

The earlier space theme was adapted from [Sanidhya Kumar Verma’s Space Portfolio](https://github.com/sanidhyy/space-portfolio). Its original [MIT license](LICENSE) is retained.
