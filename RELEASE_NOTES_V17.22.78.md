# MeYeuBe V17.22.78 — Weaning 30-Day Starter Menu

Baseline: uploaded V17.22.77. No SQL migration (shared weaningLibrary settings and existing care_event integration).

## Usage
Thêm → Thực đơn ăn dặm → Món ăn hoặc Thực đơn → card 30 ngày đầu ăn dặm.
- Thêm bộ món: explicitly imports 30 recipes adapted from the supplied image + 20 trial/stage recipes and up to 15 missing food entries (fresh default: 47 foods, 58 recipes). No overwrite of existing IDs or user edits. Repeat import is idempotent unless entries were removed, in which case explicitly importing restores them.
- Xem mẫu 30 ngày: select start and meal, read warnings, preview, confirm to create 30 planned meals. Not a full diet or mandatory calendar. First day of each 3-day stage is a single new ingredient; later combined meals are conditional on tolerance. Extend intervals to 5 days or longer if appropriate; do not continue if allergic reaction suspected. Does not auto-record meals. Known age below 6 months at start is blocked; unknown DOB cannot be verified. Same date/meal overlap is blocked. Different meals and prior plans preserved. Plans retain independent vetted recipe snapshots. Reuses existing shopping and care form integrations.

## Source adaptation
Source: user-provided image “Nhà Đậu nè – Thực đơn ăn dặm 30 ngày”. Recipes use its ingredient combinations as inspiration, not an endorsed clinical plan. Source day metadata identifies the corresponding row. Changes: no mandatory 1:10 ratio; no direct dry formula powder in avocado; water or unsalted cooking liquid rather than mandatory vegetable broth; whole thoroughly cooked egg instead of prescribed yolk fractions; lean boneless pork instead of ribs; pasteurized low-salt cheese; remove hard seeds/bones; all amounts illustrative for preparation, not target intake. The separate 30-day plan starts iron-rich food earlier, repeats foods, introduces egg and adds fish (salmon, not in the original image). Only one planned sample meal/day; continue milk and adapt number of meals, texture and quantities to infant readiness. Complex original dishes are optional after relevant ingredients have been introduced. No claim that source or adaptation is medically validated for an individual child.

References:
- WHO, complementary feeding guideline (2023): https://www.who.int/publications/i/item/9789240081864
- CDC, introduction of solid foods: https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/when-what-and-how-to-introduce-solid-foods.html
- NHS first foods around 6 months: https://www.nhs.uk/best-start-in-life/baby/weaning/what-to-feed-your-baby/from-around-6-months/
- NHS foods to avoid: https://www.nhs.uk/baby/weaning-and-feeding/foods-to-avoid-giving-babies-and-young-children/

## Validation
Production build Node 22.16.0; release_check PASS; starter tests 5/5; Chromium module fixture PASS; V77 module unit/browser regression PASS before final wording adjustments; V70–75 packing tests, V76 layout, V69 weaning, service worker PASS. Full regression not rerun for this release; previous report retained, not evidence of current full regression. No live Supabase/Vercel, real iPhone, Node 24 verification.

Roadmap: V17.22.78 used for the requested starter menu addition. Development Milestone Integration moves to V17.22.79 (proposal).
