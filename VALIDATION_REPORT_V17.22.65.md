# MeYeuBe V17.22.65 — Validation Report

## Verification performed (2026-11-30)
- `npm run build`: PASS; compiled production bundle in `dist/`.
- `python3 release_check.py`: PASS; no missing cached CSS, no case-insensitive duplicate filenames, no personal backups in source package, JavaScript syntax verified.
- `node tests/weaning-v172265.cjs`: PASS; registration of weaning events, input validation, g/ml separation, leftover calculation, daily summaries, optional meal-count target, modified/deleted event recalc, care service validation.
- `node tests/build-worker.cjs`: 13 PASS / 0 FAIL.
- `node tests/service-worker.cjs`: 4 PASS / 0 FAIL.
- `node tests/notifications-rules.cjs`: 33 PASS / 0 FAIL.
- All 442 existing seasonal images checked against the input ZIP without edits.

## Limitations
- `python3 tests/run.py` comprehensive suite not fully executed because installed environment lacks some legacy test dependencies (including `jsdom`), not because all its checks have passed.
- Real Supabase production writes and iOS Safari UI not directly validated in this environment; end-to-end confirmation required after deploy.
- No new SQL migration: weaning records use existing family-scoped care_events/extra JSONB write and read APIs.
- Food photography can be attached through the existing care Timeline actions after a record has been saved.

## Release hardening
- Preserved historical read-only preflight SQL under `docs/legacy-database-preflight/` rather than shipping them as current schema migrations.
- Renamed historical lowercase changelog to `LEGACY_CHANGELOG_V15_DETAILED.md` to prevent Zipverra case-insensitive path collisions.
- Excluded old personal backup JSON from the release tree.
