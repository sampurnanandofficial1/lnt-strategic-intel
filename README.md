# L&T Strategic Intelligence Platform

Group-wide strategic intelligence and alerting for L&T's Central Strategy Department.

**Live:** https://lnt-strategic-intel.web.app

## Modules

| Tab | Contents |
|---|---|
| **Executive Overview** | Group KPIs (order inflow, order book, revenue, PAT, EPS, RONW, gearing, cash flow), domestic vs international mix, storyboard, latest alerts |
| **Group Financials** | Segment-wise revenue & PBIT table with growth and margin, four charts (segment revenue, segment PBIT, order book mix, order inflow mix), standalone Note 40 table, segment commentary |
| **Independent Companies** | Full organogram; click any of the 23 ICs for a profile with its parent segment's revenue, PBIT, margin, order inflow and commentary |
| **Strategy & Lakshya** | Lakshya 2026 final scorecard (SO-I to SO-V), Lakshya 2031 objectives and enablers, CY2026 macro outlook |
| **Sector Intelligence** | CMM deep dive — structure, scope, business environment, achievements, initiatives, outlook, leadership position, Others segment chart |
| **Risk Register** | Ten principal risks with descriptions and mitigations |
| **ESG & Capitals** | Six-capital Value Creation Model inputs, carbon/water neutrality targets, emissions intensity, LTIFR |
| **Document Intelligence** | Upload newspaper PDFs, article images or pasted text → Claude classifies affected ICs, segments, sectors, news type, severity, sentiment, SWOT quadrant, business impact and recommended action |
| **Strategic Alerts** | Live Firestore feed filterable by severity, IC/segment/sector and news type |
| **SWOT Evolution** | SWOT quadrants built automatically from ingested alerts, plus volume trend |
| **Search** | Across ICs, segments, sectors, risks and alerts |
| **AI Copilot** | Answers strictly from platform data; states when something is not in context |
| **Sources** | Sourcing policy and primary source log |

## Data provenance

Every pre-loaded figure comes from L&T's public **Integrated Annual Report 2025-26** with the printed page number cited inline (68 citation links across the platform), each linking to [investors.larsentoubro.com](https://investors.larsentoubro.com/Annual-Reports-Archives.aspx).

Not included, deliberately: live competitor financials, market-share estimates and NSE/BSE corporate calendars require paid data feeds that are not connected. They are omitted rather than estimated.

## Access

| Field | Value |
|---|---|
| User ID | `lntstrategy` |
| Password | `Lnt@2026` |
| Session | 30 days |

Open **Document Intelligence → Configure AI** and paste an Anthropic API key (stored only in your browser) to enable classification and the Copilot.

## Files

- `index.html` — shell and markup
- `styles.css` — design system
- `data.js` — all Annual Report extracts (single source of truth)
- `app.js` — rendering, interactions, Claude API, Firestore
- `login.html` — auth

## Architecture

Static HTML/CSS/JS, no build step. Firebase Hosting site `lnt-strategic-intel`; Firestore collection `intel_alerts`. Deploys via GitHub Actions on push to `main`.
