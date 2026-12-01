# MeYeuBe V17.22.73 — Packing Premium UI & Live Currency

Baseline: V17.22.72 (ZIP supplied by user). Implemented in source, not an image mockup.

- Header with list name, management and profile metadata; circular progress and compact financial summary.
- Horizontal category chips, independent status filter and collapsible category groups with counts.
- Compact checklist rows with icon, quantity/status, colored labeled priority, actual spending, product link and checkbox. Missing expense displayed as dash, explicit zero as 0 đ.
- Read-only fullscreen detail with grouped information, costs, link and note; edit at header.
- Fullscreen add/edit, paired fields, three priority choices, catalog prefill, save-to-catalog switch, fixed Cancel/Save footer. All existing item fields retained.
- Dedicated fullscreen icon picker, searchable Vietnamese names with/without accents, category filters, independent vertical scroll. Existing emoji library retained; platform emoji may differ from mockup artwork.
- VND inputs for unit price, actual expense and list budget: live thousands separators, numeric keyboard, separate currency suffix, caret preservation and strict nonnegative integer parsing. Blank stays null; 0 stays 0. Existing validated maximum retained.
- Shared care swipe markup/handlers retained. Existing checklist/catalog/template storage and conflict control unchanged. No SQL migration.

## Verification
- Production build and release check PASS on Node 22.16.0.
- Packing v70/v71/v72/v73: 20 groups PASS (9+2+4+5) on mock repository/markup.
- Weaning v69 and service worker PASS.
- Full regression run: 12/73 suites PASS, 61 FAIL (59 missing dependencies / installed dependency lock check, package-cleanup.py, feature-modules.cjs). No failing tests skipped. Full regression is not green. Detailed report in docs/TEST_RESULTS_V17.22.73.json; focused suites and build rerun after final accessibility adjustment.
- Chromium smoke command did not finish; no device visual QA, real touch swipe/scroll, live Supabase or Node24/Vercel verification. User acceptance required.
