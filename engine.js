/* ============================================================
 * engine.js — 五校精确计分引擎（数据源：各校官网在线计算器）
 * ============================================================ */

// 用户输入科目名 -> 统一代码
const SUBJECT_CODE = {
  '英國語文':'ENG','中國語文':'CHIN','數學':'MATH','公民與社會發展':'CSD',
  '生物 Biology':'BIO','化學 Chemistry':'CHEM','物理 Physics':'PHYS',
  '中國歷史 Chinese History':'CHIST','中國文學 Chinese Literature':'CHLIT',
  '綜合科學 Integrated Science':'ISCI','設計與應用科技 DAT':'DAT',
  '經濟 Economics':'ECON','倫理與宗教 Ethics & Religious Studies':'ERS',
  '地理 Geography':'GEOG','健康管理與社會關懷 HMSC':'HMSC','歷史 History':'HIST',
  '資訊及通訊科技 ICT':'ICT','英語文學 Literature in English':'ENLIT',
  '體育 Physical Education':'PE','科技與生活 STL':'TL','旅遊與款待 THS':'THS',
  '視覺藝術 Visual Arts':'VA','企業會計與財務概論 BAFS':'BAFS',
  '數學延伸部分 M1':'M1','數學延伸部分 M2':'M2',
  // 英文别名
  'English Language':'ENG','Chinese Language':'CHIN','Mathematics Compulsory Part':'MATH',
  'Mathematics Extended Part (Calculus and Statistics) - Module 1':'M1',
  'Mathematics Extended Part (Algebra and Calculus) - Module 2':'M2',
};
const CODE_CN={
  ENG:'英文',CHIN:'中文',MATH:'數學',CSD:'公民科',BIO:'生物',CHEM:'化學',PHYS:'物理',
  CHIST:'中國歷史',CHLIT:'中國文學',ISCI:'綜合科學',DAT:'設計與應用科技',ECON:'經濟',
  ERS:'倫理與宗教',GEOG:'地理',HMSC:'健康管理與社會關懷',HIST:'歷史',ICT:'資訊科技',
  ENLIT:'英語文學',PE:'體育',TL:'科技與生活',TLCT:'科技與生活(時裝)',TLFS:'科技與生活(食品)',
  THS:'旅遊與款待',VA:'視覺藝術',BAFS:'商科',
  M1:'數學延伸M1',M2:'數學延伸M2',
};
// CUHK 科目代码 -> 统一代码
const CUHK_CODE={
  AENGL:'ENG',ACHIN:'CHIN',AMATH:'MATH',ACTSD:'CSD',AMTH1:'M1',AMTH2:'M2',
  ABIOL:'BIO',ACHEM:'CHEM',APHYS:'PHYS',ACSCI:'ISCI',ADATE:'DAT',AECON:'ECON',
  AGEOG:'GEOG',AINCT:'ICT',ABAFS:'BAFS',ACHIH:'CHIST',ACHLT:'CHLIT',AENLT:'ENLIT',
  AERST:'ERS',AHIST:'HIST',AHMSC:'HMSC',AISCI:'ISCI',AMUSC:'PE',APHED:'PE',
  ATHST:'THS',ATLCT:'TLCT',ATLFS:'TLFS',AVIAR:'VA',
};

/* 把用户输入（collectSubjects 的结果）转成 {code, point} 列表 */
function normalizeSubjects(items){
  return items.map(i=>{
    let code=SUBJECT_CODE[i.subject] || SUBJECT_CODE[i.name] || i.subject;
    return {code, point:i.point, name:i.name, subject:i.subject};
  });
}
function pointMap(items){
  const m={};
  items.forEach(x=>{ const c=SUBJECT_CODE[x.subject]||SUBJECT_CODE[x.name]||x.subject; if(c!=='CSD') m[c]=x.point; });
  return m;
}

/* ---------- CUHK 引擎（对齐中大官方 Score Calculator 2026 线上版内联实现） ---------- */
/* formula 展开为"必选科目 + best池" */
function cuhkFormulaParts(formula){
  // 返回 {fixed:[codes], groups:[{n,codes|null}]}
  const parts=formula.split('+').map(s=>s.trim());
  const fixed=[],groups=[];
  for(const p of parts){
    const mFull=/^Best\((\d+),\[([^\]]+)\]\)$/.exec(p);
    const mBest=/^Best\((\d+)\)$/.exec(p);
    if(mFull){ groups.push({n:+mFull[1],codes:mFull[2].split(',').map(c=>CUHK_CODE[c]||c)}); }
    else if(mBest){ groups.push({n:+mBest[1],codes:null}); }
    else if(CUHK_CODE[p]){ fixed.push(CUHK_CODE[p]); }
  }
  return {fixed,groups};
}
/* 官方权重表达式解析：plain=单科固定倍率；best=候选科中最佳 N 科享倍率（其余不加权） */
function cuhkWeightEntries(expr){
  const entries=[];
  if(!expr) return entries;
  const re=/(Best\((\d+),\[([^\]]+)\]\)|[A-Z0-9]+):([\d.]+)/g;
  let m;
  while((m=re.exec(expr))){
    if(m[1].startsWith('Best')){
      entries.push({type:'best',n:+m[2],codes:m[3].split(',').map(c=>CUHK_CODE[c]||c),factor:parseFloat(m[4])});
    } else entries.push({type:'plain',code:CUHK_CODE[m[1]]||m[1],factor:parseFloat(m[4])});
  }
  return entries;
}
/* 官方 scoreScale：医科（JS4501/4502）使用独立换算表 */
const CUHK_CONV={'5**':8.5,'5*':7,'5':5.5,'4':4,'3':3,'2':2,'1':1};
const CUHK_CONV_MED={'5**':7,'5*':6,'5':5,'4':4,'3':3,'2':2,'1':1};
function cuhkIsMed(prog){ return prog.code==='JS4501'||prog.code==='JS4502'; }
function cuhkPointMap(prog, items){
  const m={};
  items.forEach(x=>{
    const c=SUBJECT_CODE[x.subject]||SUBJECT_CODE[x.name]||x.subject;
    if(c==='CSD') return;
    if(cuhkIsMed(prog)){
      const g=x.grade||'';
      m[c]=(CUHK_CONV_MED[g]!=null)?CUHK_CONV_MED[g]:x.point;
    } else m[c]=x.point;
  });
  return m;
}
/* CUHK 计算 + 明细同源（对齐官方最新版 weighting→cap→pair 去重→formula 展开） */
function cuhkCalcDetail(prog, items){
  const pm=cuhkPointMap(prog,items);
  // 官方 weighting()：未加权科 weighted=0，仅表达式命中的科享倍率
  const sm={};
  Object.keys(pm).forEach(c=>{ sm[c]={original:pm[c],weighted:0,weightedFactor:undefined}; });
  for(const e of cuhkWeightEntries(prog.weightExpr)){
    if(e.type==='plain'){
      if(sm[e.code]){ sm[e.code].weighted=roundE(e.factor*sm[e.code].original); sm[e.code].weightedFactor=e.factor; }
    } else {
      // or/best 槽：候选科中按原分取最佳 N 科加权，其余保持原分
      const cands=e.codes.filter(c=>sm[c]&&sm[c].original>0)
        .map(c=>({c,score:sm[c].original}))
        .sort((a,b)=>b.score-a.score).slice(0,e.n);
      cands.forEach(x=>{ sm[x.c].weighted=roundE(e.factor*sm[x.c].original); sm[x.c].weightedFactor=e.factor; });
    }
  }
  const eff=c=>sm[c]&&(sm[c].weighted>0?sm[c].weighted:sm[c].original);
  if(cuhkIsMed(prog)){
    /* 医科 JS4501/4502（官方 formulaDigest 专用分支）：
       先做 M1/M2 配对去重；M1/M2 不作选修计，若其等级高于 6 科中最差科，则与最差科平均折半替换 */
    {
      const a=sm['M1'],b=sm['M2'];
      if(a&&b){ if(eff('M1')>=eff('M2')) delete sm['M2']; else delete sm['M1']; }
    }
    const m12=['M1','M2'].filter(c=>sm[c]);
    if(m12.length){
      const highest=m12.reduce((a,b)=>sm[b].original>sm[a].original?b:a);
      const bioChem=['BIO','CHEM'].filter(c=>sm[c]);
      const bestBC=bioChem.length?bioChem.reduce((a,b)=>sm[b].original>sm[a].original?b:a):null;
      const CORE3=['CHIN','ENG','MATH'];
      const after=Object.keys(sm).filter(c=>c!=='M1'&&c!=='M2'&&c!==bestBC);
      const afterNotCore=after.filter(c=>!CORE3.includes(c));
      const worst=after.slice().sort((a,b)=>sm[a].original-sm[b].original)[0];
      if(afterNotCore.length<=1||!worst){
        sm[highest].weighted=roundE(eff(highest)/2);   // 仅 M1/M2，折半计入
      } else if(sm[worst].original>sm[highest].original&&after.length>=2){
        delete sm[highest];                             // 最差科都比 M1 高 → M1 不计入
      } else {
        sm[worst].weighted=roundE((eff(highest)+eff(worst))/2);
        delete sm[highest];
      }
    }
  } else {
    // JS4601：最多 3 科加权——按加权分取前 3（平局依次比倍率、原分），其余恢复原分
    if(prog.code==='JS4601'){
      const keep=Object.keys(sm).filter(k=>sm[k].weighted>0)
        .sort((a,b)=>(sm[b].weighted-sm[a].weighted)
                   ||((sm[b].weightedFactor||0)-(sm[a].weightedFactor||0))
                   ||(sm[b].original-sm[a].original))
        .slice(0,3);
      Object.keys(sm).forEach(k=>{
        if(sm[k].weighted>0&&!keep.includes(k)){ sm[k].weighted=0; sm[k].weightedFactor=undefined; }
      });
    }
    // 配对科目去重（官方：AMTH1/2、ACSCI/ISCI、ATLCT/ATLFS 各取较高者；后两组在我们科目体系中同键，天然去重）
    const a=sm['M1'],b=sm['M2'];
    if(a&&b){ if(eff('M1')>=eff('M2')) delete sm['M2']; else delete sm['M1']; }
  }
  // formula 展开：固定科直接入选；Best(n) 从「尚未入选」的池按加权分优先选取
  const parts=cuhkFormulaParts(prog.formula||'Best(5)');
  const maxWeight=prog.code==='JS4601'?3:100;
  let totalWeighted=0;
  const inScope=[];   // 已入选科目代码（供 Best(n) 池排除，与官方一致）
  const rows=[];      // 明细
  Object.keys(pm).forEach(c=>{
    rows.push({code:c,label:(CODE_CN[c]||c),point:pm[c],
               weight:(sm[c]&&sm[c].weightedFactor)||1,
               weighted:roundE((sm[c]&&sm[c].weighted>0)?sm[c].weighted:pm[c]),
               included:'',count:0,exprValue:0});
  });
  const byCode={}; rows.forEach(r=>byCode[r.code]=r);
  const scoreOf=c=>sm[c]&&(sm[c].weighted>0?sm[c].weighted:sm[c].original);
  function bestPick(n,poolCodes){
    // 官方 best()：按加权分→倍率→原分降序；名额用满后改用原分；再按实际得分取前 n
    const list=poolCodes.filter(c=>sm[c]).map(c=>({
      c,weighted:sm[c].weighted,weightedFactor:sm[c].weightedFactor,original:sm[c].original,score:0}));
    list.sort((a,b)=>(b.weighted-a.weighted)
                  ||((b.weightedFactor||0)-(a.weightedFactor||0))
                  ||(b.original-a.original));
    list.forEach(x=>{
      x.score=(totalWeighted<maxWeight&&x.weighted>0)?x.weighted:x.original;
      totalWeighted++;
    });
    list.sort((a,b)=>b.score-a.score);
    return list.slice(0,n);
  }
  function take(c,score){
    inScope.push(c);
    const r=byCode[c]; if(!r) return;
    r.count++; r.included='best'; r.exprValue=roundE(score);
  }
  parts.fixed.forEach(c=>{
    if(sm[c]) take(c, sm[c].weighted>0?sm[c].weighted:pm[c]);
  });
  for(const g of parts.groups){
    let pool;
    if(g.codes){ pool=g.codes.filter(c=>sm[c]); }
    else {
      pool=Object.keys(sm).filter(c=>!inScope.includes(c));
      pool.sort((a,b)=>(sm[b].weighted-sm[a].weighted)
                    ||((sm[b].weightedFactor||0)-(sm[a].weightedFactor||0))
                    ||(sm[b].original-sm[a].original));
    }
    bestPick(g.n,pool).forEach(x=>take(x.c,x.score));
  }
  const total=roundE(rows.reduce((a,r)=>a+(r.included?r.exprValue:0),0));
  rows.sort((a,b)=>b.weighted-a.weighted);
  return {rows,total};
}
function calcCUHK(prog, items){ return cuhkCalcDetail(prog,items).total; }

/* ---------- 通用 best5 / 加权 best5 引擎（PolyU/HKUST/CityU） ---------- */
/* 城大官网把科目权重写在名称里，如 "1.5: Mathematics / Physics"。
   这里解析出来注入 weightings，避免权重失效。 */
function cityuWeightsFromName(nameEn){
  const w={};
  if(!nameEn) return w;
  const CODE_MAP={
    mathematics:'MATH',math:'MATH',english:'ENG',chinese:'CHIN',physics:'PHYS',
    chemistry:'CHEM',biology:'BIO','m1':'M1','m2':'M2',ict:'ICT',
    'information technology':'ICT',economics:'ECON',geography:'GEOG',
    history:'HIST','chinese history':'CHIST','chinese literature':'CHLIT',
    'business, accounting and financial studies':'BAFS',bafs:'BAFS',
    'integrated science':'ISCI','design and applied technology':'DAT',
    'literature in english':'ENLIT','visual arts':'VA','physical education':'PE',
    'tourism and hospitality':'THS','ethics and religious studies':'ERS',
    'health management and social care':'HMSC'
  };
  // 从每个 "1.5: ..." 权重块取到下一个权重块或字符串结束
  const re=/(\d+(?:\.\d+)?)\s*:\s*([^]*?)(?=\d+(?:\.\d+)?\s*:|$)/g;
  let m;
  while((m=re.exec(nameEn))){
    const factor=parseFloat(m[1]);
    m[2].split(/\/\s*|,\s*/).forEach(raw=>{
      const key=raw.trim().toLowerCase().replace(/\s+/g,' ');
      if(CODE_MAP[key]) w[CODE_MAP[key]]=factor;
    });
  }
  return w;
}

function calcWeightedBest(prog, items){
  const pm=pointMap(items);
  let w=prog.weightings||{};
  // PolyU 第 6 科 bonus（第 6 科达 3 级或以上额外加分，按官网加权分 ×0.1）
  const weighted=Object.keys(pm).map(c=>({c,v:pm[c]*(w[c]||1)}));
  weighted.sort((a,b)=>b.v-a.v);
  let total=0;
  for(let i=0;i<Math.min(5,weighted.length);i++) total+=weighted[i].v;
  if(prog.bonus6 && weighted.length>=6) total+=weighted[5].v*0.1;
  return roundE(total);
}

/* ---------- CityU 引擎（对齐城大官方 Score Calculator 2026 线上版） ----------
 * 官方算法（dse_subject_calc.js + dse_group_weighting.js 生产代码逐行核对）：
 *  1) 普通权重规则：科目 weight = field_score_weight；其余科目 ×1
 *  2) 组规则（best_of_this_group）：组内成员先置 other 权重，等级最高者得 best
 *  3) 每科得分 = 等级换算点数 × 权重（8.5 体系：5**=8.5、5*=7、5=5.5）
 *  4) 排序：calc_firstly 优先 → 加权分高在前 → 同分核心科先于选修
 *  5) mode=best5 取最佳 5 科；best3plus2 取 3 核心 + 2 选修
 * 数据来源：cityu_rules.js（官方 weight-info Published 版逐专业抓取）
 */
function cityuCalcDetail(prog, items){
  const RULES=(typeof CITYU_RULES!=='undefined' && CITYU_RULES)||
              (typeof window!=='undefined' && window.CITYU_RULES)||{};
  const rules=RULES[prog.code]||{};
  const weights=rules.weights||{};
  const groups=rules.groups||[];
  const firstly=rules.firstly||[];
  const oneOf=rules.oneOf||[];
  const mode=rules.mode||'best5';

  // 构建科目行：核心科（ENG/CHIN/MATH）在前，选修按输入顺序定位
  const rows=[];
  let oneOfExisted=false, electPos=0;
  const coreCodes=['ENG','CHIN','MATH'];
  const pm=pointMap(items);
  coreCodes.forEach(c=>{
    if(pm[c]===undefined||pm[c]===null||isNaN(pm[c])) return;
    rows.push({code:c,tid:c,lvl:pm[c],type:'core',position:'core',point:pm[c],weight:1});
  });
  items.forEach(it=>{
    if(!it||!it.subject) return;
    const c=SUBJECT_CODE[it.subject]||SUBJECT_CODE[it.name]||it.subject;
    if(coreCodes.includes(c)) return;
    if(it.point===undefined||it.point===null||isNaN(it.point)||it.point<=0) return;
    if(c==='CSD') return;
    electPos++;
    rows.push({code:c,tid:c,lvl:it.point,type:'elect',position:'elect_position'+electPos,point:it.point,weight:1});
  });

  // 权重解析（与官方 resolver 语义一致）
  rows.forEach(s=>{
    Object.keys(weights).forEach(c=>{ if(c===s.code) s.weight=weights[c]; });
  });
  const MATH_TIDS=['MATH','M1','M2'];
  if(groups.length){
    if(rules.maths==='1' && groups.some(g=>g.ids.filter(id=>MATH_TIDS.includes(id)).length>1)){
      // 官方 math-restriction：跳过该组
    } else {
      groups.forEach(g=>{
        const members=rows.filter(s=>g.ids.includes(s.code));
        if(!members.length) return;
        members.forEach(s=>{ s.weight=g.other; });
        const entered=members.filter(s=>s.lvl>0);
        if(!entered.length) return;
        const highest=Math.max(...entered.map(s=>s.lvl));
        const winner=entered.find(s=>s.lvl===highest);
        winner.weight=g.best;
      });
    }
  }

  // 排序键：calc_firstly('1'/'0') + 加权分(9位补零) + 类型后缀（官方降序）
  rows.forEach(s=>{
    let cf=firstly.includes(s.code)?'1':'0';
    if(oneOf.includes(s.code)){
      if(!oneOfExisted) oneOfExisted=true;
      else cf='0';
    }
    s.score=roundE(s.lvl*s.weight);
    s.sortKey=cf+'-'+String(Math.round(s.score*10000)).padStart(9,'0')+
      (s.type==='core'?'-a':'-b');
  });
  const all=rows.slice().sort((a,b)=> b.sortKey<a.sortKey?-1:b.sortKey>a.sortKey?1:0);
  const cores=all.filter(s=>s.type==='core');
  const elects=all.filter(s=>s.type==='elect');

  // M1/M2/MATH 合一（官方 maths_as_one）
  if(rules.maths==='1'){
    const cands=all.filter(s=>MATH_TIDS.includes(s.code));
    if(cands.length>1){
      let best=cands[0];
      cands.forEach(s=>{ if(s.sortKey>best.sortKey) best=s; });
      const drop=new Set(cands.filter(s=>s!==best).map(s=>s.code));
      for(const arr of [all,cores,elects]){
        for(let i=arr.length-1;i>=0;i--) if(drop.has(arr[i].code)) arr.splice(i,1);
      }
    }
  }

  let selected;
  if(mode==='best3plus2') selected=[...cores.slice(0,3),...elects.slice(0,2)];
  else if(mode==='best4') selected=all.slice(0,4);
  else if(mode==='best4plus2') selected=[...cores.slice(0,4),...elects.slice(0,2)];
  else selected=all.slice(0,5);
  selected.forEach(s=>{ s.included='best'; });
  const total=roundE(selected.reduce((a,s)=>a+s.score,0));
  all.forEach(s=>{
    if(!s.included) s.included='';
    s.label=(typeof CODE_CN!=='undefined'&&CODE_CN[s.code])?CODE_CN[s.code]:s.code;
    s.weighted=s.score; s.exprValue=s.score;
  });
  return {rows:all,total,mode,weights};
}
function calcCityU(prog, items){ return cityuCalcDetail(prog,items).total; }

/* ---------- HKUST 引擎（2027 JUPAS 官网 Score Formulae） ----------
 * 官网规则（见 publication.join.ust.hk, HKUST Admissions 2027）：
 *  - 计算最佳 5 科；固定科按倍数（英文 ×1.5/×2/×1、数学 ×1/×2、中文 ×1.5）
 *  - 其余名额从所有科目按「点数 × 官网科目权重」取最高
 *  - 加权选修（权重 >1）最多 TWO 个计入 Best 5（官网 remarks 原话）
 * 数据来源：data.js 每科 weightings + formulaType（旧代码误读为 ftype 导致全部走兜底）。
 */
function hkustParts(t){
  // fixed: [[code, multiplier], ...]；maxWeighted: Best5 中享「加权倍率」的科目上限
  // 官网：加权科按「点数×权重」排序，仅前 maxWeighted 科享倍率，其余加权科降为 ×1 计入 Best5
  if(t==='eng1_math1_sci2_other1')    return {fixed:[['ENG',1],['MATH',1]],           maxWeighted:2};
  if(t==='eng1.5_math1_sci2_other2')  return {fixed:[['ENG',1.5],['MATH',1]],         maxWeighted:2};
  if(t==='eng2_math2_sci_other2')     return {fixed:[['ENG',2],['MATH',2]],           maxWeighted:2};
  if(t==='eng2_math2_bestSciOther2')  return {fixed:[['ENG',2],['MATH',2]],           maxWeighted:2};
  if(t==='eng2_chi1.5_best3')         return {fixed:[['ENG',2],['CHIN',1.5]],         maxWeighted:0};
  if(t==='eng2_math2_best3')          return {fixed:[['ENG',2],['MATH',2]],           maxWeighted:0};
  return {fixed:[['ENG',2],['MATH',2]], maxWeighted:2}; // 兜底
}
/* HKUST 第6科额外加分（官网 2027 UG Brochure p.8）：
 *  bonus% = 点数/8.5 × 5%；加分 = bonus% × Highest Attainable Score（Best5 理论最高分）
 *  官网脚注：百分比表仅显示到 2 位小数，精确计算用原始比率（计算器结果为准）。
 *  例：3级 → 3/8.5×5% = 1.7647%，×HAS63.75 = 1.125 → 显示 1.13（与官网计算器一致）。
 *  仅用于 HKUST 引擎；HKU/CUHK/PolyU/CityU 不受影响。 */
function hkustBonusRate(point){
  if(point==null||isNaN(point)||point<=0) return 0;
  return point/8.5*0.05; // 精确比率，不四舍五入
}
// 满分虚拟科目集（覆盖所有可能科目），用于算专业理论最高分 HAS
let _hkustFullItems=null;
function hkustFullItems(){
  if(_hkustFullItems) return _hkustFullItems;
  const seen={},codes=[];
  Object.keys(SUBJECT_CODE).forEach(k=>{ const c=SUBJECT_CODE[k]; if(c&&!seen[c]){seen[c]=1;codes.push(c);} });
  Object.keys(CUHK_CODE).forEach(k=>{ const c=CUHK_CODE[k]; if(c&&!seen[c]){seen[c]=1;codes.push(c);} });
  ['ENG','MATH','CHIN','BIO','CHEM','PHYS','M1','M2','ICT','DAT','ECON','GEOG','HIST'].forEach(c=>{ if(!seen[c]){seen[c]=1;codes.push(c);} });
  _hkustFullItems=codes.map(c=>({subject:c,name:c,point:8.5,grade:'5**'}));
  return _hkustFullItems;
}
// 专业最高可得分 HAS（Highest Attainable Score，官网手册每专业标注）：
// 按官网公式结构，Best5 全部按 8.5 满分：固定科 ×倍数 + 加权名额科 ×权重 + 其余名额 ×1。
// 校验基准：JS5102(eng1.5_math1_sci2_other2, PHYS/M1×2) = 8.5×1.5+8.5+8.5×2+8.5×2+8.5 = 63.75
function hkustMaxScore(prog){
  const w=prog.weightings||{};
  const {fixed,maxWeighted}=hkustParts(prog.formulaType||'');
  let s=0;
  // 固定科满分
  fixed.forEach(([c,mul])=>{ s+=8.5*mul; });
  // 加权名额科：取权重最大的 maxWeighted 科（至少按 ×1 计），每科 8.5×权重
  const wvals=Object.keys(w)
    .filter(c=>!fixed.some(f=>f[0]===c))
    .map(c=>w[c]>1?w[c]:1).sort((a,b)=>b-a);
  const weightedMul=wvals.slice(0,maxWeighted);
  // 不足 maxWeighted 个加权科时，用 ×1 补足名额
  while(weightedMul.length<maxWeighted) weightedMul.push(1);
  weightedMul.forEach(mul=>{ s+=8.5*mul; });
  // 其余名额按 ×1 满分，凑满 5 科
  const otherN=Math.max(0,5-fixed.length-weightedMul.length);
  s+=otherN*8.5;
  return roundE(s);
}

/* HKUST 计算 + 明细同源：返回 {rows,total,baseTotal,bonus}
 * 官网算法（UG Brochure 2027 p.5/p.8）：
 *  1) 固定科按倍数；2) 加权科按「点数×官网权重」降序，前 maxWeighted 科享倍率，
 *  其余加权科降为 ×1；3) Best5 = 固定科 + 最终加权分最高的其余科；
 *  4) 第6科 bonus = (第6科点数/8.5×5%) × HAS，最终分保留 1 位小数（官网计算器口径）。*/
function hkustCalcDetail(prog, items, skipBonus){
  const pm=pointMap(items);
  const w=prog.weightings||{};
  const {fixed,maxWeighted}=hkustParts(prog.formulaType||'');
  const fixedCodes=fixed.map(f=>f[0]);
  const rows=[], byCode={};
  Object.keys(pm).forEach(c=>{
    const r={code:c,label:(CODE_CN[c]||c),point:pm[c],weight:w[c]||1,
             weighted:roundE(pm[c]*(w[c]||1)),included:'',count:0,exprValue:0};
    rows.push(r); byCode[c]=r;
  });
  // 1) 固定科：按官网倍数覆盖权重
  fixed.forEach(([c,mul])=>{
    if(byCode[c]){ const r=byCode[c]; r.weight=mul; r.weighted=roundE(r.point*mul); }
  });
  // 2) 加权科名额分配：按「点数×数据权重」降序，前 maxWeighted 科保留权重，其余降 ×1
  const wCand=rows.filter(r=>!fixedCodes.includes(r.code) && (w[r.code]||1)>1)
                  .sort((a,b)=>b.point*(w[b.code]||1)-a.point*(w[a.code]||1));
  wCand.forEach((r,i)=>{
    if(i>=maxWeighted){ r.weight=1; r.weighted=roundE(r.point); } // 超额加权科降 ×1
    else { r.weight=w[r.code]; r.weighted=roundE(r.point*r.weight); }
  });
  // 3) Best5：固定科 + 其余按最终加权分降序补足 5 科
  const need=Math.max(0,5-fixedCodes.length);
  fixed.forEach(([c])=>{ if(byCode[c]){ byCode[c].included='best'; byCode[c].exprValue=byCode[c].weighted; } });
  const cand=rows.filter(r=>!fixedCodes.includes(r.code)).sort((a,b)=>b.weighted-a.weighted);
  let taken=0;
  for(const r of cand){ if(taken>=need) break; r.included='best'; r.exprValue=r.weighted; taken++; }
  const baseTotal=roundE(rows.reduce((a,r)=>a+(r.included==='best'?r.exprValue:0),0));
  // 4) 第6科 bonus：未计入 Best5 的最高点数科，bonus = 精确比率 × HAS，保留 1 位小数
  let bonus=0;
  if(!skipBonus){
    const sixth=rows.filter(r=>!r.included).sort((a,b)=>b.point-a.point)[0];
    if(sixth){
      const rate=hkustBonusRate(sixth.point);
      if(rate>0){
        bonus=round1(hkustMaxScore(prog)*rate);
        sixth.included='bonus6'; sixth.exprValue=bonus;
      }
    }
  }
  const total=round1(baseTotal+bonus);
  rows.sort((a,b)=>b.weighted-a.weighted);
  return {rows,total,baseTotal,bonus};
}
function calcHKUST(prog, items){ return hkustCalcDetail(prog,items).total; }

/* 保留最多 4 位小数：消除浮点误差，但不把 5.5×1.75=9.625 这类千分位截成两位 */
function roundE(n){ return Math.round((n+Number.EPSILON)*10000)/10000; }
/* HKUST 官网计算器口径：bonus 与总分保留 2 位小数（官网手册百分比表脚注：rounded to 2 decimal place）*/
function round1(n){ return Math.round((n+Number.EPSILON)*100)/100; }

/* ---------- 统一入口 ---------- */
function calcProgramScoreEngine(prog, items){
  if(!items || items.length===0) return null;
  switch(prog.engine){
    case 'hku':
      // HKU 策略引擎：科目名必须是官网英文标准名（引擎内部按英文精确匹配）
      if(typeof HKUEngine!=='undefined'){
        const subs=items.map(i=>({
          subject:hkuSubjectName(i.subject), level:i.grade||'',
          score:i.point, category:hkuCategory(i.subject)
        }));
        return HKUEngine.calc(prog.mech, subs);
      }
      return null;
    case 'cuhk': return calcCUHK(prog, items);
    case 'hkust': return calcHKUST(prog, items);
    case 'polyu': return calcWeightedBest(prog, items);
    case 'cityu': return calcCityU(prog, items);
    default: return null;
  }
}
/* 用户中文科目名 -> 港大官网英文标准名（引擎按英文名精确匹配加权/选科） */
function hkuSubjectName(name){
  const m={
    '中國語文':'Chinese Language','英國語文':'English Language','數學':'Mathematics Compulsory Part',
    '公民與社會發展':'Citizenship & Social Development',
    '數學延伸部分 M1':'Mathematics Extended Part (Calculus and Statistics) - Module 1',
    '數學延伸部分 M2':'Mathematics Extended Part (Algebra and Calculus) - Module 2',
    '生物 Biology':'Biology','化學 Chemistry':'Chemistry','物理 Physics':'Physics',
    '資訊及通訊科技 ICT':'ICT','設計與應用科技 DAT':'DAT','綜合科學 Integrated Science':'Integrated Science',
    '經濟 Economics':'Economics','企業會計與財務概論 BAFS':'BAFS','地理 Geography':'Geography',
    '歷史 History':'History','中國歷史 Chinese History':'Chinese History','中國文學 Chinese Literature':'Chinese Literature',
    '英語文學 Literature in English':'Literature in English','健康管理與社會關懷 HMSC':'HMSC',
    '倫理與宗教 Ethics & Religious Studies':'Ethics and Religious Studies','體育 Physical Education':'Physical Education',
    '視覺藝術 Visual Arts':'Visual Arts','旅遊與款待 THS':'THS','科技與生活 STL':'STL','音樂':'Music'
  };
  return m[name] || name;
}
function hkuCategory(subjectName){
  if(/公民/.test(subjectName)) return 'Citizenship';
  if(/M1|M2|延伸/.test(subjectName)) return 'M1/M2';
  if(/中國語文|英國語文|英文|數學/.test(subjectName)) return 'Core';
  return 'Category A';
}

/* ============================================================
 * explainCalc — 生成计算过程明细（与计分共用 pointMap / 权重）
 * 返回 { rows:[{code,label,point,weight,weighted,included}], total, formula, note }
 * ============================================================ */
function explainCalc(prog, items){
  const pm=pointMap(items);
  const rows=[];
  let note='';
  // HKU：直接用官网策略引擎输出的每科加权分与入选科，明细/算式与总分同源
  if(prog.engine==='hku' && typeof HKUEngine!=='undefined' && HKUEngine.explain){
    const subs=items.map(i=>({
      subject:hkuSubjectName(i.subject), level:i.grade||'',
      score:i.point, category:hkuCategory(i.subject)
    }));
    const ex=HKUEngine.explain(prog.mech, subs);
    if(ex){
      ex.rows.forEach(r=>{
        const item=items[r.index]||{};
        const c=SUBJECT_CODE[item.subject]||SUBJECT_CODE[item.name]||r.subject;
        rows.push({
          code:c, label:(CODE_CN[c]||item.name||r.subject||c),
          point:r.point, weight:r.weight, weighted:r.weighted,
          included:r.included, exprValue:r.weighted
        });
      });
      rows.sort((a,b)=>b.weighted-a.weighted);
      return {rows, total:ex.total, formula:prog.formula||'',
              note:'按港大官網計分策略（英文/數學/最佳科目組合）'};
    }
  }
  // CityU：明细与计分共用官方算法展开
  if(prog.engine==='cityu'){
    const ex=cityuCalcDetail(prog,items);
    const modeText=ex.mode==='best3plus2'?'3 核心 + 2 選修':'最佳 5 科';
    const note='按城大官網計分：'+modeText+'（科目權重按官網套用'+(ex.mode==='best3plus2'?'，3 核心 + 2 選修分別取最高':'')+'）';
    return {rows:ex.rows, total:ex.total, formula:prog.formula||'', note};
  }
  // CUHK：明细与计分共用同一份 formula 展开结果
  if(prog.engine==='cuhk'){
    const ex=cuhkCalcDetail(prog,items);
    return {rows:ex.rows, total:ex.total, formula:prog.formula||'',
            note:'按官網 formula 展開，Best 池取最高分科目'};
  }
  // HKUST：明细与计分共用同一份官网公式展开
  if(prog.engine==='hkust'){
    const ex=hkustCalcDetail(prog,items);
    const b6=ex.rows.find(r=>r.included==='bonus6');
    const note='按官網 Score Formulae：固定科照倍數；加權科按加權分取最高的 2 科享倍率，其餘降為 ×1 計入最佳 5 科'
      + (ex.bonus>0?`；另加第 6 科獎勵 ${ex.bonus}（${b6?.point} 級：${b6?.point}/8.5×5% × 最高可得分 ${hkustMaxScore(prog)}）`:'');
    return {rows:ex.rows, total:ex.total, formula:prog.formula||'', note};
  }
  let w={};
  if(prog.engine==='polyu'||prog.engine==='cityu'||prog.engine==='hkust'){
    w=prog.weightings||{};
    if(prog.engine==='cityu' && Object.keys(w).length===0) w=cityuWeightsFromName(prog.nameEn||'');
  }
  const labelOf=c=>(typeof CODE_CN!=='undefined'&&CODE_CN[c])?CODE_CN[c]:c;
  Object.keys(pm).forEach(c=>{
    const point=pm[c], weight=w[c]||1;
    rows.push({code:c,label:labelOf(c),point:point,weight:weight,weighted:roundE(point*weight),exprValue:roundE(point*weight)});
  });
  rows.sort((a,b)=>b.weighted-a.weighted);
  const total=calcProgramScoreEngine(prog,items);
  if(prog.engine==='polyu' && prog.bonus6){
    note='最佳5科 + 第6科達3級或以上额外加分（第6科加權分 ×0.1）';
  } else if(prog.engine==='hkust'){
    note='按官網公式加權，Best 5 科目計分';
  } else if(prog.engine==='cityu'){
    note='最佳5科（科目權重已按官網套用）';
  } else if(prog.engine==='cuhk'){
    note='按官網 formula 展開，Best 池取最高分科目';
  }
  rows.forEach((r,i)=>{
    if(prog.engine==='polyu'&&prog.bonus6){
      r.included = i<5?'best5':(i===5?'bonus6':'');
      if(r.included==='bonus6') r.exprValue=roundE(r.weighted*0.1);
    }
    else r.included = i<5?'best5':'';
  });
  return {rows,total,formula:prog.formula||'',note};
}
