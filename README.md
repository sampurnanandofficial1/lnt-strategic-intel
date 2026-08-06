# L&T Strategic Intelligence Platform

A standalone intelligence platform for L&T's Central Strategy Department.

**Live:** https://lnt-strategic-intel.web.app

## Modules

| Module | What it does |
|---|---|
| **Executive Overview** | Group KPIs, Lakshya 2031 update, storyboard navigation, recent alerts |
| **L&T Group & ICs** | Full Independent Company organogram (source: FY25-26 Integrated Annual Report, p.18–19); click any IC for its profile |
| **Sector Intelligence** | Deep-dive sector profile (currently: Construction & Mining Machinery); other sectors marked "Verification Required" pending dedicated research rather than filled with placeholder data |
| **News & Document Intel** | Paste any article/report/press release → Claude AI classifies affected ICs/sectors, news type, severity, sentiment, SWOT category, and recommended action |
| **Strategic Alerts** | Live, filterable feed of every classified document |
| **SWOT Evolution** | Strength/Weakness/Opportunity/Threat view built automatically from ingested alerts, plus an alert-volume trend chart |
| **Search Everything** | Client-side search across ICs, sectors, and alerts |
| **AI Copilot** | Chat interface answering questions using only the platform's own org data + ingested alerts — states explicitly when it doesn't have the information rather than guessing |
| **Source Verification** | Sourcing methodology and full source log |

## What's deliberately not built yet

Per a "never fabricate, never guess" policy: **Competitor Intelligence** (live market cap/EBITDA feeds), the **NSE/BSE corporate calendar**, and sector profiles beyond CMM all require either a paid financial data API or dedicated primary research per item — they are not stubbed with invented numbers. Tell me which one to build next and what data source (if any) to connect, and I'll extract and wire it in the same way CMM was built.

## Access

| Field | Value |
|---|---|
| User ID | `lntstrategy` |
| Password | `Lnt@2026` |
| Session | 30 days |

## Setup (one-time)

1. Repo secret `FIREBASE_SERVICE_ACCOUNT` is already configured under Settings → Secrets and variables → Actions.
2. Push to `main` or run the **Deploy** workflow manually from the Actions tab.
3. In the app, open **News & Document Intel** → **Configure AI** and paste an Anthropic API key (stored only in your browser) to enable classification and the Copilot.

## Architecture

- Static HTML/CSS/JS, no build step.
- **Firebase project:** `lntcmmb-intelligence1` · **Hosting site:** `lnt-strategic-intel`.
- **Firestore collection:** `intel_alerts`.
- Deploys via GitHub Actions (`.github/workflows/deploy.yml`).

## Data provenance

All FY2025-26 figures pre-loaded into Executive Overview / L&T Group / Sector Intelligence are sourced from L&T's Integrated Annual Report 2025-26 (public, [investors.larsentoubro.com](https://investors.larsentoubro.com/Annual-Reports-Archives.aspx)), with page numbers cited inline. AI-generated alerts should be verified before circulating.

---
<sub>IIM Lucknow MBA Internship · L&T Group Central Strategy Department · Internal use only</sub>
