/* JUPAS 官方重要日程 — 解析自官方订阅日历 ICS，供离线展示 */
const CALENDAR_META={
  source:'https://www.jupas.edu.hk/tc/calendar/common/subscribe-JUPAS-Calendar.ics',
  subscribe:'webcal://www.jupas.edu.hk/tc/calendar/common/subscribe-JUPAS-Calendar.ics',
  download:'jupas-calendar.ics',
  updated:'2026-11-21'
};
const CALENDAR_EVENTS=[
 {
  "uid": "6b01c00f64379",
  "date": "2026-04-29",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交證明文件用以核實其他學術成績（語文科目）、音樂考試成績及ACL的最後限期",
  "desc": "遞交證明文件用以核實其他學術成績（語文科目）、音樂考試成績及其他中國語文成績（ACL）的證明文件的最後限期\n\n詳情請瀏覽\n\n其他學術成績（語文科目）：https://www.jupas.edu.hk/tc/application-procedures-information/application-information/other-academic-results-language-subjects\n\n音樂考試成績：https://www.jupas.edu.hk/tc/application-procedures-information/application-information/music-qualifications\n\nACL：https://www.jupas.edu.hk/tc/application-procedures-information/application-information/alternative-qualifications-in-chinese-language-acl"
 },
 {
  "uid": "6b01c00f64399",
  "date": "2026-07-16",
  "time": null,
  "allDay": true,
  "summary": "於個人時段內修改課程選擇",
  "desc": "申請人可於個人時段內透過「大學聯招辦法」帳戶修改其課程選擇\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures-information/selection-amendment-of-programme-choices/modification-of-programme-choices-after-release-of-hkdse-examination-results"
 },
 {
  "uid": "6b01c00f647d0",
  "date": "2026-10-07",
  "time": null,
  "allDay": true,
  "summary": "遞交2027年度「大學聯招辦法」申請",
  "desc": "本地申請人由即日起可透過「大學聯招辦法」網上申請系統遞交申請\n\n申請截止日期：2026年12月2日（下午5時）\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/application-other-submission-deadline/application-period-and-fee/#app"
 },
 {
  "uid": "6b01c00f647df",
  "date": "2026-12-02",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交「大學聯招辦法」申請的截止日期",
  "desc": "詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures-information/application-procedures/application-period-and-method#app"
 },
 {
  "uid": "6b01c00f647e8",
  "date": "2026-12-02",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交殘疾狀況資料的截止日期",
  "desc": "殘疾申請人透過「大學聯招辦法」帳戶遞交有關資料及上載證明文件的截止日期\n\n詳情請瀏覽\nttps://www.jupas.edu.hk/tc/application-procedures/other-information/applicants-with-disabilities"
 },
 {
  "uid": "6b01c00f64a02",
  "date": "2026-12-04",
  "time": "09:00",
  "allDay": false,
  "summary": "遞交「大學聯招辦法」逾期申請",
  "desc": "本地申請人由即日起可透過「大學聯招辦法」網上申請系統遞交逾期申請\n\n逾期申請截止日期：2027年1月13日（下午5時）\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/application-other-submission-deadline/application-period-and-fee#late"
 },
 {
  "uid": "6b01c00f64bc1",
  "date": "2026-12-04",
  "time": "09:00",
  "allDay": false,
  "summary": "更新課程選擇",
  "desc": "申請人由即日起可繳交改選費以透過「大學聯招辦法」帳戶更新其課程選擇\n\n更新課程選擇的截止日期：2027年5月26日（下午5時）\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/application-other-submission-deadline/selection-updating-and-modification-of-programme-choices/#updating"
 },
 {
  "uid": "6b01c00f64bcd",
  "date": "2027-01-13",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交逾期申請的截止日期",
  "desc": "詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/application-other-submission-deadline/application-period-and-fee#late"
 },
 {
  "uid": "6b01c00f64bd5",
  "date": "2027-01-20",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交OEA的截止日期",
  "desc": "透過「大學聯招辦法」帳戶遞交比賽／活動的經驗及成就（OEA）資料及上載所需證明文件的截止日期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/supporting-documents-submission/other-experiences-and-achievements-in-competitions-activities-oea"
 },
 {
  "uid": "6b01c00f64bdd",
  "date": "2027-03-17",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交評核報告的截止日期",
  "desc": "評核者為非在校申請人遞交評核報告的截止日期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/supporting-documents-submission/school-reference-report-reference-report"
 },
 {
  "uid": "6b01c00f64be8",
  "date": "2027-03-17",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交學校評核報告的截止日期",
  "desc": "學校為在校申請人遞交學校評核報告的最後限期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/supporting-documents-submission/school-reference-report-reference-report"
 },
 {
  "uid": "6b01c00f64bf4",
  "date": "2027-04-21",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交其他學術成績（語文科目）、音樂考試成績、ACL及前教育資料的最後限期",
  "desc": "透過「大學聯招辦法」帳戶遞交其他學術成績（語文科目）、音樂考試成績、其他中國語文成績（ACL）及前教育資料的最後限期\n\n詳情請瀏覽\n\n其他學術成績（語文科目）：https://www.jupas.edu.hk/tc/application-procedures/supporting-documents-submission/other-academic-results-language-subjects\n\n音樂考試成績：https://www.jupas.edu.hk/tc/application-procedures/supporting-documents-submission/music-qualifications\n\nACL：https://www.jupas.edu.hk/tc/application-procedures/supporting-documents-submission/alternative-qualifications-in-chinese-language-acl\n\n前教育資料： https://www.jupas.edu.hk/tc/application-procedures/supporting-documents-submission/prior-education"
 },
 {
  "uid": "6b01c00f64bfd",
  "date": "2027-05-10",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交SPN的截止日期",
  "desc": "學校校長遞交校長推薦計劃（SPN）的截止日期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/before-hkdse-results-announcement/school-principal-s-nominations-spn"
 },
 {
  "uid": "6b01c00f64c06",
  "date": "2027-05-26",
  "time": "17:00",
  "allDay": false,
  "summary": "更新課程選擇的截止日期",
  "desc": "繳交改選費及透過「大學聯招辦法」帳戶更新課程選擇的截止日期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/application-other-submission-deadline/selection-updating-and-modification-of-programme-choices/#updating"
 },
 {
  "uid": "6b01c00f64c0e",
  "date": "2027-05-26",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交SLP的截止日期",
  "desc": "透過「大學聯招辦法」帳戶遞交學生學習概覽（SLP）的截止日期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/before-hkdse-results-announcement/student-learning-profile-slp"
 },
 {
  "uid": "6b01c00f64c19",
  "date": "2027-06-16",
  "time": "17:00",
  "allDay": false,
  "summary": "確認香港中學文憑考試年份的截止日期",
  "desc": "透過「大學聯招辦法」帳戶確認香港中學文憑考試年份的截止日期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/eligibility/hkdse-examination-results/#confirm"
 },
 {
  "uid": "6b01c00f64c22",
  "date": "2027-07-02",
  "time": null,
  "allDay": true,
  "summary": "屬CATI-5類別的申請人遞交出入境紀錄證明的截止日期",
  "desc": "屬CATI-5類別而符合居港規定（b）項的申請人遞交出入境紀錄證明的最後限期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/eligibility/eligibility-requirements/#category"
 },
 {
  "uid": "6b01c00f64c2a",
  "date": "2027-07-09",
  "time": "09:00",
  "allDay": false,
  "summary": "公布OEA及SPN特別考慮的結果",
  "desc": "透過「大學聯招辦法」帳戶公佈比賽／活動的經驗及成就（OEA）及校長推薦計劃（SPN）特別考慮的結果\n\n詳情請瀏覽\n\nOEA：https://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/feedback-on-special-consideration/#OEA\n\nSPN：https://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/feedback-on-special-consideration/#SPN"
 },
 {
  "uid": "6b01c00f64c31",
  "date": "2027-07-14",
  "time": null,
  "allDay": true,
  "summary": "香港考評局公布2027年度香港中學文憑考試成績",
  "desc": "香港考評局公布2027年度香港中學文憑考試成績"
 },
 {
  "uid": "6b01c00f64c42",
  "date": "2027-07-14",
  "time": null,
  "allDay": true,
  "summary": "院校暫停提供課程選擇建議或輔導之協議",
  "desc": "就修改課程選擇的協議：9所「大學聯招辦法」參與院校及SSSDP「資助計劃」院校暫停與申請人任何通訊\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/application-other-submission-deadline/selection-updating-and-modification-of-programme-choices/#agreement"
 },
 {
  "uid": "6b01c00f64c4a",
  "date": "2027-07-14",
  "time": "15:00",
  "allDay": false,
  "summary": "修改課程選擇期間",
  "desc": "申請人可於此期間修改課程選擇\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/application-other-submission-deadline/selection-updating-and-modification-of-programme-choices/#modification"
 },
 {
  "uid": "6b01c00f64c39",
  "date": "2027-07-14",
  "time": "17:00",
  "allDay": false,
  "summary": "遞交要求取消「大學聯招辦法」申請的截止日期",
  "desc": "詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/other-information/cancellation-of-jupas-application"
 },
 {
  "uid": "6b01c00f64c51",
  "date": "2027-07-16",
  "time": "17:00",
  "allDay": false,
  "summary": "屬CATI-5類別的申請人遞交有效證件的截止日期",
  "desc": "屬CATI-5類別的申請人遞交有效證件的截止日期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/eligibility/eligibility-requirements/#category"
 },
 {
  "uid": "6b01c00f64c58",
  "date": "2027-07-28",
  "time": "09:00",
  "allDay": false,
  "summary": "公布殘疾申請人特別考慮的結果",
  "desc": "透過「大學聯招辦法」帳戶公布殘疾申請人特別考慮的結果\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/feedback-on-special-consideration/#disabilities"
 },
 {
  "uid": "6b01c00f64c62",
  "date": "2027-08-04",
  "time": "09:00",
  "allDay": false,
  "summary": "公布正式遴選結果",
  "desc": "詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/main-round-offer"
 },
 {
  "uid": "6b01c00f64c6b",
  "date": "2027-08-05",
  "time": "17:00",
  "allDay": false,
  "summary": "繳交正式遴選取錄資格留位費的最後限期",
  "desc": "申請人繳交留位費以接納正式遴選取錄資格的最後限期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/main-round-offer/#accept_mr"
 },
 {
  "uid": "6b01c00f64c71",
  "date": "2027-08-11",
  "time": null,
  "allDay": true,
  "summary": "香港考評局公布香港中學文憑考試成績覆核的結果",
  "desc": "香港考評局公布香港中學文憑考試成績覆核的結果"
 },
 {
  "uid": "6b01c00f64c78",
  "date": "2027-08-12",
  "time": "09:00",
  "allDay": false,
  "summary": "遞交重新審核申請要求",
  "desc": "取得覆核成績的申請人可透過「大學聯招辦法」帳戶遞交重新審核申請要求\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/main-round-offer/request-for-reconsideration-of-application"
 },
 {
  "uid": "6b01c00f64c7e",
  "date": "2027-08-19",
  "time": "09:00",
  "allDay": false,
  "summary": "公布重新審核後遴選結果",
  "desc": "詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/main-round-offer/#offerafterrecon"
 },
 {
  "uid": "6b01c00f64c87",
  "date": "2027-08-19",
  "time": "17:00",
  "allDay": false,
  "summary": "表示接納重新審核後取錄資格／繳交留位費的最後限期",
  "desc": "申請人表示接納重新審核後取錄資格／繳交留位費的最後限期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/main-round-offer/#accept_recon"
 },
 {
  "uid": "6b01c00f64c8e",
  "date": "2027-08-24",
  "time": "09:00",
  "allDay": false,
  "summary": "公布補選結果（如適用）",
  "desc": "詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/clearing-round-offer"
 },
 {
  "uid": "6b01c00f64c95",
  "date": "2027-08-24",
  "time": "17:00",
  "allDay": false,
  "summary": "繳交補選取錄資格留位費的最後限期（如適用）",
  "desc": "獲得補選（如適用）取錄資格的申請人繳交留位費的最後限期\n\n詳情請瀏覽\nhttps://www.jupas.edu.hk/tc/application-procedures/post-hkdse-exam-results-announcement/clearing-round-offer/#accept_cr"
 },
 {
  "uid": "6b01c00f64c9b",
  "date": "2027-08-26",
  "time": "14:00",
  "allDay": false,
  "summary": "於「大學聯招辦法」帳戶內保留「Offer Results and Feedback」頁面作紀錄用的最後限期",
  "desc": "於「大學聯招辦法」帳戶內保留「Offer Results and Feedback」頁面作紀錄用的最後限期"
 },
 {
  "uid": "6b01c00f64ca2",
  "date": "2027-08-26",
  "time": "14:00",
  "allDay": false,
  "summary": "表示不允許就讀學校存取申請結果的最後限期",
  "desc": "在校申請人於「大學聯招辦法」帳戶內表示不允許其就讀學校存取其申請結果的最後限期\n\n詳情請瀏覽https://www.jupas.edu.hk/tc/about-jupas/personal-data-personal-information-protection"
 },
 {"uid": "hkdse-2027-reg", "date": "2026-09-11", "time": null, "allDay": true, "summary": "【DSE 2027】報名開始（至10月7日）", "desc": "2027年香港中學文憑考試報名：2026年9月11日至10月7日。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-fee", "date": "2026-10-14", "time": null, "allDay": true, "summary": "【DSE 2027】繳付考試費截止（11:59pm）", "desc": "2026年10月14日下午11時59分或之前。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-late", "date": "2026-11-16", "time": null, "allDay": true, "summary": "【DSE 2027】申請逾期報名／更改報考科目（暫定，至12月4日）", "desc": "2026年11月16日至12月4日（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-withdraw", "date": "2026-11-30", "time": null, "allDay": true, "summary": "【DSE 2027】申請退出考試截止", "desc": "2026年11月30日。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-surcharge", "date": "2026-12-08", "time": null, "allDay": true, "summary": "【DSE 2027】繳付附加費及考試費截止（暫定）", "desc": "2026年12月8日下午11時59分或之前。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-handbook", "date": "2026-12-15", "time": null, "allDay": true, "summary": "【DSE 2027】上載「考生手冊」於考評局網頁（12月中旬）", "desc": "2026年12月中旬。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-admit-practical", "date": "2027-01-25", "time": null, "allDay": true, "summary": "【DSE 2027】派發准考證：實習考試（1月下旬，暫定）", "desc": "2027年1月下旬（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-admit-written", "date": "2027-02-15", "time": null, "allDay": true, "summary": "【DSE 2027】派發准考證：甲類科目（2月中旬，暫定）", "desc": "2027年2月中旬（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-practical", "date": "2027-02-15", "time": null, "allDay": true, "summary": "【DSE 2027】實習考試：體育科及音樂科（2月中旬至3月下旬，暫定）", "desc": "2027年2月中旬至3月下旬（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-oral", "date": "2027-03-09", "time": null, "allDay": true, "summary": "【DSE 2027】口試：英國語文科（3月9日至18日，暫定）", "desc": "2027年3月9日至3月18日（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-oral-sne", "date": "2027-03-20", "time": null, "allDay": true, "summary": "【DSE 2027】口試：英國語文科（特殊需要考生，暫定）", "desc": "2027年3月20日（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-written", "date": "2027-04-06", "time": null, "allDay": true, "summary": "【DSE 2027】筆試：甲類科目（4月6日至5月3日，暫定）", "desc": "2027年4月6日至5月3日（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"},
 {"uid": "hkdse-2027-result", "date": "2027-07-14", "time": null, "allDay": true, "summary": "【DSE 2027】發放成績：甲、乙、丙類科目（暫定）", "desc": "2027年7月14日（暫定）。\n來源：香港考試及評核局 https://hkeaa.edu.hk/tc/hkdse/event_timetable/", "source": "dse"}
];
