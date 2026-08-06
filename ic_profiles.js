/* ═══════════════════════════════════════════════════════════════
   PER-INDEPENDENT-COMPANY PROFILES
   Source: L&T Integrated Annual Report 2025-26, Management Discussion
   & Analysis (per-business sections). Printed page numbers cited.
   Where a metric is not disclosed at IC level, it is omitted rather
   than estimated — segment-level figures remain in SEGMENTS (data.js).
   ═══════════════════════════════════════════════════════════════ */

var IC_PROFILES = {

"Heavy Civil Infrastructure": {
  overview: "Market-leading EPC platform for metros, HSR/semi-HSR, urban tunnels, hydel & tunnels, nuclear civil works, ports & harbours and defence infrastructure.",
  kpis: [
    {k:"India metro network", v:"20+ cities, 3rd-largest globally by length", p:"p.63"},
    {k:"Hydel capacity (India)", v:"42 GW installed, +15 GW under construction, 67 GW by FY32", p:"p.63"},
    {k:"Nuclear capacity target", v:"100 GW by 2047 (Viksit Bharat)", p:"p.64"}
  ],
  achievements: ["Dubai-Abu Dhabi HSR design-and-build contract (Etihad HSR project)","Riyadh Metro Line 2 Extension — 1.3km elevated viaduct + 7.1km underground tunnel","3,000 MW Saidongar-1 Karjat and 1,500 MW Bhavali pumped storage projects","RVNL-2: 504.2m of RCC tunnel lining in a single month — a record"],
  outlook: ["SHANTI Act permits private-sector participation in nuclear power; capacity to rise from 8,200 MW (2025) to 22,480 MW (2032).","Infrastructure Risk Guarantee Fund and continued PPP mechanisms expected to unlock a multi-trillion-rupee project pipeline."],
  risk: "Execution risk on nuclear/PSP mega-projects tied to regulatory approval timelines under the new SHANTI framework.",
  lakshya: "Existing businesses — EPC momentum with improved profitability",
  achievementsSrc:"p.65", outlookSrc:"p.66"
},
"Transportation Infrastructure": {
  overview: "Turnkey design-and-build EPC for roads, runways, bridges, HSR, elevated corridors, urban transit and airports, organised under Roads/Bridges/HSR/DFCC and Railways business groups.",
  kpis: [
    {k:"NHAI FY26 project pipeline", v:"124 projects, ~6,376 km, ₹3.45 lakh cr outlay", p:"p.56"},
    {k:"NMP-I monetisation (FY22-25)", v:"~₹1.20 lakh cr, ~74% of target", p:"p.56"},
    {k:"IBU formed for", v:"ASEAN and West Asia mainline/HSR works", p:"p.56"}
  ],
  achievements: ["Ganga Expressway (MGEP) Meerut–Prayagraj execution","Multiple HAM road packages under NHAI's FY26 award pipeline","Dedicated International Business Unit stood up for ASEAN/West Asia rail"],
  outlook: ["Union Budget 2026-27 gives strong push to new HSR connectivity as a growth enabler.","MoRTH targets 1,85,000 km of national highways by 2030."],
  lakshya: "Existing businesses — EPC momentum with improved profitability",
  outlookSrc:"p.57"
},
"Buildings & Factories": {
  overview: "End-to-end EPC across Health/Public Spaces/Airports and Residential/Commercial/Factories SBGs — hospitals, stadiums, airports, IT parks, semiconductor FAB/OSAT, housing.",
  kpis: [
    {k:"India hospital-bed gap", v:"~2 million beds needed by 2030 to meet global benchmarks", p:"p.51"},
    {k:"PMSSY allocation (Union Budget 26-27)", v:"₹11,307 cr, +~4%", p:"p.54"},
    {k:"Data center capacity pipeline", v:"~3 GW India + ~6 GW GCC by 2030", p:"p.55"}
  ],
  achievements: ["Luxury high-rise residential wins in Bengaluru, Mumbai, Gurgaon","Electronics manufacturing plant, Kancheepuram; Glass manufacturing plant, Gujarat","Allahabad High Court and Kartavya Bhavan 1-3, Delhi commissioned","3D-printed luxury villas delivered in Bengaluru; PPVC modular construction at Ayodhya Guest House"],
  outlook: ["Semcon India Programme (semiconductor FAB/OSAT) and PLI-linked factory investment expected to sustain Commercial/Factories demand.","Healthcare: PMSSY funding up ~4%; 5 new medical tourism hubs proposed."],
  lakshya: "Existing businesses — EPC momentum with improved profitability",
  achievementsSrc:"p.53", outlookSrc:"p.54-55"
},
"Minerals & Metals": {
  overview: "EPC across the mineral-to-metal value chain plus a differentiated products portfolio — crushing equipment, surface miners, material handling, steel plant equipment, port/shipyard cranes.",
  kpis: [
    {k:"India crude steel output FY26", v:"168.4 Mt, +10% YoY — world's 2nd largest producer", p:"p.77"},
    {k:"Domestic steel consumption", v:"164 Mt", p:"p.77"},
    {k:"India cement sector CAGR (5-yr)", v:"~6-7%; +50-60 MTPA capacity in FY27", p:"p.78"}
  ],
  achievements: ["Manufacturing hubs at Kansbahal (Odisha) and Kancheepuram (Tamil Nadu) with dedicated EDRCs","Product exports to Africa, West Asia, Australia, Europe"],
  outlook: ["National Infrastructure Pipeline, PM Gati Shakti and Make in India expected to sustain equipment demand.","GCC positioning minerals as a strategic diversification pillar — green steel/aluminium investment tailwind."],
  lakshya: "Existing businesses — EPC momentum with improved profitability",
  outlookSrc:"p.78"
},
"Renewables": {
  overview: "Integrated EPC for GW-scale solar PV, battery energy storage (BESS) and hybrid renewable projects across India, West Asia and CIS; scaling into ASEAN and Africa.",
  kpis: [
    {k:"Solar PV portfolio", v:"38 GWp (from 3 GWp in 2021)", p:"p.70"},
    {k:"BESS portfolio", v:"15 GWHr (from 0.02 GWHr in 2021)", p:"p.70"},
    {k:"Wind portfolio", v:"1.8 GWp (from nil in 2021)", p:"p.70"},
    {k:"Global 2025 RE capacity additions", v:"692 GW = 85%+ of net annual additions; total installed 5.15 TW", p:"p.70"}
  ],
  achievements: ["1.5 GW solar PV + 241 MWh BESS + 228 MW floating solar orders in India","6 GW solar PV EPC order in Saudi Arabia; 800 MW restoration order in UAE","1.8 GW wind + 978 MWh BESS orders in Central Asia"],
  outlook: ["West Asian energy-security focus expected to accelerate RE adoption beyond current plan.","India RE execution faces land acquisition, ISTS connectivity and e-reverse-auction competitive pressure."],
  risk: "Land acquisition, ISTS grid-connectivity delays and intense EPC competition constrain India RE margins.",
  lakshya: "New businesses — Green Hydrogen/Wind positioned as 2030s growth engines",
  achievementsSrc:"p.71", outlookSrc:"p.71-72"
},
"Power Transmission & Distribution": {
  overview: "EPC for EHV substations, transmission lines and power distribution, plus Digital Energy Solutions (grid automation, cybersecurity); active across 30 countries.",
  kpis: [
    {k:"Manufacturing capacity (towers)", v:"1.1 lakh tonnes/annum, Kancheepuram", p:"p.67"},
    {k:"Tower Testing Station reach", v:"Design/testing services to clients in 30+ countries", p:"p.67"}
  ],
  achievements: ["±800 kV HVDC double-circuit link in Western India","765 kV transmission line for RE-zone evacuation in Southern India","16 substations in UAE, 10 in Kuwait; multiple GCC transmission packages","Patent granted for hot-dip galvanising using Compressed Biogas fuel"],
  outlook: ["West Asia shifting from planned expansion to execution — HVDC corridors and FACTS technologies in demand.","India: TBCB projects, 765 kV network expansion and distribution-sector reform (RDSS) support pipeline."],
  lakshya: "Existing businesses — EPC momentum with improved profitability",
  achievementsSrc:"p.68-69", outlookSrc:"p.69"
},
"Water & Effluent Treatment": {
  overview: "Turnkey water infrastructure — irrigation, desalination, sewage/wastewater treatment, river interlinking — in India and West Asia, supported by an in-house Water Technology Centre (WTC).",
  kpis: [
    {k:"FY26 projects commissioned", v:"13 projects; 3M+ people benefitted", p:"p.75"},
    {k:"India water/wastewater sector CAGR", v:"~12%, to ~USD 18bn by FY29", p:"p.75"},
    {k:"West Asia water market CAGR", v:"8%+ by 2030", p:"p.74"}
  ],
  achievements: ["South East Guwahati Water Supply — 98 MLD WTP, 555 km pipeline","Jhunjhunu-Surajgarh Water Supply — 5,000 km pipeline network","New Business Incubation Cell and Fast Construct Cell (precast) formed"],
  outlook: ["As the organisation progresses towards its Lakshya 2031 vision, priorities are technology adoption, new-sector presence and operating efficiency.","500+ new wastewater treatment plants planned by 2027 (government target); JJM extension continues."],
  lakshya: "Explicitly named in company outlook — Lakshya 2031 technology adoption & operational efficiency priority",
  achievementsSrc:"p.75", outlookSrc:"p.75-76"
},

"Hydrocarbon Onshore": {
  overview: "EPCC for onshore oil & gas field development, refining, petrochemicals, LNG, fertiliser and coal gasification, delivered on an LSTK basis from Mumbai/Vadodara/Chennai engineering centres.",
  kpis: [
    {k:"Geopolitical impact FY26", v:"Limited, except in March 2026, per management", p:"p.85"}
  ],
  achievements: ["Ultra-mega NGL-5 order from QatarEnergy LNG","LLDPE/HDPE Swing Unit order from BPCL, Bina Refinery","Jafurah Gas Compression & Export Pipeline (Saudi Aramco) completed and commissioned","HPCL Rajasthan Refinery PFCCU/PRU (2.9 MMTPA) mechanically completed"],
  outlook: ["Positive — sustained India and West Asia energy-sector investment.","West Asia geopolitical developments (late FY26) carry near-term implications; client interactions suggest award timelines broadly intact."],
  risk: "Near-term geopolitical disruption in West Asia (from Feb 2026) could affect project award timing.",
  lakshya: "Existing businesses — EPC momentum with improved profitability",
  achievementsSrc:"p.85", outlookSrc:"p.86"
},
"Hydrocarbon Offshore": {
  overview: "EPCIC (Engineering, Procurement, Construction, Installation, Commissioning) for offshore oil & gas — pre-assembled modules, decommissioning/asset-repurposing, recognised contractor to national and international oil companies.",
  kpis: [],
  achievements: ["Recognised preferred contractor by leading NOCs/IOCs for offshore EPCIC scope"],
  outlook: ["Business restructured into a standalone unit effective 1 April 2025 to sharpen domain specialisation and leadership focus."],
  lakshya: "Existing businesses — restructured FY26 for deeper domain specialisation",
  achievementsSrc:"p.86-87"
},
"Offshore Windfarm": {
  overview: "New business unit (carved out of Hydrocarbon, effective 1 April 2025) pursuing offshore wind foundations and balance-of-plant EPC in Europe and the Far East, evaluating APAC and North America.",
  kpis: [],
  achievements: ["Ultra-mega HVDC order for TenneT's offshore wind programme (Netherlands/Germany)","Pre-FEED engagement for foundations on RWE's Dogger Bank South project"],
  outlook: ["Europe and Far East remain near-term priorities; India/APAC under active consideration; North America under strategic evaluation as regulation matures."],
  lakshya: "New businesses — Offshore/Onshore Wind positioned as a 2030s growth engine",
  achievementsSrc:"p.91", outlookSrc:"p.91"
},
"Green & Clean Energy": {
  overview: "L&T's Green Hydrogen / Green Ammonia business. Note: financial reporting for this business was reclassified from the Energy segment into the Development Projects segment effective 1 April 2025 — it now appears there, not in Energy Projects.",
  kpis: [
    {k:"Projects at FID (India, sector-wide)", v:"200+ projects, ~3-5 MTPA capacity", p:"p.147"},
    {k:"India green hydrogen target", v:"5 MMTPA capacity by 2030", p:"p.147"},
    {k:"5-yr India investment estimate", v:"~USD 16 billion", p:"p.147"}
  ],
  achievements: ["Kandla (Gujarat) and Panipat green hydrogen platforms — L&T Green Energy Kandla Pvt Ltd, Panipat Green Hydrogen Pvt Ltd, both BOO structures","Joint Development Agreement with ITOCHU Corporation (Japan) for a 300 KTPA green ammonia facility at Kandla","Electrolyser manufacturing facility at Hazira; L&T Electrolyser unit at CIDCO Kharkopar, Navi Mumbai"],
  outlook: ["Sector moving from a subsidy-driven phase to disciplined execution; near-term demand from existing refinery/fertiliser hydrogen consumers.","Potential green ammonia export demand of ~10 MMTPA from Europe and Southeast Asia flagged as a medium-term opportunity."],
  risk: "Segment reclassification (Energy → Development Projects, April 2025) means this business's financials are no longer comparable to prior-year Energy segment figures without restatement.",
  lakshya: "New businesses — Green Hydrogen/Ammonia positioned as a growth engine for the 2030s",
  achievementsSrc:"p.146-147", outlookSrc:"p.147"
},
"CarbonLite Solutions": {
  overview: "EPC for BTG (boiler-turbine-generator) islands of coal-based power plants, with JVs (MHI, Howden, Sargent & Lundy) extending into nuclear TG-island and pumped-storage turbine systems.",
  kpis: [
    {k:"India coal/lignite capacity requirement by FY35", v:"~307 GW (CEA projection)", p:"p.92"},
    {k:"Coal-based capacity awarded FY26", v:"~22 GW", p:"p.92"}
  ],
  achievements: ["800 MW ultra-supercritical orders in Bihar, MP, Chhattisgarh from IPPs","Commercial operation declared on three ultra-supercritical units (Bihar, UP x2)","11 FGD units received operational acceptance across MP, Chhattisgarh, Odisha, WB"],
  outlook: ["Coal remains ~70-75% of India's electricity generation and central to energy security even as RE scales up.","IPMS and digital material thread rollout targeted at improving on-time execution and profitability."],
  lakshya: "Existing businesses — EPC momentum with improved profitability",
  achievementsSrc:"p.93", outlookSrc:"p.93"
},

"Heavy Engineering & Manufacturing": {
  overview: "Engineered-to-order reactors, pressure vessels, heat exchangers and critical nuclear components for refining/petrochemical/fertiliser/nuclear, anchored at the A.M. Naik Heavy Engineering Complex, Hazira.",
  kpis: [
    {k:"Segment order inflow FY26", v:"₹8,366 cr (Hi-Tech Mfg segment, -54.2% vs high base)", p:"p.94"},
    {k:"Segment funds employed FY26", v:"₹3,999 cr, +77.7% YoY", p:"p.94"}
  ],
  achievements: ["RPV, HTE, PPI and MRU product business units serving refinery/petrochemical/LNG/nuclear customers","Advanced metallurgy capability — duplex/super-duplex SS, inconel, titanium, zirconium"],
  outlook: ["Hazira complex positioned as a globally benchmarked, digitally-enabled manufacturing hub for continued nuclear/energy equipment demand."],
  lakshya: "Existing businesses — EPC/Manufacturing momentum with improved profitability",
  achievementsSrc:"p.94-95"
},
"Construction, Mining & Machinery": {
  overview: "Distributes Komatsu hydraulic excavators/dump trucks and other mining equipment (marketing, sales, after-sales support); also houses L&T Valves, L&T Construction Equipment and Rubber Processing Machinery.",
  kpis: [
    {k:"India steel & cement growth FY26", v:">9% YoY — key mining-equipment demand driver", p:"p.158"},
    {k:"Milestone units sold", v:"5,000th PC210LC/PC210-10M0; 1,000th PC205; 1,000th D85 dozer", p:"p.160"},
    {k:"Others segment OPM FY26", v:"31.3%, up from 29.2% — improved mix in CMM, RPM and Valves", p:"p.148"}
  ],
  achievements: ["Launched Komatsu PC225LC-10M0 (20T multi-model strategy) and PC30MR-3 mini-excavator","All-women team commissioned a 100T Komatsu HD785 dump truck — a first in India","SRM Partner of the Year 2025 award from Tata Steel","Digital twin and 3D machine guidance technologies launched"],
  outlook: ["Viksit Bharat 2047 / National Infrastructure Pipeline / PM Gati Shakti expected to drive construction-equipment demand.","Coal retains a central role in India's energy mix, supporting sustained mining-equipment demand.","Parts & services strategy: gain market share via long-term service contracts."],
  risk: "Geopolitical developments could influence infrastructure-spending pace and, in turn, equipment demand.",
  lakshya: "Existing businesses — spare parts/services market-share strategy",
  achievementsSrc:"p.160", outlookSrc:"p.161-162",
  leadership: {n:"Arvind K. Garg", r:"Former SVP & Head, CMM + Industrial Machinery Business", d:"Superannuated w.e.f. July 1, 2025. No successor named at this level in the FY26 org chart.", p:"p.441"}
},
"Precision Engineering & Systems": {
  overview: "Defence and aerospace platforms — Reactor & Pressure Vessels for defence, All-Terrain vehicles, UAVs, radar/electronics — plus the new Electronics Products & Systems (EPS) vertical under Lakshya 2031.",
  kpis: [
    {k:"Union Budget 2026-27 defence allocation", v:"₹7.85 lakh cr, +~15% YoY", p:"p.104"},
    {k:"Defence capital outlay", v:"₹2.19 lakh cr; ₹1.85 lakh cr for capital acquisition", p:"p.104"},
    {k:"Domestic-sourcing reservation", v:"~75% of capital acquisition budget (~₹1.39 lakh cr)", p:"p.104"}
  ],
  achievements: ["Contract with Indian Army for All-Terrain BvS10 Sindhu Platforms (with BAE Systems Hägglunds)","Strategic partnership with General Atomics (GA-ASI) to manufacture MALE RPAS in India","L&T-BEL consortium cleared EoI qualification stage for the AMCA programme"],
  outlook: ["EPS being established as a strategic, deep-tech, IP-led vertical under Lakshya 2031, merging in the existing defence electronics business.","Defence R&D outlay up to over ₹17,000 cr; ECMS scheme raised to ₹40,000 cr — supports domestic electronics localisation."],
  lakshya: "Explicitly named for Lakshya 2031 — EPS established as a strategic deep-tech IP-led vertical",
  achievementsSrc:"p.103", outlookSrc:"p.104"
},

"LTM Limited (LTIMindtree)": {
  overview: "IT services and consulting, rebranded from LTIMindtree to LTM in FY26 as an AI-centric 'Business Creativity Partner'; operating models: iRun, iTransform, Business AI.",
  kpis: [
    {k:"India tech sector size (NASSCOM)", v:"Projected to exceed USD 315bn; ~6M employment", p:"p.111"}
  ],
  achievements: ["Strategic partner to a global financial institution across all lines of business, multi-geography","Contract with CBDT to transform India's PAN infrastructure","AI-driven application management deal with a global agribusiness leader"],
  outlook: ["FY27 conditions expected to remain supportive given NASSCOM's ER&D and tech-sector growth projections."],
  lakshya: "Existing businesses — Pivot to AI-led operating model for LTM/LTTS",
  achievementsSrc:"p.109-110", outlookSrc:"p.111"
},
"L&T Technology Services": {
  overview: "Engineering R&D (ER&D) services across Mobility, Sustainability and Tech; 'Pivot on Growth' strategy aligned to the Lakshya framework.",
  kpis: [
    {k:"Average deal TCV", v:"~USD 200M across 6 consecutive quarters", p:"p.115"},
    {k:"Patents filed (Q4 FY26)", v:"1,706, incl. 237 in AI/GenAI", p:"p.116"},
    {k:"Global clientele", v:"400+ clients", p:"p.116"},
    {k:"India ER&D offshoring growth", v:"~22% CAGR projected", p:"p.115"}
  ],
  achievements: ["USD 100M marquee deal with a US industrial equipment manufacturer (semiconductor value chain)","USD 75M Digital Expertise Centre partnership with a global energy major","Recognised Horizon 3 Market Leader (HFS Research) and Digital Engineering Services Leader (Avasant)"],
  outlook: ["India strengthening as a global ER&D hub; LTTS positioned to capture offshoring and AI-led engineering demand.","Talent wage inflation and rising competitive intensity among global ER&D players flagged as near-term pressures."],
  risk: "Wage inflation in niche digital skills and intensifying competition from global ER&D players and GCCs.",
  lakshya: "Existing businesses — Pivot to AI-led operating model for LTM/LTTS",
  achievementsSrc:"p.115-116", outlookSrc:"p.117-118"
},
"L&T Semiconductor Technologies": {
  overview: "Wholly-owned subsidiary (est. Nov 2023) building a fabless semiconductor product business across Mobility, Industrial, Energy and Data Center sectors via six product-centric business units.",
  kpis: [
    {k:"Team strength", v:"430+ professionals, 300+ semiconductor design experts", p:"p.119"},
    {k:"Global semiconductor market", v:"~USD 1 trillion by 2030 (8-10% CAGR)", p:"p.119"}
  ],
  achievements: ["Acquired power-module design assets from Fujitsu General Electronics (Japan)","Long-term SiC partnership with Hon Young Semiconductor (Foxconn subsidiary)"],
  outlook: ["Aims to be India's leading fabless semiconductor product organisation via a platform-led, IP-driven model."],
  lakshya: "New businesses — Semiconductor positioned as a 2030s growth engine",
  achievementsSrc:"p.30 (L26 scorecard)", outlookSrc:"p.119"
},
"Larsen & Toubro Vyoma (Data Centres)": {
  overview: "Sovereign digital infrastructure platform — hyperscale-grade data centres, cloud infrastructure and GPU-based AI compute (formerly L&T-Cloudfiniti).",
  kpis: [
    {k:"Operational capacity FY26", v:"26 MW (Chennai + Panvel)", p:"p.128"},
    {k:"Chennai DC commissioning", v:"24 MW of planned 30 MW commissioned", p:"p.127"},
    {k:"Mahape green DC (under dev.)", v:"36 MW, scalable to 100 MW over 3 years", p:"p.128"}
  ],
  achievements: ["Launched Sovereign Cloud Platform for data-sovereignty/regulatory-compliant AI adoption","Partnership with E2E Networks for GPU/CPU cloud ecosystem aligned to Make in India"],
  outlook: ["Expansion sites under evaluation: Gujarat, Visakhapatnam, Bengaluru, Hyderabad, Chennai — subject to statutory approvals and power availability."],
  lakshya: "Scaling digital & e-commerce businesses (SO-II) — data centre capacity and sovereign cloud launch",
  achievementsSrc:"p.128", outlookSrc:"p.128"
},
"L&T-SuFin / EduTech / Semiconductor Technologies": {
  overview: "Grouped platform businesses: L&T-SuFin (B2B industrial/construction e-commerce), L&T EduTech (skilling & assessment) — see individual KPIs below.",
  kpis: [
    {k:"SuFin GMV FY26", v:"₹8,000+ cr, more than doubled YoY", p:"p.126"},
    {k:"SuFin SKUs catalogued", v:"8 lakh+ across 51 categories; 70,000+ buyers/sellers onboarded", p:"p.126"},
    {k:"EduTech institutional customers", v:"60+ institutions nationwide", p:"p.124"}
  ],
  achievements: ["SuFin carved out as 'SuFin Limited', wholly-owned subsidiary, effective 1 April 2026","EduTech: AI Lab launched (SOLVE + LMS integration) at Shri Ramswaroop Memorial University","EduTech: EV & Emerging Technology Experience Hub launched at Chennai HQ"],
  outlook: ["SuFin targets GMV scaling via SME/institutional penetration and higher-margin FaaS/owned-brand mix in FY27.","EduTech: growth from skill-based hiring trends and government-led skilling initiatives."],
  lakshya: "Scaling digital & e-commerce businesses (SO-II); SuFin corporatised 1 April 2026",
  achievementsSrc:"p.124-126", outlookSrc:"p.126"
},

"Hyderabad Metro": {
  overview: "L&T Metro Rail (Hyderabad) Ltd — DBFOT concession SPV operating a 69.2 km, 3-corridor metro network plus transit-oriented commercial development.",
  kpis: [
    {k:"Average daily ridership FY26", v:"4,17,000 (down from 4,44,000 FY25, post fare revision)", p:"p.141"},
    {k:"Segment revenue FY26", v:"₹5,119 cr, -5.0% YoY", p:"p.141"},
    {k:"TOD rights monetised", v:"4.74M of 18.5M sq.ft. entitlement", p:"p.141"},
    {k:"Renewable substitution", v:"~16% of grid power via 12.4 MWp captive solar", p:"p.142"}
  ],
  achievements: ["4 retail malls operationalised (1.20M sq.ft. leasable area)","155 rainwater-harvesting pits harvesting ~58M litres/year"],
  outlook: ["Share Purchase Agreement executed 29 April 2026 to divest entire stake to Govt. of Telangana enterprise; expected close by 30 June 2026."],
  risk: "Full divestment in progress — entity is a Held for Sale asset pending regulatory close.",
  lakshya: "Divestment of non-core businesses (SO-IV)",
  achievementsSrc:"p.142", outlookSrc:"p.142"
},
"Nabha Power": {
  overview: "Nabha Power Ltd — 2×700 MW supercritical thermal plant at Rajpura, Punjab, under a 25-year PPA with PSPCL (to 2039) and a 20-year fuel-supply agreement with Coal India subsidiaries.",
  kpis: [
    {k:"Annual PAF FY26", v:"96% — highest ever in NPL history (98% in paddy season)", p:"p.143"},
    {k:"Annual PLF FY26", v:"~79% vs all-India thermal average of ~60%", p:"p.143"},
    {k:"Biomass co-firing", v:"5% achieved, meeting stipulated target", p:"p.143"}
  ],
  achievements: ["Unit #1 overhaul executed successfully, improving reliability","100% domestic coal secured from CIL subsidiaries through the year"],
  outlook: ["SPA signed 16 February 2026 with Torrent Power for 100% divestment; subject to regulatory approvals and closing conditions."],
  risk: "Full divestment in progress, subject to regulatory approval.",
  lakshya: "Divestment of non-core businesses (SO-IV)",
  achievementsSrc:"p.143", outlookSrc:"p.144"
},
"L&T Realty": {
  overview: "One of India's largest realty developers — ~71M sq.ft. development/revenue potential across residential, commercial and retail in Mumbai (MMR), Bengaluru, Chennai and Delhi-NCR.",
  kpis: [
    {k:"Presales FY26", v:"₹10,000+ cr — first time crossing this mark", p:"p.152"},
    {k:"New footprint added FY26", v:"~15M sq.ft. residential + ~0.5M sq.ft. commercial", p:"p.152"},
    {k:"Units handed over FY26", v:"1,000 residential units (Seawoods, Elixir Reserve, Emerald Isle, Raintree Blvd)", p:"p.153"},
    {k:"India realty market", v:"~USD 585bn FY26 → USD 927bn by 2031 (est.)", p:"p.152"}
  ],
  achievements: ["New launches: Green Reserve (Noida), Crestoria Estate (Panvel), Elara Celestia (Bengaluru)","Innovation Campus Powai Phase 1 (1.2M sq.ft.) completed and fully leased"],
  outlook: ["Realty businesses proposed to be consolidated under a single corporate entity for sharper management focus.","Premium/luxury housing and Grade-A office demand expected to remain key growth drivers."],
  lakshya: "Existing businesses — accelerated growth in Financial Services and Realty",
  achievementsSrc:"p.153", outlookSrc:"p.149, p.153"
},
"L&T Finance": {
  overview: "Upper Layer NBFC (AAA domestic / BBB international rated), risk-first tech-first retail financier across Rural Business, Farmer, Urban, SME and Gold Finance.",
  kpis: [
    {k:"Customer franchise", v:"2.8 crore+ customers", p:"p.133"},
    {k:"Retailisation", v:"98%; retail book ₹1,19,500+ cr", p:"p.133"},
    {k:"Collection efficiency", v:"99.8%; 0-DPD book 96.4%", p:"p.133"},
    {k:"Gold-loan business acquired", v:"130+ branches, ~700 employees, ~₹1,300 cr book (Paul Merchants Finance)", p:"p.135"}
  ],
  achievements: ["Project Cyclops — proprietary AI credit-decisioning engine live","Project Nostradamus — Early Warning Signals engine (Beta, Aug 2025)","Agentic AI co-pilots 'Helios' (30% faster SME underwriting) and 'Orion' launched"],
  outlook: ["India GDP growth of 6.9% projected for FY27; downside risk flagged from Gulf conflict.","LTF integrates climate risk (rainfall/reservoir data) into Rural/Farmer Finance decisioning."],
  risk: "Gulf-conflict-linked macro uncertainty and climate risk (rainfall deviation) embedded in portfolio risk management.",
  lakshya: "Existing businesses — accelerated growth in Financial Services and Realty",
  achievementsSrc:"p.135-136", outlookSrc:"p.137"
}
};

/* Map SBG-level Lakshya 2031 relevance for the group summary tables */
var LAKSHYA_IC_MAP_SRC = "p.33-34 (Business Model & Strategic Objectives for Lakshya 2031)";
