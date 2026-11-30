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
  ENLIT:'英語文學',PE:'體育',TL:'科技與生活',THS:'旅遊與款待',VA:'視覺藝術',BAFS:'商科',
  M1:'數學延伸M1',M2:'數學延伸M2',
};
// CUHK 科目代码 -> 统一代码
const CUHK_CODE={
  AENGL:'ENG',ACHIN:'CHIN',AMATH:'MATH',ACTSD:'CSD',AMTH1:'M1',AMTH2:'M2',
  ABIOL:'BIO',ACHEM:'CHEM',APHYS:'PHYS',ACSCI:'ISCI',ADATE:'DAT',AECON:'ECON',
  AGEOG:'GEOG',AINCT:'ICT',ABAFS:'BAFS',ACHIH:'CHIST',ACHLT:'CHLIT',AENLT:'ENLIT',
  AERST:'ERS',AHIST:'HIST',AHMSC:'HMSC',AISCI:'ISCI',AMUSC:'PE',APHED:'PE',
  ATHST:'THS',ATLCT:'TL',ATLFS:'THS',AVIAR:'VA',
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

/* ---------- CUHK 引擎 ---------- */
/* formula 展开为"必选科目 + best池"，weight 应用到每科 */
function cuhkFormulaParts(formula){
  // 返回 {fixed:[codes], groups:[{n,codes|null}]}
  const parts=formula.split('+').map(s=>s.trim());
  const fixed=[],groups=[];
  for(const p of parts){
    const mFull=/^Best\((\d+),\[([^\]]+)\]\)$/.exec(p);
    const mBest=/^Best\((\d+)\)$/.exec(p);
    if(mFull){ groups.push({n:+mFull[1],codes:mFull[2].split(',')}); }
    else if(mBest){ groups.push({n:+mBest[1],codes:null}); }
    else if(CUHK_CODE[p]){ fixed.push(CUHK_CODE[p]); }
  }
  return {fixed,groups};
}
function cuhkWeights(expr){
  const w={};
  if(!expr) return w;
  const re=/(Best\(\d+,\[[^\]]+\]\)|[A-Z0-9]+):([\d.]+)/g;
  let m;
  while((m=re.exec(expr))){
    const key=m[1],val=parseFloat(m[2]);
    if(key.startsWith('Best')){
      const mm=/Best\(\d+,\[([^\]]+)\]/.exec(key);
      mm[1].split(',').forEach(c=>{ w[CUHK_CODE[c]||c]=val; });
    } else w[CUHK_CODE[key]||key]=val;
  }
  return w;
}
/* CUHK 计算 + 明细同源：formula 展开为「固定科 + Best 池」，逐项记录实际入选科目 */
function cuhkCalcDetail(prog, items){
  const pm=pointMap(items);
  const w=cuhkWeights(prog.weightExpr);
  const parts=cuhkFormulaParts(prog.formula||'Best(5)');
  const rows=[];
  const byCode={};
  Object.keys(pm).forEach(c=>{
    const r={code:c,label:(CODE_CN[c]||c),point:pm[c],weight:w[c]||1,
             weighted:roundE(pm[c]*(w[c]||1)),included:'',count:0};
    rows.push(r); byCode[c]=r;
  });
  const take=r=>{ r.count++; r.included='best'; };
  parts.fixed.forEach(c=>{ if(byCode[c]) take(byCode[c]); });
  for(const g of parts.groups){
    let pool;
    if(g.codes){ pool=g.codes.map(c=>CUHK_CODE[c]||c).filter(c=>byCode[c]!=null).map(c=>byCode[c]); }
    else pool=rows.filter(r=>!parts.fixed.includes(r.code));
    pool=pool.slice().sort((a,b)=>b.weighted-a.weighted);
    for(let i=0;i<Math.min(g.n,pool.length);i++) take(pool[i]);
  }
  rows.forEach(r=>{ r.exprValue=roundE(r.weighted*r.count); });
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
  // 城大：名称内嵌权重 + weightings 为空时，解析注入（缓存回 prog 避免重复解析）
  if(prog.engine==='cityu' && Object.keys(w).length===0){
    const parsed=cityuWeightsFromName(prog.nameEn||'');
    if(Object.keys(parsed).length){ w=parsed; prog.weightings=parsed; }
  }
  const weighted=Object.keys(pm).map(c=>({c,v:pm[c]*(w[c]||1)}));
  weighted.sort((a,b)=>b.v-a.v);
  let total=0;
  // 恒取最佳 5 科
  for(let i=0;i<Math.min(5,weighted.length);i++) total+=weighted[i].v;
  // 第 6 科 bonus（PolyU：第 6 科达 3 级或以上额外加分，按官网加权分 ×0.1）
  if(prog.bonus6 && weighted.length>=6) total+=weighted[5].v*0.1;
  return roundE(total);
}

/* ---------- HKUST 组件引擎 ---------- */
function calcHKUST(prog, items){
  const pm=pointMap(items);
  const w=prog.weightings||{};
  // 科大官网权重已编码在 weightings（理科加权），统一走加权 best5 最贴近官网结果。
  // 数据里的 formulaType 仅作说明文字，不参与运算（其 "other" 池定义有歧义）。
  const t=prog.ftype;
  const sci=['BIO','CHEM','PHYS','ICT','DAT','M1','M2','ECON'];
  const wv=c=>pm[c]!=null?pm[c]*(w[c]||1):null;
  const best=(codes,n)=>codes.map(wv).filter(v=>v!=null).sort((a,b)=>b-a).slice(0,n);
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const otherCodes=Object.keys(pm).filter(c=>!['ENG','CHIN','MATH','BIO','CHEM','PHYS','ICT','DAT','M1','M2','ECON'].includes(c));
  let total=0;
  if(t==='best5'){
    const vals=Object.keys(pm).map(c=>wv(c)).filter(v=>v!=null).sort((a,b)=>b-a);
    total=sum(vals.slice(0,5));
  } else if(t==='eng1_math1_sci2_other1'){
    total=(pm.ENG||0)+(pm.MATH||0)+sum(best(sci,2))+sum(best(otherCodes,1));
  } else if(t==='eng1.5_math1_sci2_other2'){
    total=(pm.ENG||0)*1.5+(pm.MATH||0)+sum(best(sci,1))+sum(best(otherCodes,2));
  } else if(t==='eng2_math2_sci_other2'){
    total=(pm.ENG||0)*2+(pm.MATH||0)*2+sum(best(sci,1))+sum(best(otherCodes,2));
  } else if(t==='eng2_math2_best3'){
    total=(pm.ENG||0)*2+(pm.MATH||0)*2+sum(best(otherCodes,3));
  } else if(t==='eng2_math2_bestSciOther2'){
    total=(pm.ENG||0)*2+(pm.MATH||0)*2+sum(best(['CHEM','ECON','PHYS','M1','M2','BIO'],1))+sum(best(otherCodes,2));
  } else if(t==='eng2_chi1.5_best3'){
    total=(pm.ENG||0)*2+(pm.CHIN||0)*1.5+sum(best(otherCodes,3));
  } else {
    // 兜底 best5
    const vals=Object.keys(pm).map(c=>wv(c)).filter(v=>v!=null).sort((a,b)=>b-a);
    total=sum(vals.slice(0,5));
  }
  return roundE(total);
}

/* 保留最多 4 位小数：消除浮点误差，但不把 5.5×1.75=9.625 这类千分位截成两位 */
function roundE(n){ return Math.round((n+Number.EPSILON)*10000)/10000; }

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
    case 'polyu':
    case 'cityu': return calcWeightedBest(prog, items);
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
  // CUHK：明细与计分共用同一份 formula 展开结果
  if(prog.engine==='cuhk'){
    const ex=cuhkCalcDetail(prog,items);
    return {rows:ex.rows, total:ex.total, formula:prog.formula||'',
            note:'按官網 formula 展開，Best 池取最高分科目'};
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
