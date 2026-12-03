/* ============================================================
 * JUPAS 分數計算器 —  app.js（界面原型）
 * ============================================================ */

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
/* i18n 快捷方式（引擎文件在 app.js 之前加载） */
const t = (...a) => (typeof I18N!=='undefined' ? I18N.t(...a) : a[0]);
const sname = (n) => (typeof I18N!=='undefined' ? I18N.subjectName(n) : n);
// 重点专业的三语名称/简介（官网为准），其余回退到 data.js 原文
function profText(prog, field){
  const lang=(typeof I18N!=='undefined')?I18N.getLang():'zh-Hant';
  if(typeof PROF_I18N!=='undefined' && PROF_I18N.has(prog.code)){
    const o=PROF_I18N.get(prog.code,lang);
    if(o && o[field]!=null) return o[field];
  }
  if(field==='name') return lang==='en'?(prog.nameEn||prog.nameZh):(prog.nameZh||prog.nameEn);
  if(field==='intro') return prog.intro||'';
  return '';
}
// 面试标签：四种——放榜前 / 放榜后 / 放榜前 和 放榜后 / 无面试（依 INTERVIEW_TIMING）
function interviewTagHtml(p){
  if(!p) return '';
  const rec=(typeof INTERVIEW_TIMING!=='undefined')?INTERVIEW_TIMING[p.code]:null;
  // 官网列明「必须面试」的专业：列表页叠加红色标记，与仅择优面试的专业区分（时序标签照常保留）
  const compulsoryTag=(rec&&rec.compulsory)?`<span class="tag iv-compulsory-mini">${t('iv.compulsory')}</span>`:'';
  if(rec&&rec.tentative) return compulsoryTag;
  const key=rec?rec.t:(p.hasInterview?'before':'none');
  const map={before:['iv-before','iv.before'],after:['iv-after','iv.after'],both:['iv-both','iv.both'],none:['iv-none','iv.none']};
  const v=map[key]||map.none;
  return compulsoryTag+`<span class="tag ${v[0]}">${t(v[1])}</span>`;
}
// 中大计分方法的官方可读说明（替代机读公式 Best(5)）
function cuhkScoringText(p, lang){
  const S = lang==='en'
    ? {best5:'Best 5 subjects', weighted:', with programme-specific subject weighting', plus:' plus best ', subjects:' subjects', med:'Compulsory Chinese, English & Mathematics, best of Biology/Chemistry, plus best 2 subjects', compulsory:' compulsory', bio:' (Biology or Chemistry)'}
    : lang==='zh-Hans'
    ? {best5:'按最佳五科成绩计算', weighted:'，指定科目按官网权重加权计算', plus:'，另取最佳', subjects:'科', med:'中、英、数必修，理/化择一，另取最佳两科', compulsory:'必修', bio:'（生物/化学择一）'}
    : {best5:'按最佳五科成績計算', weighted:'，指定科目按官網權重加權計算', plus:'，另取最佳', subjects:'科', med:'中、英、數必修，理/化擇一，另取最佳兩科', compulsory:'必修', bio:'（生物/化學擇一）'};
  const f = p.formula||'';
  const hasWeight = !!(p.weightExpr && p.weightExpr.trim());
  // 医科类：中英数 + 理化择一 + 最佳两科（等级换算与一般专业不同）
  if(/^AENGL\+ACHIN\+AMATH\+Best\(1,\[ABIOL,ACHEM\]\)\+Best\(2\)$/.test(f)) return S.med;
  // 纯 Best(5)
  if(f==='Best(5)') return S.best5 + (hasWeight?S.weighted:'');
  // 指定科目 + Best(n)：展开固定科目与最佳 n 科
  const fixedMap = lang==='en'
    ? {AENGL:'English',ACHIN:'Chinese',AMATH:'Mathematics'}
    : lang==='zh-Hans'
    ? {AENGL:'英文',ACHIN:'中文',AMATH:'数学'}
    : {AENGL:'英文',ACHIN:'中文',AMATH:'數學'};
  const fixed=[];
  let rest=f;
  for(const key of ['AENGL','ACHIN','AMATH']){
    if(rest.indexOf(key)===0){ fixed.push(fixedMap[key]); rest=rest.slice(key.length+1); }
  }
  const bestM=rest.match(/Best\((\d+)\)/);
  let out='';
  if(fixed.length) out = (lang==='en'?fixed.join(', '):fixed.join('、')) + S.compulsory;
  if(bestM){ out += (lang==='en'?(out?out+',':'')+'best '+bestM[1]+S.subjects:(out?out:'')+S.plus+bestM[1]+S.subjects); }
  if(/Best\(1,\[ABIOL,ACHEM\]\)/.test(f)) out += S.bio;
  if(hasWeight) out += S.weighted;
  return out || S.best5;
}

/* ---------- 各校 2026 收生分数 PDF（双下载源：服务器 + GitHub 备份） ----------
   GitHub 基址在仓库上线后填入（留 token 后统一配置）；未填时该源按钮自动隐藏。 */
const PDF_SOURCES={
  server:{ label:'服务器', labelEn:'Server', base:'pdf/' },
  github:{ label:'GitHub', labelEn:'GitHub', base:'https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/' }
};
const SCHOOL_PDFS={
  hku:[{file:'hku.pdf',label:'2026 港大 JUPAS 收生分數',labelEn:'HKU 2026 Admissions Scores'}],
  cuhk:[{file:'cuhk.pdf',label:'2026 中大 JUPAS 收生分數',labelEn:'CUHK 2026 Admissions Scores'},
        {file:'cuhk_interview.pdf',label:'中大面試安排',labelEn:'CUHK Interview Arrangement'}],
  hkust:[{file:'hkust.pdf',label:'2026 科大 JUPAS 收生分數',labelEn:'HKUST 2026 Admissions Scores'},
         {file:'hkust_brochure_2027.pdf',label:'2027 科大招生手冊（計分規則）',labelEn:'HKUST 2027 UG Brochure (Admissions)'}],
  polyu:[{file:'polyu.pdf',label:'2026 理大 JUPAS 收生分數',labelEn:'PolyU 2026 Admissions Scores'}],
  cityu:[{file:'cityu.pdf',label:'2026 城大 JUPAS 收生分數',labelEn:'CityU 2026 Admissions Scores'}],
};
/* ---------- 四校面试安排官网链接（供核对；中大面试安排为可下载 PDF，见上） ---------- */
const SCHOOL_INTERVIEW_LINKS={
  hku:[{label:'港大面試安排（官網）',labelEn:'HKU Interview Arrangement (Official)',url:'https://admissions.hku.hk/apply/jupas/interview'}],
  hkust:[{label:'科大面試安排（官網）',labelEn:'HKUST Interview Arrangement (Official)',url:'https://join.hkust.edu.hk/admissions/jupas'}],
  polyu:[{label:'理大面試安排（官網）',labelEn:'PolyU Interview Arrangement (Official)',url:'https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement'}],
  cityu:[{label:'城大面試安排（官網）',labelEn:'CityU Interview Arrangement (Official)',url:'https://www.cityu.edu.hk/admo/interview-arrangements-local-jupas-applicants'}],
};
// 生成某 PDF 的两个下载源链接：{label,url}
function pdfSources(file){
  const out=[];
  const srv=PDF_SOURCES.server;
  if(srv.base) out.push({key:'server',label:srv.label,labelEn:srv.labelEn,url:srv.base+file});
  const gh=PDF_SOURCES.github;
  if(gh.base) out.push({key:'github',label:gh.label,labelEn:gh.labelEn,url:gh.base+file});
  return out;
}

/* ---------- 收藏 / 忽略 辅助（代码统一带 JS 前缀） ---------- */
function normCode(c){ return 'JS'+String(c||'').replace(/^JS/,'').toUpperCase(); }
// 通过学校 abbr / id / 别名找到学校 id + 专业对象（供志愿/收藏页跳详情用）
function findProgram(schoolKey,code){
  const ALIAS={CityUHK:'cityu',CityU:'cityu'};
  const sid=Object.keys(SCHOOLS).find(k=>k===schoolKey||SCHOOLS[k].abbr===schoolKey||ALIAS[schoolKey]===k);
  if(!sid) return null;
  const p=SCHOOLS[sid].programs.find(x=>normCode(x.code)===normCode(code));
  return p?{id:sid,p:p}:null;
}
// 切换到指定学校页签
function activateTab(tab){
  const el=document.querySelector(`.tab[data-tab="${tab}"]`);
  if(el) el.click();
}
/* 详情返回原位：记录从哪个页签跳转而来及当时的滚动位置 */
let _detailReturn=null;
// 不滚动的页签切换（用于返回时恢复，避免 bindTabs 的 scrollTo(0)）
function switchTabNoScroll(tab){
  $$('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===tab));
  $$('.panel').forEach(p=>p.classList.remove('active'));
  const panel=$('#panel-'+tab); if(panel) panel.classList.add('active');
}
// 从志愿/收藏等页签跳详情前调用，记录来源
function markDetailReturn(){
  const activeTab=document.querySelector('.tab.active');
  _detailReturn={ tab:activeTab?activeTab.dataset.tab:'choices', scrollY:window.scrollY||window.pageYOffset||0 };
}
// 关闭详情时恢复来源页签与滚动位置
function restoreDetailReturn(){
  if(!_detailReturn) return false;
  const r=_detailReturn; _detailReturn=null;
  switchTabNoScroll(r.tab);
  // 下一帧恢复滚动，确保面板已显示、布局已更新
  requestAnimationFrame(()=>{
    try{ window.scrollTo({top:r.scrollY,behavior:'instant'}); }
    catch(e){ window.scrollTo(0,r.scrollY); }
  });
  return true;
}
function isFav(c){ return (state.favorites||[]).includes(normCode(c)); }
function isIgnored(c){ return (state.ignored||[]).includes(normCode(c)); }
function toggleFav(c){
  c=normCode(c); const a=state.favorites||(state.favorites=[]);
  const i=a.indexOf(c); if(i>=0) a.splice(i,1); else a.push(c);
  // 收藏时若被忽略，自动撤回忽略
  if(i<0 && isIgnored(c)){ const j=state.ignored.indexOf(c); if(j>=0) state.ignored.splice(j,1); }
  saveState();
}
function toggleIgnore(c){
  c=normCode(c); const a=state.ignored||(state.ignored=[]);
  const i=a.indexOf(c); if(i>=0) a.splice(i,1); else { a.push(c); const f=state.favorites.indexOf(c); if(f>=0) state.favorites.splice(f,1); }
  saveState();
}
function favPrograms(){
  const out=[];
  SCHOOL_ORDER.forEach(id=>SCHOOLS[id].programs.forEach(p=>{
    if(isFav(p.code)) out.push({id,p});
  }));
  // 按标准化课程编号排序
  out.sort((a,b)=>normCode(a.p.code).localeCompare(normCode(b.p.code),undefined,{numeric:true}));
  return out;
}

let state = {
  mode: 'grade',           // grade | score
  grades: {},              // 核心科 key -> 等级/达标
  scores: {},              // 核心科 key -> 数字分数
  electives: [],           // [{subject, grade, score}]
  choices: [],             // 志愿列表 [{school,code,name,funding}]
  favorites: [],           // 收藏的专业代码（标准化 JS 前缀）
  ignored: [],             // 忽略的专业代码（标准化 JS 前缀）
  ignoredEvents: [],       // 忽略的日历事件 uid
  schoolSort: {},          // 各校排序方式 {hku:'default'|'code'|'score',...}
  settings: {
    upBg:'#c8e6c9', upFg:'#1b5e20',
    downBg:'#ffcdd2', downFg:'#b71c1c',
    equalBg:'#e0e0e0', equalFg:'#424242',
    showArrows:true,
    bandA:'#f4cccc', bandAFg:'#780000',
    bandB:'#f9d78a', bandBFg:'#7f5300',
    bandC:'#fff2a8', bandCFg:'#7a6600',
    bandD:'#b8e0c2', bandDFg:'#0b5b2e',
    bandE:'#a9d5d8', bandEFg:'#0a4a52',
  },
};

// 默认预设志愿（兜底）
const DEFAULT_CHOICES = () => PRESET_CHOICES.map(c => ({...c}));

// 首次使用默认配置（来自 2026-12-03 备份 MyJupasCalc-backup-20261203.json）：成绩 / 志愿 / 收藏 / 忽略 / 排序 / 配色
// 仅在 localStorage 完全为空时载入；已有数据一律保留用户自己的选择。
// 注意：只套用备份的 state 数据，语言偏好仍由 i18n.js 的首次默认（英文）决定。
const DEFAULT_STATE = () => ({
  mode: 'grade',
  grades: { chi:'3', eng:'5', math:'5*', csd:'attained' },
  scores: {},
  electives: [
    { subject:'化學 Chemistry', grade:'4' },
    { subject:'物理 Physics', grade:'4' },
    { subject:'數學延伸部分 M1', grade:'5' }
  ],
  choices: [
    { school:'CUHK',   code:'JS4446', name:'Information Engineering', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4434', name:'Electronic Engineering', funding:'UGC-funded' },
    { school:'HKUST',  code:'JS5181', name:'Science (Group A) with Extended Major in Artificial Intelligence', funding:'UGC-funded' },
    { school:'PolyU',  code:'JS3180', name:'BEng (Hons) Scheme in Information and Artificial Intelligence Engineering (Internet-of-Things / Artificial Intelligence / Information Security)', funding:'UGC-funded' },
    { school:'PolyU',  code:'JS3140', name:'BEng (Hons) Scheme in Aeronautical Engineering (Aeronautical Engineering / Air Transport Engineering)', funding:'UGC-funded' },
    { school:'PolyU',  code:'JS3005', name:'Engineering - Bachelor’s Degree Scheme', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4408', name:'Mechanical and Automation Engineering', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4458', name:'Systems Engineering and Engineering Management', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4462', name:'Energy and Environmental Engineering', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4470', name:'Materials Science and Engineering', funding:'UGC-funded' },
    { school:'HKUST',  code:'JS5102', name:'Science (Group A)', funding:'UGC-funded' },
    { school:'PolyU',  code:'JS3310', name:'BSc (Hons) Scheme in Hotel and Tourism Management (Hotel Management / Smart Tourism and Hospitality / Event and Experience Management)', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4601', name:'Science', funding:'UGC-funded' },
    { school:'HKU',    code:'JS6717', name:'Bachelor of Social Sciences', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4801', name:'Social Science', funding:'UGC-funded' },
    { school:'CUHK',   code:'JS4848', name:'Government and Public Administration', funding:'UGC-funded' },
    { school:'PolyU',  code:'JS3741', name:'BEng (Hons) Scheme in Mechanical Engineering (Intelligent Robotics Engineering / Mechanical Engineering)', funding:'UGC-funded' },
    { school:'PolyU',  code:'JS3004', name:'Bachelor’s Degree Scheme in Construction and Environment', funding:'UGC-funded' },
    { school:'PolyU',  code:'JS3791', name:'BSc (Hons) in Building Engineering and Management', funding:'UGC-funded' },
    { school:'CityUHK',code:'JS1210', name:'BEng Materials Science and Engineering (Features: HKIE Accredited / Industrial and Research Internships / Overseas Double-degrees / Knowledge Transfer / World-leading Research)', funding:'UGC-funded' }
  ],
  favorites: ['JS6200','JS4446','JS4434','JS3180','JS3140','JS3739','JS4408','JS3150','JS3170','JS4462','JS4470','JS5102','JS4801','JS4848','JS3310','JS6717','JS3741','JS3211','JS3791','JS1210','JS3005','JS5711','JS5181','JS4458','JS4601','JS3004','JS3000'],
  ignored: ['JS6107','JS6406','JS6224','JS6884','JSN/A','JS6896','JS6808','JS6860','JS6781','JS6846','JS4109','JS4238','JS4252','JS4254','JS4276','JS4111'],
  ignoredEvents: ['hkdse-2027-withdraw','6b01c00f647e8','6b01c00f64a02'],
  schoolSort: { hkust:'score', hku:'default', cuhk:'default', polyu:'code' },
  settings: {
    upBg:'#ff8c82', upFg:'#831100',
    downBg:'#b1dd8b', downFg:'#4e7a27',
    equalBg:'#e0e0e0', equalFg:'#1a0a52',
    showArrows:true,
    bandA:'#ffe7e3', bandAFg:'#780000',
    bandB:'#f9e8c1', bandBFg:'#7f5300',
    bandC:'#fff2d0', bandCFg:'#7a6600',
    bandD:'#d8eedb', bandDFg:'#0b5b2e',
    bandE:'#c5ede9', bandEFg:'#0a4a52'
  }
});

/* ---------- 顶栏高度同步（跨设备：刘海屏 / 系统字号 / 横竖屏） ---------- */
function syncHeaderOffset(){
  const h=document.querySelector('.app-header');
  const tabs=document.querySelector('.tabs');
  if(h&&tabs){
    document.documentElement.style.setProperty('--header-h', Math.round(h.getBoundingClientRect().height)+'px');
  }
}

/* ---------- 初始化 ---------- */
function init(){
  if(typeof I18N!=='undefined'){ I18N.applyTheme(); I18N.applyI18n(); }
  // 若持久化语言为英文，隐藏重复的英文副标签
  if(typeof I18N!=='undefined' && I18N.getLang()==='en'){
    $$('#coreSubjects .subject-row label .en').forEach(el=>{ el.style.display='none'; });
  }
  syncHeaderOffset();
  window.addEventListener('resize',syncHeaderOffset);
  window.addEventListener('orientationchange',()=>setTimeout(syncHeaderOffset,120));
  // 语言切换后重绘所有动态内容
  document.addEventListener('i18nchange',()=>{
    if(typeof state==='undefined') return;
    // 英文模式下主标签已是英文，隐藏重复的英文副标签
    const en=(typeof I18N!=='undefined')&&I18N.getLang()==='en';
    $$('#coreSubjects .subject-row label .en').forEach(el=>{ el.style.display=en?'none':''; });
    syncInputsFromState();
    renderSchools(); renderChoices(); renderFavorites(); renderCalendar();
  });
  buildElectiveRows();
  bindOverlays();
  bindTabs();
  bindCoreInputs();
  bindActions();
  bindSettings();
  bindI18nControls();
  loadState();
  buildSchoolPanels();
  bindChoices();
  applySettings();
  renderChoices();
  renderFavorites();
  renderCalendar();
}

/* ---------- 选修科目行 ---------- */
function buildElectiveRows(){
  const wrap = $('#electiveSubjects');
  for(let i=1;i<=3;i++){
    const row = document.createElement('div');
    row.className = 'subject-row elective-row';
    row.dataset.idx = i-1;
    row.innerHTML = `
      <select class="course-select"><option value="">${t('elective.placeholder')}</option>${
        ELECTIVE_SUBJECTS.map(s=>`<option value="${s}">${sname(s)}</option>`).join('')
      }</select>
      <select class="grade-select"><option value="">—</option><option>5**</option><option>5*</option><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select>
    `;
    wrap.appendChild(row);
  }
}

/* ---------- 页签切换 ---------- */
function bindTabs(){
  $$('.tab').forEach(tab=>{
    tab.addEventListener('click',()=>{
      $$('.tab').forEach(t=>t.classList.remove('active'));
      $$('.panel').forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      $('#panel-'+tab.dataset.tab).classList.add('active');
      window.scrollTo({top:0,behavior:'smooth'});
    });
  });
}

/* ---------- 核心科输入监听 ---------- */
// 成绩变更后刷新所有依赖分数的视图（学校页 / 志愿页）
function renderScoreViews(){ renderSchools(); renderChoices(); }
function bindCoreInputs(){
  $$('#coreSubjects .subject-row').forEach(row=>{
    const key = row.dataset.key;
    row.querySelector('.grade-select').addEventListener('change',e=>{
      state.grades[key]=e.target.value; saveState(); renderScoreViews();
    });
  });
  $$('#electiveSubjects .subject-row').forEach((row,i)=>{
    row.querySelector('.course-select').addEventListener('change',e=>{
      state.electives[i] = state.electives[i]||{};
      state.electives[i].subject=e.target.value; saveState(); renderScoreViews();
    });
    row.querySelector('.grade-select').addEventListener('change',e=>{
      state.electives[i] = state.electives[i]||{};
      state.electives[i].grade=e.target.value; saveState(); renderScoreViews();
    });
  });
}

/* ---------- 清除 / 储存 ---------- */
function bindActions(){
  $('#clearBtn').addEventListener('click',()=>{
    state.grades={}; state.scores={}; state.electives=[];
    localStorage.removeItem('jupas_state');
    syncInputsFromState(); renderScoreViews();
    $('#saveStatus').textContent=t('cleared'); setTimeout(()=>$('#saveStatus').textContent='',2000);
  });
  $('#saveBtn').addEventListener('click',()=>{
    saveState();
    $('#saveStatus').textContent=t('saved');
    setTimeout(()=>$('#saveStatus').textContent='',2000);
  });
}

/* ---------- 通用弹窗控制（锁背景滚动 / 防穿透 / 多种关闭方式） ---------- */
let _openOverlays=0;
function openOverlay(id){
  const el=document.getElementById(id);
  if(!el || !el.hidden) return;
  el.hidden=false;
  if(_openOverlays===0){ document.body.classList.add('no-scroll'); }
  _openOverlays++;
  // 进入时可聚焦，方便键盘/读屏
  const sheet=el.querySelector('.sheet'); if(sheet){ sheet.scrollTop=0; }
}
function closeOverlay(id){
  const el=document.getElementById(id);
  if(!el || el.hidden) return;
  el.hidden=true;
  _openOverlays=Math.max(0,_openOverlays-1);
  if(_openOverlays===0){ document.body.classList.remove('no-scroll'); }
  // 关闭专业详情：若从志愿等页签跳转而来，恢复原页签与滚动位置
  if(id==='detailOverlay') restoreDetailReturn();
}
function closeTopOverlay(){
  const open=$$('.overlay').filter(o=>!o.hidden);
  if(open.length) closeOverlay(open[open.length-1].id);
}
function bindOverlays(){
  // 关闭按钮
  $$('[data-close]').forEach(b=>b.addEventListener('click',()=>closeOverlay(b.dataset.close)));
  // 点击遮罩关闭（点到 overlay 本身而非 sheet）
  $$('.overlay').forEach(o=>o.addEventListener('click',e=>{ if(e.target===o) closeOverlay(o.id); }));
  // ESC 关闭最上层
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeTopOverlay(); });
  // 顶部下拉手柄：向下拖动关闭 + 点击关闭
  $$('.sheet').forEach(sheet=>{
    const handle=sheet.querySelector('.sheet-handle');
    if(!handle) return;
    let sy=null,dy=0;
    handle.addEventListener('click',()=>closeOverlay(sheet.closest('.overlay').id));
    handle.addEventListener('touchstart',e=>{ sy=e.touches[0].clientY; dy=0; },{passive:true});
    handle.addEventListener('touchmove',e=>{
      if(sy===null) return;
      dy=e.touches[0].clientY-sy;
      if(dy>0){ sheet.style.transform=`translateY(${dy}px)`; sheet.style.transition='none'; }
    },{passive:true});
    handle.addEventListener('touchend',e=>{
      sheet.style.transform=''; sheet.style.transition='';
      if(dy>70) closeOverlay(sheet.closest('.overlay').id);
      sy=null; dy=0;
    },{passive:true});
  });
}

/* ---------- 设置面板 ---------- */
function bindSettings(){
  $('#settingsBtn').addEventListener('click',()=>{ loadSettingsIntoUI(); loadBandSettingsIntoUI(); openOverlay('settingsOverlay'); });
  // 刷新应用：从设置页打开选项弹窗
  const refreshBtn=$('#refreshAppBtn'); if(refreshBtn) refreshBtn.addEventListener('click',()=>{
    const st=$('#refreshStatus'); if(st) st.textContent='';
    closeOverlay('settingsOverlay');
    openOverlay('refreshOverlay');
  });
  const confirmBtn=$('#confirmRefresh'); if(confirmBtn) confirmBtn.addEventListener('click',()=>{
    const doCache=$('#optCache').checked, doReset=$('#optReset').checked;
    performRefresh(doCache,doReset);
  });
  $('#saveSettings').addEventListener('click',()=>{
    state.settings.upBg=$('#colorUpBg').value; state.settings.upFg=$('#colorUpFg').value;
    state.settings.downBg=$('#colorDownBg').value; state.settings.downFg=$('#colorDownFg').value;
    state.settings.equalBg=$('#colorEqualBg').value; state.settings.equalFg=$('#colorEqualFg').value;
    state.settings.showArrows=$('#showArrows').checked;
    readBandSettingsFromUI();
    saveState(); applySettings(); applyBandSettings(); renderSchools(); renderChoices();
    closeOverlay('settingsOverlay');
  });
  $('#resetSettings').addEventListener('click',()=>{
    const d={upBg:'#c8e6c9',upFg:'#1b5e20',downBg:'#ffcdd2',downFg:'#b71c1c',equalBg:'#e0e0e0',equalFg:'#424242',showArrows:true,
      bandA:'#f4cccc',bandAFg:'#780000',bandB:'#f9d78a',bandBFg:'#7f5300',bandC:'#fff2a8',bandCFg:'#7a6600',bandD:'#b8e0c2',bandDFg:'#0b5b2e',bandE:'#a9d5d8',bandEFg:'#0a4a52'};
    Object.assign(state.settings,d); loadSettingsIntoUI(); loadBandSettingsIntoUI(); saveState(); applySettings(); applyBandSettings(); renderSchools(); renderChoices();
  });
  // 资料导出 / 导入
  const expBtn=$('#exportData'), impBtn=$('#importData'), impFile=$('#importFile');
  if(expBtn) expBtn.addEventListener('click',exportData);
  if(impBtn && impFile){
    impBtn.addEventListener('click',()=>impFile.click());
    impFile.addEventListener('change',()=>{ if(impFile.files&&impFile.files[0]) importData(impFile.files[0]); impFile.value=''; });
  }
}
/* ---------- 语言 / 主题切换 ---------- */
function bindI18nControls(){
  if(typeof I18N==='undefined') return;
  const langCtl=$('#langControl'), themeCtl=$('#themeControl');
  const syncLang=()=>{
    const cur=I18N.getLang();
    $$('#langControl .seg').forEach(b=>b.classList.toggle('active',b.dataset.lang===cur));
  };
  const syncTheme=()=>{
    const cur=I18N.getThemePref();
    $$('#themeControl .seg').forEach(b=>b.classList.toggle('active',b.dataset.theme===cur));
  };
  if(langCtl) langCtl.addEventListener('click',e=>{
    const b=e.target.closest('[data-lang]'); if(!b) return;
    I18N.setLang(b.dataset.lang); syncLang();
  });
  if(themeCtl) themeCtl.addEventListener('click',e=>{
    const b=e.target.closest('[data-theme]'); if(!b) return;
    I18N.setTheme(b.dataset.theme); syncTheme();
  });
  document.addEventListener('i18nchange',syncLang);
  // 设置面板打开时同步状态
  $('#settingsBtn').addEventListener('click',()=>{ syncLang(); syncTheme(); });
  syncLang(); syncTheme();
}

function loadSettingsIntoUI(){
  $('#colorUpBg').value=state.settings.upBg; $('#colorUpFg').value=state.settings.upFg;
  $('#colorDownBg').value=state.settings.downBg; $('#colorDownFg').value=state.settings.downFg;
  $('#colorEqualBg').value=state.settings.equalBg; $('#colorEqualFg').value=state.settings.equalFg;
  $('#showArrows').checked=state.settings.showArrows;
}
function applySettings(){
  const r=document.documentElement.style;
  r.setProperty('--up-bg',state.settings.upBg); r.setProperty('--up-fg',state.settings.upFg);
  r.setProperty('--down-bg',state.settings.downBg); r.setProperty('--down-fg',state.settings.downFg);
  r.setProperty('--equal-bg',state.settings.equalBg); r.setProperty('--equal-fg',state.settings.equalFg);
  applyBandSettings();
}

/* ---------- 本地存储 ---------- */
function saveState(){
  try{ localStorage.setItem('jupas_state',JSON.stringify(state)); }catch(e){}
}
function loadState(){
  try{
    const raw=localStorage.getItem('jupas_state');
    if(raw){ const s=JSON.parse(raw); Object.assign(state,s); state.settings={...state.settings,...(s.settings||{})}; }
    // 首次使用：载入内置的 2026-12-01 备份作为默认配置（成绩/志愿/收藏/忽略/配色）
    else { const d=DEFAULT_STATE(); Object.assign(state,d); state.settings={...state.settings,...(d.settings||{})}; saveState(); }
    // 保险：若志愿为空（旧状态残留），自动载入 20 个预设
    if(!Array.isArray(state.choices) || state.choices.length===0){ state.choices=DEFAULT_CHOICES(); saveState(); }
    // 收藏 / 忽略兼容：旧状态缺字段时补齐；预设志愿自动收藏
    if(!Array.isArray(state.favorites)) state.favorites=[];
    if(!Array.isArray(state.ignored)) state.ignored=[];
    if(!Array.isArray(state.ignoredEvents)) state.ignoredEvents=[];
    if(!state.schoolSort||typeof state.schoolSort!=='object') state.schoolSort={};
    state.choices.forEach(c=>{ const k=normCode(c.code); if(!state.favorites.includes(k)) state.favorites.push(k); });
  }catch(e){ state.choices=DEFAULT_CHOICES(); state.favorites=state.choices.map(c=>normCode(c.code)); state.ignored=[]; saveState(); }
  syncInputsFromState();
}
/* ---------- 资料导出 / 导入（JSON 备份转移） ---------- */
function exportData(){
  const payload={
    app:'MyJupasCalc', version:(window.I18N&&I18N.APP_VERSION)||'1.5.27', exportedAt:new Date().toISOString(),
    state:JSON.parse(JSON.stringify(state)),
    prefs:{
      lang:(typeof I18N!=='undefined')?I18N.getLang():null,
      theme:(typeof I18N!=='undefined')?I18N.getThemePref():null
    }
  };
  try{
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    const d=new Date();
    const stamp=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
    a.href=url; a.download=`MyJupasCalc-backup-${stamp}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    setIoStatus('set.io.ok');
  }catch(e){ setIoStatus('set.io.fail'); }
}
function importData(file){
  if(!file) return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const data=JSON.parse(reader.result);
      const s=data&&data.state?data.state:data;
      if(!s||typeof s!=='object') throw new Error('bad');
      // 白名单合并，避免异常字段破坏状态
      if(s.grades&&typeof s.grades==='object') state.grades=s.grades;
      if(s.scores&&typeof s.scores==='object') state.scores=s.scores;
      if(Array.isArray(s.electives)) state.electives=s.electives;
      if(Array.isArray(s.choices)) state.choices=s.choices;
      if(Array.isArray(s.favorites)) state.favorites=s.favorites;
      if(Array.isArray(s.ignored)) state.ignored=s.ignored;
      if(Array.isArray(s.ignoredEvents)) state.ignoredEvents=s.ignoredEvents;
      if(s.schoolSort&&typeof s.schoolSort==='object') state.schoolSort=s.schoolSort;
      if(s.settings&&typeof s.settings==='object') state.settings={...state.settings,...s.settings};
      saveState();
      // 偏好
      if(data.prefs&&typeof I18N!=='undefined'){
        if(data.prefs.lang) I18N.setLang(data.prefs.lang);
        if(data.prefs.theme) I18N.setTheme(data.prefs.theme);
      }
      applySettings(); applyBandSettings();
      syncInputsFromState();
      renderSchools(); renderChoices(); renderFavorites(); renderCalendar();
      loadSettingsIntoUI(); loadBandSettingsIntoUI();
      setIoStatus('set.io.ok');
    }catch(e){ setIoStatus('set.io.fail'); }
  };
  reader.onerror=()=>setIoStatus('set.io.fail');
  reader.readAsText(file);
}
function setIoStatus(key){
  const el=$('#ioStatus'); if(!el) return;
  el.textContent=t(key)||key;
  clearTimeout(el._t); el._t=setTimeout(()=>{ el.textContent=''; },4000);
}
/* ---------- 刷新应用：更新版本 / 恢复初始 ---------- */
function performRefresh(doCache, doReset){
  const status=$('#refreshStatus');
  const say=k=>{ if(status) status.textContent=t(k)||k; };
  if(!doCache && !doReset){ say('set.refresh.none'); return; }
  say('set.refresh.doing');
  // 恢复初始：清掉三个持久化 key，重载后 loadState / I18N 会走首次默认（备份配置 + en/light）
  if(doReset){
    try{
      localStorage.removeItem('jupas_state');
      localStorage.removeItem('jupas_lang');
      localStorage.removeItem('jupas_theme');
    }catch(e){}
  }
  // 更新版本：清缓存 + 注销所有 SW；注销完成后再 reload，确保下次导航走网络拿最新代码
  const jobs=[];
  if(doCache){
    if('caches' in window) jobs.push(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).catch(()=>{}));
    if('serviceWorker' in navigator) jobs.push(navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.map(r=>r.unregister()))).catch(()=>{}));
  }
  const reload=()=>{
    say('set.refresh.done');
    // 保留 sharecode 等查询参数，追加时间戳确保绕过中间缓存
    let u;
    try{ u=new URL(location.href); }catch(e){ u=new URL(location.origin+location.pathname); }
    u.searchParams.set('_r',String(Date.now()));
    setTimeout(()=>{ try{ location.replace(u.toString()); }catch(e){ location.reload(); } },250);
  };
  if(jobs.length) Promise.all(jobs).then(reload).catch(reload);
  else reload();
}
function syncInputsFromState(){
  $$('#coreSubjects .subject-row').forEach(row=>{
    const key=row.dataset.key;
    row.querySelector('.grade-select').value=state.grades[key]||'';
  });
  $$('#electiveSubjects .subject-row').forEach((row,i)=>{
    const e=state.electives[i]||{};
    row.querySelector('.course-select').value=e.subject||'';
    row.querySelector('.grade-select').value=e.grade||'';
  });
}

/* ---------- 计分引擎 ---------- */
function gradeToPoint(g){ return GRADE_POINTS[g] ?? null; }
// 收集所有有效分数条目 [{name, point, subject}]
function collectSubjects(){
  const items=[];
  const coreMap={chi:'中國語文',eng:'英國語文',math:'數學'};
  Object.keys(coreMap).forEach(key=>{
    let pt=gradeToPoint(state.grades[key]);
    if(pt!==null && pt!==undefined && !isNaN(pt)) items.push({name:coreMap[key],subject:coreMap[key],point:pt,grade:(state.grades[key]||'')});
  });
  state.electives.forEach(e=>{
    if(!e || !e.subject) return;
    let pt=gradeToPoint(e.grade);
    if(pt!==null && pt!==undefined && !isNaN(pt)) items.push({name:e.subject,subject:e.subject,point:pt,grade:(e.grade||'')});
  });
  return items;
}
// 中文科目名 -> 英文关键词（用于权重表匹配）
const SUBJECT_ALIAS = {
  '中國語文':'Chinese','英國語文':'English','數學':'Math','數學延伸部分 M1':'M1','數學延伸部分 M2':'M2',
  '生物 Biology':'Biology','化學 Chemistry':'Chemistry','物理 Physics':'Physics',
  '企業會計與財務概論 BAFS':'BAFS','經濟 Economics':'Economics','地理 Geography':'Geography',
  '歷史 History':'History','中國歷史 Chinese History':'Chinese History','中國文學 Chinese Literature':'Chinese Literature',
  '英語文學 Literature in English':'Literature','資訊及通訊科技 ICT':'ICT','設計與應用科技 DAT':'DAT',
  '旅遊與款待 THS':'THS','健康管理與社會關懷 HMSC':'HMSC','倫理與宗教 Ethics & Religious Studies':'Ethics',
  '體育 Physical Education':'PE','視覺藝術 Visual Arts':'Visual Arts','音樂':'Music','綜合科學 Integrated Science':'Science',
};
function weightKeys(subject){
  // 返回该科目在权重表中可能匹配的键（英文名 + 特殊）
  const alias=SUBJECT_ALIAS[subject];
  const keys=[];
  if(alias) keys.push(alias, alias.toLowerCase());
  // 直接从科目名里取英文部分
  const en=subject.split(' ').slice(1).join(' ');
  if(en) keys.push(en);
  keys.push(subject);
  return keys;
}
function subjectWeight(prog, subject){
  if(!prog.weightings) return 1;
  const keys=weightKeys(subject);
  for(const k of keys){
    if(Object.prototype.hasOwnProperty.call(prog.weightings,k)) return prog.weightings[k];
  }
  // 模糊匹配：权重键包含科目英文，或反之
  const alias=SUBJECT_ALIAS[subject]||'';
  for(const [wk,wv] of Object.entries(prog.weightings)){
    if(alias && (wk.toLowerCase().includes(alias.toLowerCase())||alias.toLowerCase().includes(wk.toLowerCase()))) return wv;
  }
  return 1;
}
// 按专业公式计算加权分 —— 调用官网规则精确引擎（engine.js + hku_engine.js）
function calcProgramScore(prog){
  const items=collectSubjects();
  if(items.length===0) return null;
  if(typeof calcProgramScoreEngine!=='undefined') return calcProgramScoreEngine(prog, items);
  return null;
}
function round(n){ return Math.round((n+Number.EPSILON)*100)/100; }

/* ---------- 比较底色 ---------- */
function compareClass(my,median,avgMode){
  if(my===null||median===null||median===undefined) return {cls:'score-none',arrow:'',label:t('cmp.null')};
  const diff=round(my-median);
  if(Math.abs(diff)<0.001) return {cls:'score-equal',arrow:state.settings.showArrows?'=':'',label:t('cmp.equal')};
  if(diff>0) return {cls:'score-up',arrow:state.settings.showArrows?'↑':'',label:t(avgMode?'cmp.overavg':'cmp.over')};
  return {cls:'score-down',arrow:state.settings.showArrows?'↓':'',label:t(avgMode?'cmp.belowavg':'cmp.below')};
}
// PolyU 等以平均分(Avg)为比较基准与首项标签；其余学校用 UQ/Median
function scoreBasis(p){
  if(p && p.avg!=null && p.avg!==undefined){
    return {value:p.avg, avgMode:true, uq:t('tag.avg'), uqFull:t('tag.avgfull'), detailUq:t('detail.avg'), uqValue:p.avg};
  }
  return {value:p?p.median:null, avgMode:false, uq:t('tag.uq'), uqFull:t('tag.uqfull'), detailUq:t('detail.uq'), uqValue:p?p.uq:null};
}

/* ---------- 构建学校面板 ---------- */
function buildSchoolPanels(){
  const extIconSmall='<svg class="ico-ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>';
  SCHOOL_ORDER.forEach(id=>{
    const s=SCHOOLS[id];
    const panel=$('#panel-'+id);
    panel.innerHTML=`
      <div class="school-head">
        <div class="school-head-main">
          <h2>${s.abbr} · ${s.nameZh} <span class="en">${s.nameEn}</span></h2>
          <div class="school-intro">${t('school.intro.'+id)||''}</div>
        </div>
        <div class="school-head-meta">
          ${s.website?`<a class="school-website" href="${s.website}" target="_blank" rel="noopener" title="${t('school.website')}">${extIconSmall}<span>${t('school.website')}</span></a>`:''}
          <span class="school-count">${s.programs.length} ${t('school.programcount')}</span>
        </div>
      </div>
      ${((SCHOOL_PDFS[id]&&SCHOOL_PDFS[id].length)||(SCHOOL_INTERVIEW_LINKS[id]&&SCHOOL_INTERVIEW_LINKS[id].length))?`<div class="pdf-zone">
        <span class="pdf-zone-label" data-i18n="pdf.label">${t('pdf.label')}</span>
        <div class="pdf-links">${(SCHOOL_PDFS[id]||[]).map(f=>{
          const isEn=(typeof I18N!=='undefined'&&I18N.getLang()==='en');
          const name=isEn?f.labelEn:f.label;
          const srcs=pdfSources(f.file);
          return `<div class="pdf-item"><div class="pdf-item-name" data-zh="${f.label}" data-en="${f.labelEn}">📄 ${name}</div><div class="pdf-src-btns">${srcs.map(s=>`<a class="pdf-src src-${s.key}" href="${s.url}" download target="_blank" rel="noopener" data-zh="${s.label} ⬇" data-en="${s.labelEn} ⬇">${isEn?s.labelEn:s.label} ⬇</a>`).join('')}</div></div>`;
        }).join('')}${(SCHOOL_INTERVIEW_LINKS[id]||[]).map(l=>{
          const isEn=(typeof I18N!=='undefined'&&I18N.getLang()==='en');
          const name=isEn?l.labelEn:l.label;
          return `<div class="pdf-item"><div class="pdf-item-name" data-zh="${l.label}" data-en="${l.labelEn}">🔗 ${name}</div><div class="pdf-src-btns"><a class="pdf-src src-official" href="${l.url}" target="_blank" rel="noopener" data-i18n="pdf.official.check">${t('pdf.official.check')} ↗</a></div></div>`;
        }).join('')}</div>
      </div>`:''}
      <input class="search-box" id="search-${id}" placeholder="${t('school.search')}">
      <div class="sort-bar">
        <span class="sort-label" data-i18n="school.sort.label">${t('school.sort.label')}</span>
        <select class="sort-select" id="sort-${id}">
          <option value="default" data-i18n="school.sort.default">${t('school.sort.default')}</option>
          <option value="code" data-i18n="school.sort.code">${t('school.sort.code')}</option>
          <option value="score" data-i18n="school.sort.score">${t('school.sort.score')}</option>
        </select>
      </div>
      <div class="legend">${t('school.legend')}</div>
      <div id="list-${id}"></div>
    `;
    $('#search-'+id).addEventListener('input',()=>renderSchool(id));
    $('#sort-'+id).addEventListener('change',e=>{
      state.schoolSort[id]=e.target.value; saveState(); renderSchool(id);
    });
    panel.addEventListener('click',e=>{
      const addBtn=e.target.closest('.add-prog-btn');
      if(addBtn){
        if(state.choices.length>=20) return;
        const code=addBtn.dataset.code;
        if(!state.choices.find(c=>c.code===code)){
          state.choices.push({school:addBtn.dataset.school,code,name:addBtn.dataset.name,funding:'UGC-funded'});
          // 加入志愿自动收藏
          const k=normCode(code); if(!state.favorites.includes(k)) state.favorites.push(k);
          saveState(); renderChoices(); renderSchool(id); renderFavorites();
        }
        return;
      }
      const favBtn=e.target.closest('.fav-prog-btn');
      if(favBtn){ toggleFav(favBtn.dataset.code); renderSchool(id); renderFavorites(); return; }
      const ignBtn=e.target.closest('.ign-prog-btn');
      if(ignBtn){ toggleIgnore(ignBtn.dataset.code); renderSchool(id); renderFavorites(); return; }
      const scoreBtn=e.target.closest('.score-box.clickable');
      if(scoreBtn){ const card=scoreBtn.closest('.prog-card'); openDetail(id,card.dataset.code); return; }
      const link=e.target.closest('.prog-link');
      if(link){ e.stopPropagation(); window.open(link.href,'_blank','noopener'); return; }
      const card=e.target.closest('.prog-card');
      if(card && !isIgnored(card.dataset.code)) openDetail(id,card.dataset.code);
    });
  });
  renderSchools();
}

function renderSchools(){
  const isEn=(typeof I18N!=='undefined'&&I18N.getLang()==='en');
  // 学校头部文案随语言刷新（简介/官网/专业数标签）
  SCHOOL_ORDER.forEach(id=>{
    const s=SCHOOLS[id], head=$('#panel-'+id+' .school-head');
    if(!head) return;
    const intro=head.querySelector('.school-intro'); if(intro) intro.textContent=t('school.intro.'+id)||'';
    const web=head.querySelector('.school-website span'); if(web) web.textContent=t('school.website');
    const cnt=head.querySelector('.school-count'); if(cnt) cnt.textContent=s.programs.length+' '+t('school.programcount');
    // PDF/面试链接区随语言刷新（applyI18n 不处理 data-zh/data-en，且会清掉官网按钮的 ↗）
    const zone=$('#panel-'+id+' .pdf-zone');
    if(zone){
      zone.querySelectorAll('.pdf-item-name[data-zh]').forEach(el=>{
        const icon=(el.textContent||'').trim().startsWith('🔗')?'🔗 ':'📄 ';
        el.textContent=icon+(isEn?(el.getAttribute('data-en')||''):(el.getAttribute('data-zh')||''));
      });
      zone.querySelectorAll('.pdf-src[data-zh]').forEach(el=>{
        el.textContent=isEn?(el.getAttribute('data-en')||''):(el.getAttribute('data-zh')||'');
      });
      zone.querySelectorAll('.pdf-src.src-official').forEach(el=>{
        el.textContent=t('pdf.official.check')+' ↗';
      });
    }
  });
  SCHOOL_ORDER.forEach(id=>renderSchool(id));
}

function renderSchool(id){
  const s=SCHOOLS[id];
  const q=($('#search-'+id).value||'').trim().toLowerCase();
  const list=$('#list-'+id);
  let filtered=s.programs.filter(p=>!q||p.code.toLowerCase().includes(q)||normCode(p.code).toLowerCase().includes(q)||p.nameZh.toLowerCase().includes(q)||p.nameEn.toLowerCase().includes(q));
  // 排序：default=收藏靠前→一般→忽略置底；code=纯按专业序号；score=与中位数差值从大到小（同差值按序号）
  const sortMode=(state.schoolSort&&state.schoolSort[id])||'default';
  const sortSel=$('#sort-'+id); if(sortSel) sortSel.value=sortMode;
  const byCode=(a,b)=>normCode(a.code).localeCompare(normCode(b.code),undefined,{numeric:true});
  if(sortMode==='code'){
    filtered=filtered.slice().sort(byCode);
  } else if(sortMode==='score'){
    // 差值 = 我的分数 − 比较基准中位数（PolyU 为平均分，与卡片显示一致）；未输入成绩排最后
    const diffOf=p=>{
      const my=calcProgramScore(p), basis=scoreBasis(p);
      if(my===null||my===undefined||basis.value===null||basis.value===undefined) return null;
      return round(my-basis.value);
    };
    filtered=filtered.slice().sort((a,b)=>{
      const da=diffOf(a), db=diffOf(b);
      if(da===null&&db===null) return byCode(a,b);
      if(da===null) return 1;
      if(db===null) return -1;
      if(db!==da) return db-da;
      return byCode(a,b);
    });
  } else {
    const rank=c=>isIgnored(c)?2:(isFav(c)?0:1);
    filtered=filtered.slice().sort((a,b)=>rank(a.code)-rank(b.code));
  }
  list.innerHTML=filtered.map(p=>{
    const my=calcProgramScore(p);
    const basis=scoreBasis(p);
    const cmp=compareClass(my,basis.value,basis.avgMode);
    const pcode=normCode(p.code);
    const added=!!state.choices.find(c=>normCode(c.code)===pcode);
    const fav=isFav(p.code), ign=isIgnored(p.code);
    const dispName=profText(p,'name');
    const lang=(typeof I18N!=='undefined')?I18N.getLang():'zh-Hant';
    const primary=lang==='en'?dispName:(dispName||p.nameZh||p.nameEn);
    const secondary=lang==='en'?(p.nameZh||''):(dispName&&dispName!==p.nameZh?dispName:(p.nameEn||''));
    return `
      <div class="prog-card ${ign?'ignored':''}" data-code="${p.code}">
        <div class="prog-top">
          <div>
            <div class="prog-code">${pcode}</div>
            <div class="prog-name">${primary}</div>
            <div class="prog-name-en">${secondary}</div>
          </div>
          <div class="score-box ${cmp.cls} clickable" title="${t('calc.clickhint')||'點選查看計算過程'}">
            <div class="val">${my===null?'—':my}<span class="arrow">${cmp.arrow}</span></div>
            <div class="lbl">${cmp.label}</div>
          </div>
        </div>
        <div class="prog-meta">
          <div class="meta-row">
            <span class="tag" title="${basis.uqFull}">${basis.uq}：${basis.uqValue??'—'}</span>
            <span class="tag" title="${t('tag.medfull')}">${t('tag.median')}：${p.median??'—'}</span>
            <span class="tag" title="${t('tag.lqfull')}">${t('tag.lq')}：${p.lq??'—'}</span>
          </div>
          <div class="meta-row">
            <span class="tag">${t('tag.score')}：${p.formula}</span>
            ${interviewTagHtml(p)}
          </div>
        </div>
        <div class="prog-actions">
          <button class="fav-prog-btn ${fav?'on':''}" data-code="${pcode}" title="${fav?t('fav.remove'):t('fav.add')}">${fav?'★':'☆'}</button>
          <button class="ign-prog-btn ${ign?'on':''}" data-code="${pcode}" title="${ign?t('ign.undo'):t('ign.add')}">${ign?'↩':'⊘'}</button>
          <button class="add-prog-btn ${added?'added':''}" data-code="${pcode}" data-school="${s.abbr}" data-name="${p.nameEn.replace(/\"/g,'&quot;')}" ${added?'disabled':''} title="${added?t('added.title'):t('notadded.title')}">${added?'✓':'+'}</button>
        </div>
      </div>`;
  }).join('') || `<p class="hint">${t('school.nohits')}</p>`;

}

/* ---------- 专业详情 + 计算过程（合并弹窗） ---------- */
function openDetail(schoolId,code){
  const s=SCHOOLS[schoolId];
  const p=s.programs.find(x=>x.code===code);
  if(!p) return;
  const my=calcProgramScore(p);
  const basis=scoreBasis(p);
  const cmp=compareClass(my,basis.value,basis.avgMode);
  const lang=(typeof I18N!=='undefined')?I18N.getLang():'zh-Hant';
  const dName=profText(p,'name');
  const pcode=normCode(p.code);
  const pdDetail=(typeof PROGRAM_DETAIL!=='undefined')?PROGRAM_DETAIL.get(pcode):null;
  // 简介：中大专业优先显示官网三语原文（按当前语言），其余沿用三语字典/官网英文
  let cuhkLangMap={en:'en','zh-Hant':'tc','zh-Hans':'sc'};
  let cuhkRec=(schoolId==='cuhk' && typeof CUHK_INTRO!=='undefined')?CUHK_INTRO.get(pcode,cuhkLangMap[lang]||'en'):null;
  let dIntro=profText(p,'intro');
  if(cuhkRec && cuhkRec.i){ dIntro=cuhkRec.i.replace(/\n/g,'<br>'); }
  else if(lang==='en' && pdDetail && pdDetail.introEn) dIntro=pdDetail.introEn;
  $('#detailTitle').textContent=`${pcode} ${t('detail.title')}`;
  // 权重展示：优先官网原文（中大 weightText），其次结构化权重
  let weights='';
  if(p.weightText){ weights=`<span class="wtag">${p.weightText.replace(/<br\s*\/?>/gi,'；').replace(/<[^>]+>/g,'')}</span>`; }
  else if(p.weightings && Object.keys(p.weightings).length){
    weights=Object.entries(p.weightings).map(([k,v])=>`<span class="wtag">${(typeof CODE_CN!=='undefined'&&CODE_CN[k])||k} ×${v}</span>`).join('');
  }

  // ---- 计算过程明细（与总分同源） ----
  let calcHtml='';
  const items=collectSubjects();
  if(!items.length){
    calcHtml=`<p class="hint">${t('calc.noinput')||'請先在「成績」輸入成績。'}</p>`;
  } else {
    const ex=(typeof explainCalc==='function')?explainCalc(p,items):null;
    if(!ex){ calcHtml='<p class="hint">—</p>'; }
    else {
      const rows=ex.rows.map(r=>{
        const isBonus=r.included==='bonus6';
        const badge=r.included==='best5'?'<span class="inc best5">Best 5</span>':isBonus?'<span class="inc bonus">第6科加分</span>':r.included==='best'?'<span class="inc best5">計入</span>':'<span class="inc none">—</span>';
        const wLabel=isBonus?'官網%':(r.weight!==1?'×'+r.weight:'×1');
        const wValue=isBonus?r.exprValue:r.weighted;
        return `<tr class="${r.included?'used':''}">
          <td>${r.label}</td><td class="num">${r.point}</td><td class="num">${wLabel}</td><td class="num strong">${wValue}</td><td>${badge}</td>
        </tr>`;
      }).join('');
      const expr=ex.rows.filter(r=>r.included).map(r=>r.exprValue!=null?r.exprValue:r.weighted).join(' + ');
      const totalCmp=(ex.total!==null&&ex.total!==undefined)?compareClass(ex.total,basis.value,basis.avgMode):null;
      calcHtml=`
        <div class="calc-total ${totalCmp?totalCmp.cls:''}"><div class="k">${t('detail.yourscore')||'你的分數'}</div><div class="v">${ex.total===null?'—':ex.total}${totalCmp&&totalCmp.arrow?` <span class="arrow">${totalCmp.arrow}</span>`:''}</div></div>
        <div class="detail-section"><h4>${t('calc.formula')||'計分公式'}</h4><p>${ex.formula||'—'}</p><p class="hint">${ex.note||''}</p></div>
        <div class="detail-section"><h4>${t('calc.breakdown')||'科目計分明細'}</h4>
          <div class="calc-table-wrap"><table class="calc-table">
            <thead><tr><th>${t('calc.subject')||'科目'}</th><th>${t('calc.point')||'點數'}</th><th>${t('calc.weight')||'權重'}</th><th>${t('calc.weighted')||'加權分'}</th><th>${t('calc.included')||'計入'}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table></div>
        </div>
        <div class="detail-section"><h4>${t('calc.expression')||'計算式'}</h4><p class="calc-expr">${expr}${expr?' = '+(ex.total===null?'—':ex.total):''}</p></div>
      `;
    }
  }

  // 详情页主标题优先用 JUPAS 官方完整名称；列表卡片仍用简称
  const fullZh = p.nameZhFull || p.nameZh;
  const shortZh = p.nameZh || p.nameEn;

  // 招生资料区：学额/实际录取/报名人数/学费（来源 JUPAS 官方课程页）
  let admissionHtml='';
  const astat=(v,k,small)=>`<div class="admission-stat"><div class="av${small?' small':''}">${v??'—'}</div><div class="ak">${k}</div></div>`;
  // 将官网英文合并说明转中文（保留专业代码与配额数字）
  function fmtQuotaNote(note){
    if(!note) return '';
    if(lang==='en') return note;
    let codes=[...note.matchAll(/JS\d{4}/g)].map(m=>m[0]);
    const codeTxt=codes.join('、');
    const quotas=[...note.matchAll(/around\s+(\d+)/gi)].map(m=>m[1]);
    let base = `${t('detail.combined')||'與其他專業合併收生'}`;
    if(codeTxt) base += `：${codeTxt}`;
    if(quotas.length) base += `，各專業學額約 ${quotas.join('、')}`;
    return base;
  }
  const hasAdm = p.admQuota!=null || p.admAdmitted!=null || p.admApps!=null || p.admTuition!=null;
  if(hasAdm){
    const tuitionTxt = p.admTuition!=null ? `HK$ ${Number(p.admTuition).toLocaleString('en-US')}` : null;
    const quotaNote = p.admQuotaNote ? `<div class="admission-note">${fmtQuotaNote(p.admQuotaNote)}</div>` : '';
    admissionHtml=`
    <div class="detail-section">
      <h4>${t('detail.admission')||'招生資料'}</h4>
      <div class="admission-grid">
        ${astat(p.admQuota??'—',t('detail.quota')||'學額')}
        ${astat(p.admAdmitted??'—',`${t('detail.admitted')||'實際錄取'} · ${t('detail.peryear')||'2026 年度'}`)}
        ${astat(p.admApps??'—',`${t('detail.applications')||'報名人數'} · ${t('detail.peryear')||'2026 年度'}`)}
        ${astat(tuitionTxt??'—',t('detail.tuition')||'學費',true)}
      </div>
      ${quotaNote}
      <div class="admission-src">${t('detail.admission.src')||'來源：JUPAS 官方課程頁（2026/27 學年）'}</div>
    </div>`;
  }

  // 官网入口：中大按当前语言跳对应语版；扁平化 SVG 外链图标 + 文字
  let officialUrl=null;
  if(schoolId==='cuhk' && cuhkRec && cuhkRec.u) officialUrl=cuhkRec.u;
  else if(pdDetail && pdDetail.url) officialUrl=(lang==='zh-Hant'&&pdDetail.urlZh)?pdDetail.urlZh:(lang==='zh-Hans'&&pdDetail.urlSc)?pdDetail.urlSc:pdDetail.url;
  const extIcon='<svg class="ico-ext" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>';

  // 面试栏目正文：合并成一行，按放榜前/放榜后标注（依 INTERVIEW_TIMING）
  const ivRec=(typeof INTERVIEW_TIMING!=='undefined')?INTERVIEW_TIMING[p.code]:null;
  let interviewBody=p.interview||'—';
  if(ivRec){
    if(ivRec.tentative) interviewBody=t('iv.tentative');
    else if(ivRec.t==='none') interviewBody=t('iv.none');
    else if(ivRec.t==='both') interviewBody=`${t('iv.before')}：${ivRec.b||'—'}；${t('iv.after')}：${ivRec.a||t('iv.a.after')}`;
    else if(ivRec.t==='after') interviewBody=`${t('iv.after')}：${ivRec.a||p.interview||'—'}`;
    else interviewBody=`${t('iv.before')}：${ivRec.b||p.interview||'—'}`;
  }
  // 官网列明「必须面试」的专业：在面试栏冠以醒目标注（科大 10 个专业，依官网 compulsory 清单）
  const ivCompulsory=!!(ivRec&&ivRec.compulsory);
  if(ivCompulsory && ivRec.t!=='none'){
    interviewBody=`<span class="iv-compulsory-tag">${t('iv.compulsory')}</span> ${interviewBody}`;
  }
  // 面试日期含 2026（科大官网表格年份未更新）：保留但置灰，附加已过期提示。
  // 中大日期无年份（Mid June 等）不触发；HKU/PolyU/CityU 为 2027 或无年份亦不触发。
  const ivExpired=/\b2026\b/.test(interviewBody);
  if(ivExpired) interviewBody+=`<span class="iv-expired-note">${t('iv.expired')}</span>`;

  $('#detailBody').innerHTML=`
    <div class="detail-hero">
      ${officialUrl?`<a class="detail-hero-official" href="${officialUrl}" target="_blank" rel="noopener" title="${t('prog.official')}">${extIcon}<span>${t('prog.official')||'官網'}</span></a>`:''}
      <div class="code">${s.abbr} · ${p.code}</div>
      <h3>${lang==='en'?(p.nameEn||dName||shortZh):(fullZh||dName||shortZh)}</h3>
      <div class="en">${lang==='en'?(shortZh||''):(fullZh&&fullZh!==shortZh?shortZh:(p.nameEn||''))}</div>
      ${p.hasInterview?`<div class="detail-interview-flag" title="${t('detail.interview')}">● ${t(({before:'iv.before',after:'iv.after',both:'iv.both',none:'iv.none'})[(typeof INTERVIEW_TIMING!=='undefined'&&INTERVIEW_TIMING[p.code])?INTERVIEW_TIMING[p.code].t:'before'])}</div>`:''}
    </div>
    ${my!==null?`<div class="score-box clickable detail-score-jump ${cmp.cls}" id="detailScoreBox" role="button" tabindex="0" title="${t('cal.jumptocalc')||'查看計算過程'}" style="text-align:center;padding:10px;margin-bottom:14px"><div class="val">${t('detail.yourscore')}：${my} <span class="arrow">${cmp.arrow}</span></div><div class="lbl">${cmp.label}（${basis.avg?basis.uq:t('tag.median')} ${basis.avg?basis.uqValue:(p.median??'—')}） · ${t('cal.jumptocalc')||'查看計算過程'} ↓</div></div>`:''}
    ${admissionHtml}
    <div class="detail-section ${p.hasInterview?'has-interview':''} ${ivExpired?'iv-expired':''}"><h4>${t('detail.interview')}</h4><p>${interviewBody}</p></div>
    <div class="detail-section"><h4>${t('detail.intro')}</h4><p>${dIntro||p.intro||'—'}</p></div>
    <div class="detail-section"><h4>${t('detail.weight')}</h4><div>${weights||`<span class="wtag">${t('detail.noweight')||'無特別權重'}</span>`}</div></div>
    <div class="detail-section"><h4>${t('detail.req')}</h4><p>${p.requirements}</p></div>

    <div class="detail-section sub" id="detailCalcSection">
      <h4>${t('detail.calc')||'計算過程'}</h4>
      <span class="detail-year-tag">${t('detail.year')||'2026 收生分位'}</span>
      <div class="detail-grid">
        <div class="detail-stat"><div class="v">${basis.uqValue??'—'}</div><div class="k">${basis.detailUq}</div></div>
        <div class="detail-stat"><div class="v">${p.median??'—'}</div><div class="k">${t('detail.median')}</div></div>
        <div class="detail-stat"><div class="v">${p.lq??'—'}</div><div class="k">${t('detail.lq')}</div></div>
      </div>
      ${calcHtml}
    </div>
    <div class="detail-section"><h4>${t('detail.source')}</h4><p>${t('detail.source.txt',{s:s.abbr})}</p></div>
  `;
  openOverlay('detailOverlay');
  // 点击「我的分数」→ 平滑滚动到下方计算过程（含夜间/深色模式）
  const jump=$('#detailScoreBox'), target=$('#detailCalcSection');
  if(jump && target){
    const go=()=>{ try{ target.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){ const body=$('#detailBody'); if(body) body.scrollTop=target.offsetTop; } };
    jump.addEventListener('click',go);
    jump.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } });
  }
}
// 兼容旧调用
function openCalcDetail(schoolId,code){ openDetail(schoolId,code); }

/* ============================================================
 * 收藏页签
 * ============================================================ */
/* ============================================================
 * 日历（JUPAS 官方订阅日程，离线内置）
 * ============================================================ */
function escHtml(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function linkify(text){
  return escHtml(text).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
}
function renderCalendar(){
  const list=$('#calList'); if(!list || typeof CALENDAR_EVENTS==='undefined') return;
  const pastList=$('#calPastList'), pastCount=$('#calPastCount');
  const upd=$('#calUpdated');
  if(upd && CALENDAR_META && CALENDAR_META.updated){
    upd.textContent=t('cal.updated',{d:CALENDAR_META.updated})||('更新：'+CALENDAR_META.updated);
  }
  const now=new Date();
  now.setHours(0,0,0,0);
  const todayStr=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const soonLimit=new Date(now.getTime()+7*86400000);
  const soonStr=`${soonLimit.getFullYear()}-${String(soonLimit.getMonth()+1).padStart(2,'0')}-${String(soonLimit.getDate()).padStart(2,'0')}`;
  const lang=(typeof I18N!=='undefined')?I18N.getLang():'zh-Hant';
  const evs=CALENDAR_EVENTS.slice().sort((a,b)=>a.date.localeCompare(b.date));
  if(!evs.length){ list.innerHTML=`<p class="hint">${t('cal.empty')||'暫無日程。'}</p>`; return; }

  const card=ev=>{
    const past=ev.date<todayStr;
    const today=ev.date===todayStr;
    // 计算剩余天数
    const evDate=new Date(ev.date+'T00:00:00');
    const daysLeft=Math.round((evDate-now)/86400000);
    const soon=!past && daysLeft<=7;
    let cls=past?'past':(soon?'soon':'');
    const y=ev.date.slice(0,4),m=parseInt(ev.date.slice(5,7),10),d=parseInt(ev.date.slice(8,10),10);
    const dateLabel=lang==='en'?`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`:`${y}年${m}月${d}日`;
    const timeLabel=ev.allDay?t('cal.allday'):ev.time;
    const desc=ev.desc?`<div class="cal-desc">${linkify(ev.desc)}</div>`:'';
    let tag='';
    if(today) tag=`<span class="cal-today-tag">${t('cal.today')||'今天'}</span>`;
    else if(soon) tag=`<span class="cal-soon-tag">${t('cal.daysleft',{n:daysLeft})||('還有'+daysLeft+'天')}</span>`;
    const srcTag=ev.source==='dse'?`<span class="cal-src-tag">DSE</span>`:'';
    return `<div class="cal-event ${cls}" data-uid="${escHtml(ev.uid||'')}">
      <div class="cal-date"><span class="d">${dateLabel}</span><span>${timeLabel||''}</span>${srcTag}${tag}<button class="cal-ignore" data-uid="${escHtml(ev.uid||'')}" title="${t('cal.ignore')||'忽略此日程'}">⊘</button></div>
      <div class="cal-summary">${escHtml(ev.summary)}</div>
      ${desc}
    </div>`;
  };

  // 过滤已忽略
  const ign=state.ignoredEvents||[];
  const visible=evs.filter(e=>!ign.includes(e.uid));
  const ignored=evs.filter(e=>ign.includes(e.uid));
  const future=visible.filter(e=>e.date>=todayStr);
  const past=visible.filter(e=>e.date<todayStr);
  list.innerHTML=future.length?future.map(card).join(''):`<p class="hint">${t('cal.empty')||'暫無日程。'}</p>`;
  if(pastList){
    pastList.innerHTML=past.length?past.map(card).join(''):`<p class="hint">${t('cal.empty')||'暫無日程。'}</p>`;
    if(pastCount) pastCount.textContent=past.length;
  }
  // 已忽略折叠组
  const igGroup=$('#calIgnoredGroup'), igList=$('#calIgnoredList'), igCount=$('#calIgnoredCount');
  if(igGroup && igList){
    igGroup.hidden=ignored.length===0;
    igList.innerHTML=ignored.map(ev=>{
      const y=ev.date.slice(0,4),m=parseInt(ev.date.slice(5,7),10),d=parseInt(ev.date.slice(8,10),10);
      return `<div class="cal-event ignored" data-uid="${escHtml(ev.uid||'')}">
        <div class="cal-date"><span class="d">${y}年${m}月${d}日</span><button class="cal-unignore" data-uid="${escHtml(ev.uid||'')}" title="${t('cal.unignore')||'恢復此日程'}">↩ ${t('cal.unignore')||'恢復'}</button></div>
        <div class="cal-summary">${escHtml(ev.summary)}</div>
      </div>`;
    }).join('');
    if(igCount) igCount.textContent=ignored.length;
  }
  // 绑定忽略 / 恢复
  const bind=(sel,fn)=>{ $$('#panel-calendar '+sel).forEach(b=>b.addEventListener('click',e=>{ e.stopPropagation(); fn(b.dataset.uid); })); };
  bind('.cal-ignore',uid=>{ state.ignoredEvents=(state.ignoredEvents||[]).concat(uid).filter((v,i,a)=>a.indexOf(v)===i); saveState(); renderCalendar(); });
  bind('.cal-unignore',uid=>{ state.ignoredEvents=(state.ignoredEvents||[]).filter(x=>x!==uid); saveState(); renderCalendar(); });
}

function renderFavorites(){
  const list=$('#favList'); if(!list) return;
  const fps=favPrograms();
  $('#favCount').textContent=fps.length;
  if(!fps.length){ list.innerHTML=`<p class="hint">${t('fav.empty')||'尚無收藏。到各校頁簽點擊 ☆ 收藏專業。'}</p>`; return; }
  const lang=(typeof I18N!=='undefined')?I18N.getLang():'zh-Hant';
  list.innerHTML=fps.map(({id,p})=>{
    const pcode=normCode(p.code);
    const added=!!state.choices.find(c=>normCode(c.code)===pcode);
    const dispName=profText(p,'name');
    const name=lang==='en'?(dispName||p.nameEn):(dispName||p.nameZh||p.nameEn);
    return `<div class="fav-item" data-school="${id}" data-code="${p.code}">
      <div class="fav-item-main">
        <div class="prog-code">${pcode} <span class="fav-school">${SCHOOLS[id].abbr}</span></div>
        <div class="prog-name">${name}</div>
      </div>
      <div class="fav-item-ops">
        <button class="fav-detail" title="${t('detail.title')||'詳情'}">ⓘ</button>
        <button class="fav-add ${added?'added':''}" ${added?'disabled':''} title="${added?t('added.title'):t('notadded.title')}">${added?'✓':'+'}</button>
        <button class="fav-remove" title="${t('fav.remove')||'取消收藏'}">★</button>
      </div>
    </div>`;
  }).join('');
  list.querySelectorAll('.fav-item').forEach(item=>{
    const school=item.dataset.school, code=item.dataset.code, pcode=normCode(code);
    item.querySelector('.fav-detail').addEventListener('click',()=>openDetail(school,code));
    // 点击专业名/整行主体也可跳详情
    item.querySelector('.fav-item-main').addEventListener('click',()=>{
      const hit=findProgram(school,code);
      if(!hit){ openDetail(school,code); return; }
      openDetail(hit.id,hit.p.code);
    });
    item.querySelector('.fav-remove').addEventListener('click',()=>{ toggleFav(code); renderFavorites(); renderSchools(); });
    const add=item.querySelector('.fav-add');
    add.addEventListener('click',()=>{
      if(state.choices.length>=20||add.disabled) return;
      const p=SCHOOLS[school].programs.find(x=>x.code===code);
      state.choices.push({school:SCHOOLS[school].abbr,code:pcode,name:p.nameEn,funding:'UGC-funded'});
      saveState(); renderChoices(); renderFavorites(); renderSchools();
    });
  });
}

/* ============================================================
 * 我的志愿
 * ============================================================ */
function bindChoices(){
  $('#addChoiceBtn').addEventListener('click',openAddChoice);
}

function renderChoices(){
  const body=$('#choicesBody');
  const cs=state.choices;
  $('#choiceCount').textContent=`${cs.length} / 20`;
  if(cs.length===0){
    body.innerHTML=`<p class="hint" style="text-align:center;padding:24px">${t('choices.empty')}</p>`;
    return;
  }
  const lang=(typeof I18N!=='undefined')?I18N.getLang():'zh-Hant';
  body.innerHTML=cs.map((c,i)=>{
    const band=bandOf(i);
    const ncode=normCode(c.code);
    // 通过学校 + 代码找到真实专业对象，拿官方名称与中位数/成绩对比
    const hit=findProgram(c.school,c.code);
    const p=hit?hit.p:null;
    let cname=c.name;
    if(p){
      const dispName=profText(p,'name');
      cname=(lang==='en')?(dispName||p.nameEn||c.name):(p.nameZh||dispName||c.name);
    } else if(typeof PROF_I18N!=='undefined' && PROF_I18N.has(c.code)){
      const o=PROF_I18N.get(c.code,lang); if(o&&o.name) cname=o.name;
      else if(lang!=='en'){ const oh=PROF_I18N.get(c.code,'zh-Hant'); if(oh&&oh.name) cname=oh.name; }
    }
    const secondary=(p && lang==='en')?(p.nameZh||''):(p&&cname!==p.nameEn?(p.nameEn||''):'');
    // 分数对比：与学校页同源（我的成绩 vs 基准），仅保留中位数标签
    let scoreHtml=`<div class="score-box score-none"><div class="val">—</div><div class="lbl">${t('cmp.null')}</div></div>`;
    if(p){
      const my=calcProgramScore(p);
      const basis=scoreBasis(p);
      const cmp=compareClass(my,basis.value,basis.avgMode);
      scoreHtml=`<div class="score-box ${cmp.cls} clickable" title="${t('calc.clickhint')||'點選查看計算過程'}">
        <div class="val">${my===null?'—':my}<span class="arrow">${cmp.arrow}</span></div>
        <div class="lbl">${cmp.label}</div>
      </div>`;
    }
    const medVal=p?(p.median??'—'):'—';
    const medianLine=`<span class="median-line" title="${t('tag.medfull')||'Median'}">${t('tag.median')||'Median'}：${medVal}</span>`;
    const interviewTag=interviewTagHtml(p);
    return `<div class="choice-card band-${band} c-row" data-school="${c.school}" data-code="${c.code}" data-idx="${i}" title="${t('detail.title')||'專業詳情'}">
      <div class="choice-pri">${i+1}</div>
      <div class="prog-top">
        <div>
          <div class="prog-code">${ncode}<span class="choice-school">${hit?SCHOOLS[hit.id].abbr:c.school}</span></div>
          <div class="prog-name">${cname}</div>
          ${secondary?`<div class="prog-name-en">${secondary}</div>`:''}
        </div>
        <div class="score-col">
          ${scoreHtml}
          ${medianLine}
        </div>
      </div>
      <div class="prog-meta">
        <div class="meta-row">${interviewTag}</div>
      </div>
      <div class="op-actions">
        <span class="op-sorts">
          <button class="op-sort" data-op="up" data-i="${i}" ${i===0?'disabled':''} title="${t('ops.up')}">↑</button>
          <button class="op-sort" data-op="down" data-i="${i}" ${i===cs.length-1?'disabled':''} title="${t('ops.down')}">↓</button>
        </span>
        <button class="op-del" data-op="del" data-i="${i}" title="${t('ops.del')}">✕</button>
      </div>
    </div>`;
  }).join('');
  body.querySelectorAll('button[data-op]').forEach(b=>{
    b.addEventListener('click',e=>{
      e.stopPropagation();
      const i=parseInt(b.dataset.i),op=b.dataset.op;
      if(op==='up'&&i>0){ [state.choices[i-1],state.choices[i]]=[state.choices[i],state.choices[i-1]]; }
      else if(op==='down'&&i<state.choices.length-1){ [state.choices[i+1],state.choices[i]]=[state.choices[i],state.choices[i+1]]; }
      else if(op==='del'){
        // 二次确认防误触：第一次点变“確定”，3秒内再点才删除
        if(b.dataset.confirm==='1'){ state.choices.splice(i,1); }
        else { b.dataset.confirm='1'; b.textContent='確定?'; b.classList.add('confirming');
          setTimeout(()=>{ if(b.isConnected){ b.dataset.confirm=''; b.textContent='✕'; b.classList.remove('confirming'); } },3000);
          return;
        }
      }
      saveState(); renderChoices();
    });
  });
  // 点击分数盒：与学校页一致，跳学校页签打开详情（详情内可再看计算过程）
  body.querySelectorAll('.score-box.clickable').forEach(box=>{
    box.addEventListener('click',e=>{
      e.stopPropagation();
      const row=box.closest('.c-row'); if(!row) return;
      const hit=findProgram(row.dataset.school,row.dataset.code); if(!hit) return;
      markDetailReturn(); activateTab(hit.id); openDetail(hit.id,hit.p.code);
    });
  });
  // 整行点击：切换到对应学校页签并打开合并详情（操作按钮/分数盒除外）
  body.querySelectorAll('.choice-card.c-row').forEach(row=>{
    row.addEventListener('click',e=>{
      if(e.target.closest('button')||e.target.closest('.score-box')) return;
      const hit=findProgram(row.dataset.school,row.dataset.code);
      if(!hit) return;
      markDetailReturn();          // 记录来源页签与滚动位置，关闭详情后返回
      activateTab(hit.id);
      openDetail(hit.id,hit.p.code);
    });
  });
}

function openAddChoice(){
  // 从五校所有专业中挑选（当前为样例专业；真实数据加载后自动扩充）
  const all=[];
  SCHOOL_ORDER.forEach(id=>{
    SCHOOLS[id].programs.forEach(p=>{
      all.push({school:SCHOOLS[id].abbr,code:p.code.startsWith('JS')?p.code:('JS'+p.code),name:p.nameEn,funding:'UGC-funded'});
    });
  });
  // 加上预设中尚未包含的志愿
  PRESET_CHOICES.forEach(c=>{ if(!all.find(x=>x.code===c.code)) all.push({...c}); });
  const overlay=$('#addOverlay');
  const list=$('#addList');
  const render=(q='')=>{
    const f=all.filter(c=>!q||c.code.toLowerCase().includes(q)||c.name.toLowerCase().includes(q)||c.school.toLowerCase().includes(q));
    list.innerHTML=f.map((c,i)=>{
      const added=state.choices.find(x=>x.code===c.code);
      return `<div class="add-choice-item"><div><div>${c.school} · ${c.code}</div><div class="meta">${c.name}</div></div>
        <button data-code="${c.code}" ${added?'disabled':''}>${added?'已加入':'+ 加入'}</button></div>`;
    }).join('');
    list.querySelectorAll('button[data-code]').forEach(b=>{
      b.addEventListener('click',()=>{
        const c=all.find(x=>x.code===b.dataset.code);
        if(c&&state.choices.length<20){ state.choices.push({...c}); saveState(); renderChoices(); b.disabled=true; b.textContent='已加入'; }
      });
    });
  };
  $('#addSearch').value='';
  $('#addSearch').oninput=e=>render(e.target.value.toLowerCase());
  render();
  openOverlay('addOverlay');
}

/* ---------- 设置：Band 配色联动 ---------- */
function loadBandSettingsIntoUI(){
  const map={A:'bandA',B:'bandB',C:'bandC',D:'bandD',E:'bandE'};
  Object.keys(map).forEach(k=>{
    $('#'+map[k]+'Bg').value=state.settings[map[k]];
    $('#'+map[k]+'Fg').value=state.settings[map[k]+'Fg'];
  });
}
function readBandSettingsFromUI(){
  const map={A:'bandA',B:'bandB',C:'bandC',D:'bandD',E:'bandE'};
  Object.keys(map).forEach(k=>{
    state.settings[map[k]]=$('#'+map[k]+'Bg').value;
    state.settings[map[k]+'Fg']=$('#'+map[k]+'Fg').value;
  });
}
function applyBandSettings(){
  const r=document.documentElement.style;
  ['A','B','C','D','E'].forEach(k=>{
    r.setProperty('--band'+k+'-bg',state.settings['band'+k]);
    r.setProperty('--band'+k+'-fg',state.settings['band'+k+'Fg']);
  });
}

/* ---------- 启动 ---------- */
document.addEventListener('DOMContentLoaded',init);
