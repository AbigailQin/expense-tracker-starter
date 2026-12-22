---
name: Deploy
description: Deploy to staging for the expense-tracker app — run the test/verification gate, build the production bundle, then push to the staging branch on origin.
---

# Deploy to staging

Deployment is three gates in order. **Stop at the first failure** and report it; never push when an earlier gate failed.

- Repo: `origin` = `git@github.com:AbigailQin/expense-tracker-starter.git` (your repo). `upstream` is the course repo — **never push to `upstream`**.
- Project facts: React 19 + Vite 7 SPA, no test runner yet, `dist/` is gitignored.

## 0. Preflight

Run `git status --short`.

- If output is non-empty, stop and tell the user to commit or stash first. Do not commit or stash on their behalf.
- Run `git branch --show-current` and report the branch being deployed.
- Run `git fetch origin` so the push is not rejected as non-fast-forward unexpectedly.

## 1. Run all tests first

Run the verification gate:

```sh
npm run lint
```

If `package.json` later gains a `test` script, it runs too:

```sh
node -e "const s = require('./package.json').scripts || {}; process.exit(s.test ? 0 : 1)" && npm test
```

- Both must exit 0. Right now this project has no test runner (see `AGENTS.md`), so `npm run lint` is the only gate and the `npm test` part is skipped.
- If either fails, show the failing output and stop — do not build or push.

## 2. Build the production bundle

```sh
npm run build
```

- Must exit 0.
- Confirm the artifact exists: `test -f dist/index.html`.
- Do not commit `dist/` — it is gitignored on purpose; the staging branch carries source, not build output.

## 3. Push to the staging area

```sh
git push origin HEAD:staging
```

- Pushes the current commit to the `staging` branch on `origin` (creates it on first deploy, updates it afterwards).
- Never use `--force`; if the push is rejected, fetch/rebase or ask the user.
- Report the deployed commit (`git rev-parse --short HEAD`) and the branch pushed.

## Failure handling

If any step fails: stop, show the command and the tail of its output, and do not continue to later steps. Never push after a failed lint, test, or build.

## Assumptions and how to adapt

- **No test runner yet.** The gate falls back to `npm run lint`. Once a `test` script exists in `package.json`, step 1 automatically includes it — nothing else to change.
- **Staging is the `staging` branch on `origin`.** If staging later becomes a hosting environment (Vercel/Netlify/Cloudflare), keep steps 0–2 and replace step 3 with that deploy command (e.g. `npx vercel deploy --prebuilt` / `npx netlify deploy --dir dist`).
- Deploy was explicitly requested, so step 3 does not ask for confirmation again.
