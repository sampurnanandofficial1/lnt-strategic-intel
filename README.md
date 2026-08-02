# L&T Strategic Intelligence & Alerts Platform

Standalone platform — **separate from, and does not modify, the existing L&T CMMB Dashboards** (`sampurnanandofficial1/lntcmmb`).

**Live:** https://lnt-strategic-intel.web.app (after first deploy) · Mirror: https://sampurnanandofficial1.github.io/lnt-strategic-intel

## What it does

1. **L&T Snapshot** — Group business structure (23 ICs), Lakshya 2031 update, CMM business profile — all extracted from the FY2025-26 Integrated Annual Report with page-level source citations.
2. **Document Intelligence** — Paste any news article, report excerpt, or press release. Claude AI (bring-your-own API key, stored only in your browser) classifies it: which L&T Independent Companies/sectors are affected, severity, sentiment, and a recommended action.
3. **Alerts Feed** — Every classified document is stored in Firestore (`intel_alerts` collection — a new collection, isolated from the existing dashboards' data) and streamed live to a filterable alerts feed.

## Access

| Field | Value |
|---|---|
| User ID | `lntstrategy` |
| Password | `Lnt@2026` |
| Session | 30 days |

## Setup required (one-time)

1. Add repo secret `FIREBASE_SERVICE_ACCOUNT` at `Settings → Secrets and variables → Actions` (same Firebase project service account JSON used for the CMMB dashboards — generate fresh from Firebase Console → Project Settings → Service Accounts if you don't have it saved).
2. Push to `main` or run the **Deploy** workflow manually from the Actions tab.
3. In the app, click **Configure AI** and paste an Anthropic API key to enable document classification.

## Architecture

- Static HTML/CSS/JS (no build step) — same design language as the CMMB dashboards for visual consistency, but zero shared files or nav links.
- **Firebase project:** `lntcmmb-intelligence1` (shared infrastructure) — **Hosting site:** `lnt-strategic-intel` (new, separate site — does not touch the `lntcmmb-dashboards` site).
- **Firestore collection:** `intel_alerts` (new collection — does not read or write any existing collection).
- Deploys via GitHub Actions (`.github/workflows/deploy.yml`), independent of the `lntcmmb` repo's workflows.

## Data provenance

All FY2025-26 figures/facts pre-loaded into the Snapshot tab are sourced from L&T's Integrated Annual Report 2025-26 (public, [investors.larsentoubro.com](https://investors.larsentoubro.com/Annual-Reports-Archives.aspx)), with page numbers cited inline. AI-generated alerts are clearly separated and should be verified before circulating.

---
<sub>IIM Lucknow MBA Internship · L&T Group Central Strategy Department · Internal use only</sub>
