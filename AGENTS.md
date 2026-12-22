# AGENTS.md

## Layout

- Single-page React 19 + Vite 7 app at the repo root. No router, backend, TypeScript, or tests.
- `src/main.jsx` only mounts `<App />`.
- `src/App.jsx` owns the `transactions` state (seed data + `handleAdd`) and the page layout: a left `<aside className="rail">` (masthead, `<Summary />`, `<CategoryChart />`, `<TransactionForm />`) and the `<TransactionList />` sheet on the right. It is the only component that calls `setTransactions`.
- `src/Summary.jsx` receives `transactions` and derives `totalIncome`, `totalExpenses`, and `balance` itself.
- `src/TransactionForm.jsx` owns its own input state (`description`, `amount`, `type`, `category`) and reports up via `onAdd({ description, amount, type, category })`; `App` assigns `id` and `date`.
- `src/TransactionList.jsx` receives `transactions`, owns the `filterType`/`filterCategory` state, and renders the category filter tabs, the type toggle, and the table.
- `src/categories.js` is the single source of the category list — add new categories there and the form, filter tabs, and chart all pick them up.
- `src/categoryColors.js` maps each category to its colour (by its index in `categories.js`); the chart bars, filter tabs, and table chips all read from it.
- `src/format.js` holds `formatMoney` / `formatDate`, shared by the summary, chart, and table.
- `src/index.css` = design tokens + global resets; `src/App.css` = all component styles. Styles are global (no CSS modules), so components rely on the class names defined there.

## Communication

- The user is actively learning English. In **every** reply, review the user's message(s) for errors and add a short "English notes" section at the end, separate from the technical answer.
- For each issue: quote the original, give the corrected version, and explain the rule briefly (tense, article, word order, countability, etc.). Prefer the smallest edit that makes it correct, then optionally show one fully natural rewrite.
- Also suggest a more idiomatic alternative when the sentence is grammatically fine but sounds translated — the user wants phrasing they can reuse.
- Correct spelling and typos too (e.g. `caluculated` → `calculated`), but don't nitpick register in casual chat, and never rewrite the whole message unnecessarily.
- If a message is just a command with no prose, say briefly that there's nothing to correct rather than inventing feedback.
- Keep corrections concise — a bulleted list beats a paragraph, and the tone should be encouraging, not pedantic.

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
- Deleting is owned by `App` via `handleDelete(id)` (`setTransactions(prev => prev.filter(...))`); `TransactionList` only reports intent through an `onDelete` prop and owns the `window.confirm` prompt. There is no empty state on purpose — an empty table shows just the header.
- `origin` is your own repo (`AbigailQin/expense-tracker-starter`), reached over SSH (`git@github.com:...`); `upstream` is the course repo (`mosh-hamedani/expense-tracker-starter`) — fetch from `upstream` if you need course updates, never push to it.
