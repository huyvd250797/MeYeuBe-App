# V17.22.83 — Milestone Premium Timeline UI
Baseline: V17.22.82. Scope: presentation of saved milestones only.
- Open Kỷ niệm by default, group records by month/year and sort newest date/time first.
- Use a saved raster-image data URL as the first available preview; lazy decode/load, icon fallback if absent or unreadable. No generated baby photos or external image fetches. Photo count reflects saved attachments.
- Compact icon-only rows, larger photo rows, highlighted milk record values; whole native button opens existing milestone detail. Original record titles/data stay unchanged.
- Compact category filter, collapsible date filter, reload and pagination; retain existing skills, activities, overview and data source. No new album or grid view.
- No storage migration, no SQL changes and no Edge Function changes. V17.22.81 notification deployment prerequisites remain applicable if not completed.
- Source-only ZIP (Vercel builds dist); production build verified on Node 22.16.0, not Node 24. Targeted tests and mock-repository Chromium mobile dark/light tested. Not full-app live Supabase, real iPhone, all themes or full regression.
