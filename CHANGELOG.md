# Changelog

## Unreleased

- Fixed the Android cold-restart check to scroll within the emulator screen and verify the restored statement's dates and transaction count.

## 1.1.0

- Added a sample-driven project walkthrough, a dashboard screenshot and a link to Android downloads in the app.
- Added confirmation before demo data replaces a saved report, used the actual demo date range in the coach, and clarified which features work offline.
- Checked the release signing certificate before publishing the Android APK.

- Added empty states for charts with no usable data and a visible local-coach notice when cloud AI is unavailable.
- Validated multipart analysis fields with Zod and added downloadable synthetic PDF and XLSX statements.
- Required a stable environment-provided JWT signing secret, narrowed browser origins, and added backend typecheck, lint and expired-session checks.
- Corrected the linked Vercel project, derive metadata from the production domain, and set the matching Render origin. Android CI installs SDK 36 and build-tools 36.0.0 explicitly.
- Documented web metadata and AI variables, Render persistent disk setup, and hosted restart verification.

## 0.2.0 - Resume-ready polish

- Added public demo messaging and synthetic sample data.
- Added product metrics, architecture, case-study, and engineering-highlight sections.
- Improved upload drag states, file preview details, live progress semantics, and demo labeling.
- Expanded project documentation with README, deployment guide, resume bullets, contribution guide, and license.
- Added tests for categorization, subscriptions, sample data parsing, health/report generation, and CSV export safety.
- Improved Next.js metadata for SEO and social sharing.

## 0.1.0 - Initial FinanceIQ build

- Built premium FinanceIQ landing page, upload flow, dashboard, AI coach, charts, and export surfaces.
- Added PDF/CSV/XLSX analysis APIs, chat API, export API, security headers, Zod validation, rate limiting, and OCR fallback.
