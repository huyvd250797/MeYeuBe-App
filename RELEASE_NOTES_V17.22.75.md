# MeYeuBe V17.22.75 — Smart Packing Recognition & Quantity Controls
Baseline: V17.22.74, supplied ZIP.

- Local Vietnamese item-name rules with accent-insensitive, whole-word and specific-phrase matching. High-confidence rule matches auto-select one icon; ambiguous matches show at most two icon suggestions. Example: ghế ăn dặm → 🪑 / 💺; cốc tập uống → 🥤; nồi nấu cháo → 🍲 and Ăn uống. Unknown names do not generate unrelated suggestions. The classifier is rule-based, not an external AI model, and does not guarantee recognition of every product.
- Group is automatically selected where a rule matches. Existing icon/group remain unchanged when opening an edit or selecting a catalog item; recognition runs when the name is entered/changed. Explicit manual icon or group changes take precedence for the rest of that form session.
- Quantity steppers in add/edit form: 1–999 required; 0–required prepared; lowering required using the stepper clamps prepared. Direct numeric entry retained, invalid values rejected at save. No steppers added to list rows.
- Increased priority button padding and centered labels. Preserved export, live VND formatting, swipe, Cloud and existing data schema. No SQL migration.

## Verification
- Production build PASS, Node 22.16.0; release_check PASS.
- packing-v70 through v74: 24/24 targeted assertions PASS.
- packing-v75.cjs: 4/4 groups PASS.
- packing-v75-browser.py: 5/5 groups PASS on Chromium mobile viewport with mocked settings repository.
- packing-v74-browser.py: 3/3 groups PASS (export, modal and viewport).
- Full regression: 14/75 suites pass, 61 fail (59 missing dependencies/lockfile environment; package-cleanup.py unreviewed files; feature-modules.cjs hash assertion). No failing tests disabled. See docs/TEST_RESULTS_V17.22.75.json. Actual iPhone PWA, Node 24 and live Supabase not verified.
