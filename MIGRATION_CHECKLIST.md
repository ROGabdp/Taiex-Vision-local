# Theme Migration Checklist (MVP)

This checklist helps you migrate the theme system (especially `cyberpunk`) to another project with minimal risk.

## 1) Required Files

Copy these files first:

- `src/context/ThemeContext.tsx`
- `src/index.css` (at least theme tokens + utilities)
- `src/lib/utils.ts`
- Target page file (for example `src/App.tsx` or `src/pages/YourPage.tsx`)
- Any dependent components used by that page (for example `src/components/StatCard.tsx`, `src/components/StockChart.tsx`)
- `src/main.tsx` (must wrap app with `ThemeProvider`)

## 2) Required Dependencies

Ensure these dependencies exist in `package.json`:

- `react`
- `react-dom`
- `tailwindcss`
- `motion`
- `lucide-react`
- `clsx`
- `tailwind-merge`
- `recharts` (if chart is used)
- `date-fns` (if date formatting is used)

## 3) Required Config Alignment

### `vite.config.ts`

- Ensure alias `@` points to `./src`

### `tsconfig.json`

- Ensure paths map `@/*` to `src/*`
- Optional but recommended: exclude non-app reference folders from type-checking

## 4) Wiring Steps

1. Add `ThemeProvider` in `src/main.tsx`
2. In target page, use `useTheme()` from `ThemeContext`
3. Add a theme switcher UI (or hardcode one theme during MVP)
4. Apply themed class names based on `theme`

## 5) If You Only Need Cyberpunk Theme

Minimum scope:

- Keep `ThemeContext.tsx`
- Keep cyber tokens/utilities in `src/index.css`:
  - `--color-cyber-*`
  - `.bg-grid-pattern`
  - `.cyber-clip-tl-br`
  - `.scanlines`
  - `.text-glow-cyan`
- Apply cyberpunk classes only in target page/component

## 6) Verification Checklist

Run:

```bash
npm run lint
npm run build
```

Manual checks:

- Theme switch works
- Refresh keeps selected theme (localStorage)
- No layout break on desktop and mobile
- Chart/tooltips render without runtime errors
- Empty data does not crash UI

## 7) Common Failures and Fixes

- `Cannot resolve '@/...'`
  - Fix alias in `vite.config.ts` and `tsconfig.json`
- `useTheme must be used within a ThemeProvider`
  - Wrap app root with `ThemeProvider` in `main.tsx`
- Tailwind classes not applying
  - Confirm Tailwind is configured and `index.css` is loaded
- Type errors from non-app reference code
  - Add `exclude` entries in `tsconfig.json`

## 8) Agent Prompt Template

Use this prompt for future migrations:

```text
Goal: apply cyberpunk theme to [target page/file] using existing ThemeContext and theme tokens.
Constraints: do not change API/data flow/routes.
Scope: only edit [list of files].
Validation: npm run lint && npm run build must pass.
```
