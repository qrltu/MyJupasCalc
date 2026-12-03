/* ============================================================
 * i18n.js — 三语言字典（繁中 / 英文 / 简体）
 * 默认繁体，手动切换；翻译以各大学官网为准
 * ============================================================ */
(function(){
  'use strict';
  var LANG_KEY='jupas_lang';
  var THEME_KEY='jupas_theme';
  var APP_VERSION='1.5.35';  // 唯一版本号来源：页脚/副标题/导出 JSON 均引用此值

  var DICT={
    'zh-Hant':{
      'app.title':'MyJupasCalc','app.subtitle':'五校 2026 收生分位比較 · v{v}',
      'tab.me':'成績','tab.choices':'志願',
      'tab.favorites':'收藏','tab.calendar':'日历','tab.calendar':'日曆',
      'fav.title':'我的收藏','fav.hint':'按課程編號排序。加入志願的專業會自動收藏；點選可查看詳情或直接加入志願。','fav.empty':'尚無收藏。到各校頁簽點擊 ☆ 收藏專業。',
      'fav.add':'加入收藏','fav.remove':'取消收藏','ign.add':'忽略此專業','ign.undo':'撤回忽略',
      'prog.official':'官網','calc.clickhint':'點選查看計算過程','calc.title':'計算過程','calc.noinput':'請先在「我的成績」輸入成績。',
      'calc.formula':'計分公式','calc.breakdown':'科目計分明細','calc.subject':'科目','calc.point':'點數','calc.weight':'權重','calc.weighted':'加權分','calc.included':'計入','calc.expression':'計算式',
      'pdf.label':'官方資料（收生分數 PDF／面試安排，供下載核對）',
      'pdf.official.check':'官網核對',
      'cal.title':'JUPAS 重要日程','cal.hint':'資料來源：JUPAS 官方訂閱日曆（涵蓋 2026–2027 年度申請週期）。','cal.subscribe':'加入系統日曆','cal.download':'下載 .ics','cal.updated':'更新：{d}','cal.empty':'暫無日程。','cal.allday':'全天','cal.today':'今天','cal.soon':'7日內','cal.daysleft':'還有{n}天','cal.ignore':'忽略此日程','cal.unignore':'恢復','cal.ignored':'已忽略日程','cal.past':'已過期日程','cal.jumptocalc':'查看計算過程',
      'input.title':'輸入你的 HKDSE 成績',
      'mode.grade':'等級制','mode.score':'分數制',
      'mode.hint.grade':'等級制：直接選擇 5** / 5* / 5 / 4 等；系統按各校換算表計分。',
      'mode.hint.only':'直接選擇 5** / 5* / 5 / 4 等；系統按各校換算表計分。',
      'mode.hint.score':'分數制：直接輸入換算後的分數（如 8.5、7、5.5）；公民科不計分。',
      'core.title':'核心科目（4 科）','elective.title':'選修科目（最多 3 科）',
      'subject.chi':'中國語文','subject.eng':'英國語文','subject.math':'數學','subject.csd':'公民與社會發展',
      'subject.attained':'達標 Attained','subject.unattained':'未達標',
      'elective.placeholder':'選擇科目（可留空）','grade.placeholder':'—',
      'btn.clear':'清除','btn.save':'儲存成績','saved':'✓ 已儲存','cleared':'已清除',
      'usage.title':'使用說明',
      'usage.1':'在「我的成績」輸入各科成績，可切換等級制或分數制。',
      'usage.2':'切換至 HKU / CUHK / HKUST / PolyU / CityU 頁簽，查看各專業按官網公式計算的加權分。',
      'usage.3':'你的分數會與該專業 2026 中位數比較：{up} {down} {equal}（底色可自訂）。',
      'usage.3a':'你的分數會與該專業 2026 中位數比較：','usage.3b':'（底色可自訂）。',
      'usage.4':'點選任一專業可查看簡介、科目權重、入學要求及面試安排。',
      'chip.up':'超過','chip.down':'低於','chip.equal':'相等',
      'choices.title':'My Confirmed Programme Choices',
      'choices.hint':'按 JUPAS 真實填報頁面排列：Priority 1–20，Band A(1–3) / B(4–6) / C(7–10) / D(11–15) / E(16–20) 以底色區分。可上移／下移調整順序或移除。',
      'btn.addChoice':'+ 從專業加入',
      'th.pri':'#','th.inst':'Inst.','th.code':'Code','th.fund':'Fund.','th.title':'Programme','th.ops':'操作',
      'choices.empty':'尚未加入志願。按「從專業加入」或到各校頁簽點擊「加入志願」。',
      'ops.up':'上移','ops.down':'下移','ops.del':'移除',
      'add.title':'從專業加入志願','add.search':'搜尋專業代碼或名稱…','add.done':'完成',
      'add.added':'已加入','add.add':'+ 加入',
      'detail.title':'專業詳情',
      'detail.intro':'專業簡介','detail.formula':'計分方法','detail.weight':'科目權重',
      'detail.req':'入學要求','detail.interview':'面試安排','detail.source':'資料來源',
      'detail.source.txt':'{s} 官方 2026 JUPAS 收生分數文件；計分公式依官網，僅供參考。',
      'detail.year':'2026 收生分位','detail.calc':'計算過程','detail.yourscore':'你的分數','detail.uq':'上四分位 UQ','detail.avg':'平均分 Avg','detail.median':'中位數 M','detail.lq':'下四分位 LQ',
      'detail.noweight':'無特別權重',
      'detail.admission':'招生資料','detail.admission.src':'來源：JUPAS 官方課程頁（2026/27 學年）',
      'detail.quota':'學額','detail.admitted':'實際錄取','detail.applications':'報名人數','detail.tuition':'學費',
      'detail.combined':'與其他專業合併收生','detail.combined.note':'合併學額及各專業配額',
      'detail.peryear':'2026 年度','detail.nodata':'官方未提供',
      'cmp.null':'未輸入','cmp.over':'超過中位數','cmp.below':'低於中位數','cmp.overavg':'超過平均分','cmp.belowavg':'低於平均分','cmp.equal':'相等',
      'school.legend':'CE 2026 分位：UQ 上四分位 · M 中位數 · LQ 下四分位',
      'school.search':'搜尋專業代碼或名稱…','school.nohits':'沒有符合的專業。',
      'school.summary.input':'已輸入 {n} 科 · 共 {m} 個專業','school.summary.none':'尚未輸入成績 · {m} 個專業',
      'school.website':'學校官網','school.programcount':'個專業',
      'school.intro.hku':'香港大學創立於1911年，為香港歷史最悠久的研究型大學。','school.intro.cuhk':'香港中文大學創立於1963年，為雙語教學的綜合研究型大學。','school.intro.hkust':'香港科技大學創立於1991年，以科技、工程及商管教育見長。','school.intro.polyu':'香港理工大學創立於1937年，專注應用科技與專業教育。','school.intro.cityu':'香港城市大學創立於1994年，注重創新及跨學科教育。',
      'school.sort.label':'排序','school.sort.default':'默認排序','school.sort.code':'按專業序號','school.sort.score':'按成績（與中位數差值）',
      'tag.interview':'需面試','tag.nointerview':'無面試','tag.score':'計分',
      'iv.compulsory':'必須面試','iv.before':'放榜前','iv.after':'放榜後','iv.both':'放榜前 和 放榜後','iv.none':'無面試','iv.a.after':'放榜後亦有面試','iv.tentative':'面試日期待官網公布','iv.expired':'（此日期為官網 2026 年度安排，已過期，僅供參考；2027 年度面試日期請以官網最新公布為準）',
      'tag.uq':'前四分位','tag.avg':'平均分','tag.median':'中位數','tag.lq':'後四分位',
      'tag.uqfull':'前四分位 (Upper Quartile)','tag.avgfull':'平均分 (Average)','tag.medfull':'中位數 (Median)','tag.lqfull':'後四分位 (Lower Quartile)',
      'set.title':'設定','set.compare':'分數比較底色','set.compare.hint':'自訂你的分數與中位數比較時的底色與文字色。',
      'set.up':'超過中位數','set.down':'低於中位數','set.equal':'等於中位數',
      'set.band':'志願 Band 底色','set.band.hint':'自訂「我的志願」各 Band 的底色與文字色。',
      'band.A':'Band A（1–3）','band.B':'Band B（4–6）','band.C':'Band C（7–10）','band.D':'Band D（11–15）','band.E':'Band E（16–20）',
      'set.arrows':'箭頭顯示','set.arrows.label':'顯示比較箭頭（↑ ↓ =）',
      'set.lang':'語言 / Language','set.lang.hant':'繁體中文','set.lang.en':'English','set.lang.hans':'简体中文',
      'set.theme':'外觀 / Appearance','set.theme.auto':'跟隨系統','set.theme.light':'淺色','set.theme.dark':'深色',
      'set.data':'資料','set.io':'備份 / 轉移資料','set.io.hint':'匯出一個 JSON 檔，包含顏色設定、成績、志願、收藏／忽略的專業與日程、語言及外觀。可於其他裝置匯入還原。','set.io.export':'⬇ 匯出 JSON','set.io.import':'⬆ 匯入 JSON','set.io.ok':'完成，已套用。','set.io.fail':'匯入失敗，請確認檔案格式。','set.data.hint':'已收錄五校共 261 個 JUPAS 專業；計分規則與科目權重依各校官方計算器，分位以官網為主、PDF 補足。',
      'btn.reset':'恢復預設','btn.saveSettings':'儲存設定',
      'set.refresh':'刷新應用程式 / Refresh','set.refresh.hint':'清除離線快取以更新至最新版本，或恢復初始設定（清除成績、志願、收藏與配色）。','set.refresh.btn':'⟳ 刷新 / 更新應用','set.refresh.desc':'選擇要執行的動作，完成後應用程式會自動重新載入。','set.refresh.cache':'更新至最新版本','set.refresh.cache.hint':'清除離線快取並重新註冊，加載最新程式碼。','set.refresh.reset':'恢復初始設定','set.refresh.reset.hint':'清除成績、志願、收藏、忽略與配色，回到預設配置。此動作無法復原。','set.refresh.cancel':'取消','set.refresh.go':'開始刷新','set.refresh.doing':'正在刷新…','set.refresh.none':'請至少選擇一項動作。','set.refresh.done':'完成，正在重新載入…',
      'added.title':'已加入志願','notadded.title':'加入志願',
      'footer':'© 2026 RTKG · MyJupasCalc v{v}'
    },
    'en':{
      'app.title':'MyJupasCalc','app.subtitle':'5 Universities 2026 Admission Percentiles · v{v}',
      'tab.me':'Grades','tab.choices':'Jupas',
      'tab.favorites':'Starred','tab.calendar':'Calendar',
      'fav.title':'My Favourites','fav.hint':'Sorted by programme code. Programmes added to choices are favourited automatically.','fav.empty':'No favourites yet. Tap ☆ on any programme to add.',
      'fav.add':'Add to favourites','fav.remove':'Remove favourite','ign.add':'Ignore programme','ign.undo':'Undo ignore',
      'prog.official':'Official','calc.clickhint':'Tap to view calculation','calc.title':'Score Calculation','calc.noinput':'Please enter your grades in My Grades first.',
      'calc.formula':'Scoring Formula','calc.breakdown':'Subject Breakdown','calc.subject':'Subject','calc.point':'Points','calc.weight':'Weight','calc.weighted':'Weighted','calc.included':'Counted','calc.expression':'Calculation',
      'pdf.label':'Official Resources (Admissions Scores PDF / Interview Arrangement, for reference)',
      'pdf.official.check':'Official site',
      'cal.title':'JUPAS Important Dates','cal.hint':'Source: official JUPAS subscribed calendar (2026–2027 application cycle).','cal.subscribe':'Add to Calendar','cal.download':'Download .ics','cal.updated':'Updated: {d}','cal.empty':'No events.','cal.allday':'All day','cal.today':'Today','cal.soon':'Within 7 days','cal.daysleft':'{n} days left','cal.ignore':'Ignore this event','cal.unignore':'Restore','cal.ignored':'Ignored events','cal.past':'Past events','cal.jumptocalc':'View calculation',
      'input.title':'Enter your HKDSE results',
      'mode.grade':'Grade','mode.score':'Score',
      'mode.hint.grade':'Grade mode: select 5** / 5* / 5 / 4 directly; scored by each university conversion table.',
      'mode.hint.only':'Select 5** / 5* / 5 / 4 directly; scored by each university conversion table.',
      'mode.hint.score':'Score mode: enter converted scores (e.g. 8.5, 7, 5.5); CSD is not counted.',
      'core.title':'Core Subjects (4)','elective.title':'Elective Subjects (up to 3)',
      'subject.chi':'Chinese Language','subject.eng':'English Language','subject.math':'Mathematics','subject.csd':'Citizenship and Social Development',
      'subject.attained':'Attained','subject.unattained':'Unattained',
      'elective.placeholder':'Select subject (optional)','grade.placeholder':'—',
      'btn.clear':'Clear','btn.save':'Save Grades','saved':'✓ Saved','cleared':'Cleared',
      'usage.title':'How to use',
      'usage.1':'Enter your results in My Grades; switch between grade and score mode.',
      'usage.2':'Go to HKU / CUHK / HKUST / PolyU / CityU tabs to see weighted scores by each official formula.',
      'usage.3':'Your score is compared with the 2026 median: {up} {down} {equal} (colours customisable).',
      'usage.3a':'Your score is compared with the 2026 median:','usage.3b':'(colours customisable).',
      'usage.4':'Tap any programme for its introduction, subject weighting, entry requirements and interview.',
      'chip.up':'Above','chip.down':'Below','chip.equal':'Equal',
      'choices.title':'My Confirmed Programme Choices',
      'choices.hint':'As in the real JUPAS form: Priority 1–20, Band A(1–3) / B(4–6) / C(7–10) / D(11–15) / E(16–20) in distinct colours. Reorder or remove as needed.',
      'btn.addChoice':'+ Add from programme',
      'th.pri':'#','th.inst':'Inst.','th.code':'Code','th.fund':'Fund.','th.title':'Programme','th.ops':'Actions',
      'choices.empty':'No choices yet. Use "Add from programme" or tap "+" on a programme card.',
      'ops.up':'Move up','ops.down':'Move down','ops.del':'Remove',
      'add.title':'Add programme to choices','add.search':'Search code or name…','add.done':'Done',
      'add.added':'Added','add.add':'+ Add',
      'detail.title':'Programme Details',
      'detail.intro':'Introduction','detail.formula':'Scoring Method','detail.weight':'Subject Weighting',
      'detail.req':'Entry Requirements','detail.interview':'Interview','detail.source':'Source',
      'detail.source.txt':'{s} official 2026 JUPAS admission scores; scoring follows the official website, for reference only.',
      'detail.year':'2026 Admission Percentiles','detail.calc':'Calculation','detail.yourscore':'Your score','detail.uq':'Upper Quartile UQ','detail.avg':'Average Avg','detail.median':'Median M','detail.lq':'Lower Quartile LQ',
      'detail.noweight':'No special weighting',
      'detail.admission':'Admission Data','detail.admission.src':'Source: JUPAS official programme page (2026/27)',
      'detail.quota':'Intake Quota','detail.admitted':'Admitted','detail.applications':'Applications','detail.tuition':'Tuition Fee',
      'detail.combined':'Combined intake with other programmes','detail.combined.note':'Combined quota & per-programme places',
      'detail.peryear':'2026 intake','detail.nodata':'Not provided by JUPAS',
      'cmp.null':'Not entered','cmp.over':'Above median','cmp.below':'Below median','cmp.overavg':'Above average','cmp.belowavg':'Below average','cmp.equal':'Equal',
      'school.legend':'CE 2026 quartiles: UQ Upper · M Median · LQ Lower',
      'school.search':'Search code or name…','school.nohits':'No matching programme.',
      'school.summary.input':'{n} subjects entered · {m} programmes','school.summary.none':'No results entered · {m} programmes',
      'school.website':'Official Website','school.programcount':'programmes',
      'school.intro.hku':'Founded in 1911, The University of Hong Kong is the oldest research university in Hong Kong.','school.intro.cuhk':'Founded in 1963, CUHK is a comprehensive research university with a bilingual tradition.','school.intro.hkust':'Founded in 1991, HKUST specialises in science, engineering and business education.','school.intro.polyu':'Founded in 1937, PolyU focuses on applied science and professional education.','school.intro.cityu':'Founded in 1994, CityU emphasises innovation and interdisciplinary education.',
      'school.sort.label':'Sort','school.sort.default':'Default','school.sort.code':'By programme code','school.sort.score':'By score (vs median diff)',
      'tag.interview':'Interview','tag.nointerview':'No interview','tag.score':'Scoring',
      'iv.compulsory':'Interview compulsory','iv.before':'Before release','iv.after':'After release','iv.both':'Before & After release','iv.none':'No interview','iv.a.after':'Also after release','iv.tentative':'Interview date to be announced','iv.expired':'(This date is the official 2026 arrangement, now expired and for reference only; please check the official site for the latest 2027 interview dates)',
      'tag.uq':'UQ','tag.avg':'Avg','tag.median':'Median','tag.lq':'LQ',
      'tag.uqfull':'Upper Quartile','tag.avgfull':'Average','tag.medfull':'Median','tag.lqfull':'Lower Quartile',
      'set.title':'Settings','set.compare':'Comparison Colours','set.compare.hint':'Customise background and text colours for score comparison.',
      'set.up':'Above median','set.down':'Below median','set.equal':'Equal to median',
      'set.band':'Choice Band Colours','set.band.hint':'Customise colours for each Band in My Choices.',
      'band.A':'Band A (1–3)','band.B':'Band B (4–6)','band.C':'Band C (7–10)','band.D':'Band D (11–15)','band.E':'Band E (16–20)',
      'set.arrows':'Arrows','set.arrows.label':'Show comparison arrows (↑ ↓ =)',
      'set.lang':'Language / 語言','set.lang.hant':'繁體中文','set.lang.en':'English','set.lang.hans':'简体中文',
      'set.theme':'Appearance / 外觀','set.theme.auto':'Follow system','set.theme.light':'Light','set.theme.dark':'Dark',
      'set.data':'Data','set.io':'Backup / Transfer','set.io.hint':'Export a JSON file containing colours, grades, choices, favourites/ignored programmes and events, language and appearance. Import on another device to restore.','set.io.export':'⬇ Export JSON','set.io.import':'⬆ Import JSON','set.io.ok':'Done, applied.','set.io.fail':'Import failed. Please check the file format.','set.data.hint':'261 JUPAS programmes across 5 universities; scoring and weights follow each official calculator, quartiles from official site with PDF supplement.',
      'btn.reset':'Reset','btn.saveSettings':'Save Settings',
      'set.refresh':'Refresh App','set.refresh.hint':'Clear offline cache to update to the latest version, or restore initial settings (clears grades, choices, favourites and colours).','set.refresh.btn':'⟳ Refresh / Update App','set.refresh.desc':'Choose the actions to run. The app will reload automatically when done.','set.refresh.cache':'Update to latest version','set.refresh.cache.hint':'Clear offline cache and re-register to load the latest code.','set.refresh.reset':'Restore initial settings','set.refresh.reset.hint':'Clear grades, choices, favourites, ignored items and colours, back to defaults. This cannot be undone.','set.refresh.cancel':'Cancel','set.refresh.go':'Start refresh','set.refresh.doing':'Refreshing…','set.refresh.none':'Please select at least one action.','set.refresh.done':'Done, reloading…',
      'added.title':'Added to choices','notadded.title':'Add to choices',
      'footer':'© 2026 RTKG · MyJupasCalc v{v}'
    },
    'zh-Hans':{
      'app.title':'MyJupasCalc','app.subtitle':'五校 2026 收生分位比较 · v{v}',
      'tab.me':'成绩','tab.choices':'志愿',
      'tab.favorites':'收藏',
      'fav.title':'我的收藏','fav.hint':'按课程编号排序。加入志愿的会自动收藏；点击可查看详情或直接加入志愿。','fav.empty':'暂无收藏。到各校页签点击 ☆ 收藏专业。',
      'fav.add':'加入收藏','fav.remove':'取消收藏','ign.add':'忽略此专业','ign.undo':'撤回忽略',
      'prog.official':'官网','calc.clickhint':'点击查看计算过程','calc.title':'计算过程','calc.noinput':'请先在「我的成绩」输入成绩。',
      'calc.formula':'计分公式','calc.breakdown':'科目计分明细','calc.subject':'科目','calc.point':'点数','calc.weight':'权重','calc.weighted':'加权分','calc.included':'计入','calc.expression':'计算式',
      'pdf.label':'官方资料（收生分数 PDF／面试安排，供下载核对）',
      'pdf.official.check':'官网核对',
      'cal.title':'JUPAS 重要日程','cal.hint':'来源：JUPAS 官方订阅日历（涵盖 2026–2027 年度申请周期）。','cal.subscribe':'加入系统日历','cal.download':'下载 .ics','cal.updated':'更新：{d}','cal.empty':'暂无日程。','cal.allday':'全天','cal.today':'今天','cal.soon':'7日內','cal.daysleft':'還有{n}天','cal.ignore':'忽略此日程','cal.unignore':'恢復','cal.ignored':'已忽略日程','cal.past':'已過期日程','cal.jumptocalc':'查看計算過程',
      'input.title':'输入你的 HKDSE 成绩',
      'mode.grade':'等级制','mode.score':'分数制',
      'mode.hint.grade':'等级制：直接选择 5** / 5* / 5 / 4 等；系统按各校换算表计分。',
      'mode.hint.only':'直接选择 5** / 5* / 5 / 4 等；系统按各校换算表计分。',
      'mode.hint.score':'分数制：直接输入换算后的分数（如 8.5、7、5.5）；公民科不计分。',
      'core.title':'核心科目（4 科）','elective.title':'选修科目（最多 3 科）',
      'subject.chi':'中国语文','subject.eng':'英国语文','subject.math':'数学','subject.csd':'公民与社会发展',
      'subject.attained':'达标 Attained','subject.unattained':'未达标',
      'elective.placeholder':'选择科目（可留空）','grade.placeholder':'—',
      'btn.clear':'清除','btn.save':'保存成绩','saved':'✓ 已保存','cleared':'已清除',
      'usage.title':'使用说明',
      'usage.1':'在「我的成绩」输入各科成绩，可切换等级制或分数制。',
      'usage.2':'切换至 HKU / CUHK / HKUST / PolyU / CityU 页签，查看各专业按官网公式计算的加权分。',
      'usage.3':'你的分数会与该专业 2026 中位数比较：{up} {down} {equal}（底色可自定义）。',
      'usage.3a':'你的分数会与该专业 2026 中位数比较：','usage.3b':'（底色可自定义）。',
      'usage.4':'点选任一专业可查看简介、科目权重、入学要求及面试安排。',
      'chip.up':'超过','chip.down':'低于','chip.equal':'相等',
      'choices.title':'My Confirmed Programme Choices',
      'choices.hint':'按 JUPAS 真实填报页面排列：Priority 1–20，Band A(1–3) / B(4–6) / C(7–10) / D(11–15) / E(16–20) 以底色区分。可上移／下移调整顺序或移除。',
      'btn.addChoice':'+ 从专业加入',
      'th.pri':'#','th.inst':'Inst.','th.code':'Code','th.fund':'Fund.','th.title':'Programme','th.ops':'操作',
      'choices.empty':'尚未加入志愿。按「从专业加入」或到各校页签点击「加入志愿」。',
      'ops.up':'上移','ops.down':'下移','ops.del':'移除',
      'add.title':'从专业加入志愿','add.search':'搜索专业代码或名称…','add.done':'完成',
      'add.added':'已加入','add.add':'+ 加入',
      'detail.title':'专业详情',
      'detail.intro':'专业简介','detail.formula':'计分方法','detail.weight':'科目权重',
      'detail.req':'入学要求','detail.interview':'面试安排','detail.source':'资料来源',
      'detail.source.txt':'{s} 官方 2026 JUPAS 收生分数文件；计分公式依官网，仅供参考。',
      'detail.year':'2026 收生分位','detail.calc':'计算过程','detail.yourscore':'你的分数','detail.uq':'上四分位 UQ','detail.avg':'平均分 Avg','detail.median':'中位数 M','detail.lq':'下四分位 LQ',
      'detail.noweight':'无特别权重',
      'detail.admission':'招生资料','detail.admission.src':'来源：JUPAS 官方课程页（2026/27 学年）',
      'detail.quota':'学额','detail.admitted':'实际录取','detail.applications':'报名人数','detail.tuition':'学费',
      'detail.combined':'与其他专业合并招生','detail.combined.note':'合并学额及各专业配额',
      'detail.peryear':'2026 年度','detail.nodata':'官方未提供',
      'cmp.null':'未输入','cmp.over':'超过中位数','cmp.below':'低于中位数','cmp.overavg':'超过平均分','cmp.belowavg':'低于平均分','cmp.equal':'相等',
      'school.legend':'CE 2026 分位：UQ 上四分位 · M 中位数 · LQ 下四分位',
      'school.search':'搜索专业代码或名称…','school.nohits':'没有符合的专业。',
      'school.summary.input':'已输入 {n} 科 · 共 {m} 个专业','school.summary.none':'尚未输入成绩 · {m} 个专业',
      'school.website':'学校官网','school.programcount':'个专业',
      'school.intro.hku':'香港大学创立于1911年，是香港历史最悠久的研究型大学。','school.intro.cuhk':'香港中文大学创立于1963年，是双语教学的综合研究型大学。','school.intro.hkust':'香港科技大学创立于1991年，以科技、工程及商管教育见长。','school.intro.polyu':'香港理工大学创立于1937年，专注应用科技与专业教育。','school.intro.cityu':'香港城市大学创立于1994年，注重创新及跨学科教育。',
      'school.sort.label':'排序','school.sort.default':'默认排序','school.sort.code':'按专业序号','school.sort.score':'按成绩（与中位数差值）',
      'tag.interview':'需面试','tag.nointerview':'无面试','tag.score':'计分',
      'iv.compulsory':'必须面试','iv.before':'放榜前','iv.after':'放榜后','iv.both':'放榜前 和 放榜后','iv.none':'无面试','iv.a.after':'放榜后亦有面试','iv.tentative':'面试日期待官网公布','iv.expired':'（此日期为官网 2026 年度安排，已过期，仅供参考；2027 年度面试日期请以官网最新公布为准）',
      'tag.uq':'前四分位','tag.avg':'平均分','tag.median':'中位数','tag.lq':'后四分位',
      'tag.uqfull':'前四分位 (Upper Quartile)','tag.avgfull':'平均分 (Average)','tag.medfull':'中位数 (Median)','tag.lqfull':'后四分位 (Lower Quartile)',
      'set.title':'设置','set.compare':'分数比较底色','set.compare.hint':'自定义你的分数与中位数比较时的底色与文字色。',
      'set.up':'超过中位数','set.down':'低于中位数','set.equal':'等于中位数',
      'set.band':'志愿 Band 底色','set.band.hint':'自定义「我的志愿」各 Band 的底色与文字色。',
      'band.A':'Band A（1–3）','band.B':'Band B（4–6）','band.C':'Band C（7–10）','band.D':'Band D（11–15）','band.E':'Band E（16–20）',
      'set.arrows':'箭头显示','set.arrows.label':'显示比较箭头（↑ ↓ =）',
      'set.lang':'语言 / Language','set.lang.hant':'繁体中文','set.lang.en':'English','set.lang.hans':'简体中文',
      'set.theme':'外观 / Appearance','set.theme.auto':'跟随系统','set.theme.light':'浅色','set.theme.dark':'深色',
      'set.data':'资料','set.io':'备份 / 转移资料','set.io.hint':'导出一个 JSON 文件，包含颜色设置、成绩、志愿、收藏／忽略的专业与日程、语言及外观。可在其他设备导入还原。','set.io.export':'⬇ 导出 JSON','set.io.import':'⬆ 导入 JSON','set.io.ok':'完成，已套用。','set.io.fail':'导入失败，请确认文件格式。','set.data.hint':'已收录五校共 261 个 JUPAS 专业；计分规则与科目权重依各校官方计算器，分位以官网为主、PDF 补足。',
      'btn.reset':'恢复预设','btn.saveSettings':'保存设置',
      'set.refresh':'刷新应用 / Refresh','set.refresh.hint':'清除离线缓存以更新到最新版本，或恢复初始设置（清除成绩、志愿、收藏与配色）。','set.refresh.btn':'⟳ 刷新 / 更新应用','set.refresh.desc':'选择要执行的操作，完成后应用会自动重新载入。','set.refresh.cache':'更新到最新版本','set.refresh.cache.hint':'清除离线缓存并重新注册，加载最新代码。','set.refresh.reset':'恢复初始设置','set.refresh.reset.hint':'清除成绩、志愿、收藏、忽略与配色，回到默认配置。此操作无法撤销。','set.refresh.cancel':'取消','set.refresh.go':'开始刷新','set.refresh.doing':'正在刷新…','set.refresh.none':'请至少选择一项操作。','set.refresh.done':'完成，正在重新载入…',
      'added.title':'已加入志愿','notadded.title':'加入志愿',
      'footer':'© 2026 RTKG · MyJupasCalc v{v}'
    }
  };

  /* 科目名三语（键为用户输入的繁体科目名） */
  var SUBJECTS={
    '中國語文':{'zh-Hant':'中國語文','en':'Chinese Language','zh-Hans':'中国语文'},
    '英國語文':{'zh-Hant':'英國語文','en':'English Language','zh-Hans':'英国语文'},
    '數學':{'zh-Hant':'數學','en':'Mathematics','zh-Hans':'数学'},
    '公民與社會發展':{'zh-Hant':'公民與社會發展','en':'Citizenship and Social Development','zh-Hans':'公民与社会发展'},
    '生物 Biology':{'en':'Biology','zh-Hans':'生物'},'企業會計與財務概論 BAFS':{'en':'Business, Accounting & Financial Studies','zh-Hans':'企业会计与财务概论'},
    '化學 Chemistry':{'en':'Chemistry','zh-Hans':'化学'},'中國歷史 Chinese History':{'en':'Chinese History','zh-Hans':'中国历史'},
    '中國文學 Chinese Literature':{'en':'Chinese Literature','zh-Hans':'中国文学'},'綜合科學 Integrated Science':{'en':'Integrated Science','zh-Hans':'综合科学'},
    '設計與應用科技 DAT':{'en':'Design and Applied Technology','zh-Hans':'设计与应用科技'},'經濟 Economics':{'en':'Economics','zh-Hans':'经济'},
    '倫理與宗教 Ethics & Religious Studies':{'en':'Ethics and Religious Studies','zh-Hans':'伦理与宗教'},'地理 Geography':{'en':'Geography','zh-Hans':'地理'},
    '健康管理與社會關懷 HMSC':{'en':'Health Management and Social Care','zh-Hans':'健康管理与社会关怀'},'歷史 History':{'en':'History','zh-Hans':'历史'},
    '資訊及通訊科技 ICT':{'en':'Information and Communication Technology','zh-Hans':'资讯及通讯科技'},'英語文學 Literature in English':{'en':'Literature in English','zh-Hans':'英语文学'},
    '體育 Physical Education':{'en':'Physical Education','zh-Hans':'体育'},'物理 Physics':{'en':'Physics','zh-Hans':'物理'},
    '科技與生活 STL':{'en':'Technology and Living','zh-Hans':'科技与生活'},'旅遊與款待 THS':{'en':'Tourism and Hospitality Studies','zh-Hans':'旅游与款待'},
    '視覺藝術 Visual Arts':{'en':'Visual Arts','zh-Hans':'视觉艺术'},'數學延伸部分 M1':{'en':'Mathematics Extended Part (Module 1)','zh-Hans':'数学延伸部分 M1'},
    '數學延伸部分 M2':{'en':'Mathematics Extended Part (Module 2)','zh-Hans':'数学延伸部分 M2'}
  };

  var lang='en'; // 首次默认英文；已有偏好保留用户选择
  try{ var saved=localStorage.getItem(LANG_KEY); if(saved&&DICT[saved]) lang=saved; }
  catch(e){}

  function t(key,params){
    var s=(DICT[lang]&&DICT[lang][key])||(DICT['zh-Hant'][key])||key;
    s=s.split('{v}').join(APP_VERSION);
    if(params) Object.keys(params).forEach(function(k){ s=s.split('{'+k+'}').join(params[k]); });
    return s;
  }
  function getLang(){ return lang; }
  function setLang(l){ if(DICT[l]){ lang=l; try{localStorage.setItem(LANG_KEY,l);}catch(e){} applyI18n(); } }
  function subjectName(name){ var m=SUBJECTS[name]; if(!m) return name; return m[lang]||m['zh-Hant']||name; }
  function applyI18n(){
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k=el.getAttribute('data-i18n');
      if(el.hasAttribute('data-i18n-html')){ el.innerHTML=t(k); }
      else el.textContent=t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
      el.placeholder=t(el.getAttribute('data-i18n-placeholder'));
    });
    document.documentElement.lang=(lang==='zh-Hant'?'zh-Hant':lang==='zh-Hans'?'zh-Hans':'en');
    document.dispatchEvent(new CustomEvent('i18nchange',{detail:{lang:lang}}));
  }

  /* 主题：跟随系统 + 手动三选一 */
  function getThemePref(){ try{ return localStorage.getItem(THEME_KEY)||'light'; }catch(e){ return 'light'; } }
  function applyTheme(){
    var pref=getThemePref();
    var root=document.documentElement;
    if(pref==='auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme',pref);
    // 与 index.html 首屏脚本一致：动态更新浏览器顶栏色
    var dark=(pref==='dark')||(pref==='auto'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
    var meta=document.querySelector('meta[name="theme-color"]');
    if(meta) meta.setAttribute('content',dark?'#0d2438':'#1a3a5c');
  }
  function setTheme(p){ if(['auto','light','dark'].indexOf(p)>=0){ try{localStorage.setItem(THEME_KEY,p);}catch(e){} applyTheme(); } }

  window.I18N={APP_VERSION:APP_VERSION,t:t,getLang:getLang,setLang:setLang,applyI18n:applyI18n,subjectName:subjectName,
    getThemePref:getThemePref,applyTheme:applyTheme,setTheme:setTheme,
    LANGS:[{k:'zh-Hant',label:'繁體中文'},{k:'en',label:'English'},{k:'zh-Hans',label:'简体中文'}],
    THEMES:[{k:'auto',label:'set.theme.auto'},{k:'light',label:'set.theme.light'},{k:'dark',label:'set.theme.dark'}]};
})();
