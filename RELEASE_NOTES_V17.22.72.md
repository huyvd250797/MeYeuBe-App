# MeYeuBe V17.22.72 — Packing Fullscreen & Gesture UX

Baseline: MeYeuBe-V17.22.71-Packing-Detail-UX-and-Swipe-Actions.zip (not the V17.22.70 uploads).

- Item detail sheet is read-only, with name, group, priority, list, quantity, prepared count, remaining count, unit, status, estimated unit/total cost, actual cost, product link and notes. Editing is a separate action.
- Full-screen add/edit overlay with safe-area handling and fixed header/footer; only Hủy and Lưu in the footer. The editor and icon grid have independent vertical scrolling; registered with existing app scroll-lock selectors.
- Reuse careRecordSwipe functions, action classes and 148px animation from care record screens. Preserve drag handle ordering and checkbox.
- Expanded searchable Vietnamese/English emoji library (accent-insensitive keyword matching). Preserve old icon values including folding umbrella; newly generated cooking-pot template items use the food group.
- Move add button above item groups; catalog selection inside add modal. Optional checkbox to save a reusable item into catalog in the same Cloud settings transaction. Independent IDs, no reset of source item. Catalog delete remains available in the catalog view.
- Existing settings keys and IDs preserved; no new SQL migration. Existing manually selected group/icon values are not rewritten.

Validation: production build Node 22.16.0, release_check, packing-v70/v71/v72 mock tests, weaning-v69 and service-worker tests PASS. Full regression, Node 24 deployment, iOS real-device touch and Supabase live write not verified. Chromium navigation blocked and offline full runtime initialization timed out; do not treat scroll/swipe as browser-tested.
