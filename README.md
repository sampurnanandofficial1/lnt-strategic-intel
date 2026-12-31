# L&T Electronics & Data Centre Intelligence

A strategy desk for L&T's electronics, semiconductor and data centre businesses
(Vyoma.AI, LTN Compute, L&T Semiconductor Technologies, LTEPS), built so anyone
on the team can use it. **Public sources only.** The site is public: never add
confidential, internal or client information.

**Live:** https://lnt-strategic-intel.web.app

## Tabs

| Tab | What it does |
|---|---|
| Overview | Headline KPIs with sources, business map, latest news on our businesses, milestones, group context, top risks |
| News & signals | Auto-refreshed public news tagged by theme, company, geography and tone; filters, pins, read marks, saved views, shareable links, CSV, printable brief, weekly volume chart |
| Library stories (in News) | Stories found through the IIM Lucknow library's PressReader access: headline, paper, date and an own-words summary only. Added by hand, since PressReader needs a library sign-in |
| My watchlist | Per-person companies, themes, places and keywords; unread alerts with a tab badge; copy a text digest |
| Capacity | India data centre operators, live vs pipeline MW, with chart |
| Deals | Deals, MoUs, acquisitions and partnerships |
| Policy | Central and state schemes (ISM 2.0, ECMS, cloud tax holiday, state MoUs) |
| Semis & electronics | LTSCT and LTEPS profiles; approved semiconductor projects in India |
| Demand | Hyperscaler, AI and market signals |
| Risks | Risk register with likelihood × impact heat map |
| AI desk | Optional: tag pasted articles and ask questions answered from the dashboard data (your own Anthropic key, kept in your browser) |
| Guide & sources | How to use it, how data flows, every source |

Every tracker has search, filter, sort, **Add row**, edit, remove and CSV export.

## People and data

- **No shared password.** Anyone with the link can open it. Each person types a
  name to keep their own watchlist, saved views, pins and read marks in their browser.
- **Sign in with Google (optional)** syncs your profile across devices and shares
  your tracker edits with the team (Firestore `edc_tracker_edits`; profiles in
  `edc_users/{uid}`). Without sign-in, edits stay on your device.
- Security rules are in `firestore.rules` and deploy with the site.

## News feed

`.github/workflows/deploy.yml` runs on every push to `main` and at 07:00 and
19:00 IST. It runs the Google News searches in `config/feeds.json`, tags results
with the keyword rules in `config/taxonomy.json` (`scripts/fetch_news.py`,
standard library only), keeps a rolling 60-day archive in `news.json`, and
deploys to Firebase Hosting. To follow a new company or topic, edit those two
JSON files on GitHub; the next run picks them up.

## Files

- `index.html`, `styles.css`, `app.js` — the app (no build step)
- `data.js` — curated seed data with a source for every figure
- `config/` — news searches and tagging rules
- `scripts/fetch_news.py` — news fetcher and tagger
- `firestore.rules` — Firestore security rules

The previous Central Strategy version is kept on the branch
`backup/pre-edc-redesign-2026-12-31`.
