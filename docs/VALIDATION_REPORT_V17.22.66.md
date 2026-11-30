# Validation — MeYeuBe V17.22.66

- Production build (`npm run build`): PASS.
- Release structure, JS syntax and cached assets (`python3 release_check.py`): PASS.
- Focused weaning tests (`node tests/weaning-v172266.cjs`): PASS.
- Built Worker (`node tests/build-worker.cjs`): 13 PASS / 0 FAIL.
- Service Worker (`node tests/service-worker.cjs`): 4 PASS / 0 FAIL.
- Notification rule tests (`node tests/notifications-rules.cjs`): 33 PASS / 0 FAIL.
- Full historical suite (`python3 tests/run.py`): NOT VERIFIED; missing `jsdom` and other dependencies. Failures caused by absent dependencies, not overridden or bypassed.
- Safari iOS interaction, Supabase production writes and push notifications: NOT VERIFIED LIVE.

No new SQL schema or migration; new weaning fields live in the existing careEvents.extra JSON.

Release ZIP keeps the existing artwork and other modules.
