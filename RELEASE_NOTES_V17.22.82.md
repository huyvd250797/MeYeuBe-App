# V17.22.82 — Milestone Memory Navigation Fix
Baseline: V17.22.81. Scope: restore access to saved milestones, not media migration.
- The Hành trình lớn khôn page opens Kỷ niệm on every entry, even after using Hoạt động.
- Clear the old category and date filters before querying the existing planning repository. Filtering remains available on the opened page.
- Show existing saved memories, date, note and photo count; use the existing milestone detail and photo viewer.
- Move the skill observation history to Kỹ năng. Keep Tổng quan and Hoạt động available separately.
- No new SQL migration; no changes to photos, Storage, Cloud data or Edge Function code. V17.22.81 notification deployment requirements still apply if not previously completed.
- Production build verified on Node 22.16.0. Tests use simulated repository/Cloud, not a live Supabase project; no full regression or real-device iPhone QA this release.
