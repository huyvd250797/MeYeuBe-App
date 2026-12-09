# V17.22.81 — Smart Notification Engine & Push Reliability

Baseline: GitHub source ZIP V17.22.80 supplied by user.

## Changed
- Shared `feedSchedule`: latest non-deleted, non-cancelled, non-future feed start + configured `nextFeedHours` (default 2.5h) + `graceMinutes` (default 15m). No changes to saved user settings except preserving timezone offset in normalization. The family clock defaults to UTC+7. Dashboard and preview use the shared calculation. The same byte-identical rules run on the client and Edge.
- Example: 10:00, 2h interval, 30m grace => next feed 12:00, alert eligible 12:30, not 10:30. A newer confirmed feed supersedes the prior reminder.
- Preview in dashboard settings and alert center. Settings preview is draft until Save; includes exact local date/time. Server status displays worker engine version from heartbeat; device diagnostics include rule type and expiry, not raw event IDs.
- Catch-up eligibility (not repeated reminders): feed 120 minutes, ongoing sleep and temperature 60 minutes, expired milk 24 hours, expiring milk until expiry, appointment until end of appointment's scheduled minute. Lead time capped at 168 hours. In-app active alerts can remain visible outside push eligibility. Old delivery records are not reopened. Existing condition still must hold. Push transport TTL capped at 900s.
- Worker re-reads authoritative source after claim, before sending; stale claimed reminder gets terminal status 499, failed read gets retryable 503. Existing leases, per-device unique keys, max 4 attempts and 60/120/240s backoff retained. Changes to due time can create a new event key. Exactly-once delivery is not guaranteed after ambiguous transport/ACK failure; no delivery receipt is claimed. Already sent/queued messages cannot be recalled.
- SQL migration expands maximum claim horizon to 8 days and adds a service-role-only policy readiness RPC. No table or user data deletion. Existing cron configuration retained.
- Old standalone Edge source removed from release to avoid accidental deployment. Removed personal JSON backup from output only; original uploaded archive unchanged. Removed duplicate case-insensitive changelog (canonical and legacy archive retained); obsolete preflight duplicates removed from migration directory; identical copies already in tests/fixtures.

## Verification
- Node 22.16.0: production build PASS; release_check.py PASS.
- notifications-rules.cjs: 33/33 PASS; notifications-v81.cjs: 24/24 PASS (actual worker with mocked RPC/transport).
- Full npm test: 20/81 suites PASS, 61 FAIL (59 missing dependencies/lock, 2 packaging/hash assertions). npm ci --offline failed ENOTCACHED. No test failures suppressed. See docs/TEST_RESULTS_V17.22.81.json. SQL integration, hosted Cron, Edge deployment, real iPhone Push and Node 24 unverified.
- Multi-child care remains family-scoped (existing care writer assigns first child). No claim of per-child notification support. No exact-to-second delivery guarantee. No actual Supabase or Vercel changes made. No new repeat reminder feature; the extended window is for catch-up/retry.
