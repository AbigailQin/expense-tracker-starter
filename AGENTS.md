# AGENTS.md

## Layout

- Single-page React 19 + Vite 7 app at the repo root. No router, backend, TypeScript, or tests.
- `src/main.jsx` only mounts `<App />`.
- `src/App.jsx` owns the `transactions` state (seed data + `handleAdd`) and the page layout. It renders `<Summary />`, `<TransactionForm />`, and `<TransactionList />`, and is the only component that calls `setTransactions`.
- `src/Summary.jsx` receives `transactions` and derives `totalIncome`, `totalExpenses`, and `balance` itself.
- `src/TransactionForm.jsx` owns its own input state (`description`, `amount`, `type`, `category`) and reports up via `onAdd({ description, amount, type, category })`; `App` assigns `id` and `date`.
- `src/TransactionList.jsx` receives `transactions`, owns the `filterType`/`filterCategory` state, and renders the filter selects plus the table.
- `src/categories.js` is the single source of the category list — add new categories there and both dropdowns pick them up.
- `src/index.css` = global resets; `src/App.css` = all component styles. Styles are global (no CSS modules), so components rely on the class names defined there.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173 — long-running, background it
npm run lint     # ESLint flat config; the only verification step that exists
npm run build    # outputs dist/
npm run preview
```

- `npm run lint` is clean on the starter; keep it clean.
- There is no test runner or typecheck script. Don't invent one unless asked.
- Vite picks the next free port if 5173 is taken (e.g. 5174) — check the dev output rather than assuming the URL.

## Gotchas

- This is a deliberately buggy, messy course starter (see `README.md`). Don't "fix" sample data or defects unless the task asks — e.g. transaction 4 ("Freelance Work") is typed `expense` with the `salary` category.
- `amount` is a **number** on transactions. `TransactionForm` converts the string input with `Number(amount)` at the boundary, so arithmetic is plain `sum + t.amount` — don't re-introduce `Number(...)` casts or string concatenation.
- State is in-memory only — a reload resets transactions. There is no persistence layer.
- ESLint ignores `dist/` and allows unused vars matching `^[A-Z_]` (`eslint.config.js`).
- `npm install` warns that the `esbuild`/`fsevents` install scripts aren't approved; this is harmless and the dev server still runs.
- `.delete-btn` is styled in `App.css` but no delete UI exists — don't assume one.
- `origin` is your own repo (`AbigailQin/expense-tracker-starter`), reached over SSH (`git@github.com:...`); `upstream` is the course repo (`mosh-hamedani/expense-tracker-starter`) — fetch from `upstream` if you need course updates, never push to it.
