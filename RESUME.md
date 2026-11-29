# FinanceIQ | Local-first bank statement analysis

**Next.js · React · TypeScript · Capacitor · Express · Playwright**

[Live demo](https://finance-iq-olive.vercel.app) · [Source](https://github.com/durveshk01/FinanceIQ) · [Android](https://github.com/durveshk01/FinanceIQ/releases/latest)

## Résumé bullets

- Built a web and Android statement analyzer that reads PDF, CSV and Excel files on-device, using OCR for scanned pages and a shared TypeScript engine to reconcile balances, deduplicate overlapping imports and separate transfers from spending.
- Delivered 10 interactive financial charts, recurring-payment detection and five savings scenarios. Automated desktop and mobile browser checks for imports, exports, backup restoration and cloud consent, plus smoke tests against the live Vercel deployment.

For a backend-focused application, replace the second bullet with:

- Implemented optional device-based sync in Express with revocable JWT sessions, versioned report updates and atomic disk writes. Verified that accounts, sessions, registered devices and reports survive a backend process restart.

## Interview walkthrough

Import the six-month synthetic CSV. Its 108 transactions produce ₹10,23,520 in income and ₹7,85,342 in expenses. Open the ledger, trace a transaction to its category, then change a slider in **Forecast & Goals** to show how an assumption changes the savings projection. These figures describe the bundled example. [Sample statement](sample-data/financeiq-demo-statement.csv)

For a design discussion, explain the difference between account balance and spending. A transfer can reduce the balance on the imported account while leaving overall spending unchanged. For a testing discussion, show how the browser suite imports an encrypted PDF, checks reconciled totals and restores a saved report after reload. [Finance engine](src/lib/finance-engine.ts) · [Browser tests](tests/browser/financeiq.spec.ts) · [Production checks](https://github.com/durveshk01/FinanceIQ/actions/workflows/verify-live.yml)
