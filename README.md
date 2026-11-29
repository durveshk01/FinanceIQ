# FinanceIQ

Import a bank statement and see where your money went, which payments repeat, and how a change in spending would affect your savings. FinanceIQ runs in the browser and on Android. The demo works without an account or API key.

**[Open FinanceIQ](https://finance-iq-olive.vercel.app)** · **[Download for Android](https://github.com/durveshk01/FinanceIQ/releases/latest)** · **[Try a sample statement](sample-data/)**

[![Web checks and Android build](https://github.com/durveshk01/FinanceIQ/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/durveshk01/FinanceIQ/actions/workflows/ci.yml)

![FinanceIQ dashboard for the synthetic six-month statement, showing income, spending, net savings and spending by category](docs/images/financeiq-overview.png)

## Try it in a minute

1. Open the web app and select **Explore Verified Demo** to try the built-in ledger. To reproduce the screenshot, save the six-month CSV and select **Import Statement**. [Download sample CSV](https://raw.githubusercontent.com/durveshk01/FinanceIQ/main/sample-data/financeiq-demo-statement.csv)
2. The CSV produces **108 transactions**, **₹10,23,520 income**, **₹7,85,342 expenses** and **₹2,38,178 net savings**. Open **Transactions** to inspect a row, then **Subscriptions** to review recurring payments.
3. Under **Forecast & Goals**, change a spending or income slider and compare the **Custom What-If** result. Under **Exports**, download the ledger or a portable backup.

The smaller PDF and Excel samples contain the same four transactions. Import either in a fresh report to see a closing balance of **₹11,579.50**. [PDF](sample-data/financeiq-sample.pdf) · [Excel](sample-data/financeiq-sample.xlsx)

## How it works

| Stage                | Implementation                                                                                                                                                                                |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Read the statement   | PDF.js reads positioned text and English Tesseract OCR handles scanned pages. ExcelJS reads workbooks. CSV and text parsers handle separate debit and credit columns.                         |
| Reconcile the ledger | The TypeScript engine deduplicates overlapping imports, preserves running balances and excludes internal transfers from spending. Review uncertain rows in the ledger.                        |
| Explore the report   | Ten Recharts visualizations cover cash flow, categories, merchants and trends. The report includes a six-factor health score, recurring-payment estimates, goals and five spending scenarios. |
| Save or share        | IndexedDB stores reports with a localStorage fallback. Export CSV, XLSX, PDF or JSON. Android bundles parser assets and supports native file selection and sharing.                           |

**Privacy and connectivity.** Imports and the local coach run on the device by default. Android can import offline. The web app needs to load its assets first. Optional web parsing sends files to the web host. Optional OpenAI coaching requires server configuration and user consent. Optional sync sends the full report to a configured Express backend. [Data handling](PRIVACY.md)

**Scope.** Parsing depends on the bank layout and scan quality. Imports support up to five files, 10 MB each, 100 PDF pages and 10,000 transactions. Review reconciliation warnings before relying on totals. Forecasts and health scores are estimates. [Implementation and historical verification](AUDIT_REPORT.md)

## Run locally

Use Node.js **22.13+ on the 22.x line, or 24.x**, and npm 10 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For optional cloud sync, install the backend dependencies, copy `render-backend/.env.example` to `render-backend/.env`, and set a private `JWT_SECRET` of at least 32 characters. Keep the same secret across restarts.

```sh
npm --prefix render-backend ci
npm --prefix render-backend run dev
```

Enter the local service URL in **Privacy & Sync**. For hosting, the Render blueprint uses one service and a persistent disk for the JSON store. It requires a paid instance. The deployment guide covers the web origin, Android origin, storage and environment settings. [Deployment guide](DEPLOYMENT.md)

## Verify and build

With dependencies installed in both projects:

```sh
npm run typecheck
npm run lint
npm run test:all
npm --prefix render-backend run build
npm run build
npx playwright install chromium
npm run test:browser
```

The browser suite runs on desktop and at 375 px. It exercises sample imports, rendered and empty charts, goals, exports, backups and consent-based sync. A separate workflow opens the deployed site and checks the hosted UI and parsing APIs. [CI runs](https://github.com/durveshk01/FinanceIQ/actions/workflows/ci.yml) · [Production browser checks](https://github.com/durveshk01/FinanceIQ/actions/workflows/verify-live.yml)

The published v1.1.0 APK passed an offline workflow on an Android 15 emulator. It imported CSV, Excel, encrypted PDF and scanned PDF statements, exported four formats and restored a backup. After a cold restart, the restored report still showed all four fixture transactions for April 1–4, 2026. [Signed APK and checksum](https://github.com/durveshk01/FinanceIQ/releases/tag/v1.1.0)

To build a debug APK, install JDK 21, Android SDK 36 and build-tools 36.0.0, then run `npm run build:android -- --debug`. The script exports the web client, syncs Capacitor and writes the APK and checksum to `dist/android/`. The release notes explain the signing change for existing v1.0.0 installations. [Android releases](https://github.com/durveshk01/FinanceIQ/releases) · [Security](SECURITY.md) · [MIT license](LICENSE)
