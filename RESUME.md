# FinanceIQ Resume Material

## Short Resume Version

- Built FinanceIQ, a full-stack AI-powered fintech web app using Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Recharts, and API routes to analyze uploaded bank statements and generate financial insights.
- Implemented PDF/CSV/XLSX upload flows, transaction parsing, spending categorization, financial health scoring, subscription detection, forecasting, AI chatbot interactions, and multi-format exports.
- Added file validation, Zod schema validation, rate-limited API routes, security headers, prompt-injection-aware AI prompts, and privacy-first demo/user experience.

## Detailed Resume Version

- Developed FinanceIQ, an AI-powered bank statement analyzer that converts PDF, CSV, and XLSX statements into spending dashboards, financial health scores, subscriptions, forecasts, savings opportunities, and exportable reports.
- Designed a responsive cinematic fintech dashboard with Tailwind CSS, Framer Motion, Recharts, dashboard tabs, loading states, locked pre-upload states, demo badges, mobile CTAs, and accessible focus/error handling.
- Built server-side API routes for statement analysis, AI chat, and exports while preserving a no-login/no-database user flow suitable for instant product evaluation.
- Implemented validation and safety controls including file size/type checks, empty-file rejection, Zod request schemas, in-memory rate limiting, security headers, CSV formula escaping, and prompt-injection hardening for uploaded statement text.
- Added multi-format export support for CSV, XLSX, PDF, and JSON reports, plus a synthetic six-month sample dataset for public demo and testing workflows.
- Created professional project documentation including README, deployment guide, security notes, privacy notes, changelog, and resume-ready project descriptions.

## Interview Explanation Version

FinanceIQ is a full-stack fintech portfolio project that lets a user upload a bank statement and receive a structured financial report. The frontend is a premium responsive Next.js interface with demo mode, upload validation states, animated analysis progress, dashboard tabs, Recharts visualizations, and a floating AI coach. The browser and bundled Android client parse statements and build reports locally. Optional Next.js routes provide web parsing, exports and consented OpenAI coaching. A separate Express backend provides JWT sessions, registered devices and opt-in full-report sync on a persistent disk.

The engineering focus was to make the project feel realistic without overclaiming production maturity. I added schema validation, file validation, rate limiting, security headers, prompt-injection-aware AI prompts, and clear privacy messaging. I also documented limitations such as in-memory rate limiting and the need for malware scanning and observability before accepting real user bank statements at scale.

## LinkedIn Project Description

FinanceIQ is an AI-powered bank statement analyzer built with Next.js, TypeScript, Tailwind CSS, Framer Motion, Recharts, API routes, and an OpenAI-ready architecture. It supports PDF, CSV, and XLSX uploads, extracts transactions, categorizes spending, generates financial health scores, detects subscriptions, forecasts expenses, powers an AI financial coach, and exports reports in CSV, XLSX, PDF, and JSON.

The project emphasizes product-quality UX, privacy-first messaging, validation, error handling, mobile responsiveness, and resume-ready documentation.

## GitHub Repo Description

AI-powered bank statement analyzer built with Next.js, TypeScript, Tailwind CSS, Recharts, API routes, Zod validation, OCR fallback, AI chat, financial insights, and multi-format exports.
