/* ============================================================================
   L&T Electronics & Data Centre Intelligence — seed data
   Every figure below comes from a public source listed in SRC and is shown
   with its source and as-of date in the app. Team members can add or edit
   rows in the app; those edits are stored separately and merged over this seed.
   PUBLIC INFORMATION ONLY. Do not add anything confidential or internal to L&T.
   ========================================================================== */

var SRC = {
  q2fy27:   {t:"L&T Q2 FY27 earnings call transcript (27 Oct 2026)", u:"https://investors.larsentoubro.com/upload/Analysttrans/FY2027AnalysttransL&T%20Q2FY27%20Earnings%20Call%20Transcript.pdf"},
  q2fy27r:  {t:"Upstox: L&T Q2 FY27 results (27 Oct 2026)", u:"https://upstox.com/news/market-news/earnings/l-and-t-q2-fy-27-results-net-profit-surges-33-to-5-202-crore-yo-y-order-intake-increases-28/article-202484/"},
  bt_dc:    {t:"Business Today: L&T's ₹100-billion data centre business model (12 May 2026)", u:"https://www.businesstoday.in/latest/economy/story/what-is-lts-rs100-billion-data-centre-business-model-531069-2026-05-12"},
  inc42:    {t:"Inc42: Inside L&T Vyoma's plan to build India's AI infrastructure", u:"https://inc42.com/features/inside-lt-vyomas-plan-to-build-indias-ai-infrastructure-giant/"},
  together: {t:"L&T press release: Together AI partnership, NVIDIA B300 AI factory (13 Aug 2026)", u:"https://www.larsentoubro.com/pressreleases/2026/2026-08-13-larsen-toubro-secures-mega-order-as-part-of-a-strategic-partnership-with-together-ai-to-build-india-s-largest-nvidia-b300-ai-factory/"},
  mahape:   {t:"L&T press release: Vyoma breaks ground on 40 MW Navi Mumbai data centre (21 Jan 2026)", u:"https://www.larsentoubro.com/pressreleases/2026/2026-01-21-larsen-toubro-vyoma-breaks-ground-on-40-mw-green-ai-ready-data-centre-in-navi-mumbai/"},
  chennai2: {t:"DCD: L&T breaks ground on second Chennai data centre (30 Oct 2026)", u:"https://www.datacenterdynamics.com/en/news/indias-lt-breaks-ground-on-second-chennai-data-center/"},
  dholera:  {t:"DD News: Gujarat MoU for 250 MW green AI data centre at Dholera (20 Feb 2026)", u:"https://ddnews.gov.in/en/gujarat-signs-mou-for-250-mw-green-ai-ready-data-centre-at-dholera-sir/"},
  e2e:      {t:"Business Standard: L&T to acquire 21% of E2E Networks (Nov 2024)", u:"https://business-standard.com/amp/companies/news/l-t-to-acquire-21-stake-in-ai-cloud-firm-e2e-network-in-rs-1-327-cr-deal-124110500432_1.html"},
  lteps:    {t:"L&T press release: L&T enters industrial electronics (24 Apr 2026)", u:"https://www.larsentoubro.com/pressreleases/2026/2026-04-24-lt-enters-industrial-electronics-segment"},
  eps5k:    {t:"Sahi: L&T commits ₹5,000 Cr to electronics (30 Jul 2026)", u:"https://www.sahi.com/news/l-t-commits-5-000-cr-to-electronics-and-wins-100b-150b-rupee-mega-contract-190-PE1_CORP"},
  evr:      {t:"L&T press release: LTEPS partners EVR Motors (27 May 2026)", u:"https://www.larsentoubro.com/pressreleases/2026/2026-05-27-lteps-partners-with-evr-motors-to-accelerate-next-gen-ev-traction-motor-development-in-india"},
  fujitsu:  {t:"L&T press release: L&T Semiconductor acquires Fujitsu General Electronics power module design assets (5 Sep 2025)", u:"https://www.larsentoubro.com/pressreleases/2025-09-05-lt-semiconductor-acquires-power-module-design-assets-of-fujitsu-general-electronics-of-japan/"},
  tata:     {t:"Entrepreneur: L&T Semiconductor and Tata Electronics partner (21 Sep 2026)", u:"https://india.entrepreneur.com/business-news/lt-semiconductor-and-tata-electronics-partner"},
  fab10b:   {t:"Business Standard: L&T Semiconductor eyes $10 billion fab (Jan 2025)", u:"https://www.business-standard.com/industry/news/l-t-semiconductor-eyes-10-billion-chip-gamble-125012301192_1.html"},
  budget:   {t:"PIB: Budget 2026-27 on AI data centres and semiconductors", u:"https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2221894&reg=3&lang=2"},
  ism2:     {t:"Business Standard: Semicon India 2.0 programme (22 Jul 2026)", u:"https://business-standard.com/industry/news/india-semicon-2-programme-chip-manufacturing-fabs-tech-126072200103_1.html"},
  ismlist:  {t:"Adda247: Semiconductor plants in India 2026 (list of approved projects)", u:"https://currentaffairs.adda247.com/semiconductor-plants-in-india-2026-complete-list-locations-and-manufacturing-details/"},
  ops:      {t:"EnergyMap IDCR: India data centre operator landscape (15 May 2026, data as of Q4 2025)", u:"https://www.energymap.in/idcr/operator-landscape"},
  outlook:  {t:"Outlook Business: India's data centre boom (14 Oct 2025)", u:"https://www.outlookbusiness.com/explainers/indias-data-centre-boom-adani-reliance-bharti-in-fast-lane-in-a-crowded-field"},
  msft:     {t:"Microsoft: US$17.5 billion investment in India (9 Dec 2025)", u:"https://news.microsoft.com/source/asia/2025/12/09/microsoft-invests-us17.5-billion-in-india-to-drive-ai-diffusion-at-population-scale/"},
  nvltn:    {t:"Inc42: NVIDIA to pick up 14% stake in L&T's AI infra arm (14 Dec 2026)", u:"https://inc42.com/buzz/nvidia-to-pick-up-14-stake-in-lts-ai-infra-arm-for-%e2%82%b9219-cr/"},
  amzn:     {t:"The Star: Amazon, Microsoft pledge US$52 billion for India (12 Dec 2025)", u:"https://www.thestar.com.my/business/business-news/2025/12/12/amazon-microsoft-pledge-us52bil-funding"}
};

/* ---------- Business map: public L&T entities relevant to the business ---------- */
var BUSINESS_UNITS = [
  {id:"vyoma", name:"Vyoma.AI (data centres & cloud)", icon:"fa-server",
   what:"Wholly owned. Houses L&T's colocation data centre and cloud business, previously L&T Cloudfiniti, rebranded Vyoma in 2025. Offers hyperscale colocation, sovereign cloud and GPU-as-a-Service.",
   facts:["Operates a 30 MW campus near Chennai (150 MVA live power, designed to scale to 250 MW) and a 2 MW site in Navi Mumbai",
          "Broke ground on 40 MW at Navi Mumbai (Jan 2026) and 52 MW at Chennai (Oct 2026)",
          "MoU with Gujarat for a 250 MW green AI data centre at Dholera (₹25,000 crore, Feb 2026)",
          "Data centre investment is reported under the Technology Platforms & Services (TPS) segment"],
   src:["q2fy27","chennai2","mahape","dholera","inc42"]},
  {id:"ltn", name:"LTN Compute (AI factory)", icon:"fa-microchip",
   what:"Vyoma.AI's AI compute subsidiary. NVIDIA agreed in Dec 2026 to take up to 14.04% for ₹218.6 crore; Vyoma keeps 85.96% and board control. Building an AI factory at the Chennai campus.",
   facts:["Planned 10,000+ NVIDIA B300 GPUs; management put the cost at about USD 750 million",
          "Long-term deployment agreement with US-based Together AI for a significant share of the capacity",
          "Commissioning targeted for January 2027",
          "Next: about 50 MW adjoining Sriperumbudur plus about 30 MW more, for 100+ MW of AI capacity in 1.5 to 2 years"],
   src:["q2fy27","together","nvltn"]},
  {id:"ltsct", name:"L&T Semiconductor Technologies (LTSCT)", icon:"fa-memory",
   what:"Wholly owned fabless chip design company. Focus on power, compute, connectivity and analog for automotive, industrial and energy markets.",
   facts:["Unveiled 40 products and platforms, including its first 1,200V silicon carbide MOSFET platform",
          "Partnership with Tata Electronics (Sep 2026) for fabrication and packaging of LTSCT chips in India",
          "Acquired Fujitsu General Electronics' power module design assets (Sep 2025)",
          "Management expects design sales with chips to start within one to two quarters of Oct 2026",
          "Has publicly floated a plan for a ~USD 10 billion fab (Jan 2025)"],
   src:["q2fy27","tata","fujitsu","fab10b"]},
  {id:"lteps", name:"L&T Electronic Products & Systems (LTEPS)", icon:"fa-bolt",
   what:"B2B industrial electronics business combining strategic electronics, power electronics, robotics and smart mobility. Manufacturing at Coimbatore, R&D in Bengaluru.",
   facts:["₹5,000 crore capex planned over five years; 40-acre greenfield campus at Coimbatore",
          "First order: 5 lakh EV traction motors for an electric two-wheeler maker; commercial production scheduled for Q3 FY27",
          "Initial battery energy storage (BESS) order; BESS assembly capacity being added at Kanchipuram",
          "EPS order book about ₹65 billion including defence electronics (Sep 2026)"],
   src:["lteps","eps5k","q2fy27","evr"]},
  {id:"e2e", name:"E2E Networks (associate stake)", icon:"fa-cloud",
   what:"Listed Indian GPU cloud provider. L&T invested about ₹1,407 crore for up to 21% in 2024.",
   facts:["Operates GPUs at the Chennai campus for client workloads",
          "Vyoma's MD sits on E2E's board as a non-executive director"],
   src:["e2e","inc42"]}
];

/* ---------- Headline KPIs ---------- */
var KPIS = [
  {k:"Live DC capacity", v:"~32 MW", sub:"30 MW Chennai + 2 MW Navi Mumbai", src:"chennai2", asof:"Oct 2026"},
  {k:"Under construction", v:"92 MW", sub:"40 MW Navi Mumbai + 52 MW Chennai", src:"chennai2", asof:"Oct 2026"},
  {k:"Stated target", v:"250+ MW", sub:"Across India; ~200 MW over five years per CFO", src:"chennai2", asof:"Oct 2026"},
  {k:"DC capex allocated", v:"₹10,000 cr", sub:"Under Lakshya 2031", src:"bt_dc", asof:"May 2026"},
  {k:"GPUs planned (Chennai)", v:"10,000+", sub:"NVIDIA B300, ~USD 750 mn, live Jan 2027", src:"q2fy27", asof:"Oct 2026"},
  {k:"Dholera MoU", v:"250 MW", sub:"₹25,000 crore green AI data centre", src:"dholera", asof:"Feb 2026"},
  {k:"LTEPS capex plan", v:"₹5,000 cr", sub:"Over five years, Coimbatore campus", src:"eps5k", asof:"Jul 2026"},
  {k:"EPS order book", v:"₹65 bn", sub:"Incl. defence electronics", src:"q2fy27", asof:"Sep 2026"}
];

var GROUP_CONTEXT = {
  asof:"Q2 FY27 (quarter to 30 Sep 2026)", src:"q2fy27r",
  rows:[["Revenue","₹78,750 cr","+16% YoY"],["PAT","₹5,202 cr","+33% YoY"],["Order inflow","₹1,47,665 cr","+28% YoY"],["Order book","₹8,53,514 cr","54% international"]],
  note:"FY27 guidance: order inflow and revenue growth of 10% to 12%. Data centres and semiconductor design sit in the Technology Platforms & Services (TPS) segment; EPS sits in Manufacturing & Products."
};

/* ---------- Milestones to watch ---------- */
var MILESTONES = [
  {d:"2026-12", t:"LTEPS EV traction motor commercial production (Q3 FY27)", src:"q2fy27"},
  {d:"2027-01", t:"LTN Compute AI factory (10,000+ B300 GPUs) commissioning target", src:"q2fy27"},
  {d:"2027-03", t:"LTSCT first design sales with chips expected (1 to 2 quarters from Oct 2026)", src:"q2fy27"},
  {d:"2028-06", t:"100+ MW AI capacity at Chennai (1.5 to 2 years from Oct 2026)", src:"q2fy27"}
];

/* ---------- Trackers (team can add/edit rows in the app) ---------- */
var TRACKERS = {
  capacity: {
    label:"Capacity tracker", icon:"fa-industry",
    hint:"India data centre operators by operational and pipeline IT capacity. Add a row when someone announces a new campus.",
    cols:[{k:"operator",label:"Operator"},{k:"parent",label:"Parent"},{k:"live_mw",label:"Live MW",type:"num"},{k:"pipe_mw",label:"Pipeline MW",type:"num"},{k:"cities",label:"Key locations"},{k:"asof",label:"As of"},{k:"src",label:"Source",type:"src"}],
    rows:[
      {id:"c1",operator:"Vyoma.AI (L&T)",parent:"Larsen & Toubro",live_mw:32,pipe_mw:342,cities:"Chennai, Navi Mumbai, Dholera (MoU)",asof:"Oct 2026",src:"chennai2"},
      {id:"c2",operator:"STT GDC India",parent:"ST Telemedia (Singapore)",live_mw:400,pipe_mw:550,cities:"10 cities",asof:"Q4 2025",src:"ops"},
      {id:"c3",operator:"NTT GDC India",parent:"NTT (Japan)",live_mw:265,pipe_mw:550,cities:"Mumbai and 4 more",asof:"Q4 2025",src:"ops"},
      {id:"c4",operator:"Sify Technologies",parent:"Sify",live_mw:188,pipe_mw:350,cities:"Noida-led, 6 cities",asof:"Q4 2025",src:"ops"},
      {id:"c5",operator:"CtrlS Datacenters",parent:"CtrlS",live_mw:130,pipe_mw:600,cities:"Hyderabad-led, 8 cities",asof:"Q4 2025",src:"ops"},
      {id:"c6",operator:"Nxtra by Airtel",parent:"Bharti Airtel / Carlyle",live_mw:130,pipe_mw:400,cities:"14 core + 120 edge",asof:"Q4 2025",src:"ops"},
      {id:"c7",operator:"Yotta Infrastructure",parent:"Hiranandani Group",live_mw:80,pipe_mw:500,cities:"4 cities",asof:"Q4 2025",src:"ops"},
      {id:"c8",operator:"Equinix India",parent:"Equinix (US)",live_mw:60,pipe_mw:100,cities:"Mumbai, Chennai",asof:"Q4 2025",src:"ops"},
      {id:"c9",operator:"AdaniConneX",parent:"Adani / EdgeConneX",live_mw:50,pipe_mw:2000,cities:"6 cities incl. Visakhapatnam",asof:"Q4 2025",src:"ops"},
      {id:"c10",operator:"Colt DCS",parent:"Fidelity International",live_mw:45,pipe_mw:100,cities:"Mumbai, Navi Mumbai",asof:"Q4 2025",src:"ops"},
      {id:"c11",operator:"Reliance (Jamnagar AI DC)",parent:"Reliance Industries",live_mw:"",pipe_mw:3000,cities:"Jamnagar",asof:"Oct 2025",src:"outlook"},
      {id:"c12",operator:"TCS (AI & sovereign cloud)",parent:"Tata Consultancy Services",live_mw:"",pipe_mw:1000,cities:"Not disclosed",asof:"Oct 2025",src:"outlook"}
    ]
  },
  deals: {
    label:"Deals & partnerships", icon:"fa-handshake",
    hint:"Deals, MoUs, acquisitions and partnerships by L&T's electronics and data centre businesses, and by key peers.",
    cols:[{k:"date",label:"Date",type:"date"},{k:"entity",label:"L&T entity / company"},{k:"counterparty",label:"Counterparty"},{k:"type",label:"Type"},{k:"detail",label:"What happened"},{k:"value",label:"Value"},{k:"src",label:"Source",type:"src"}],
    rows:[
      {id:"d1",date:"2024-11",entity:"L&T",counterparty:"E2E Networks",type:"Equity stake",detail:"Up to 21% stake in GPU cloud provider",value:"₹1,407 cr",src:"e2e"},
      {id:"d2",date:"2025-09-05",entity:"LTSCT",counterparty:"Fujitsu General Electronics",type:"Acquisition (assets)",detail:"Power module design assets",value:"Not disclosed",src:"fujitsu"},
      {id:"d3",date:"2026-01-21",entity:"Vyoma",counterparty:"Navi Mumbai (Mahape)",type:"Groundbreaking",detail:"40 MW green, AI-ready data centre",value:"",src:"mahape"},
      {id:"d4",date:"2026-02-20",entity:"Vyoma",counterparty:"Government of Gujarat",type:"MoU",detail:"250 MW green AI data centre at Dholera SIR",value:"₹25,000 cr",src:"dholera"},
      {id:"d5",date:"2026-04-24",entity:"LTEPS",counterparty:"",type:"Business launch",detail:"Entry into B2B industrial electronics; manufacturing starts at Coimbatore",value:"",src:"lteps"},
      {id:"d6",date:"2026-05",entity:"Vyoma",counterparty:"NVIDIA",type:"MoU",detail:"Capacity for large customers, per CFO on Q4 FY26 call",value:"",src:"bt_dc"},
      {id:"d7",date:"2026-05-27",entity:"LTEPS",counterparty:"EVR Motors",type:"Partnership",detail:"Next-generation EV traction motor development",value:"",src:"evr"},
      {id:"d8",date:"2026-07",entity:"LTEPS",counterparty:"Electric two-wheeler OEM",type:"Order",detail:"5 lakh EV traction motors (first order)",value:"",src:"eps5k"},
      {id:"d9",date:"2026-08-13",entity:"LTN Compute",counterparty:"Together AI",type:"Order / partnership",detail:"AI factory with 10,000 NVIDIA B300 GPUs at Chennai",value:"Mega order",src:"together"},
      {id:"d10",date:"2026-09-21",entity:"LTSCT",counterparty:"Tata Electronics",type:"Partnership",detail:"Fabrication and packaging of LTSCT chips in India",value:"",src:"tata"},
      {id:"d11",date:"2026-10-30",entity:"Vyoma",counterparty:"Chennai",type:"Groundbreaking",detail:"52 MW second facility at Chennai AI factory campus",value:"",src:"chennai2"},
      {id:"d13",date:"2026-12-14",entity:"LTN Compute",counterparty:"NVIDIA",type:"Minority investment",detail:"NVIDIA to take up to 14.04% via preferential allotment; Vyoma also invests ₹1,238.5 cr",value:"₹218.6 cr",src:"nvltn"},
      {id:"d12",date:"2026",entity:"L&T",counterparty:"Vyoma.AI",type:"Internal transfer",detail:"Data centre and cloud business transferred to Vyoma.AI",value:"₹1,400 cr",src:"inc42"}
    ]
  },
  policy: {
    label:"Policy & incentives", icon:"fa-landmark",
    hint:"Central and state schemes that change the economics of data centres, semiconductors and electronics.",
    cols:[{k:"name",label:"Policy"},{k:"level",label:"Level"},{k:"area",label:"Area"},{k:"what",label:"What it does"},{k:"status",label:"Status"},{k:"relevance",label:"Why it matters to us"},{k:"src",label:"Source",type:"src"}],
    rows:[
      {id:"p1",name:"Cloud tax holiday (Budget 2026-27)",level:"Central",area:"Data centres",what:"Tax holiday until 2047 for foreign companies serving global customers from Indian data centres; 15% cost safe harbour for related Indian DC providers",status:"Announced Feb 2026",relevance:"Makes Indian colocation attractive to foreign hyperscalers and AI clouds such as Together AI",src:"budget"},
      {id:"p2",name:"Semicon India Programme 2.0 (ISM 2.0)",level:"Central",area:"Semiconductors",what:"₹1.27 lakh crore outlay; chip design, equipment and materials, fabs, ATMP/OSAT, R&D, talent",status:"Cabinet approved 15 Jul 2026",relevance:"Design-linked support for LTSCT; incentives for any future fab or packaging move",src:"ism2"},
      {id:"p3",name:"Electronics Component Manufacturing Scheme (ECMS)",level:"Central",area:"Electronics",what:"Allocation raised from about ₹22,000 crore to ₹40,000 crore; 149 applications received",status:"Budget 2026-27",relevance:"Component incentives relevant to LTEPS power electronics and BESS",src:"budget"},
      {id:"p4",name:"ISM budget line FY27",level:"Central",area:"Semiconductors",what:"₹1,000 crore provided for FY 2026-27",status:"Budget 2026-27",relevance:"Signals near-term disbursement pace",src:"budget"},
      {id:"p5",name:"Gujarat: Dholera SIR",level:"State",area:"Data centres",what:"State MoU for a 250 MW green AI data centre",status:"MoU Feb 2026",relevance:"Land and power for Vyoma's next large campus",src:"dholera"}
    ]
  },
  semis: {
    label:"Semiconductor projects in India", icon:"fa-microchip",
    hint:"Government-approved fab, ATMP and OSAT projects. Use it to map partners, suppliers and competitors for LTSCT.",
    cols:[{k:"company",label:"Company"},{k:"type",label:"Type"},{k:"location",label:"Location"},{k:"invest",label:"Investment"},{k:"status",label:"Status"},{k:"src",label:"Source",type:"src"}],
    rows:[
      {id:"s1",company:"Micron Technology",type:"ATMP",location:"Sanand, Gujarat",invest:"₹22,516 cr",status:"Commercial production began 2026",src:"ismlist"},
      {id:"s2",company:"Tata Electronics + PSMC",type:"Silicon fab",location:"Dholera, Gujarat",invest:"₹91,526 cr",status:"Under construction",src:"ismlist"},
      {id:"s3",company:"Tata Semiconductor Assembly & Test",type:"OSAT",location:"Morigaon, Assam",invest:"₹27,120 cr",status:"Under construction",src:"ismlist"},
      {id:"s4",company:"CG Power + Renesas + Stars",type:"OSAT",location:"Sanand, Gujarat",invest:"₹7,584 cr",status:"Commercial production from Jul 2026",src:"ismlist"},
      {id:"s5",company:"Kaynes Semicon",type:"OSAT",location:"Sanand, Gujarat",invest:"₹3,307 cr",status:"Inaugurated Mar 2026",src:"ismlist"},
      {id:"s6",company:"HCL–Foxconn JV",type:"Display driver ICs",location:"Jewar, Uttar Pradesh",invest:"₹3,706 cr",status:"Approved",src:"ismlist"},
      {id:"s7",company:"SiCSem",type:"SiC fab + packaging",location:"Bhubaneswar, Odisha",invest:"₹2,066 cr",status:"Approved",src:"ismlist"},
      {id:"s8",company:"3D Glass Solutions",type:"Advanced packaging",location:"Bhubaneswar, Odisha",invest:"₹1,943 cr",status:"Approved",src:"ismlist"},
      {id:"s9",company:"CDIL",type:"Discrete power devices",location:"Mohali, Punjab",invest:"₹117 cr",status:"Expanding",src:"ismlist"},
      {id:"s10",company:"ASIP Technologies",type:"OSAT",location:"Andhra Pradesh",invest:"₹480 cr",status:"Approved",src:"ismlist"},
      {id:"s11",company:"Crystal Matrix + Suchi Semicon",type:"Compound fab/ATMP + OSAT",location:"Dholera and Surat, Gujarat",invest:"₹3,936 cr (combined)",status:"Approved May 2026",src:"ismlist"}
    ]
  },
  demand: {
    label:"Demand signals", icon:"fa-chart-line",
    hint:"Hyperscaler, AI and enterprise moves that create or shift demand for capacity, chips and power electronics.",
    cols:[{k:"date",label:"Date",type:"date"},{k:"who",label:"Who"},{k:"signal",label:"Signal"},{k:"scale",label:"Scale"},{k:"implication",label:"Implication"},{k:"src",label:"Source",type:"src"}],
    rows:[
      {id:"m1",date:"2025-10",who:"Market (Jefferies)",signal:"India capacity to grow from ~1.7 GW to ~8 GW by 2030",scale:"~$30 bn facility capex",implication:"Room for new entrants, but pipelines are crowded",src:"outlook"},
      {id:"m2",date:"2025-10",who:"Google + AdaniConneX",signal:"AI data centre campus at Visakhapatnam",scale:"~$15 bn, 2026–2030",implication:"Hyperscaler building with a partner, not leasing from colocation",src:"outlook"},
      {id:"m3",date:"2025-10",who:"Reliance",signal:"3 GW AI data centre at Jamnagar",scale:"Not disclosed",implication:"Captive scale competitor with own power",src:"outlook"},
      {id:"m4",date:"2025-12-09",who:"Microsoft",signal:"Investment in India cloud and AI infrastructure",scale:"US$17.5 bn by 2029",implication:"Capacity demand in Indian cloud regions",src:"msft"},
      {id:"m5",date:"2025-12",who:"Amazon",signal:"Investment in India including AWS",scale:"US$35 bn by 2030",implication:"Capacity demand; build-own vs lease is the question",src:"amzn"},
      {id:"m6",date:"2026-02-01",who:"Government of India",signal:"Cloud tax holiday; ~$70 bn DC investment underway, ~$90 bn announced",scale:"Until 2047",implication:"Foreign AI clouds may land capacity in India",src:"budget"},
      {id:"m7",date:"2026-08-13",who:"Together AI",signal:"Anchor customer for LTN Compute AI factory",scale:"10,000 B300 GPUs",implication:"Validates GPU-as-a-Service; concentration risk",src:"together"}
    ]
  },
  library: {
    label:"Library stories", icon:"fa-book-open",
    hint:"Newspaper stories found through the IIM Lucknow library (PressReader). Headline, paper, date and a short summary in our own words only; never paste article text. Links open for anyone with library or PressReader access.",
    cols:[{k:"date",label:"Date",type:"date"},{k:"publication",label:"Publication"},{k:"headline",label:"Headline"},{k:"summary",label:"Summary (own words)"},{k:"link",label:"Link",type:"src"}],
    rows:[
      {id:"lib1",date:"2026-12-15",publication:"The Hindu; Mint",headline:"Nvidia invests $24 mn in AI infrastructure unit of L&T",summary:"NVIDIA takes a minority stake in LTN Compute alongside a larger top-up from Vyoma.AI, which keeps majority ownership and control.",link:"https://www.pressreader.com/search/all?query=Nvidia%20invests%20%2424%20mn%20in%20AI%20infrastructure%20unit%20of%20L%26T&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib2",date:"2026-12-26",publication:"Mint",headline:"TCS, TPG step up data centre bet with \u20b9850 crore infusion",summary:"TCS and its investor partner TPG put more money into their data centre venture, a sign that IT services firms are building capacity too.",link:"https://www.pressreader.com/search/all?query=TCS%2C%20TPG%20step%20up%20data%20centre%20bet%20with%20%E2%82%B9850%20crore%20infusion&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib3",date:"2026-12-28",publication:"The Straits Times",headline:"India weighs costs amid AI data centre boom",summary:"A look at India's AI data centre build-out and the early strains it is creating.",link:"https://www.pressreader.com/search/all?query=India%20weighs%20costs%20amid%20AI%20data%20centre%20boom&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib4",date:"2026-12-29",publication:"Tribune India (ANI)",headline:"Nearly 40% of India's data centre capacity is concentrated in water-stressed states: Report",summary:"A report finds a large share of Indian capacity sits in states short of water, which raises cooling and siting questions.",link:"https://www.pressreader.com/search/all?query=Nearly%2040%25%20of%20India%27s%20data%20centre%20capacity%20is%20concentrated%20in%20water-stressed%20states%3A%20Report&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib5",date:"2026-12-30",publication:"Mint; BusinessLine; Deccan Chronicle",headline:"India's data centre capacity to double to 3.85GW by Mar 2029: Icra",summary:"ICRA expects operational capacity to roughly double by March 2029, driven by hyperscale demand.",link:"https://www.pressreader.com/search/all?query=India%27s%20data%20centre%20capacity%20to%20double%20to%203.85GW%20by%20Mar%202029%3A%20Icra&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib6",date:"2026-12-30",publication:"BusinessLine",headline:"Rise in data centres raises questions about resource use and environmental impact",summary:"Explores the power, water and land demands that come with India's data centre growth.",link:"https://www.pressreader.com/search/all?query=Rise%20in%20data%20centres%20raises%20questions%20about%20resource%20use%20and%20environmental%20impact&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib7",date:"2026-12-30",publication:"Mint",headline:"AdaniConneX secures $65 mn in fresh funds",summary:"Adani Enterprises and EdgeConneX put fresh equity into their data centre joint venture.",link:"https://www.pressreader.com/search/all?query=AdaniConneX%20secures%20%2465%20mn%20in%20fresh%20funds&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib8",date:"2026-12-30",publication:"Deccan Chronicle",headline:"MP seeks sops for AI, chipmaking in Budget",summary:"A call for Budget incentives for AI computing infrastructure, semiconductor manufacturing and data centres.",link:"https://www.pressreader.com/search/all?query=MP%20seeks%20sops%20for%20AI%2C%20chipmaking%20in%20Budget&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib9",date:"2026-12-25",publication:"Business Standard",headline:"A trusted partner",summary:"An editorial on India's place outside the latest US export-control blacklist and what it means for access to advanced technology.",link:"https://www.pressreader.com/search/all?query=A%20trusted%20partner&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib10",date:"2026-12-27",publication:"The Hindu",headline:"Chips are fast rolling out; now India has to build an industry",summary:"Argues that 2026 turned semiconductor approvals into output, and that the next step is a full industry around them.",link:"https://www.pressreader.com/search/all?query=Chips%20are%20fast%20rolling%20out%3B%20now%20India%20has%20to%20build%20an%20industry&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib11",date:"2026-12-29",publication:"BusinessLine",headline:"SASTRA deemed university, Nirji Semicon ink pact",summary:"A university and a chip firm sign an MoU on product development, skills and market access in the semiconductor value chain.",link:"https://www.pressreader.com/search/all?query=SASTRA%20deemed%20university%2C%20Nirji%20Semicon%20ink%20pact&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib12",date:"2026-12-30",publication:"The Pioneer",headline:"Silicon sovereignty can't be borrowed",summary:"An opinion piece on US semiconductor export controls and why India needs its own capability.",link:"https://www.pressreader.com/search/all?query=Silicon%20sovereignty%20can%27t%20be%20borrowed&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib13",date:"2026-12-28",publication:"The Free Press Journal",headline:"Global chip race could accelerate India's AI",summary:"Links new memory chip production abroad to faster AI adoption in India.",link:"https://www.pressreader.com/search/all?query=Global%20chip%20race%20could%20accelerate%20India%27s%20AI&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib14",date:"2026-12-29",publication:"The Free Press Journal",headline:"Computer, laptop prices fall up to 15 percent in 15 days",summary:"PC and laptop prices are easing after two years of high memory and component costs.",link:"https://www.pressreader.com/search/all?query=Computer%2C%20laptop%20prices%20fall%20up%20to%2015%20percent%20in%2015%20days&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib15",date:"2026-12-26",publication:"Business Standard",headline:"From laboratories to markets: Hard road for deeptech",summary:"On the difficulty Indian deeptech ventures, including chip makers, face in moving from labs to sales.",link:"https://www.pressreader.com/search/all?query=From%20laboratories%20to%20markets%3A%20Hard%20road%20for%20deeptech&in=ALL",via:"PressReader (IIM Lucknow library)"},
      {id:"lib16",date:"2026-12-30",publication:"BusinessLine",headline:"Industrial inputs, capital goods top India's imports from China",summary:"Shows India's import dependence on China for capital goods and intermediate inputs, relevant to electronics supply chains.",link:"https://www.pressreader.com/search/all?query=Industrial%20inputs%2C%20capital%20goods%20top%20India%27s%20imports%20from%20China&in=ALL",via:"PressReader (IIM Lucknow library)"}
    ]
  },
  risks: {
    label:"Risk register", icon:"fa-triangle-exclamation",
    hint:"Principal risks for the electronics and data centre businesses. Likelihood and impact are 1 (low) to 5 (high); edit them as your team's view changes.",
    cols:[{k:"risk",label:"Risk"},{k:"area",label:"Area"},{k:"l",label:"Likelihood",type:"num"},{k:"i",label:"Impact",type:"num"},{k:"driver",label:"What drives it"},{k:"mitigation",label:"Mitigation / what to watch"},{k:"owner",label:"Owner"}],
    rows:[
      {id:"r1",risk:"Power availability and tariff",area:"Data centres",l:4,i:5,driver:"AI racks need far more power; grid connection timelines",mitigation:"Track state power policies, green PPAs and substation readiness at each site",owner:""},
      {id:"r2",risk:"GPU obsolescence and financing",area:"AI compute",l:4,i:4,driver:"About USD 750 mn for 10,000 B300 GPUs; new generations every 12–18 months",mitigation:"Contract length vs depreciation; watch NVIDIA roadmap and resale values",owner:""},
      {id:"r3",risk:"Customer concentration",area:"AI compute",l:3,i:4,driver:"A large share of capacity committed to one anchor customer",mitigation:"Pipeline of sovereign, enterprise and other AI cloud customers",owner:""},
      {id:"r4",risk:"Hyperscalers build their own",area:"Data centres",l:3,i:4,driver:"Google–Adani, Reliance and others build captive campuses",mitigation:"Build-to-suit and powered-shell offers; track hyperscaler site choices",owner:""},
      {id:"r5",risk:"Oversupply and price pressure",area:"Data centres",l:3,i:3,driver:"Operator pipelines far exceed today's live capacity",mitigation:"Watch absorption and lease rates by city in the capacity tracker",owner:""},
      {id:"r6",risk:"Cooling and density retrofit",area:"Data centres",l:3,i:3,driver:"Chennai facility was designed for ~12.5 kW racks; AI needs liquid cooling",mitigation:"Track liquid cooling vendors and retrofit cost per MW",owner:""},
      {id:"r7",risk:"Export controls and supply chain",area:"AI compute / Semis",l:2,i:5,driver:"US rules on advanced GPUs and chip tools can change quickly",mitigation:"Monitor US Commerce actions and supplier allocations",owner:""},
      {id:"r8",risk:"Long design-win cycles",area:"Semiconductors",l:4,i:3,driver:"Automotive and industrial chips take years from design win to volume",mitigation:"Track design wins and partner announcements by quarter",owner:""},
      {id:"r9",risk:"Fab capital intensity",area:"Semiconductors",l:3,i:5,driver:"A publicly floated ~USD 10 bn fab plan would need large subsidy and partners",mitigation:"Follow ISM 2.0 approvals and foundry partnerships",owner:""},
      {id:"r10",risk:"Import competition in EV and BESS electronics",area:"Electronics",l:4,i:3,driver:"Low-cost imported motors, inverters and battery packs",mitigation:"Localisation incentives (ECMS), cost roadmap, OEM partnerships",owner:""},
      {id:"r11",risk:"Execution timing",area:"All",l:3,i:4,driver:"AI factory commissioning targeted Jan 2027; new campuses in parallel",mitigation:"Milestone tracker; vendor lead times",owner:""},
      {id:"r12",risk:"Talent",area:"All",l:3,i:3,driver:"Scarce chip design, GPU ops and DC engineering talent",mitigation:"Track hiring, campus and partner programmes",owner:""}
    ]
  }
};

/* ---------- Seed news (shown alongside the automatic feed) ---------- */
var SEED_NEWS = [
  {id:"sn1",title:"Vyoma.AI breaks ground on 52 MW AI-ready data centre in Chennai",url:SRC.chennai2.u,source:"DCD",date:"2026-10-30"},
  {id:"sn2",title:"L&T Q2 FY27: net profit up 33% to ₹5,202 crore; order intake up 28%",url:SRC.q2fy27r.u,source:"Upstox",date:"2026-10-27"},
  {id:"sn3",title:"L&T Semiconductor and Tata Electronics partner to expand domestic chip manufacturing",url:SRC.tata.u,source:"Entrepreneur",date:"2026-09-21"},
  {id:"sn4",title:"L&T secures mega order with Together AI to build India's largest NVIDIA B300 AI factory",url:SRC.together.u,source:"Larsen & Toubro",date:"2026-08-13"},
  {id:"sn5",title:"L&T commits ₹5,000 crore to electronics",url:SRC.eps5k.u,source:"Sahi",date:"2026-07-30"},
  {id:"sn6",title:"Cabinet approves Semicon India Programme 2.0",url:SRC.ism2.u,source:"Business Standard",date:"2026-07-22"},
  {id:"sn7",title:"LTEPS partners with EVR Motors on next-gen EV traction motors",url:SRC.evr.u,source:"Larsen & Toubro",date:"2026-05-27"},
  {id:"sn8",title:"What is L&T's ₹100-billion data centre business model?",url:SRC.bt_dc.u,source:"Business Today",date:"2026-05-12"},
  {id:"sn9",title:"L&T enters industrial electronics segment",url:SRC.lteps.u,source:"Larsen & Toubro",date:"2026-04-24"},
  {id:"sn10",title:"Gujarat signs MoU for 250 MW green AI-ready data centre at Dholera SIR",url:SRC.dholera.u,source:"DD News",date:"2026-02-20"},
  {id:"sn11",title:"Budget 2026-27 lays foundation for AI data centres and semiconductor ecosystem",url:SRC.budget.u,source:"PIB",date:"2026-02-01"},
  {id:"sn12",title:"L&T Vyoma breaks ground on 40 MW green AI-ready data centre in Navi Mumbai",url:SRC.mahape.u,source:"Larsen & Toubro",date:"2026-01-21"}
];
