/* ═══════════ FIREBASE ═══════════ */
firebase.initializeApp({
  apiKey: ["AIzaSyCrcS1AubRG9OAk","Ow859JRS-Xe6hcHaFjQ"].join(""),
  authDomain: "lntcmmb-intelligence1.firebaseapp.com",
  projectId: "lntcmmb-intelligence1",
  storageBucket: "lntcmmb-intelligence1.firebasestorage.app",
  messagingSenderId: "545865404172",
  appId: "1:545865404172:web:dea2bd3d7b76d92cd4c329"
});
var db = firebase.firestore();
var ALERTS_COLLECTION = "intel_alerts";

/* ═══════════ HELPERS ═══════════ */
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function cite(p){
  var label = /^p\.?\s*\d/.test(p) ? "IAR FY26, "+p : p;
  return '<a class="src-tag" href="'+AR_URL+'" target="_blank" rel="noopener"><i class="fa fa-external-link"></i> '+esc(label)+'</a>';
}
function fmt(n){ return n==null ? "\u2014" : n.toLocaleString("en-IN"); }
function pct(a,b){ if(!b) return "\u2014"; var v=((a-b)/b*100); return (v>=0?"+":"")+v.toFixed(1)+"%"; }
function pctClass(a,b){ return a>=b ? "up" : "down"; }

/* ═══════════ TABS ═══════════ */
function switchTab(btn){
  var tabs = document.querySelectorAll(".tab");
  for(var i=0;i<tabs.length;i++) tabs[i].classList.remove("active");
  btn.classList.add("active");
  var secs = document.querySelectorAll(".section");
  for(var j=0;j<secs.length;j++) secs[j].classList.remove("active");
  var target = document.getElementById("sec-"+btn.getAttribute("data-tab"));
  if(target) target.classList.add("active");
  if(btn.getAttribute("data-tab")==="financials") setTimeout(drawFinancialCharts,60);
  if(btn.getAttribute("data-tab")==="swot") setTimeout(drawSwotTrend,60);
  window.scrollTo({top:0,behavior:"smooth"});
}
function jumpTab(name){
  var btn = document.querySelector('.tab[data-tab="'+name+'"]');
  if(btn) switchTab(btn);
}
function switchSubTab(btn){
  var subtabs = document.querySelectorAll(".subtab");
  for(var i=0;i<subtabs.length;i++) subtabs[i].classList.remove("active");
  btn.classList.add("active");
  var subs = document.querySelectorAll(".subsection");
  for(var j=0;j<subs.length;j++) subs[j].classList.remove("active");
  var target = document.getElementById("ic-sub-"+btn.getAttribute("data-subtab"));
  if(target) target.classList.add("active");
}
function jumpToICSubtab(name){
  jumpTab("group");
  var btn = document.querySelector('.subtab[data-subtab="'+name+'"]');
  if(btn) switchSubTab(btn);
}
function logout(){
  localStorage.removeItem("ltintel_auth_v1");
  window.location.replace("login.html");
}

/* ═══════════ EXECUTIVE OVERVIEW ═══════════ */
function renderOverview(){
  document.getElementById("kpi-row").innerHTML = GROUP_KPI.map(function(k){
    return '<div class="kpi '+k.cls+'">'+
      '<div class="kpi-icon">'+k.icon+'</div>'+
      '<div class="kpi-val">\u20b9'+k.v+'<span class="unit">'+k.u+'</span></div>'+
      '<div class="kpi-label">'+esc(k.k)+'</div>'+
      '<div class="kpi-sub">'+esc(k.d)+' '+cite(k.p)+'</div></div>';
  }).join("");

  document.getElementById("kpi-row-2").innerHTML = GROUP_KPI_2.map(function(k){
    return '<div class="mini-kpi"><div class="mk-val">'+(k.u==="\u20b9"?"\u20b9":"")+k.v+
      (k.u!=="\u20b9"?'<span class="mk-u">'+k.u+'</span>':'')+'</div>'+
      '<div class="mk-k">'+esc(k.k)+'</div>'+
      '<div class="mk-d">'+esc(k.d)+' '+cite(k.p)+'</div></div>';
  }).join("");

  var g = GEO_MIX;
  document.getElementById("geo-mix").innerHTML = [
    {t:"Order Inflow", o:g.inflow}, {t:"Order Book", o:g.orderbook}, {t:"Revenue", o:g.revenue}
  ].map(function(x){
    return '<div class="geo-row"><div class="geo-t">'+x.t+' '+cite(x.o.p)+'</div>'+
      '<div class="geo-bar"><div class="geo-dom" style="width:'+x.o.dom+'%">'+x.o.dom+'% Domestic</div>'+
      '<div class="geo-int" style="width:'+x.o.intl+'%">'+x.o.intl+'% International</div></div>'+
      '<div class="geo-abs">\u20b9'+fmt(x.o.domAbs)+' cr \u00b7 \u20b9'+fmt(x.o.intlAbs)+' cr</div></div>';
  }).join("");
}

/* ═══════════ GROUP FINANCIALS ═══════════ */
var _charts = {};
function renderFinancials(){
  var tb = SEGMENTS.map(function(s){
    return '<tr><td><strong>'+esc(s.n)+'</strong></td>'+
      '<td class="num">'+fmt(s.rev25)+'</td><td class="num">'+fmt(s.rev26)+'</td>'+
      '<td class="num '+pctClass(s.rev26,s.rev25)+'">'+pct(s.rev26,s.rev25)+'</td>'+
      '<td class="num">'+fmt(s.pbit25)+'</td><td class="num">'+fmt(s.pbit26)+'</td>'+
      '<td class="num '+pctClass(s.pbit26,s.pbit25)+'">'+pct(s.pbit26,s.pbit25)+'</td>'+
      '<td class="num">'+(s.rev26?((s.pbit26/s.rev26)*100).toFixed(1)+"%":"\u2014")+'</td></tr>';
  }).join("");
  document.getElementById("seg-table-body").innerHTML = tb;

  document.getElementById("standalone-table").innerHTML =
    '<table class="oem-tbl"><thead><tr><th>Segment</th><th class="num">FY25 (\u20b9 cr)</th><th class="num">FY26 (\u20b9 cr)</th><th class="num">Growth</th></tr></thead><tbody>'+
    STANDALONE.rows.map(function(r){
      return '<tr><td>'+esc(r.n)+'</td><td class="num">'+r.r25.toLocaleString("en-IN")+'</td><td class="num">'+r.r26.toLocaleString("en-IN")+'</td><td class="num '+pctClass(r.r26,r.r25)+'">'+pct(r.r26,r.r25)+'</td></tr>';
    }).join("")+
    '<tr class="tot"><td><strong>Total Standalone Revenue</strong></td><td class="num"><strong>'+STANDALONE.total25.toLocaleString("en-IN")+'</strong></td><td class="num"><strong>'+STANDALONE.total26.toLocaleString("en-IN")+'</strong></td><td class="num up"><strong>'+pct(STANDALONE.total26,STANDALONE.total25)+'</strong></td></tr>'+
    '</tbody></table>';

  document.getElementById("seg-notes").innerHTML = SEGMENT_NOTES.map(function(s){
    return '<div class="pat"><div class="pat-num">'+esc(s.n)+' '+cite(s.p)+'</div><div class="pat-body"><ul class="tight">'+
      s.pts.map(function(p){ return "<li>"+esc(p)+"</li>"; }).join("")+'</ul></div></div>';
  }).join("");
  drawFinancialCharts();
}

function drawFinancialCharts(){
  var labels = SEGMENTS.map(function(s){ return s.n.replace(" Projects","").replace(" Services",""); });
  if(_charts.rev) _charts.rev.destroy();
  _charts.rev = new Chart(document.getElementById("chartSegRev"), {
    type:"bar",
    data:{labels:labels,datasets:[
      {label:"FY2024-25",data:SEGMENTS.map(function(s){return s.rev25;}),backgroundColor:"#CBD5E1",borderRadius:4},
      {label:"FY2025-26",data:SEGMENTS.map(function(s){return s.rev26;}),backgroundColor:"#1B3A6B",borderRadius:4}
    ]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom",labels:{font:{size:10},boxWidth:10}}},
      scales:{y:{beginAtZero:true,ticks:{font:{size:9}}},x:{ticks:{font:{size:9},maxRotation:35,minRotation:35}}}}
  });
  if(_charts.pbit) _charts.pbit.destroy();
  _charts.pbit = new Chart(document.getElementById("chartSegPbit"), {
    type:"bar",
    data:{labels:labels,datasets:[
      {label:"FY2024-25",data:SEGMENTS.map(function(s){return s.pbit25;}),backgroundColor:"#FDE68A",borderRadius:4},
      {label:"FY2025-26",data:SEGMENTS.map(function(s){return s.pbit26;}),backgroundColor:"#F59E0B",borderRadius:4}
    ]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom",labels:{font:{size:10},boxWidth:10}}},
      scales:{y:{beginAtZero:true,ticks:{font:{size:9}}},x:{ticks:{font:{size:9},maxRotation:35,minRotation:35}}}}
  });
  var obSegs = SEGMENTS.filter(function(s){ return s.ob26; });
  if(_charts.ob) _charts.ob.destroy();
  _charts.ob = new Chart(document.getElementById("chartOrderBook"), {
    type:"doughnut",
    data:{labels:obSegs.map(function(s){return s.n;}),datasets:[{data:obSegs.map(function(s){return s.ob26;}),
      backgroundColor:["#1B3A6B","#2563EB","#F59E0B","#10B981"],borderWidth:2,borderColor:"#fff"}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"right",labels:{font:{size:10},boxWidth:10}}},cutout:"58%"}
  });
  if(_charts.inflow) _charts.inflow.destroy();
  _charts.inflow = new Chart(document.getElementById("chartInflow"), {
    type:"doughnut",
    data:{labels:SEGMENTS.map(function(s){return s.n;}),datasets:[{data:SEGMENTS.map(function(s){return s.inflow26;}),
      backgroundColor:["#1B3A6B","#2563EB","#7C3AED","#0891B2","#F59E0B","#10B981","#94A3B8"],borderWidth:2,borderColor:"#fff"}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"right",labels:{font:{size:9},boxWidth:9}}},cutout:"58%"}
  });
}

/* ═══════════ GROUP & ICs ═══════════ */
function renderOrgGrid(){
  var html = "";
  Object.keys(ORG_STRUCTURE).forEach(function(grpName){
    var grp = ORG_STRUCTURE[grpName];
    html += '<div class="org-col"><div class="org-col-title">'+esc(grpName)+
      (grp.head?' <span class="ocl-head">\u00b7 '+esc(grp.head)+'</span>':'')+'</div>';
    grp.ics.forEach(function(ic){
      html += '<div class="org-ic'+(ic.hl?" hl":"")+'" data-ic="'+esc(ic.n)+'">'+
        '<div class="org-ic-name">'+esc(ic.n)+'</div>'+
        (ic.h?'<div class="org-ic-head">'+esc(ic.h)+'</div>':'')+
        (ic.sub?'<div class="org-ic-sub">'+esc(ic.sub)+'</div>':'')+
        '<div class="org-ic-seg">Reported under: '+esc(ic.seg)+'</div></div>';
    });
    html += '</div>';
  });
  var grid = document.getElementById("org-grid");
  grid.innerHTML = html;
  var cards = grid.querySelectorAll(".org-ic");
  for(var i=0;i<cards.length;i++){
    cards[i].addEventListener("click", function(){ openICProfile(this.getAttribute("data-ic")); });
  }
  document.getElementById("entity-counts").innerHTML =
    "As at March 31, 2026 the L&amp;T Group comprised <strong>"+GROUP_ENTITIES.subs+"</strong> subsidiaries, <strong>"+
    GROUP_ENTITIES.assoc+"</strong> associate companies, <strong>"+GROUP_ENTITIES.jv+"</strong> joint ventures and <strong>"+
    GROUP_ENTITIES.jointOps+"</strong> jointly held operations. "+cite(GROUP_ENTITIES.src);
}

function findIC(name){
  var found = null;
  Object.keys(ORG_STRUCTURE).forEach(function(g){
    ORG_STRUCTURE[g].ics.forEach(function(ic){ if(ic.n===name) found = ic; });
  });
  return found;
}

function icProfileHTML(name){
  var ic = findIC(name);
  if(!ic) return "<p>Profile not found.</p>";
  var seg = null;
  for(var i=0;i<SEGMENTS.length;i++){ if(SEGMENTS[i].n===ic.seg) seg = SEGMENTS[i]; }
  var prof = IC_PROFILES[name];

  var html = '<div class="icp-head"><div><div class="icp-name">'+esc(ic.n)+'</div>'+
    '<div class="icp-sub">'+(ic.h?"Head: <strong>"+esc(ic.h)+"</strong> \u00b7 ":"")+"Reported under <strong>"+esc(ic.seg)+"</strong> segment "+cite("p.18-19")+'</div></div></div>';

  if(prof && prof.overview) html += '<div class="pat-body" style="margin:10px 0 14px;font-size:12px">'+esc(prof.overview)+'</div>';
  else if(ic.sub) html += '<div class="icp-note">'+esc(ic.sub)+'</div>';

  if(prof && prof.leadership){
    html += '<div class="org-ic hl" style="cursor:default;margin-bottom:14px"><div class="org-ic-name">'+esc(prof.leadership.n)+'</div>'+
      '<div class="org-ic-head">'+esc(prof.leadership.r)+'</div>'+
      '<div class="org-ic-sub">'+esc(prof.leadership.d)+' '+cite(prof.leadership.p)+'</div></div>';
  }

  if(prof && prof.kpis && prof.kpis.length){
    html += '<div class="up-label" style="margin-bottom:8px">IC-Level Tracking Metrics</div><div class="g3" style="margin-bottom:14px">'+
      prof.kpis.map(function(k){
        return '<div class="mini-kpi"><div class="mk-val" style="font-size:13.5px">'+esc(k.v)+'</div><div class="mk-k">'+esc(k.k)+'</div><div class="mk-d">'+cite(k.p)+'</div></div>';
      }).join("")+'</div>';
  }

  if(seg){
    html += '<div class="up-label" style="margin-bottom:8px">Parent Segment Financials \u2014 '+esc(ic.seg)+'</div>';
    html += '<div class="g4" style="margin-bottom:6px">'+
      '<div class="mini-kpi"><div class="mk-val">\u20b9'+fmt(seg.rev26)+'<span class="mk-u">cr</span></div><div class="mk-k">Segment Revenue FY26</div><div class="mk-d '+pctClass(seg.rev26,seg.rev25)+'">'+pct(seg.rev26,seg.rev25)+' YoY '+cite(SEG_SRC.rev)+'</div></div>'+
      '<div class="mini-kpi"><div class="mk-val">\u20b9'+fmt(seg.pbit26)+'<span class="mk-u">cr</span></div><div class="mk-k">Segment PBIT FY26</div><div class="mk-d '+pctClass(seg.pbit26,seg.pbit25)+'">'+pct(seg.pbit26,seg.pbit25)+' YoY '+cite(SEG_SRC.pbit)+'</div></div>'+
      '<div class="mini-kpi"><div class="mk-val">'+((seg.pbit26/seg.rev26)*100).toFixed(1)+'<span class="mk-u">%</span></div><div class="mk-k">PBIT Margin FY26</div><div class="mk-d">Derived</div></div>'+
      '<div class="mini-kpi"><div class="mk-val">\u20b9'+fmt(seg.inflow26)+'<span class="mk-u">cr</span></div><div class="mk-k">Segment Order Inflow FY26</div><div class="mk-d">'+cite(SEG_SRC.inflow)+'</div></div>'+
      '</div>';
    html += '<div class="icp-warn" style="margin-bottom:14px"><i class="fa fa-circle-info"></i> These figures are for the <strong>'+esc(ic.seg)+'</strong> reporting segment as a whole \u2014 L&amp;T does not disclose revenue/profit separately at Independent Company level.</div>';
  }

  if(prof && prof.achievements && prof.achievements.length){
    html += '<div class="pat" style="margin-bottom:10px"><div class="pat-num">FY2025-26 Achievements '+(prof.achievementsSrc?cite(prof.achievementsSrc):"")+'</div><div class="pat-body"><ul class="tight">'+
      prof.achievements.map(function(a){ return "<li>"+esc(a)+"</li>"; }).join("")+'</ul></div></div>';
  }
  if(prof && prof.outlook && prof.outlook.length){
    html += '<div class="pat" style="margin-bottom:10px"><div class="pat-num">Outlook '+(prof.outlookSrc?cite(prof.outlookSrc):"")+'</div><div class="pat-body"><ul class="tight">'+
      prof.outlook.map(function(o){ return "<li>"+esc(o)+"</li>"; }).join("")+'</ul></div></div>';
  }
  if(prof && prof.risk){
    html += '<div class="pat risk" style="margin-bottom:10px"><div class="pat-num"><i class="fa fa-triangle-exclamation"></i> Risk Flag</div><div class="pat-body">'+esc(prof.risk)+'</div></div>';
  }
  if(prof && prof.lakshya){
    html += '<div class="icp-warn" style="background:#EFF6FF;border-color:#BFDBFE;color:#1E40AF"><i class="fa fa-bullseye"></i> <strong>Lakshya 2031 alignment:</strong>&nbsp;'+esc(prof.lakshya)+'</div>';
  }
  if(!prof){
    html += '<div class="mod-req"><i class="fa fa-triangle-exclamation"></i><div class="mod-req-t">IC-specific narrative not yet extracted</div><div class="mod-req-d">Only segment-level financials are available above for this IC.</div></div>';
  }
  return html;
}

function openICProfile(name){
  document.getElementById("ic-profile-body").innerHTML = icProfileHTML(name);
  var card = document.getElementById("ic-profile-card");
  card.style.display = "block";
  card.scrollIntoView({behavior:"smooth", block:"nearest"});
}
function closeICProfile(){ document.getElementById("ic-profile-card").style.display="none"; }

/* ═══════════ SECTOR INTELLIGENCE — ALL 23 ICs GALLERY ═══════════ */
function renderSectorGallery(){
  var grid = document.getElementById("sector-gallery");
  var allICs = [];
  Object.keys(ORG_STRUCTURE).forEach(function(g){
    ORG_STRUCTURE[g].ics.forEach(function(ic){ allICs.push({ic:ic, grp:g}); });
  });
  grid.innerHTML = allICs.map(function(x){
    var prof = IC_PROFILES[x.ic.n];
    var kpi = prof && prof.kpis && prof.kpis.length ? prof.kpis[0] : null;
    return '<div class="sect-card" data-ic="'+esc(x.ic.n)+'">'+
      '<div class="sect-grp">'+esc(x.grp)+'</div>'+
      '<div class="sect-name">'+esc(x.ic.n)+'</div>'+
      (x.ic.h?'<div class="sect-head">'+esc(x.ic.h)+'</div>':'')+
      '<div class="sect-ov">'+(prof && prof.overview ? esc(prof.overview.slice(0,150))+(prof.overview.length>150?"\u2026":"") : "Segment-level financials available; dedicated narrative pending.")+'</div>'+
      (kpi ? '<div class="sect-kpi"><strong>'+esc(kpi.v)+'</strong><span>'+esc(kpi.k)+'</span></div>' : '')+
      (prof && prof.risk ? '<div class="sect-flag">\u26a0 Risk flagged</div>' : '')+
      '</div>';
  }).join("");
  var cards = grid.querySelectorAll(".sect-card");
  for(var i=0;i<cards.length;i++){
    cards[i].addEventListener("click", function(){
      var n = this.getAttribute("data-ic");
      document.getElementById("sector-detail-title").innerHTML = '<i class="fa fa-building"></i> '+esc(n);
      document.getElementById("sector-detail-body").innerHTML = icProfileHTML(n);
      var card = document.getElementById("sector-detail-card");
      card.style.display = "block";
      card.scrollIntoView({behavior:"smooth", block:"nearest"});
    });
  }
}
function closeSectorDetail(){ document.getElementById("sector-detail-card").style.display="none"; }

/* ═══════════ LAKSHYA 2031 — IC ALIGNMENT MAP ═══════════ */
function renderLakshyaMap(){
  var rows = [];
  Object.keys(ORG_STRUCTURE).forEach(function(g){
    ORG_STRUCTURE[g].ics.forEach(function(ic){
      var prof = IC_PROFILES[ic.n];
      rows.push({n:ic.n, seg:ic.seg, lakshya: prof && prof.lakshya ? prof.lakshya : "Not yet mapped",
        kpi: prof && prof.kpis && prof.kpis.length ? prof.kpis[0].k+": "+prof.kpis[0].v : "\u2014"});
    });
  });
  document.getElementById("lakshya-map-body").innerHTML = rows.map(function(r){
    return '<tr><td><strong>'+esc(r.n)+'</strong></td><td>'+esc(r.seg)+'</td><td>'+esc(r.lakshya)+'</td><td style="font-size:10.5px;color:#64748B">'+esc(r.kpi)+'</td></tr>';
  }).join("");
}

/* ═══════════ IC-SPECIFIC RISK FLAGS ═══════════ */
function renderICRisks(){
  var flagged = [];
  Object.keys(ORG_STRUCTURE).forEach(function(g){
    ORG_STRUCTURE[g].ics.forEach(function(ic){
      var prof = IC_PROFILES[ic.n];
      if(prof && prof.risk) flagged.push({n:ic.n, seg:ic.seg, risk:prof.risk});
    });
  });
  var el = document.getElementById("ic-risk-grid");
  if(!flagged.length){ el.innerHTML = '<div class="alert-empty">No IC-specific risk flags extracted yet.</div>'; return; }
  el.innerHTML = flagged.map(function(f){
    return '<div class="risk-card" style="border-top-color:#DC2626"><div class="risk-head"><div class="risk-t">'+esc(f.n)+'</div><span class="risk-cat" style="background:#FEE2E2;color:#991B1B">'+esc(f.seg)+'</span></div>'+
      '<div class="risk-d">'+esc(f.risk)+'</div></div>';
  }).join("");
}

/* ═══════════ STRATEGY ═══════════ */
function renderStrategy(){
  document.getElementById("l26-body").innerHTML = LAKSHYA26.map(function(s){
    return '<tr><td><span class="so-badge">'+esc(s.so)+'</span></td><td><strong>'+esc(s.t)+'</strong><div class="so-m">'+esc(s.m)+'</div></td><td>'+esc(s.perf)+'</td></tr>';
  }).join("");

  document.getElementById("l31-obj").innerHTML = LAKSHYA31_OBJ.map(function(o,i){
    return '<div class="l31-card"><div class="l31-n">'+(i+1)+'</div><div class="l31-t">'+esc(o.t)+'</div><ul class="tight">'+
      o.pts.map(function(p){ return "<li>"+esc(p)+"</li>"; }).join("")+'</ul></div>';
  }).join("");

  document.getElementById("l31-enablers").innerHTML = LAKSHYA31_ENABLERS.map(function(e){
    return '<div class="enabler"><div class="en-t">'+esc(e.t)+'</div><div class="en-d">'+esc(e.d)+'</div></div>';
  }).join("");

  document.getElementById("macro-body").innerHTML = MACRO.map(function(m){
    return '<div class="pat"><div class="pat-num">'+esc(m.t)+' '+cite(m.p)+'</div><div class="pat-body">'+esc(m.d)+'</div></div>';
  }).join("");
}

/* ═══════════ SECTOR INTELLIGENCE (CMM) ═══════════ */
/* ═══════════ RISK ═══════════ */
function renderRisks(){
  document.getElementById("risk-grid").innerHTML = RISKS.map(function(r){
    return '<div class="risk-card"><div class="risk-head"><div class="risk-t">'+esc(r.t)+'</div><span class="risk-cat">'+esc(r.c)+'</span></div>'+
      '<div class="risk-d">'+esc(r.d)+'</div>'+
      '<div class="risk-m"><strong>Mitigation:</strong> '+esc(r.m)+'</div>'+
      '<div class="cite-line">'+cite(r.p)+'</div></div>';
  }).join("");
  renderICRisks();
}

/* ═══════════ ESG & CAPITALS ═══════════ */
function renderESG(){
  document.getElementById("capitals-grid").innerHTML = CAPITALS.map(function(c){
    return '<div class="cap-card"><div class="cap-t">'+c.icon+' '+esc(c.c)+'</div>'+
      c.items.map(function(it){ return '<div class="cap-row"><span class="cap-k">'+esc(it.k)+'</span><span class="cap-v">'+esc(it.v)+'</span></div>'; }).join("")+
      '</div>';
  }).join("");
  document.getElementById("capitals-cite").innerHTML = "All Value Creation Model inputs above: "+cite("p.176");
  document.getElementById("esg-targets").innerHTML = ESG_TARGETS.map(function(t){
    return '<div class="pat"><div class="pat-num">'+esc(t.t)+' '+cite(t.p)+'</div><div class="pat-body">'+esc(t.d)+'</div></div>';
  }).join("");

  // Lakshya 2026 vs 2031 ESG targets
  if(typeof ESG_LAKSHYA_TARGETS !== "undefined"){
    var l = ESG_LAKSHYA_TARGETS;
    document.getElementById("esg-lakshya-26").innerHTML = '<div class="up-label" style="margin-bottom:8px">'+esc(l.lakshya26.label)+'</div>'+
      l.lakshya26.items.map(function(it){
        return '<div class="pat"><div class="pat-num">'+esc(it.t)+'</div><div class="pat-body">Target: <strong>'+esc(it.target)+'</strong> \u2014 '+esc(it.status)+'</div></div>';
      }).join("");
    document.getElementById("esg-lakshya-31").innerHTML = '<div class="up-label" style="margin-bottom:8px">'+esc(l.lakshya31.label)+'</div>'+
      l.lakshya31.items.map(function(it){
        return '<div class="pat" style="border-left-color:#F59E0B"><div class="pat-num">'+esc(it.t)+'</div><div class="pat-body">'+(it.scope?"Scope: "+esc(it.scope):"Target finalisation underway \u2014 not yet published")+'</div></div>';
      }).join("")+'<div class="cite-line">'+cite(l.p)+'</div>';
  }

  // Per-IC emissions & water (top 10 businesses)
  if(typeof IC_EMISSIONS !== "undefined"){
    document.getElementById("ic-emissions-table").innerHTML =
      '<table class="oem-tbl"><thead><tr><th>Business</th><th class="num">Scope 1+2 Emissions (Mn tCO2e)</th><th class="num">Water Withdrawal (Mn kl)</th></tr></thead><tbody>'+
      IC_EMISSIONS.map(function(r){
        return '<tr><td>'+esc(r.ic)+' <span style="color:#94A3B8;font-size:10px">('+esc(r.short)+')</span></td><td class="num">'+(r.emissions!=null?r.emissions:"\u2014")+'</td><td class="num">'+(r.water!=null?r.water:"\u2014")+'</td></tr>';
      }).join("")+'</tbody></table><div class="cite-line" style="margin-top:8px">'+cite(IC_EMISSIONS_SRC)+'</div>';
  }

  // Water-saving initiatives
  if(typeof WATER_INITIATIVES !== "undefined"){
    document.getElementById("water-initiatives").innerHTML = WATER_INITIATIVES.map(function(w){
      return '<div class="pat"><div class="pat-num">'+esc(w.t)+' '+cite(w.p)+'</div><div class="pat-body">'+esc(w.d)+'</div></div>';
    }).join("");
  }

  // Scope 1/2/3 emissions detail
  if(typeof EMISSIONS_DETAIL !== "undefined"){
    var ed = EMISSIONS_DETAIL;
    if(_charts.emTrend) _charts.emTrend.destroy();
    _charts.emTrend = new Chart(document.getElementById("chartEmissionsTrend"), {
      type:"line",
      data:{labels: ed.intensityTrend.map(function(t){return t.y;}),
        datasets:[{label:"Emissions intensity (tCO2e/\u20b9cr)", data: ed.intensityTrend.map(function(t){return t.v;}),
          borderColor:"#1B3A6B", backgroundColor:"rgba(27,58,107,.1)", fill:true, tension:.3, pointRadius:4}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{y:{beginAtZero:false,ticks:{font:{size:10}}},x:{ticks:{font:{size:10}}}}}
    });
    document.getElementById("emissions-note").innerHTML =
      "Scope 1 (FY26): "+fmt(ed.scope1.v26)+" tCO2e "+cite(ed.scope1.p)+" \u00b7 Scope 2 (market-based): "+fmt(ed.scope2.marketBased)+" tCO2e "+cite(ed.scope2.p)+" \u00b7 "+esc(ed.intensityChange);

    var scope3sorted = ed.scope3.categories.slice().sort(function(a,b){ return b.v26-a.v26; });
    document.getElementById("scope3-table").innerHTML =
      '<table class="oem-tbl"><thead><tr><th>Category</th><th class="num">FY25</th><th class="num">FY26</th></tr></thead><tbody>'+
      scope3sorted.map(function(c){
        return '<tr><td>'+esc(c.c)+'</td><td class="num">'+(c.v25!=null?fmt(c.v25):"\u2014")+'</td><td class="num">'+fmt(c.v26)+'</td></tr>';
      }).join("")+
      '<tr class="tot"><td><strong>Total Scope 3</strong></td><td class="num"><strong>'+fmt(ed.scope3.v25)+'</strong></td><td class="num"><strong>'+fmt(ed.scope3.v26)+'</strong></td></tr>'+
      '</tbody></table>';
  }
}

/* ═══════════ CLAUDE API KEY ═══════════ */
var AI_KEY_LS = "ltintel_ai_key_v1";
function getAPIKey(){ return localStorage.getItem(AI_KEY_LS) || ""; }
function openAIConfig(){ document.getElementById("ai-modal-overlay").style.display="flex"; }
function closeAIConfig(){ document.getElementById("ai-modal-overlay").style.display="none"; }
function saveAPIKey(){
  var k = document.getElementById("ai-key-input").value.trim();
  if(k.indexOf("sk-ant-")!==0){
    document.getElementById("ai-key-status").innerHTML = '<span style="color:#DC2626">Key should start with sk-ant-</span>';
    return;
  }
  localStorage.setItem(AI_KEY_LS,k);
  updateAIStatus();
  closeAIConfig();
}
function updateAIStatus(){
  var k = getAPIKey();
  var bars = document.querySelectorAll(".ai-status-bar");
  for(var i=0;i<bars.length;i++){
    var dot = bars[i].querySelector(".ai-dot");
    var txt = bars[i].querySelector(".ai-status-text");
    if(k){ dot.style.background="#10B981"; txt.textContent="Claude AI connected"; txt.style.color="#065F46";
      bars[i].style.background="#ECFDF5"; bars[i].style.borderColor="#A7F3D0"; }
    else { dot.style.background="#DC2626"; txt.textContent="Claude AI not connected"; txt.style.color="#92400E";
      bars[i].style.background="#FFFBEB"; bars[i].style.borderColor="#FDE68A"; }
  }
}

/* ═══════════ DOCUMENT INGESTION ═══════════ */
var PENDING_FILES = [];
var PDFJS_READY = false;
window.addEventListener("pdfjs-ready", function(){ PDFJS_READY = true; });

var PDF_IMAGE_PAGE_CAP = 18;      // stays under Anthropic's 20-images-per-request limit
var PDF_IMAGE_SCALE = 1.4;        // ~0.2-0.3MB per page JPEG at this scale, well under 5MB/image limit
var PDF_TEXT_DENSITY_MIN = 800;   // chars/page below this => treat as scanned/image PDF
                                    // (real text pages run 1,000s-10,000s/page; paywall/boilerplate-only
                                    //  scanned PDFs observed at ~180 chars/page — verified against real files)
var TEXT_CHAR_BUDGET = 60000;     // per-file cap on extracted text sent to the API

function readFileAsDataURL(file){
  return new Promise(function(resolve,reject){
    var reader = new FileReader();
    reader.onload = function(e){ resolve(e.target.result); };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function readFileAsArrayBuffer(file){
  return new Promise(function(resolve,reject){
    var reader = new FileReader();
    reader.onload = function(e){ resolve(e.target.result); };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

async function processPdfFile(file){
  var buf = await readFileAsArrayBuffer(file);
  var loadingTask = window.pdfjsLib.getDocument({ data: buf });
  var doc = await loadingTask.promise;
  var totalPages = doc.numPages;

  var fullText = "";
  for(var p=1; p<=totalPages; p++){
    var page = await doc.getPage(p);
    var content = await page.getTextContent();
    fullText += content.items.map(function(it){ return it.str; }).join(" ") + "\n\n";
  }
  fullText = fullText.trim();
  var density = fullText.length / totalPages;

  if(density >= PDF_TEXT_DENSITY_MIN){
    var truncated = fullText.length > TEXT_CHAR_BUDGET;
    return {
      name: file.name, kind:"pdf", mode:"text", totalPages: totalPages,
      text: truncated ? fullText.slice(0, TEXT_CHAR_BUDGET) : fullText,
      textLength: fullText.length, truncated: truncated
    };
  }

  // Scanned / image-based PDF: render pages to JPEGs instead
  var renderPages = Math.min(totalPages, PDF_IMAGE_PAGE_CAP);
  var images = [];
  for(var i=1; i<=renderPages; i++){
    var pg = await doc.getPage(i);
    var viewport = pg.getViewport({ scale: PDF_IMAGE_SCALE });
    var canvas = document.createElement("canvas");
    canvas.width = viewport.width; canvas.height = viewport.height;
    await pg.render({ canvasContext: canvas.getContext("2d"), viewport: viewport }).promise;
    var dataUrl = canvas.toDataURL("image/jpeg", 0.82);
    images.push(dataUrl.split(",")[1]);
  }
  return {
    name: file.name, kind:"pdf", mode:"images", totalPages: totalPages,
    renderedPages: renderPages, images: images
  };
}

function handleFileSelect(evt){
  var files = evt.target.files;
  var _loop = async function(file){
    var entry = { name:file.name, type:file.type, size:file.size, status:"processing" };
    PENDING_FILES.push(entry);
    renderPendingFiles();

    try{
      if(file.type.indexOf("pdf")>=0){
        if(!PDFJS_READY && !window.pdfjsLib){
          await new Promise(function(res){ window.addEventListener("pdfjs-ready", res, {once:true}); setTimeout(res,4000); });
        }
        var result = await processPdfFile(file);
        entry.status = "done"; entry.mode = result.mode; entry.kind = result.kind; entry.totalPages = result.totalPages;
        if(result.mode==="text"){ entry.text = result.text; entry.textLength = result.textLength; entry.truncated = result.truncated; }
        else { entry.images = result.images; entry.renderedPages = result.renderedPages; }
      } else if(file.type.indexOf("image")>=0){
        var dataUrl = await readFileAsDataURL(file);
        entry.status = "done"; entry.mode = "images"; entry.images = [dataUrl.split(",")[1]];
        entry.mediaType = file.type;
      } else {
        entry.status = "error"; entry.error = "Unsupported file type";
      }
    } catch(err){
      entry.status = "error"; entry.error = err.message || "Failed to process file";
    }
    renderPendingFiles();
  };
  for(var i=0;i<files.length;i++){ _loop(files[i]); }
  evt.target.value = "";
}

function renderPendingFiles(){
  var el = document.getElementById("pending-files");
  if(!PENDING_FILES.length){ el.innerHTML=""; return; }
  el.innerHTML = PENDING_FILES.map(function(f,i){
    var kb = (f.size/1024).toFixed(0);
    var icon = f.type && f.type.indexOf("pdf")>=0 ? "\uD83D\uDCC4" : "\uD83D\uDDBC\uFE0F";
    var status = "";
    if(f.status==="processing") status = '<span class="pf-status pf-proc"><span class="ai-spinner" style="width:9px;height:9px;border-width:1.5px"></span> Processing\u2026</span>';
    else if(f.status==="error") status = '<span class="pf-status pf-err">\u26a0 '+esc(f.error)+'</span>';
    else if(f.mode==="text") status = '<span class="pf-status pf-ok">\u2705 Text extracted \u2014 '+fmt(f.textLength)+' chars, '+f.totalPages+' pages'+(f.truncated?' (truncated to '+fmt(TEXT_CHAR_BUDGET)+')':'')+'</span>';
    else if(f.mode==="images" && f.kind==="pdf") status = '<span class="pf-status pf-warn">\uD83D\uDDBC\uFE0F Scanned PDF \u2014 sending '+f.renderedPages+' of '+f.totalPages+' pages as images'+(f.renderedPages<f.totalPages?' (page cap)':'')+'</span>';
    else if(f.mode==="images") status = '<span class="pf-status pf-ok">\u2705 Ready</span>';
    return '<div class="pfile"><div><div>'+icon+' '+esc(f.name)+' <span class="pf-size">'+kb+' KB</span></div>'+status+'</div>'+
      '<button class="pf-x" data-idx="'+i+'">\u2715</button></div>';
  }).join("");
  var btns = el.querySelectorAll(".pf-x");
  for(var i=0;i<btns.length;i++){
    btns[i].addEventListener("click", function(){
      PENDING_FILES.splice(parseInt(this.getAttribute("data-idx"),10),1);
      renderPendingFiles();
    });
  }
}
function clearInputs(){
  document.getElementById("doc-text").value="";
  document.getElementById("src-name").value="";
  PENDING_FILES = [];
  renderPendingFiles();
}
function clearUpload(){
  clearInputs();
  document.getElementById("classify-result").innerHTML="";
}

function buildClassifySystemPrompt(){
  return "You are a corporate intelligence analyst for Larsen & Toubro's Central Strategy Department. Classify the uploaded news article, report or press release for its impact on the L&T Group.\n\n"+
  "Known L&T Independent Companies / Business Units:\n"+ALL_IC_NAMES.join(", ")+"\n\n"+
  "Known reporting segments:\n"+SEGMENTS.map(function(s){return s.n;}).join(", ")+"\n\n"+
  "Known sector categories:\n"+SECTOR_LIST.join(", ")+"\n\n"+
  "Rules:\n"+
  "- Map only to ICs, segments and sectors genuinely relevant to the content. Do not force-fit.\n"+
  "- Never suggest changes to Komatsu's product portfolio. L&T is the distributor and controls Sales, Services and Parts only.\n"+
  "- Be objective. Do not editorialise.\n"+
  "- If a claim in the source is unverified or speculative, say so in the summary.\n"+
  "- Never invent financial figures that are not in the source text.\n"+
  "- Respond with ONLY valid JSON. No markdown fences, no preamble. Shape:\n"+
  '{"title":"headline under 12 words","summary":"2-3 sentence neutral summary of what happened and why it matters to L&T",'+
  '"affected_ics":["IC name"],"affected_segments":["Segment name"],"affected_sectors":["Sector"],'+
  '"news_type":"Acquisition|Tender|New Project|Capex|Policy|Regulation|Litigation|Technology|Joint Venture|ESG|Macro|Competitive|Other",'+
  '"sentiment":"Positive|Negative|Neutral","severity":"Critical|High|Medium|Low","swot_category":"Strength|Weakness|Opportunity|Threat",'+
  '"business_impact":"one sentence on the likely business impact","recommended_action":"1-2 sentence suggested next step for the Central Strategy team",'+
  '"confidence":"High|Medium|Low"}';
}

async function classifyDocument(){
  var key = getAPIKey();
  if(!key){ openAIConfig(); return; }
  var text = document.getElementById("doc-text").value.trim();
  var srcName = document.getElementById("src-name").value.trim() || "Unspecified source";
  var resEl = document.getElementById("classify-result");

  if(text.length < 40 && !PENDING_FILES.length){
    resEl.innerHTML = '<div class="warn-box">Please paste article text or attach a file before analysing.</div>';
    return;
  }
  var stillProcessing = PENDING_FILES.some(function(f){ return f.status==="processing"; });
  if(stillProcessing){
    resEl.innerHTML = '<div class="warn-box">Still processing attached file(s) \u2014 please wait a moment and try again.</div>';
    return;
  }
  var fileErrors = PENDING_FILES.filter(function(f){ return f.status==="error"; });
  if(fileErrors.length){
    resEl.innerHTML = '<div class="err-box">\u26a0 '+esc(fileErrors[0].name)+': '+esc(fileErrors[0].error)+'. Remove it or try a different file.</div>';
    return;
  }

  var btn = document.getElementById("classify-btn");
  btn.disabled = true;
  btn.innerHTML = '<div class="ai-spinner" style="border-color:rgba(255,255,255,.4);border-top-color:#fff"></div> Analysing...';
  resEl.innerHTML = '<div class="ai-loading"><div class="ai-spinner"></div> Claude is classifying this document against the L&amp;T IC and segment structure...</div>';

  try{
    var content = [];
    var extractedTexts = [];
    var imageCount = 0;
    var IMAGE_CAP = 20; // Anthropic API hard limit: max 20 images per request

    for(var i=0;i<PENDING_FILES.length;i++){
      var f = PENDING_FILES[i];
      if(f.mode==="text"){
        extractedTexts.push("--- "+f.name+" ("+f.totalPages+" pages"+(f.truncated?", truncated to "+fmt(TEXT_CHAR_BUDGET)+" chars":"")+") ---\n"+f.text);
      } else if(f.mode==="images"){
        for(var j=0;j<f.images.length;j++){
          if(imageCount>=IMAGE_CAP) break;
          content.push({type:"image", source:{type:"base64", media_type: f.mediaType || "image/jpeg", data: f.images[j]}});
          imageCount++;
        }
      }
    }

    var combinedText = "Source: "+srcName+"\n\n";
    if(text) combinedText += "Pasted text:\n"+text.slice(0,14000)+"\n\n";
    if(extractedTexts.length) combinedText += extractedTexts.join("\n\n");
    if(!text && !extractedTexts.length && imageCount>0) combinedText += "Analyse the attached page image(s).";
    content.push({type:"text", text: combinedText});

    var truncNote = PENDING_FILES.some(function(f){ return f.mode==="images" && f.kind==="pdf" && f.renderedPages<f.totalPages; })
      ? " Note: one or more scanned PDFs were sent as a limited page sample due to the API's 20-image-per-request limit \u2014 mention in your summary if this may affect completeness."
      : "";

    var res = await fetch("https://api.anthropic.com/v1/messages",{
      method:"POST",
      headers:{
        "content-type":"application/json",
        "x-api-key":key,
        "anthropic-version":"2023-06-01",
        "anthropic-dangerous-direct-browser-access":"true"
      },
      body: JSON.stringify({
        model:"claude-sonnet-4-6",
        max_tokens:1200,
        system: buildClassifySystemPrompt()+truncNote,
        messages:[{role:"user", content:content}]
      })
    });

    if(!res.ok){
      var errData = {};
      try { errData = await res.json(); } catch(e){}
      var msg = errData.error ? errData.error.message : ("HTTP "+res.status);
      if(res.status===401) msg = "Invalid API key. Click Configure AI to re-enter it.";
      if(res.status===413 || (msg && msg.toLowerCase().indexOf("too large")>=0)) msg = "Request too large for the API even after processing ("+msg+"). Try removing a file or pasting just the relevant article text.";
      throw new Error(msg);
    }

    var data = await res.json();
    var raw = "";
    for(var c=0;c<data.content.length;c++){ if(data.content[c].type==="text") raw += data.content[c].text; }
    raw = raw.replace(/```json/g,"").replace(/```/g,"").trim();
    var parsed = JSON.parse(raw);

    var alertDoc = {
      title: parsed.title || "Untitled alert",
      summary: parsed.summary || "",
      affected_ics: parsed.affected_ics || [],
      affected_segments: parsed.affected_segments || [],
      affected_sectors: parsed.affected_sectors || [],
      news_type: parsed.news_type || "Other",
      severity: parsed.severity || "Medium",
      sentiment: parsed.sentiment || "Neutral",
      swot_category: parsed.swot_category || "Opportunity",
      business_impact: parsed.business_impact || "",
      recommended_action: parsed.recommended_action || "",
      confidence: parsed.confidence || "Medium",
      source: srcName,
      attachments: PENDING_FILES.map(function(f){ return f.name; }),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await db.collection(ALERTS_COLLECTION).add(alertDoc);

    clearInputs();
    resEl.innerHTML = '<div class="ok-box">\u2705 Alert saved. It now appears in Strategic Alerts, SWOT Evolution and Search.</div>'+alertCardHTML(alertDoc,true);
  }catch(err){
    resEl.innerHTML = '<div class="err-box">\u26a0 '+esc(err.message)+'</div>';
  }finally{
    btn.disabled = false;
    btn.innerHTML = '<i class="fa fa-bolt"></i> Analyse &amp; Generate Alert';
  }
}

/* ═══════════ ALERTS ═══════════ */
var ALL_ALERTS = [];
function alertCardHTML(a, isPreview){
  var sev = (a.severity||"Medium").toLowerCase();
  var when = (a.createdAt && a.createdAt.toDate) ? a.createdAt.toDate().toLocaleString("en-IN") : "Just now";
  var tags = []
    .concat((a.affected_ics||[]).map(function(x){ return '<span class="atag ic">'+esc(x)+'</span>'; }))
    .concat((a.affected_segments||[]).map(function(x){ return '<span class="atag seg">'+esc(x)+'</span>'; }))
    .concat((a.affected_sectors||[]).map(function(x){ return '<span class="atag sector">'+esc(x)+'</span>'; }))
    .join("");
  return '<div class="alert-card sev-'+sev+'-b">'+
    '<div class="alert-head"><div class="alert-title">'+esc(a.title)+'</div>'+
    '<span class="sev-badge sev-'+sev+'">'+esc(a.severity||"Medium")+'</span></div>'+
    '<div class="alert-meta">'+esc(a.source||"Unspecified source")+' \u00b7 '+esc(when)+' \u00b7 Sentiment: '+esc(a.sentiment||"Neutral")+
      ' \u00b7 Confidence: '+esc(a.confidence||"Medium")+
      ((a.attachments&&a.attachments.length)?' \u00b7 \uD83D\uDCCE '+a.attachments.length+' file(s)':'')+'</div>'+
    '<div class="alert-summary">'+esc(a.summary||"")+'</div>'+
    '<div class="alert-tags">'+tags+(a.news_type?'<span class="atag type">'+esc(a.news_type)+'</span>':'')+
      (a.swot_category?'<span class="atag swot">SWOT: '+esc(a.swot_category)+'</span>':'')+'</div>'+
    (a.business_impact?'<div class="alert-impact"><strong>Business impact:</strong> '+esc(a.business_impact)+'</div>':'')+
    (a.recommended_action?'<div class="alert-action"><strong>Recommended action:</strong> '+esc(a.recommended_action)+'</div>':'')+
    '</div>';
}
function renderAlerts(){
  var sevSel = document.getElementById("filter-severity");
  var icSel = document.getElementById("filter-ic");
  var typeSel = document.getElementById("filter-type");
  var sevFilter = sevSel ? sevSel.value : "all";
  var icFilter = icSel ? icSel.value : "all";
  var typeFilter = typeSel ? typeSel.value : "all";

  var list = ALL_ALERTS.slice();
  if(sevFilter!=="all") list = list.filter(function(a){ return a.severity===sevFilter; });
  if(typeFilter!=="all") list = list.filter(function(a){ return a.news_type===typeFilter; });
  if(icFilter!=="all") list = list.filter(function(a){
    return (a.affected_ics||[]).indexOf(icFilter)>=0 || (a.affected_sectors||[]).indexOf(icFilter)>=0 || (a.affected_segments||[]).indexOf(icFilter)>=0;
  });

  document.getElementById("alert-shown-count").textContent = list.length;
  document.getElementById("alert-total-count").textContent = ALL_ALERTS.length;
  var badge = document.getElementById("alert-count-badge");
  if(ALL_ALERTS.length){ badge.style.display="inline-block"; badge.textContent = ALL_ALERTS.length; }
  else badge.style.display="none";
  document.getElementById("ov-alert-count").textContent = ALL_ALERTS.length;

  var el = document.getElementById("alerts-list");
  el.innerHTML = list.length ? list.map(function(a){ return alertCardHTML(a); }).join("")
    : '<div class="alert-empty"><i class="fa fa-inbox"></i>No alerts match. Upload a document in Document Intelligence to generate one.</div>';

  var ov = document.getElementById("ov-recent-alerts");
  ov.innerHTML = ALL_ALERTS.length ? ALL_ALERTS.slice(0,3).map(function(a){ return alertCardHTML(a); }).join("")
    : '<div class="alert-empty"><i class="fa fa-inbox"></i>No alerts yet. Upload a newspaper article or report in Document Intelligence.</div>';
}
function populateFilters(){
  var opts = [];
  ALL_ALERTS.forEach(function(a){
    (a.affected_ics||[]).concat(a.affected_sectors||[]).concat(a.affected_segments||[]).forEach(function(x){
      if(opts.indexOf(x)<0) opts.push(x);
    });
  });
  var sel = document.getElementById("filter-ic");
  var cur = sel.value;
  sel.innerHTML = '<option value="all">All</option>'+opts.map(function(o){ return '<option value="'+esc(o)+'">'+esc(o)+'</option>'; }).join("");
  if(opts.indexOf(cur)>=0) sel.value = cur;

  var types = [];
  ALL_ALERTS.forEach(function(a){ if(a.news_type && types.indexOf(a.news_type)<0) types.push(a.news_type); });
  var tsel = document.getElementById("filter-type");
  var tcur = tsel.value;
  tsel.innerHTML = '<option value="all">All</option>'+types.map(function(o){ return '<option value="'+esc(o)+'">'+esc(o)+'</option>'; }).join("");
  if(types.indexOf(tcur)>=0) tsel.value = tcur;
}

/* ═══════════ SWOT ═══════════ */
function renderSwot(){
  var buckets = {Strength:[],Weakness:[],Opportunity:[],Threat:[]};
  ALL_ALERTS.forEach(function(a){
    var cat = a.swot_category;
    if(!buckets[cat]) cat = (a.sentiment==="Positive") ? "Opportunity" : (a.sentiment==="Negative" ? "Threat" : "Opportunity");
    buckets[cat].push(a);
  });
  var cfg = [{k:"Strength",cls:"s",i:"\uD83D\uDCAA"},{k:"Weakness",cls:"w",i:"\u26A0\uFE0F"},
             {k:"Opportunity",cls:"o",i:"\uD83D\uDE80"},{k:"Threat",cls:"t",i:"\uD83D\uDEE1\uFE0F"}];
  document.getElementById("swot-grid").innerHTML = cfg.map(function(c){
    var items = buckets[c.k];
    return '<div class="swot-box '+c.cls+'"><div class="swot-box-title">'+c.i+' '+c.k+'s <span class="swot-n">'+items.length+'</span></div>'+
      (items.length ? items.slice(0,6).map(function(a){
        return '<div class="swot-item"><div class="si-t">'+esc(a.title)+'</div><div class="si-s">'+esc(a.source||"")+'</div></div>';
      }).join("") : '<div class="swot-empty">No alerts classified as '+c.k.toLowerCase()+' yet.</div>')+
      '</div>';
  }).join("");
  drawSwotTrend();
}
function drawSwotTrend(){
  var canvas = document.getElementById("chartSwotTrend");
  if(!canvas) return;
  var byDay = {};
  ALL_ALERTS.forEach(function(a){
    var d = (a.createdAt && a.createdAt.toDate) ? a.createdAt.toDate() : new Date();
    var key = d.toISOString().slice(0,10);
    byDay[key] = (byDay[key]||0)+1;
  });
  var days = Object.keys(byDay).sort();
  if(_charts.swot) _charts.swot.destroy();
  _charts.swot = new Chart(canvas,{
    type:"line",
    data:{labels: days.length?days:["No data yet"],
      datasets:[{label:"Alerts ingested",data: days.length?days.map(function(d){return byDay[d];}):[0],
        borderColor:"#1B3A6B",backgroundColor:"rgba(27,58,107,.1)",fill:true,tension:.3,pointRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
      scales:{y:{beginAtZero:true,ticks:{stepSize:1,font:{size:10}}},x:{ticks:{font:{size:10}}}}}
  });
}

/* ═══════════ FIRESTORE STREAM ═══════════ */
db.collection(ALERTS_COLLECTION).orderBy("createdAt","desc").onSnapshot(function(snap){
  ALL_ALERTS = snap.docs.map(function(d){
    var o = d.data(); o.id = d.id; return o;
  });
  populateFilters();
  renderAlerts();
  renderSwot();
}, function(err){
  document.getElementById("alerts-list").innerHTML =
    '<div class="alert-empty"><i class="fa fa-triangle-exclamation"></i>Could not load alerts: '+esc(err.message)+'</div>';
});

/* ═══════════ SEARCH ═══════════ */
var _searchActions = [];
function runGlobalSearch(){
  var q = document.getElementById("gsearch-input").value.trim().toLowerCase();
  var el = document.getElementById("gsearch-results");
  if(q.length<2){ el.innerHTML='<div class="gs-hint">Type at least 2 characters to search across Independent Companies, segments, sectors, risks and alerts.</div>'; return; }
  var results = [];
  _searchActions = [];

  Object.keys(ORG_STRUCTURE).forEach(function(grp){
    ORG_STRUCTURE[grp].ics.forEach(function(ic){
      if((ic.n+" "+(ic.h||"")+" "+grp+" "+(ic.sub||"")).toLowerCase().indexOf(q)>=0){
        results.push({type:"ic",title:ic.n,sub:grp+(ic.h?" \u00b7 "+ic.h:""),act:function(){ jumpTab("group"); setTimeout(function(){ openICProfile(ic.n); },250); }});
      }
    });
  });
  SEGMENTS.forEach(function(s){
    if(s.n.toLowerCase().indexOf(q)>=0){
      results.push({type:"segment",title:s.n,sub:"Revenue \u20b9"+fmt(s.rev26)+" cr FY26 \u00b7 PBIT \u20b9"+fmt(s.pbit26)+" cr",act:function(){ jumpTab("financials"); }});
    }
  });
  SECTOR_LIST.forEach(function(s){
    if(s.toLowerCase().indexOf(q)>=0) results.push({type:"sector",title:s,sub:"Sector category",act:function(){ jumpTab("sector"); }});
  });
  RISKS.forEach(function(r){
    if((r.t+" "+r.c+" "+r.d).toLowerCase().indexOf(q)>=0){
      results.push({type:"risk",title:r.t,sub:r.c+" risk \u00b7 "+r.d.slice(0,110)+"...",act:function(){ jumpToICSubtab("risk"); }});
    }
  });
  ALL_ALERTS.forEach(function(a){
    var hay = (a.title+" "+a.summary+" "+(a.affected_ics||[]).join(" ")+" "+(a.affected_sectors||[]).join(" ")).toLowerCase();
    if(hay.indexOf(q)>=0) results.push({type:"alert",title:a.title,sub:(a.summary||"").slice(0,130),act:function(){ jumpTab("alerts"); }});
  });

  if(!results.length){ el.innerHTML='<div class="alert-empty"><i class="fa fa-magnifying-glass"></i>No matches found.</div>'; return; }
  var shown = results.slice(0,20);
  _searchActions = shown.map(function(r){ return r.act; });
  el.innerHTML = shown.map(function(r,i){
    return '<div class="gs-result" data-i="'+i+'"><span class="gs-result-type gs-t-'+r.type+'">'+r.type+'</span>'+
      '<div class="gs-result-title">'+esc(r.title)+'</div><div class="gs-result-sub">'+esc(r.sub)+'</div></div>';
  }).join("");
  var nodes = el.querySelectorAll(".gs-result");
  for(var i=0;i<nodes.length;i++){
    nodes[i].addEventListener("click", function(){
      var fn = _searchActions[parseInt(this.getAttribute("data-i"),10)];
      if(fn) fn();
    });
  }
}

/* ═══════════ AI COPILOT ═══════════ */
var CP_EXAMPLES = ["What changed in the latest alerts?","Which segment grew fastest in FY26?",
  "What should management monitor in CMM?","Summarise L&T's key risks","What are the Lakshya 2031 objectives?"];
function renderCopilotExamples(){
  var el = document.getElementById("cp-examples");
  el.innerHTML = CP_EXAMPLES.map(function(q,i){ return '<div class="cp-ex" data-i="'+i+'">'+esc(q)+'</div>'; }).join("");
  var nodes = el.querySelectorAll(".cp-ex");
  for(var i=0;i<nodes.length;i++){
    nodes[i].addEventListener("click", function(){
      document.getElementById("cp-input").value = CP_EXAMPLES[parseInt(this.getAttribute("data-i"),10)];
      sendCopilotMsg();
    });
  }
}
function addCpMsg(role,text,isLoading){
  var thread = document.getElementById("cp-thread");
  var div = document.createElement("div");
  div.className = "cp-msg "+(role==="user"?"user":"ai");
  if(isLoading) div.setAttribute("data-loading","1");
  div.innerHTML = '<div class="cp-avatar">'+(role==="user"?"\uD83E\uDDD1":"\uD83E\uDD16")+'</div><div class="cp-bubble">'+text+'</div>';
  thread.appendChild(div);
  thread.scrollTop = thread.scrollHeight;
  return div;
}
async function sendCopilotMsg(){
  var input = document.getElementById("cp-input");
  var q = input.value.trim();
  if(!q) return;
  var key = getAPIKey();
  if(!key){ jumpTab("upload"); setTimeout(openAIConfig,250); return; }
  addCpMsg("user", esc(q));
  input.value = "";
  var btn = document.getElementById("cp-send-btn");
  btn.disabled = true;
  var loading = addCpMsg("ai", '<div class="ai-spinner"></div> Thinking...', true);

  var ctx = {
    group_financials_FY26: GROUP_KPI.concat(GROUP_KPI_2),
    segments: SEGMENTS,
    segment_commentary: SEGMENT_NOTES,
    org_structure: ORG_STRUCTURE,
    lakshya_2026_scorecard: LAKSHYA26,
    lakshya_2031: {objectives:LAKSHYA31_OBJ, enablers:LAKSHYA31_ENABLERS},
    cmm_business: CMM,
    risks: RISKS,
    macro: MACRO,
    esg_targets: ESG_TARGETS,
    recent_alerts: ALL_ALERTS.slice(0,15).map(function(a){
      return {title:a.title,summary:a.summary,severity:a.severity,ics:a.affected_ics,
              sectors:a.affected_sectors,type:a.news_type,swot:a.swot_category,source:a.source};
    })
  };

  try{
    var res = await fetch("https://api.anthropic.com/v1/messages",{
      method:"POST",
      headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01",
        "anthropic-dangerous-direct-browser-access":"true"},
      body: JSON.stringify({
        model:"claude-sonnet-4-6",
        max_tokens:800,
        system:"You are the AI Copilot for L&T's Central Strategy Department Strategic Intelligence Platform.\n\n"+
          "Answer using ONLY the JSON context supplied below. It is drawn from L&T's Integrated Annual Report 2025-26 plus alerts already ingested on this platform.\n"+
          "- If the answer is not in the context, say so plainly. Never guess or invent figures, competitor names or news.\n"+
          "- Cite the annual report page (the 'p' fields) whenever you quote a figure.\n"+
          "- Never suggest changes to Komatsu's product portfolio: L&T is the distributor and controls Sales, Services and Parts only.\n"+
          "- Keep answers under 160 words. Use short paragraphs or bullets.\n\n"+
          "CONTEXT:\n"+JSON.stringify(ctx),
        messages:[{role:"user", content:q}]
      })
    });
    loading.remove();
    if(!res.ok){
      var e = {}; try{ e = await res.json(); }catch(x){}
      throw new Error(e.error ? e.error.message : ("HTTP "+res.status));
    }
    var data = await res.json();
    var reply = "";
    for(var i=0;i<data.content.length;i++){ if(data.content[i].type==="text") reply += data.content[i].text; }
    addCpMsg("ai", esc(reply).replace(/\n/g,"<br>"));
  }catch(err){
    if(loading.parentNode) loading.remove();
    addCpMsg("ai", '<span style="color:#DC2626">\u26a0 '+esc(err.message)+'</span>');
  }finally{
    btn.disabled = false;
  }
}

/* ═══════════ SOURCE VERIFICATION ═══════════ */
function renderVerify(){
  var rows = [
    {s:"L&T Integrated Annual Report 2025-26 \u2014 Overall Financial Review", u:"Group KPIs, order book/inflow, revenue, PAT, EPS, RONW, gearing", p:"p.42\u201348"},
    {s:"IAR 2025-26 \u2014 Segment-wise Revenue &amp; PBIT charts", u:"All segment comparisons and IC profile figures", p:"p.47\u201348"},
    {s:"IAR 2025-26 \u2014 Group Structure", u:"Independent Company organogram and leadership", p:"p.18\u201319"},
    {s:"IAR 2025-26 \u2014 Business Model and Strategy", u:"Lakshya 2026 scorecard, Lakshya 2031 objectives and enablers", p:"p.29\u201334"},
    {s:"IAR 2025-26 \u2014 Risk Management Framework", u:"Risk register and macro outlook", p:"p.35\u201338"},
    {s:"IAR 2025-26 \u2014 Others Segment (CE&amp;IPDD)", u:"CMM structure, business environment, achievements, outlook", p:"p.157\u2013162"},
    {s:"IAR 2025-26 \u2014 Value Creation Model", u:"Six capitals input metrics", p:"p.176"},
    {s:"IAR 2025-26 \u2014 Natural Capital &amp; BRSR", u:"Carbon/water neutrality targets, emissions intensity, LTIFR", p:"p.212\u2013223, p.369, p.383"},
    {s:"IAR 2025-26 \u2014 Standalone Financial Statements, Note 40", u:"Standalone segment revenue table", p:"p.548"},
    {s:"IAR 2025-26 \u2014 Annexure to Board\u2019s Report", u:"CMM leadership transition", p:"p.441"},
    {s:"User-uploaded newspapers, articles and reports", u:"Strategic Alerts, SWOT Evolution, Copilot context", p:"Ingested via Document Intelligence"}
  ];
  document.getElementById("source-log-body").innerHTML = rows.map(function(r){
    return '<tr><td>'+r.s+'</td><td>'+r.u+'</td><td>'+r.p+'</td><td><a class="src-tag" href="'+AR_URL+'" target="_blank" rel="noopener">Open source \u2197</a></td></tr>';
  }).join("");
}

/* ═══════════ WIRE UP EVENTS ═══════════ */
function wireEvents(){
  var tabs = document.querySelectorAll(".tab");
  for(var i=0;i<tabs.length;i++){
    tabs[i].addEventListener("click", function(){ switchTab(this); });
  }
  var subtabs = document.querySelectorAll(".subtab");
  for(var st=0;st<subtabs.length;st++){
    subtabs[st].addEventListener("click", function(){ switchSubTab(this); });
  }
  var jumps = document.querySelectorAll("[data-jump]");
  for(var j=0;j<jumps.length;j++){
    jumps[j].addEventListener("click", function(){ jumpTab(this.getAttribute("data-jump")); });
  }
  var subjumps = document.querySelectorAll("[data-subjump]");
  for(var sj=0;sj<subjumps.length;sj++){
    subjumps[sj].addEventListener("click", function(){ jumpToICSubtab(this.getAttribute("data-subjump")); });
  }
  document.getElementById("btn-logout").addEventListener("click", logout);
  document.getElementById("classify-btn").addEventListener("click", classifyDocument);
  document.getElementById("clear-btn").addEventListener("click", clearUpload);
  document.getElementById("file-input").addEventListener("change", handleFileSelect);
  document.getElementById("btn-browse").addEventListener("click", function(){ document.getElementById("file-input").click(); });
  document.getElementById("ic-profile-close").addEventListener("click", closeICProfile);
  document.getElementById("sector-detail-close").addEventListener("click", closeSectorDetail);

  var aiBtns = document.querySelectorAll(".btn-ai-config");
  for(var k=0;k<aiBtns.length;k++) aiBtns[k].addEventListener("click", openAIConfig);
  document.getElementById("ai-save-btn").addEventListener("click", saveAPIKey);
  document.getElementById("ai-cancel-btn").addEventListener("click", closeAIConfig);
  document.getElementById("ai-modal-overlay").addEventListener("click", function(e){ if(e.target===this) closeAIConfig(); });

  document.getElementById("filter-severity").addEventListener("change", renderAlerts);
  document.getElementById("filter-ic").addEventListener("change", renderAlerts);
  document.getElementById("filter-type").addEventListener("change", renderAlerts);

  document.getElementById("gsearch-input").addEventListener("input", runGlobalSearch);
  document.getElementById("cp-send-btn").addEventListener("click", sendCopilotMsg);
  document.getElementById("cp-input").addEventListener("keydown", function(e){ if(e.key==="Enter") sendCopilotMsg(); });

  var dz = document.getElementById("dropzone");
  dz.addEventListener("dragover", function(e){ e.preventDefault(); dz.classList.add("over"); });
  dz.addEventListener("dragleave", function(){ dz.classList.remove("over"); });
  dz.addEventListener("drop", function(e){
    e.preventDefault(); dz.classList.remove("over");
    handleFileSelect({target:{files:e.dataTransfer.files, value:""}});
  });
}

/* ═══════════ INIT ═══════════ */
function init(){
  renderOverview();
  renderFinancials();
  renderOrgGrid();
  renderStrategy();
  renderLakshyaMap();
  renderSectorGallery();
  renderRisks();
  renderESG();
  renderVerify();
  renderCopilotExamples();
  updateAIStatus();
  wireEvents();
  runGlobalSearch();
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init);
else init();
