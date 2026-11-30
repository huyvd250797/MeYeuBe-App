# MeYeuBe V17.22.66 — Weaning Entry & Active Eating UX

- Consolidate date and time from/to in the Weaning form.
- Replace ingredient entry with a compact amount editor: served, discarded, and auto-calculated actual intake. Quick presets and stepper controls; g/ml separately.
- Move meal, method, reaction and symptoms into optional collapsed “Thêm thông tin”.
- Add Start/Finish eating local timer and orange dashboard eating status. The timer never saves an unfinished care event automatically.
- Reopen old weaning records with discarded amount calculated from stored prepared and consumed; preserve existing historical care events.
- Keep existing 3-column dashboard and one featured care metric at a time.
- No SQL migration required; uses the current careEvents JSON extra structure.

## Build & validation
- Node 24 `npm run build`: PASS (AST-parity static bundle).
- `release_check.py`: PASS after cache/version alignment.
- Focused `tests/weaning-v172266.cjs`: PASS for amount calculations, validation, legacy event compatibility, timer and dashboard status.
- Worker build: 13/13 PASS; Service Worker: 4/4 PASS; notification rules: 33/33 PASS.
- Full historical test suite: cannot fully run without unavailable test dependencies (`jsdom` and others); report this as unverified, not PASS.
- No Supabase production or Safari iOS end-to-end test performed.

