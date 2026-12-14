# fjfdev

Single-page professional profile, built with Next.js (static export).

All the copy lives in [`content/profile.ts`](content/profile.ts) — edit text there; components only handle layout.
The "Achievements" section and its menu link appear automatically once `achievements` has at least one entry.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

The previous blog version lives in the `master-legacy` branch.
