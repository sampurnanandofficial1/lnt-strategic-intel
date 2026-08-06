/* ═══════════════════════════════════════════════════════════════
   L&T STRATEGIC INTELLIGENCE PLATFORM — DATA LAYER
   Every value below is extracted from the L&T Integrated Annual
   Report 2025-26 (public). "p" = printed page number in that report.
   Source: https://investors.larsentoubro.com/Annual-Reports-Archives.aspx
   ═══════════════════════════════════════════════════════════════ */

var AR_URL = "https://investors.larsentoubro.com/Annual-Reports-Archives.aspx";

/* ---------- Group headline financials (Consolidated, FY2025-26) ---------- */
var GROUP_KPI = [
  {k:"Order Inflow",        v:"4,35,590", u:"cr", d:"+22.1% YoY \u00b7 highest in Company history", p:"p.45", cls:"kpi-accent", icon:"\uD83D\uDCE5"},
  {k:"Order Book",          v:"7,40,327", u:"cr", d:"+27.8% YoY \u00b7 record level", p:"p.46", cls:"kpi-gold", icon:"\uD83D\uDCE6"},
  {k:"Revenue",             v:"2,85,874", u:"cr", d:"+11.8% YoY", p:"p.46", cls:"kpi-purple", icon:"\uD83D\uDCC8"},
  {k:"Profit After Tax",    v:"16,084",   u:"cr", d:"+7.0% YoY", p:"p.48", cls:"kpi-green", icon:"\uD83D\uDCB0"}
];

var GROUP_KPI_2 = [
  {k:"EBITDA Margin",       v:"10.2", u:"%",  d:"Operating profit \u20b929,151 cr, +10.3% YoY", p:"p.47"},
  {k:"Basic EPS",           v:"116.93", u:"\u20b9", d:"vs \u20b9109.36 in FY2024-25", p:"p.48"},
  {k:"Net Worth",           v:"1,09,290", u:"cr", d:"+\u20b911,634 cr vs 31-Mar-2025", p:"p.48"},
  {k:"RONW",                v:"15.5", u:"%",  d:"vs 16.3% \u2014 impacted by one-time gratuity revision (New Labour Codes)", p:"p.48"},
  {k:"Gearing",             v:"0.35", u:":1", d:"improved from 0.60:1", p:"p.46"},
  {k:"Cash Flow from Ops",  v:"16,741", u:"cr", d:"vs \u20b99,151 cr previous year", p:"p.46"}
];

/* ---------- Geographic mix ---------- */
var GEO_MIX = {
  inflow:    {dom:42, intl:58, domAbs:184512, intlAbs:251078, p:"p.45"},
  orderbook: {dom:48, intl:52, domAbs:357918, intlAbs:382409, p:"p.46"},
  revenue:   {dom:46, intl:54, domAbs:132136, intlAbs:153738, p:"p.46"}
};

/* ---------- Segment-wise Revenue & PBIT (Consolidated, \u20b9 cr) ---------- */
var SEGMENTS = [
  {n:"Infrastructure Projects", rev26:135345, rev25:131315, pbit26:7760, pbit25:6921, inflow26:199064, ob26:422562},
  {n:"Energy Projects",         rev26:54889,  rev25:40677,  pbit26:3374, pbit25:3178, inflow26:136921, ob26:258472},
  {n:"Hi-Tech Manufacturing",   rev26:14489,  rev25:10181,  pbit26:2105, pbit25:1459, inflow26:8366,   ob26:35312},
  {n:"IT & Technology Services",rev26:53947,  rev25:48453,  pbit26:8634, pbit25:7682, inflow26:53497,  ob26:null},
  {n:"Financial Services",      rev26:17283,  rev25:15194,  pbit26:4032, pbit25:3491, inflow26:17283,  ob26:null},
  {n:"Development Projects",    rev26:5119,   rev25:5389,   pbit26:539,  pbit25:716,  inflow26:5103,   ob26:null},
  {n:"Others",                  rev26:7978,   rev25:7816,   pbit26:2086, pbit25:1935, inflow26:15355,  ob26:23981}
];
var SEG_SRC = {rev:"p.47", pbit:"p.48", inflow:"p.45", ob:"p.46"};

/* ---------- Segment narratives ---------- */
var SEGMENT_NOTES = [
  {n:"Infrastructure Projects", p:"p.49", pts:[
    "Revenue \u20b91,35,345 cr, moderate growth of 3.1% \u2014 lower growth mainly due to Water & Effluent Treatment, impacted by customer project funding constraints.",
    "Operating margin improved to 6.9% from 6.4% on execution cost-savings across many sites.",
    "International revenue 44% of segment total (41% prior year); share of West Asia in international order inflow rose to 79% from 69%.",
    "Funds employed \u20b921,814 cr, down 12.8% on favourable working capital movement."
  ]},
  {n:"Energy Projects", p:"p.83", pts:[
    "Order inflows \u20b91,36,921 cr, up 56.4% \u2014 driven by receipt of several ultra-mega orders across Hydrocarbon verticals.",
    "Revenue \u20b954,889 cr, up 34.9%, on strong pick-up in execution momentum.",
    "Hydrocarbon business reorganised into three units \u2014 Onshore, Offshore and Offshore Wind \u2014 to deepen domain specialisation."
  ]},
  {n:"Hi-Tech Manufacturing", p:"p.94", pts:[
    "Revenue \u20b914,489 cr, up 42.3% \u2014 the fastest-growing segment by revenue growth rate.",
    "Order inflow \u20b98,366 cr, down 54.2% against a high base in the prior year.",
    "Operating margin 16.7% (from 17.3%), reflecting stage of execution and job mix.",
    "International share of order inflow rose to 32% from 21%."
  ]},
  {n:"IT & Technology Services", p:"p.106", pts:[
    "Segment operating margin steady at 19.5%.",
    "International revenue unchanged at 91% of segment total.",
    "Funds employed \u20b938,815 cr, up 2.9%, reflecting higher investible surplus.",
    "LTIMindtree rebranded as LTM Limited, repositioned as an AI-centric \u2018Business Creativity Partner\u2019."
  ]},
  {n:"Development Projects", p:"p.141", pts:[
    "Revenue \u20b95,119 cr, down 5.0% \u2014 attributable to lower Plant Load Factor at Nabha Power and the Hyderabad Metro position.",
    "Segment PBIT declined as the prior year included a higher gain on sale of commercial property at Hyderabad Metro."
  ]},
  {n:"Others", p:"p.157", pts:[
    "Includes Realty, Construction Equipment & Industrial Products Design & Development (CE&IPDD), Smart Infrastructure, and e-commerce/digital platforms & data centres.",
    "CE&IPDD comprises the Construction & Mining Machinery (CMM) division and the Industrial Products Design & Development (IPDD) division."
  ]}
];

/* ---------- Standalone (Note 40, \u20b9 cr) ---------- */
var STANDALONE = {
  src:"p.548",
  rows:[
    {n:"Infrastructure Projects", r26:107442.62, r25:105100.36},
    {n:"Energy Projects",         r26:28530.88,  r25:24042.96},
    {n:"Hi-Tech Manufacturing",   r26:13979.45,  r25:10112.86},
    {n:"Others",                  r26:4687.27,   r25:4624.29}
  ],
  total26:153680.17, total25:142509.01,
  orderInflow26:290574, orderInflow25:239336, orderInflowSrc:"p.47",
  orderBook:613235, orderBookSrc:"p.176"
};

/* ---------- Group structure (p.18-19) ---------- */
var ORG_STRUCTURE = {
  "Infrastructure & Construction": {head:"S. V. Desai", ics:[
    {n:"Heavy Civil Infrastructure", h:"Koneru Bhavani", seg:"Infrastructure Projects"},
    {n:"Transportation Infrastructure", h:"R. K. Bansal", seg:"Infrastructure Projects"},
    {n:"Buildings & Factories", h:"Sthaladipti Saha", seg:"Infrastructure Projects"},
    {n:"Minerals & Metals", h:"T. Kumaresan", seg:"Infrastructure Projects"},
    {n:"Renewables", h:"A. Ravindran", seg:"Infrastructure Projects"},
    {n:"Power Transmission & Distribution", h:"Joji Sebastian", seg:"Infrastructure Projects"},
    {n:"Water & Effluent Treatment", h:"E. P. Sajit / S. Giridharan", seg:"Infrastructure Projects"}
  ]},
  "Energy": {head:"Subramanian Sarma", ics:[
    {n:"Hydrocarbon Onshore", h:"E. S. Sathyanarayanan", seg:"Energy Projects"},
    {n:"Hydrocarbon Offshore", h:"Parthasarathi Chatterjee", seg:"Energy Projects"},
    {n:"Offshore Windfarm", h:"Kaustuv Bagchi", seg:"Energy Projects"},
    {n:"CarbonLite Solutions", h:"S. K. Narang", seg:"Energy Projects"},
    {n:"Green & Clean Energy", h:"Derek M. Shah", seg:"Energy Projects"}
  ]},
  "Hi-Tech Manufacturing": {head:"", ics:[
    {n:"Heavy Engineering & Manufacturing", h:"Anil V. Parab", seg:"Hi-Tech Manufacturing"},
    {n:"Construction, Mining & Machinery", h:"Falgun Chokshi", seg:"Others", hl:true, deep:true,
     sub:"Incl. L&T Valves, Rubber Processing Machinery, L&T Construction Equipment, L&T Special Steels & Heavy Forgings"},
    {n:"Precision Engineering & Systems", h:"Arun Ramchandani", seg:"Hi-Tech Manufacturing"}
  ]},
  "IT & Other Businesses": {head:"", ics:[
    {n:"LTM Limited (LTIMindtree)", h:"Venu Lambu", seg:"IT & Technology Services"},
    {n:"L&T Technology Services", h:"Amit Chadha", seg:"IT & Technology Services"},
    {n:"Larsen & Toubro Vyoma (Data Centres)", h:"", seg:"IT & Technology Services"},
    {n:"L&T-SuFin / EduTech / Semiconductor Technologies", h:"", seg:"IT & Technology Services"},
    {n:"Hyderabad Metro", h:"K. V. B. Reddy", seg:"Development Projects"},
    {n:"Nabha Power", h:"Rajesh Kumar", seg:"Development Projects"},
    {n:"L&T Realty", h:"Anupam Kumar", seg:"Others"},
    {n:"L&T Finance", h:"Sudipta Roy", seg:"Financial Services"}
  ]}
};

var GROUP_ENTITIES = {subs:90, assoc:5, jv:9, jointOps:35, src:"p.42"};

/* ---------- Lakshya 2026 scorecard (p.29-30) ---------- */
var LAKSHYA26 = [
  {so:"SO-I", t:"Value-accretive growth of current businesses",
   m:"Revenue growth; composition of Services in total revenues",
   perf:"Group revenues \u20b92,85,874 cr (12% YoY). Services businesses grew 12% YoY with a stable 26% share of revenues."},
  {so:"SO-II", t:"Scaling up digital and e-commerce businesses",
   m:"Growth of Digital & E-commerce businesses",
   perf:"L&T Vyoma data centre capacity reached 26 MW (Chennai, Panvel); 36 MW AI-ready green data centre under development at Mahape. Sovereign cloud platform launched. LTSCT acquired power module design assets from Fujitsu General Electronics and partnered Hon Young Semiconductor (Foxconn) for SiC. SuFin Limited incorporated; business transferred 1 April 2026."},
  {so:"SO-III", t:"Developing offerings to ride the Energy Transition wave",
   m:"Size of Green Portfolio; new business offerings developed",
   perf:"Green Business share \u20b9787 billion = 51% of standalone revenues (53% prior year). L&T Energy GreenTech partnering ITOCHU for a 300 KTPA green ammonia facility at Kandla, Gujarat."},
  {so:"SO-IV", t:"Divestment of non-core businesses",
   m:"Businesses divested",
   perf:"L&T Power Development signed securities purchase agreement to sell 100% of Nabha Power to Torrent Power. Share Purchase Agreement executed 29 April 2026 with Hyderabad Metro Rail Ltd for disposal of entire stake in L&T MRHL."},
  {so:"SO-V", t:"Enabling business sustainability through ESG focus",
   m:"Carbon footprint, resource consumption, LTIFR, training hours",
   perf:"Tracked via Natural, Social & Relationship, and Human Capital disclosures in the Integrated Report."}
];

/* ---------- Lakshya 2031 (p.33) ---------- */
var LAKSHYA31_OBJ = [
  {t:"Existing businesses", pts:["Continue momentum in EPC and Manufacturing with improved profitability","Geographical diversification pursued selectively within the EPC portfolio","Pivot to AI-led operating model for LTM and LTTS","Drive accelerated growth in Financial Services and Realty"]},
  {t:"New businesses", pts:["Green Hydrogen / Ammonia, Offshore & Onshore Wind, SuFin, Semiconductor, Industrial Electronics, L&T Vyoma","Positioned as growth engines for the 2030s","Provide opportunity for selective value unlocking"]},
  {t:"Technology", pts:["Strengthen / \u2018own\u2019 domain technology to improve customer retention and value addition","Extensive use of digital and AI for operational efficiency"]},
  {t:"Shareholder value", pts:["Increase shareholder value through improved profitability and return on capital deployed"]}
];
var LAKSHYA31_ENABLERS = [
  {t:"Leadership", d:"Develop a strong leadership pipeline across businesses, projects and functions"},
  {t:"Workforce Productivity & Project Execution", d:"Programmatic approach for 2X improvement in workforce productivity and faster project execution"},
  {t:"Safety", d:"Standardised methodologies, improved accountability and ingraining the KNOW HARM culture"},
  {t:"Supply Chain", d:"Agility, resilience and competitiveness through diversified sourcing and digital integration"},
  {t:"ESG", d:"Stay on track for Water Neutrality (2035) and Carbon Neutrality (2040)"}
];

/* ---------- CMM deep dive (p.157-161) ---------- */
var CMM = {
  structure:"Others segment \u2192 Construction Equipment & Industrial Products Design & Development (CE&IPDD) \u2192 Construction & Mining Machinery (CMM) division.",
  scope:"Marketing, sales and after-sales support of hydraulic excavators and dump trucks manufactured by Komatsu India Private Limited (KIPL) and other mining/construction equipment manufactured by Komatsu worldwide. Also distributes surface miners, crushing solutions and apron feeders manufactured at L&T\u2019s Kansbahal (Odisha) plant; road machinery and material handling equipment by Infra Bazaar Technologies / Pai Machines; and specialised tools for demolition, piling and breaking.",
  scopeSrc:"p.157",
  environment:[
    {t:"Construction equipment demand", d:"Despite extended monsoon conditions and a measured pace of government capex, infrastructure construction activity remained resilient, though the pace of roads and highways construction moderated. Rural development, housing and urban infrastructure recorded modest growth. Demand for construction equipment remained stable during the year.", p:"p.158"},
    {t:"Mining equipment demand", d:"India\u2019s coal output was maintained at levels similar to the previous year, while steel and cement production delivered robust growth of more than 9%. Capital investments by mining PSUs and the private sector translated into strong demand for mining equipment.", p:"p.158"},
    {t:"Competitive positioning", d:"CMM has continued to offer cost-effective, performance-driven and sustainable value propositions, backed by robust after-sales support, round-the-clock service at mining sites, application engineering expertise, digital and technological advancements, continuous improvement tools and deep customer engagement.", p:"p.158"}
  ],
  achievements:[
    "Crossed the milestone sale of the 5,000th Komatsu PC210LC / PC210-10M0 excavator, the 1,000th Komatsu PC205 and the 1,000th Komatsu D85 dozer in India",
    "Introduced Komatsu PC225LC-10M0 as part of the multi-model strategy for the 20-tonne class hydraulic excavator segment",
    "Launched Komatsu PC30MR-3 (3T) mini hydraulic excavator, alongside the existing 3.5T PC35MR",
    "For the first time in India, an all-women L&T team commissioned a 100-tonne Komatsu HD785 dump truck",
    "Received the Supplier Relationship Management (SRM) Partner of the Year Award 2025 from Tata Steel"
  ],
  achievementsSrc:"p.160",
  initiatives:[
    "Launched advanced digital construction solutions \u2014 digital twin and 3D machine guidance technologies \u2014 improving operational efficiency, accuracy and productivity for CMM customers",
    "Service network expansion undertaken for major service centres across India, reinforcing proximity to customers and service responsiveness"
  ],
  initiativesSrc:"p.161",
  outlook:[
    {t:"Demand drivers", d:"Viksit Bharat 2047 initiatives under the National Infrastructure Pipeline and PM Gati Shakti are expected to generate robust demand for construction equipment. Continued focus on rural infrastructure including drinking water and sanitation is expected to aid demand for small- to mid-sized equipment.", p:"p.161"},
    {t:"Mining outlook", d:"Notwithstanding significant renewable capacity addition, coal continues to be the primary contributor to power generation in India and is expected to retain its central role in the energy mix. Demand for cement and steel is expected to show healthy growth \u2014 collectively indicating steady demand for mining equipment.", p:"p.161"},
    {t:"Parts & services strategy", d:"For the spare parts and services segment, the business will continue to focus on gaining higher market share by providing long-term service contracts to customers. Various initiatives have been undertaken to improve the sale of genuine spare parts.", p:"p.162"},
    {t:"Digitalisation", d:"CMM is actively promoting smart construction technologies such as 3D mapping, machine guidance and data analytics, and is pursuing the use of AI and digital tools in supply chain and inventory management, forecasting, service support and customer responsiveness.", p:"p.162"},
    {t:"Risk to watch", d:"Prevailing geopolitical developments and associated uncertainties could influence the pace of infrastructure spending, which in turn may impact demand for construction and mining equipment.", p:"p.161"}
  ],
  leadership:{n:"Arvind K. Garg", r:"Former SVP & Head, Construction & Mining Machinery and Industrial Machinery Business",
    d:"Superannuated with effect from July 1, 2025. No successor is named at this level in the FY2025-26 organisation chart.", p:"p.441"}
};

/* ---------- Risk register (p.36-38) ---------- */
var RISKS = [
  {t:"Commodity Price", c:"Financial", d:"Steel, cement, aluminium and copper constitute a significant proportion of total input costs for infrastructure projects. In FY2025-26 base and ferrous metal prices were volatile, driven by supply constraints, higher energy costs and trade policy-driven tariff changes.", m:"Calibrated commodity assumptions at bidding stage; price variation clauses with suitable indices; locking prices with suppliers; active hedging using derivatives and forward contracts.", p:"p.36"},
  {t:"Legal & Contractual", c:"Operational", d:"Complex long-duration projects carry interface risks, delays due to regulatory or Right-of-Way approvals, and ambiguous contractual terms that may cause disagreements.", m:"Proactive negotiation of contractual terms; experts engaged for risk assessment; total contractual liability limited to an acceptable level; defined force majeure conditions.", p:"p.36"},
  {t:"Cybersecurity", c:"Technology", d:"Critical risk given the scale of Group operations across projects, offices, companies, people and customer interfaces. Frequency and sophistication of attempted intrusions globally have increased.", m:"Protection against ransomware, phishing, data breaches and disruption of project-critical IT systems; measures detailed under the Digital Transformation, AI and IT section.", p:"p.36"},
  {t:"Manufacturing Operations", c:"Operational", d:"Manufacturing and fabrication facilities are critical to delivering engineered products and timely project execution; exposed to industrial relations, supply chain, natural disaster, regulatory compliance and energy cost risks.", m:"Robust safety and sustainability protocols; contingency plans for natural disasters and localised disruptions; technology upgrades and digitalisation to optimise throughput.", p:"p.36"},
  {t:"Industrial Relations", c:"People", d:"Harmonious labour relations are important at manufacturing locations and project sites. Uniform implementation of the New Labour Codes is significant given worker-intensive EPC operations across multi-state sites; changes to wages, social security, working hours and contractor compliance may raise labour costs.", m:"Timely wage payment, safe working conditions, camp facilities, long-service incentives; proactive measures initiated to adopt New Labour Code practices.", p:"p.37"},
  {t:"Climate Change", c:"Environmental", d:"Increased frequency and intensity of physical risks \u2014 floods, cyclones, heatwaves, air-pollution restrictions (GRAP), landslides and glacial lake outburst floods \u2014 creating safety concerns and impacting project timelines.", m:"Optimisation of work-rest cycles, early warning systems, workforce shelters, awareness sessions and advisories.", p:"p.37"},
  {t:"Investment Risk", c:"Strategic", d:"L&T invests in emerging sectors; some new investments involve longer gestation periods.", m:"Investments continually evaluated in line with the Lakshya plan \u2014 businesses seeded, sustained or divested; adequate returns a guiding principle.", p:"p.38"},
  {t:"Competition & Pricing Pressure", c:"Strategic", d:"Competition from domestic players in India and international firms abroad. Competitive bidding, particularly in government tenders, exerts pressure on margins; aggressive competitor pricing can affect the ability to secure projects.", m:"Robust processes to evaluate and take on new business after considering these factors.", p:"p.38"},
  {t:"Subsidiaries\u2019 Performance", c:"Governance", d:"Operations span multiple domestic and international subsidiaries.", m:"Central oversight, periodic performance evaluations, strategic alignment with Group objectives; senior management present on subsidiary Boards and Committees.", p:"p.38"},
  {t:"Technology Disruption (AI)", c:"Technology", d:"As clients increasingly automate application development, software testing and engineering R&D workflows, LTM and LTTS need to evolve to new requirements. In financial services, AI-powered credit underwriting, risk scoring and collections platforms are proliferating.", m:"Businesses pursuing initiatives to develop proprietary capabilities, including in loan book portfolio management and credit underwriting.", p:"p.38"}
];

/* ---------- Macro outlook (p.38) ---------- */
var MACRO = [
  {t:"Global growth", d:"Global real GDP growth in CY2026 expected to remain subdued, likely around 3.0%, as lagged effects of tighter financial conditions, reduced trade intensity and compressed corporate margins continue to manifest.", p:"p.38"},
  {t:"United States", d:"Dual challenge of managing residual inflationary pressures from tariff pass-throughs while supporting a softening labour market. Elevated AI-led capital expenditure is beginning to support productivity gains. Fiscal sustainability concerns in sharper focus.", p:"p.38"},
  {t:"US\u2013China trade", d:"Remains a critical fault line \u2014 significant tariffs remain in place and technology-sector decoupling continues to accelerate.", p:"p.38"},
  {t:"Europe", d:"Structural shift towards defence autonomy has gathered momentum with NATO members accelerating military expenditure. Traditional industrial sectors face headwinds from elevated energy costs.", p:"p.38"},
  {t:"China", d:"Supportive policy framework continues, but real GDP growth projected to remain below 4.5%, constrained by weak external demand, demographic pressures and credit risks. Property sector remains a significant source of systemic risk.", p:"p.38"}
];

/* ---------- Value Creation Model / Capitals (p.176) ---------- */
var CAPITALS = [
  {c:"Natural Capital", icon:"\uD83C\uDF3F", items:[
    {k:"Water Consumed", v:"12.7 Mn kl"}, {k:"Energy Consumed", v:"10.2 Mn GJ"},
    {k:"Spend on Environment", v:"\u20b9159 Cr"}, {k:"Cement Consumed", v:"3.2 Mn t"},
    {k:"Sand Consumed", v:"5.1 Mn t"}, {k:"Ferrous Consumed", v:"1.8 Mn t"}]},
  {c:"Manufactured Capital", icon:"\uD83C\uDFED", items:[
    {k:"Active Project Sites", v:"630"}, {k:"Manufacturing Facilities", v:"22"}]},
  {c:"Human Capital", icon:"\uD83D\uDC65", items:[
    {k:"Employees", v:"59,403"}, {k:"Workers", v:"3,78,039"},
    {k:"Gender Diversity", v:"9.6%"}, {k:"Safety Training Hours", v:"7.4 Mn"}]},
  {c:"Intellectual Capital", icon:"\uD83D\uDCA1", items:[
    {k:"R&D Spend (3-yr cumulative)", v:"\u20b9524 Cr"}, {k:"IPR Filed", v:"49"},
    {k:"R&D Engineers & Scientists", v:"90"}, {k:"Active Collaborations", v:"42"}]},
  {c:"Social & Relationship Capital", icon:"\uD83E\uDD1D", items:[
    {k:"CSR Spend", v:"\u20b9189.9 Cr"}, {k:"CSR Partners", v:"66"},
    {k:"Sourcing from MSME", v:"11%"}, {k:"Industry Chamber Memberships", v:"63"}]},
  {c:"Financial Capital", icon:"\uD83D\uDCB9", items:[
    {k:"Order Book (Standalone)", v:"\u20b96,13,235 Cr"}, {k:"Net Current Assets", v:"\u20b935,958 Cr"},
    {k:"Net Fixed Assets", v:"\u20b913,712 Cr"}]}
];

var ESG_TARGETS = [
  {t:"Carbon Neutrality by 2040", d:"Committed in 2022, covering Scope 1 and Scope 2 emissions.", p:"p.212"},
  {t:"Water Neutrality by 2035", d:"Roadmap structured across short-, medium- and long-term horizons; water offsetting expected to play a critical role.", p:"p.220"},
  {t:"Scope 1+2 intensity", d:"5.9 tCO2e per \u20b9Cr in FY2025-26, improved from 6.2 \u2014 emissions intensity decreased 4.8% YoY.", p:"p.216, p.383"},
  {t:"LTIFR (Employees)", d:"0.02 per one million man-hours in FY2025-26, improved from 0.04.", p:"p.369"}
];

/* ---------- Sector categories used for AI classification ---------- */
var SECTOR_LIST = ["Infrastructure","Energy & Hydrocarbon","Hi-Tech Manufacturing","Construction & Mining Equipment",
  "IT & Technology Services","Real Estate","Financial Services","Power & Renewables","Defence & Precision Engineering",
  "Semiconductors","Data Centres & Cloud","Green Hydrogen & Ammonia"];

var ALL_IC_NAMES = [];
Object.keys(ORG_STRUCTURE).forEach(function(g){
  ORG_STRUCTURE[g].ics.forEach(function(ic){ ALL_IC_NAMES.push(ic.n); });
});

/* ═══════════════════════════════════════════════════════════════
   IC-LEVEL PROFILES — verified, page-cited detail per Independent
   Company: overview, major orders/achievements, outlook, and
   (where the report discloses it) explicit Lakshya 2031 alignment.
   Financials are NOT fabricated at IC level — L&T discloses these
   only at segment level (see SEGMENTS above); IC profiles carry
   qualitative KPIs (order wins, capacity, safety, milestones)
   which the report itself uses to evidence Lakshya progress.
   ═══════════════════════════════════════════════════════════════ */
var IC_PROFILES = {
  "Heavy Civil Infrastructure": {
    p: "p.61-66",
    overview: "Market-leading EPC platform across Metros/HSR/Semi-HSR, Urban Tunnels, Hydel & Tunnels, Nuclear, Ports & Harbours and Defence Infrastructure. 19 executed/ongoing metro projects across 4 geographies.",
    achievements: [
      "Dubai-Abu Dhabi HSR: design-and-build contract for civil works and stations (Etihad HSR project)",
      "Riyadh Metro Line 2 Extension: 1.3km elevated viaduct + 7.1km underground tunnel, 5 stations",
      "3,000 MW Saidongar-1 Karjat and 1,500 MW Bhavali Pumped Storage Projects secured",
      "KKNPP-5 & 6 Mechanical: nuclear reactor systems erection at Kudankulam",
      "5 landmark projects inaugurated: Dabhol Breakwater, Thane Creek South Bridge, MMRC UGC-01, CMRL Phase-2, RRTS Package 7"
    ],
    outlook: "India's metro network has grown ~4x in a decade, now 3rd-largest globally by length. Union Budget FY27 reinforces infra-led growth via the Infrastructure Risk Guarantee Fund. Net Zero 2070 agenda expected to create opportunities across hydro, nuclear and pumped storage.",
    emissions: 0.27, water: 4.5
  },
  "Transportation Infrastructure": {
    p: "p.53-60",
    overview: "Turnkey EPC for roads, runways, bridges, elevated corridors, railways, urban transit and airports, via two SBGs: Roads Bridges & Formations (RBF) and Railways Business Group (RBG).",
    achievements: [
      "T1 Track Works Package — Mumbai-Ahmedabad HSR, Mumbai-Vapi (157 RKM)",
      "CORE Package EPC-6 — 1,200 TKM, CORE's largest-ever electrification project (Rajasthan)",
      "Sharjah University Station and Riyadh Metro design-and-build contracts",
      "RRTS Delhi-Meerut: entire 82 TKM mainline section completed and commercially operational",
      "Automated steam curing system for track slabs; precast plinth track system (patent submitted)"
    ],
    outlook: "MoRTH FY27 allocation ₹3.09 lakh crore (+7.9% YoY); NHAI capex ₹1.87 lakh crore. Seven new HSR corridors announced in Union Budget FY27. National Rail Plan targets ~₹30 lakh crore cumulative investment by 2030.",
    emissions: 0.10, water: 2.1
  },
  "Buildings & Factories": {
    p: "p.49-52",
    overview: "End-to-end builder across Health, Public Spaces, Airports, Residential, Commercial Buildings, Factories and Data Centers, organised under Health/Public Spaces/Airports SBG and a Residential/Commercial/Factories/Data Center SBG.",
    achievements: [
      "Luxury high-rise residential developments won in Bengaluru, Mumbai and Gurgaon",
      "Electronics manufacturing plant (Kancheepuram) and glass manufacturing plant (Gujarat) orders",
      "Key commissionings: Allahabad High Court, Kartavya Bhavan 1-3 Delhi, Seva Teerth Delhi",
      "3D-printed luxury villas delivered in Bengaluru; PPVC delivered at Ayodhya Guest House Project"
    ],
    outlook: "Data center capacity additions of ~3 GW in India and ~6 GW across GCC expected by 2030. Union Budget 2026-27 raised PMSSY healthcare allocation ~4% to ₹11,307 crore; five new medical tourism hubs proposed.",
    emissions: 0.08, water: 3.8
  },
  "Minerals & Metals": {
    p: "p.77-80",
    overview: "EPC across the full mineral-to-metal value chain plus a Products business (crushing equipment, surface miners, material handling, port/shipyard cranes), from hubs at Kansbahal (Odisha) and Kancheepuram (Tamil Nadu).",
    achievements: [
      "First Metal Tap at BALCO, Korba — historic milestone",
      "Contracts from Tata Steel Jamshedpur (Coke Oven Battery, H-Blast Furnace Revamp)",
      "Orders from Hindalco (Aluminium Smelter, Kansariguda) and Hindustan Zinc (Jumbo Cell House, Debari)",
      "India's first indigenously designed Hybrid Tandem Wagon Tippler",
      "Largest-capacity 1,100 TPH aggregate crushing plant commissioned at Fujairah, UAE"
    ],
    outlook: "India is world's 2nd-largest crude steel producer (168.4 Mt, +10% YoY); National Steel Policy targets 300 MTPA capacity by 2030. Government reaffirmed need for ~80 GW additional coal capacity by 2030.",
    emissions: null, water: 1.6
  },
  "Renewables": {
    p: "p.70-72",
    overview: "Integrated EPC for GW-scale solar PV, BESS and hybrid renewables. Portfolio scaled from 3 GWp (2021) to 38 GWp solar, 0.02 to 15 GWHr BESS, 0 to 1.8 GWp wind — workforce spans 39 nationalities.",
    achievements: [
      "1.5 GW solar PV + 241 MWh BESS + 228 MW floating solar plants secured in India",
      "6 GW solar PV EPC orders in Saudi Arabia; 800 MW solar restoration EPC in UAE",
      "1.8 GW wind + 978 MWh BESS EPC orders in Central Asia",
      "9.4 GW solar, 1.2 GWh BESS, 1.7 GW wind BoP completed in KSA during the year"
    ],
    outlook: "GCC targets ~230 GW RE by 2030 (KSA 130+ GW, UAE 30+ GW) against ~75 GW built. India targets ~400 GW RE by 2030 (267 GW in place). CIS aims to scale 6 GW to 36 GW. Combined opportunity exceeds 350 GW.",
    emissions: 0.09, water: 1.0
  },
  "Power Transmission & Distribution": {
    p: "p.67-70",
    overview: "EPC + Digital Energy Solutions for T&D networks across 30 countries (SAARC, ASEAN, West Asia, Africa, North America, CIS). Tower fabrication capacity >1.1 lakh tonnes/year at Kancheepuram.",
    achievements: [
      "±800 kV HVDC transmission link secured in Western India",
      "765 kV transmission line for RE evacuation in Southern India",
      "3× 380kV substations + 5 transmission line packages in Saudi Arabia; 16 substations UAE, 10 Kuwait",
      "Patent granted for hot-dip galvanising using Compressed Biogas (CBG) fuel — lowers carbon footprint",
      "5 packages of 765 kV transmission lines commissioned in Gujarat and Rajasthan"
    ],
    outlook: "West Asia shifting from planned expansion to execution across GCC interconnection projects. Domestic growth from TBCB projects, 765kV network expansion and HVDC corridor development for RE evacuation.",
    emissions: 0.04, water: 0.4
  },
  "Water & Effluent Treatment": {
    p: "p.73-76",
    overview: "End-to-end water lifecycle solutions — potable supply, irrigation, wastewater/industrial effluent treatment, desalination — via Domestic WET and International WET (West Asia, East Africa) SBGs, backed by an in-house Water Technology Centre.",
    achievements: [
      "South East Guwahati Water Supply Project, Assam — 98 MLD WTP, 555km pipeline network",
      "Jhunjhunu-Surajgarh Water Supply Scheme, Rajasthan — 5,000km pipeline, 170 reservoirs",
      "13 major projects commissioned in FY26, benefiting 3 million+ people",
      "Molarband STP, Delhi — sewage treatment using in-house AGBR technology"
    ],
    outlook: "India's water/wastewater sector projected to grow ~12% CAGR to ~USD 18bn by FY29. JJM extended to 2028 with ~₹67,000 crore FY27 allocation. West Asian water infra market projected >8% CAGR by 2030.",
    lakshya: "As the organisation progresses towards its Lakshya 2031 vision, strategic priorities will focus on advancing technology adoption, strengthening presence in emerging sectors, and enhancing operational efficiency and profitability.",
    emissions: 0.05, water: 1.1
  },
  "Heavy Engineering & Manufacturing": {
    p: "p.95-98",
    overview: "Engineered-to-order equipment (reactors, pressure vessels, heat exchangers, nuclear components) from the A.M. Naik Heavy Engineering Complex, Hazira, organised into Reactor & Pressure Vessels, Heat Transfer Equipment, Process Plant Internals, MRU, Special Fabrication and Nuclear units, plus subsidiary L&T Special Steels & Heavy Forgings.",
    achievements: [
      "8 steam generators secured for 700 MWe PHWR, Rajasthan Atomic Power Project",
      "7 of 12 steam generators delivered under the 700 MWe PHWR fleet programme",
      "12 equipment packages won for a flagship blue hydrogen/CCUS project in South East Asia",
      "5 major ADNOC NGL Train shutdowns executed, achieving 25% capacity increase",
      "1,225-tonne hydrocracking reactor delivered; fastest-ever urea reactor delivery (11 months)"
    ],
    outlook: "SHANTI Act creates a medium-term nuclear opportunity aligned with India's 100 GWe target. Sustained shift from greenfield to brownfield MRU work. Forgings sector expected to grow ~6-8% CAGR.",
    emissions: null, water: 0.4
  },
  "Construction, Mining & Machinery": {
    p: "p.154-162",
    overview: "See full Sector Intelligence tab — CMM is this platform's deep-dive Independent Company.",
    achievements: ["See Sector Intelligence tab for the complete CMM profile."],
    outlook: "See Sector Intelligence tab.",
    emissions: null, water: null
  },
  "Precision Engineering & Systems": {
    p: "p.99-101",
    overview: "High-precision manufacturing and systems engineering across Land Platforms, Marine Platforms, Aerospace Systems and the newly incubated Electronics Products & Systems (EPS) vertical — defence electronics plus Power Electronics, Mobility, Industrial Robotics & Automation, and ESDM.",
    achievements: [
      "India's Indigenous Light Tank 'Zorawar' prototype developed",
      "State-of-the-art shipyard at Kattupalli builds large warships and conventional submarines",
      "Strategic Systems Complex (Talegaon) manufactures launch systems, radars, control systems",
      "Trusted long-term partner to ISRO across technology streams and to Indian Navy's 'A Builder's Navy' programme"
    ],
    outlook: "L&T is now a strategic industry partner to India's Ministry of Defence, having entered defence (2001), aerospace (2020) and nuclear power (2026) as each sector opened to private participation.",
    emissions: null, water: null
  },
  "LTM Limited (LTIMindtree)": {
    p: "p.107-108",
    overview: "AI-centric global technology services company and 'Business Creativity Partner' to 740+ clients across 40+ countries, 87,000+ employees, serving 12 industry verticals from Manufacturing to BFSI to Healthcare.",
    achievements: [
      "Rebranded from LTIMindtree to LTM Limited during FY26, repositioned around AI-centric services",
      "BlueVerse agentic AI ecosystem launched for enterprise clients",
      "740+ global clients served across travel, manufacturing, healthcare, life sciences, insurance, BFSI, energy, utilities, retail, media, hi-tech verticals"
    ],
    outlook: "Continuing pivot to an AI-led operating model under Lakshya 2031, converging AI, analytics, cloud and cybersecurity with deep domain expertise across all 12 verticals.",
    emissions: null, water: null
  },
  "L&T Technology Services": {
    p: "p.112",
    overview: "Global leader in AI, Digital and Engineering R&D (ER&D) Services — 25+ countries, USD 1.22 billion annual revenue run rate, 69 Fortune 500 clients, 57 top ER&D companies, 23,800+ employees, 22 global design centres, 98 innovation labs.",
    achievements: [
      "Annual revenue run rate crossed USD 1.22 billion",
      "Divested Smart World & Communication (SWC) business to reallocate capital to high-growth areas",
      "'Pivot on Growth' strategy launched with an Engineering Intelligence (EI) approach"
    ],
    outlook: "Under Lakshya 31, LTTS is sharpening focus on Software & AI, Plant Build-Out & Modernisation, Energy, Automation/Digital Manufacturing, Next-Gen Compute, Software-Defined Mobility and MedTech.",
    lakshya: "Under the Lakshya 31 plan, LTTS will sharpen its focus across technology initiatives... designed to accelerate growth across its three core segments, while reinforcing the company's position as a global engineering partner of choice.",
    emissions: null, water: null
  },
  "Larsen & Toubro Vyoma (Data Centres)": {
    p: "p.127-128",
    overview: "Sovereign digital infrastructure platform — colocation, cloud infrastructure, AI-ready compute and managed services, positioned as hyperscale-grade with GPU-based AI capability.",
    achievements: [
      "24 MW of planned 30 MW Chennai Data Center commissioned in FY26",
      "26 MW total operational capacity across Chennai and Panvel as at FY26 close",
      "36 MW AI-ready green data centre under development at Mahape, Navi Mumbai (scalable to 100 MW)",
      "Partnership with E2E Networks for a 'Make in India'-aligned cloud ecosystem"
    ],
    outlook: "India's data centre/cloud market expanding on digital adoption, AI-enabled applications and 5G. Expansion under evaluation into Gujarat and other states beyond Chennai/Mumbai.",
    emissions: null, water: null
  },
  "L&T-SuFin / EduTech / Semiconductor Technologies": {
    p: "p.117-124, p.145-146",
    overview: "Three new-age platform businesses: L&T-SuFin (B2B digital marketplace for industrial/construction products with integrated finance & logistics), L&T EduTech (skilling platform), and L&T Semiconductor Technologies (LTSCT — fabless semiconductor product company, est. Nov 2023).",
    achievements: [
      "LTSCT structured into 6 product-centric business units across Mobility, Industrial, Energy, Data Center sectors",
      "LTSCT acquired power module design assets from Fujitsu General Electronics (Japan)",
      "L&T EduTech achieved NEBOSH Gold Learning Partner status",
      "SuFin Limited incorporated as a dedicated wholly-owned subsidiary, business transferred 1 April 2026"
    ],
    outlook: "LTSCT aspires to be India's leading fabless semiconductor product organisation; partnership with Hon Young Semiconductor (Foxconn subsidiary) targets SiC semiconductors for automotive/industrial use.",
    emissions: null, water: null
  },
  "Hyderabad Metro": {
    p: "p.140-142",
    overview: "L&T Metro Rail (Hyderabad) Ltd — DBFOT concession SPV operating 69.2km across 3 elevated corridors, ~46 years remaining on the concession (+7-year extension option). 18.5 Mn sq.ft. TOD rights, 4.74 Mn sq.ft. monetised to date.",
    achievements: [
      "Average daily ridership 4,17,000 in FY26 (from 4,44,000 in FY25, partly due to fare revision)",
      "~16% of grid power requirement substituted with captive solar (12.4 MWp installed)",
      "155 rainwater harvesting pits across stations/depots harvest ~58 Mn litres/year"
    ],
    outlook: "Share Purchase Agreement executed 29 April 2026 with Hyderabad Metro Rail Ltd (Govt. of Telangana) for L&T's full divestment of L&T MRHL, expected to conclude by 30 June 2026.",
    emissions: null, water: null
  },
  "Nabha Power": {
    p: "p.142-143",
    overview: "Nabha Power Limited (NPL) — 2×700 MW supercritical thermal plant at Rajpura, Punjab; entire capacity contracted to PSPCL under a 25-year PPA (through 2039); fuel secured via 20-year FSA with Coal India subsidiaries.",
    achievements: [
      "Annual Plant Availability Factor (PAF) 96% — highest ever in NPL's history (~98% during paddy season)",
      "Annual PLF ~79% vs all-India thermal average of ~60%",
      "5% biomass co-firing achieved, complying with stipulated target",
      "100% domestic coal supply secured from Coal India subsidiaries throughout FY26"
    ],
    outlook: "L&T Power Development Ltd signed a Securities Purchase Agreement with Torrent Power (16 Feb 2026) for divestment of L&T's entire 100% stake in NPL, subject to regulatory approvals.",
    emissions: null, water: null
  },
  "L&T Realty": {
    p: "p.148-151",
    overview: "One of India's largest real estate companies — ~71 million sq.ft. development/revenue potential across residential, commercial and retail in 6 metro cities (Mumbai, Bengaluru, Chennai, Delhi-NCR). Businesses being consolidated under a single corporate entity.",
    achievements: [
      "Added ~15 million sq.ft. of premium residential development across Mumbai, Delhi-NCR, Bengaluru in FY26",
      "~5 lakh sq.ft. of new commercial office space added",
      "Funds employed grew 3.6% YoY to ₹8,972 crore following new project launches",
      "Segment revenue (Others, bundled) grew 2.1% to ₹7,978 crore; operating margin improved to 31.3% from 29.2%"
    ],
    outlook: "Scheme of Arrangement underway to transfer Realty business to wholly-owned subsidiary L&T Realty Properties Ltd via slump sale, subject to regulatory approval — part of Lakshya 2031's push to accelerate growth in Financial Services and Realty.",
    emissions: null, water: null
  },
  "L&T Finance": {
    p: "p.130-132",
    overview: "Upper Layer NBFC rated AAA (Domestic) / BBB (International), risk-first tech-first retail financier serving 2.8 crore+ customers. Retail loan book >₹1,19,500 crore, 98% retailisation, across Rural Business Finance, Farmer Finance, Urban Finance, SME Finance and Gold Finance.",
    achievements: [
      "Rural Business Finance grew 14% YoY to ₹29,367 crore, outperforming an industry-wide 16% portfolio contraction",
      "Farm Equipment Finance: ~1.11 lakh units financed (from 95,000), loan book ~₹11,600 crore, +11% YoY",
      "Micro LAP book scaled from ₹482 crore to ₹1,400+ crore via 260+ branches",
      "Two-wheeler Finance: prime disbursement mix rose to 90%; portfolio grew 17% YoY on 'Project Cyclops' underwriting",
      "Collection efficiency 99.8%; 0-DPD book 96.4% in Farm Equipment Finance"
    ],
    outlook: "Lakshya 2031 explicitly calls for accelerated growth in Financial Services. 'Project Nostradamus' AI-driven portfolio management engine to be deployed in FY27 for predictive risk management.",
    lakshya: "Drive accelerated growth in Financial Services and Realty businesses — Lakshya 2031 Strategic Objective (Existing Businesses).",
    emissions: null, water: null
  }
};
// Aliases so IC name variants used elsewhere resolve to the same profile
IC_PROFILES["Hydrocarbon Onshore"] = {
  p:"p.84-86", overview:"Onshore EPCC — oil & gas field development, refining, petrochemicals, fertilisers, LNG storage, coal gasification. Engineering hubs at Mumbai, Vadodara, Chennai plus KSA and Oman subsidiaries.",
  achievements:["Ultra-mega order from QatarEnergy LNG for NGL-5 Plant","Large order from Saudi Aramco (Unconventional Resources Maintain Potential Program)","BPCL order for LLDPE/HDPE Swing Unit at Bina Refinery","Petronet LNG order for LNG/ethane double-wall storage tanks, Dahej"],
  outlook:"Positive outlook on sustained India and West Asia energy investment across refining, petrochemicals, LNG, coal gasification and fertilisers.", emissions:0.06, water:0.8
};
IC_PROFILES["Hydrocarbon Offshore"] = {
  p:"p.87-89", overview:"EPCIC solutions for offshore oil & gas globally — process complexes, subsea pipelines, FPSO topsides, decommissioning. Fabrication yards at Hazira, Kattupalli (India) and Sohar (Oman), 2M+ sq.m yard space.",
  achievements:["Ultra-mega Saudi Aramco order: Zuluf Redevelopment PKG 1&2 (15 platform replacements)","Two Saudi Aramco orders for 10 jackets + 2 Production Deck Modules","Al Khafji Joint Operations order for EPCIC of 7 jackets"],
  outlook:"Structurally strong sector on rising oil & gas consumption; ONGC offshore tendering accelerating in India; LNG capacity expansions driving module fabrication demand.", emissions:0.08, water:null
};
IC_PROFILES["Offshore Windfarm"] = {
  p:"p.90-91", overview:"Turnkey EPCI for offshore HVAC/HVDC substations and Wind Turbine Generator foundations (fixed & floating). European entry formalised in FY26 via L&T Energy Offshore Wind B.V. (Netherlands).",
  achievements:["Ultra-mega HVDC order for TenneT's (Dutch-German TSO) offshore wind programme","Pre-FEED engagement for RWE's Dogger Bank South Project foundations"],
  outlook:"Global offshore wind installations projected to reach ~240 GW by 2030 (from ~85 GW in 2025). Europe and Far East are near-term priorities; India and Asia-Pacific under active consideration.", emissions:null, water:null
};
IC_PROFILES["CarbonLite Solutions"] = {
  p:"p.92-93", overview:"EPC for BTG (boiler-turbine-generator) islands of coal-based power plants, plus emerging nuclear turbine-island and pumped-storage turbine-generator solutions. JVs with Mitsubishi Heavy Industries, Howden Group and Sargent & Lundy.",
  achievements:["High-value 800MW ultra-supercritical orders won in Bihar, Madhya Pradesh, Chhattisgarh","Commercial operation declared for multiple ultra-supercritical units in Bihar and UP","Operational acceptance for 11 FGD units across 4 states"],
  outlook:"CEA projects ~307 GW coal/lignite capacity requirement by FY35; ~22 GW of coal capacity awarded in FY26 alone. Coal remains 70-75% of India's electricity generation.", emissions:null, water:null
};
IC_PROFILES["Green & Clean Energy"] = {
  p:"p.145-147", overview:"L&T's green hydrogen/ammonia entry — Asset Development (BOO platforms LTGEK, PGHPL) plus Hi-Tech Manufacturing of electrolysers via L&T Electrolysers Ltd (LTEL), Hazira. Reported under Development Projects segment, not Energy.",
  achievements:["10 KTPA green hydrogen supply contract secured from IOCL (25-year term)","Joint development arrangement with ITOCHU Corporation for green ammonia in western India","India's first giga-scale expandable high-pressure alkaline electrolyser facility commissioned, Hazira","Electrolyser supply chain 85%+ indigenised"],
  outlook:"India targets 5 MMTPA green hydrogen capacity by 2030. Green hydrogen priced ₹279-336/kg, green ammonia ₹49.75/kg via SECI auctions. Part of Lakshya 2031's named 'new businesses' growth engines.",
  lakshya:"New businesses (Green Hydrogen/Ammonia, Offshore/Onshore Wind, SuFin, Semiconductor, Industrial Electronics, L&T Vyoma): to be positioned as the growth engines for the 2030s.",
  emissions:null, water:null
};

/* ---------- Enhanced ESG: emissions detail (p.216-217) ---------- */
var EMISSIONS_DETAIL = {
  scope1: {v26: 617113, v25: 603953, v24: 635646, unit:"tCO2e", p:"p.217", note:"Includes fugitive emissions of 10,941 tCO2e"},
  scope2: {marketBased: 289920, locationBased: 359421, unit:"tCO2e", p:"p.216"},
  scope3: {v26: 6548226, v25: 7458242, unit:"tCO2e", p:"p.216",
    categories: [
      {c:"Purchased goods & services", v26:6380211, v25:7271731},
      {c:"Upstream transportation & distribution", v26:77487, v25:126338},
      {c:"Employee commuting", v26:50014, v25:43925},
      {c:"Business travel", v26:13717, v25:14048},
      {c:"Waste generated in operations", v26:14182, v25:null},
      {c:"Downstream transportation & distribution", v26:11135, v25:null},
      {c:"Capital goods", v26:1114, v25:null},
      {c:"Fuel- and energy-related activities", v26:355, v25:null},
      {c:"Downstream leased assets", v26:11, v25:2201}
    ]
  },
  intensityTrend: [{y:"2023-24", v:7.8}, {y:"2024-25", v:6.2}, {y:"2025-26", v:5.9}],
  intensityChange: "-4.8% YoY, primarily due to reduction in energy intensity"
};

/* IC-level Scope 1+2 emissions and water withdrawal (top 10 businesses, p.217, p.223) */
var IC_EMISSIONS = [
  {ic:"Heavy Civil Infrastructure", short:"HCI", emissions:0.27, water:4.5},
  {ic:"Transportation Infrastructure", short:"TI", emissions:0.10, water:2.1},
  {ic:"Renewables", short:"RENU", emissions:0.09, water:1.0},
  {ic:"Buildings & Factories", short:"B&F", emissions:0.08, water:3.8},
  {ic:"Hydrocarbon Offshore", short:"LTEH-Offshore", emissions:0.08, water:null},
  {ic:"Hydrocarbon Onshore", short:"LTEH-Onshore", emissions:0.06, water:0.8},
  {ic:"Water & Effluent Treatment", short:"WET", emissions:0.05, water:1.1},
  {ic:"Power Transmission & Distribution", short:"PT&D", emissions:0.04, water:0.4},
  {ic:"Minerals & Metals", short:"M&M", emissions:0.03, water:1.6},
  {ic:"Others (HE, Offices, CarbonLite, PES + other businesses)", short:"Others", emissions:0.10, water:1.7}
];
var IC_EMISSIONS_SRC = "p.217 (emissions), p.223 (water) — top 10 businesses only, as disclosed";

/* ---------- Lakshya ESG targets: 2026 achieved vs 2031 in progress (p.225) ---------- */
var ESG_LAKSHYA_TARGETS = {
  lakshya26: {
    label: "Lakshya 2026 medium-term targets (vs FY2020-21 baseline) — cycle just completed",
    items: [
      {t:"Emissions Intensity Reduction", target:"30% by FY2025-26", status:"Cycle completed"},
      {t:"Energy Intensity Reduction", target:"25% by FY2025-26", status:"Cycle completed"},
      {t:"Sapling Plantation", target:"1.5-2 Mn saplings/year", status:"Cycle completed"}
    ]
  },
  lakshya31: {
    label: "Lakshya 2031 targets (FY2026-27 to FY2030-31, vs FY2025-26 baseline) — finalisation underway",
    items: [
      {t:"Emissions Intensity Reduction"}, {t:"Energy Intensity Reduction"},
      {t:"Renewable % in Electricity Consumption by FY2030-31"},
      {t:"Net Freshwater Withdrawal Intensity Reduction"},
      {t:"Non-Hazardous Waste Recycling by FY2030-31"},
      {t:"% Sustainable Materials Used"},
      {t:"Zero-Waste-to-Landfill by FY2030-31", scope:"All manufacturing facilities + 10% of EPC project sites in India"}
    ]
  },
  p: "p.225"
};

/* ---------- Freshwater initiatives (p.223) ---------- */
var WATER_INITIATIVES = [
  {t:"Rainwater harvesting, Hazira", d:"Structured rainwater harvesting pond at AM Naik Heavy Engineering Complex — estimated freshwater withdrawal reduction of ~30,000 kl.", p:"p.223"},
  {t:"Well revival, Mumbai (L&T Realty)", d:"Defunct well at a Sewri residential project revived into a multi-ring recharge structure — estimated reduction of ~17,000 kl.", p:"p.223"},
  {t:"Containerised STP (WET business)", d:"Modular MBBR+UF sewage treatment plant deployed at a Mumbai project site, reusing treated water for curing, hydrotesting, dust suppression — ~36,050 kl freshwater withdrawal avoided in FY26, payback ~3 years.", p:"p.223"}
];
