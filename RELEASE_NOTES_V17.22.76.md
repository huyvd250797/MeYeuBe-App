# MeYeuBe V17.22.76 — Dashboard Layout Studio & Smooth Reorder
Baseline: V17.22.75 (uploaded source).

## Changes
- New pumping records: automatic refrigerator storage expiry 72 hours from recording start date/time, including save calculation and explanatory labels. Existing records keep their expiry; no data migration or change to other storage rules.
- Dashboard: reduce card padding from 20px to 14px vertical / 15px horizontal; heading bottom gap from 16px to 10px, keep comfortable card spacing. Scope to dashboard cards, not other app forms.
- Packing: shared long-press sortable interaction on drag handle; floating ghost follows pointer, neighboring rows shift with 210ms FLIP animations, same-group reorder only, commit once on drop through existing cloud repository. Cancel restores DOM order; failed commit renders confirmed data. Existing swipe, export, quantity and smart recognition remain.
- Dashboard configuration: 3-column metric tile grid, drag by tile preview or grip, vertical module drag by grip, keyboard arrow support on grip, clear visibility / featured controls. Preview uses the same care renderer as dashboard, respects metric order/visibility/featured choice; hidden metric remains available in editor. Featured card retains full-width special layout. Reordering/reset changes local draft only. Hủy discards draft; Lưu uses existing settings repository. Other configuration fields retained. No SQL migration.

## Validation
- Final production build and release_check.py PASS (Node 22.16.0; not Node 24/Vercel live).
- layout-v76.cjs PASS: 72h rollover and existing expiry preservation; actual care preview renderer respects order, visibility, featured tile and data.
- layout-v76-browser.py PASS: isolated Chromium mobile-viewport fixture, mouse pointer long press, actual packing module with mock cloud repository, FLIP animation and save on drop; dashboard draft form reader and preview ordering (stub sample renderer and persistence). Not real-device iOS touch or live Supabase.
- Packing V70–V75 focused regression 28 groups PASS; service worker 4 PASS.
- Full regression: 15/76 suite PASS, 61 FAIL (58 missing module, 1 dependency lock missing node_modules file, 2 inherited structural tests package-cleanup.py and feature-modules.cjs). Not a fully green release. No tests disabled. Detailed output in docs/TEST_RESULTS_V17.22.76.json.
- Visual QA on physical iPhone, real touch and live Supabase not verified. No guarantee of exact appearance across all 20 themes.
