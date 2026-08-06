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
