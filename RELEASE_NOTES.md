# FinanceIQ 1.1.0

Download `FinanceIQ-release.apk` and `FinanceIQ-release.apk.sha256` from the assets below. On Linux, run `sha256sum --check FinanceIQ-release.apk.sha256` in the download directory. On Windows, compare `Get-FileHash .\FinanceIQ-release.apk -Algorithm SHA256` with the published checksum.

- Bundled offline PDF, encrypted-PDF, English OCR, and XLSX assets for Android.
- Native file/share exports, portable backup/restore, and improved ledger workflows.
- Manual transactions, editable goals, keyboard dashboard tabs, and visible storage errors.
- Hardened optional cloud sessions, logout, device revocation, quotas, batched persistence, and pagination.
- Bounded web API requests, privacy headers, explicit OpenAI server enablement, and safer logging/CSP.
- Expanded financial, parser, storage, backend HTTP, desktop/mobile browser, and native verification tooling.

**Upgrading from v1.0.0 requires a reinstall.** Android rejects an in-place update because v1.0.0 used a debug certificate. Before uninstalling, export and verify a portable backup if your installed version supports it. Otherwise preserve the original statements and any edits you need to recreate. Uninstalling erases the app’s local data. Install v1.1.0, then restore the backup or reimport the statements.

App ID `com.durvesh.financeiq` · version code 2.

Release certificate SHA-256: `52a59142d5ed3d63f2de5631f2d272cf14e6b1faab9a31f07a4a2d40957f90fd`.

Requires Android API 24+ and Android System WebView 111+; older WebViews show an update screen. See `AUDIT_REPORT.md` for actual test/deployment results and limitations. The cloud backend requires separately provisioned persistent infrastructure; no hosted backend is implied by this release.
