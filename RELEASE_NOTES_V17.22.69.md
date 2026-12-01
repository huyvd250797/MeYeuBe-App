# MeYeuBe V17.22.69 — Weaning Form Visual Parity
Released: 2026-12-01. Baseline: V17.22.68.

- Separate prepared-amount card and automatic calculation card, based on the approved UI mockup. Reuse feeding panel and heading/badge design. No milk inventory selection or progress in the weaning form.
- Prepared presets: 30, 50, 60, 80; discarded presets: 20, 50, 30, 5. Both follow g/ml selection. Waste buttons/presets are disabled when unavailable; stepper clamps to prepared amount. Manual invalid waste is shown as an error and cannot save.
- Read-only actual intake displays amount with unit (0 g/ml initially). Preserve numeric calculated field for workflow; underlying care record schema and timer unchanged. Additional information and notes remain optional; shared modal footer unchanged.
- Scoped stylesheet included in source and production service worker; PWA build version bumped.

## Deployment
No new database migration. If V17.22.68 migration has not been run, execute `supabase/migrations/20261130_1768_weaning_care_write.sql` first. An identical UTF-8 TXT is included for manual execution. Existing successful migrations do not need to be rerun. Deploy with Node 24 as required in package.json; Vercel uses npm run build -> dist.

## Validation
- PASS `npm run build` (local Node 22.16.0, Acorn AST equivalence enforced by existing builder).
- PASS `python3 release_check.py` (structure and JS syntax).
- PASS `node tests/weaning-v69.cjs` and `node tests/weaning-v172266.cjs` (focused UI markup/state, service validation and timer).
- Full regression not run: npm ci --offline failed ENOTCACHED for xmlchars; declared Node 24 not installed. Chromium navigation blocked by environment ERR_BLOCKED_BY_ADMINISTRATOR; actual rendered layout/iOS PWA and live Supabase write not verified. Old standalone v65 test fails on original V17.22.68 as well (fixture missing weanAmountValue); not suppressed or represented as passing.
