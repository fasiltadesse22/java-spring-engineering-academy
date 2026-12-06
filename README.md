# Java & Spring Engineering Academy

An independent React/TypeScript visual textbook for the Production Java & Spring Engineering roadmap. The current release is a roadmap and Cluster 1.1 blueprint reader, not a completed course.

## Local development

Use Node.js 22 (at least 22.12 for Vite 7) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173). The UI reads the canonical [Master Roadmap V5.0](docs/roadmap/MASTER_ROADMAP_V5.md) at build time; phases, clusters, scope anchors and totals are derived from the same source, not maintained separately. The sidebar scope anchors are planned curriculum, not authored lessons. No application changes are included.

## Verification

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Desktop Chromium is the browser gate. The e2e suite checks full roadmap rendering, tree navigation, deep links, search, theme and page errors. Mobile verification is not required. CI is defined in .github/workflows/academy-ci.yml; check actual runs before claiming success.

## Continuity

- Curriculum authority: docs/roadmap/MASTER_ROADMAP_V5.md.
- Independent engineering project: https://github.com/fasiltadesse22/facilityflow-platform.
- Cluster 1.1 blueprint: [canonical scope](docs/blueprints/CLUSTER_1_1_JAVA_EXECUTION_BLUEPRINT_V1.md). The UI derives chapter/part navigation from that Markdown. Blueprint part IDs are distinct from roadmap scope anchors; no authored lessons, FacilityFlow baseline or lab evidence have been created by this release. Execution contract and governance are prerequisites to first lesson.
- Dependency manifest/lockfile derived from the inspected Distributed Systems academy package and lockfile (root name changed, scripts scoped to this reader). Future dependency changes require lockfile and verification.
- Preserve canonical roadmap content, separate authored status from curriculum scope and retain project/evidence authority.
