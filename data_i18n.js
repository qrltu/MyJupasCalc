/* ============================================================
 * data_i18n.js — 20 个重点专业的三语名称与官网简介
 * 键为 JUPAS 代码（标准化为 JS 前缀）；翻译与简介以各大学官网为准
 * 覆盖 data.js 中对应专业的 nameZh / nameEn / intro
 * ============================================================ */
(function(){
  'use strict';

  // [繁中名称, 英文名称, 简体名称, 繁中简介, 英文简介, 简体简介]
  var P={
    'JS6200':[
      '計算與數據科學（港滬科技菁英）','Computing and Data Science (Delta+)','计算与数据科学（港沪科技精英）',
      '計算機科學及人工智能與數據科學兩個工學士課程共用同一聯招編號（港滬科技菁英Delta+），學生前兩年半在港大校園學習，最後一年半在港大位於上海張江的教學科研基地學習，包括六個月合作實習，親身體驗上海的人工智能生態圈；獲Delta+獎學金資助最高達35萬港元，裝備學生在計算、人工智能及數據科學等快速發展的領域中脫穎而出。',
      'The BEng in Computing and Data Science (Delta+) at HKU is the One School, Two Cities programme: students spend the first 2.5 years on the HKU campus and the final 1.5 years at HKU\'s teaching and research site in Zhangjiang Science City, Shanghai, including a six-month co-operative placement in Shanghai\'s AI ecosystem; Delta+ scholarships of up to HK$350,000 are available.',
      '香港大学计算与数据科学学士（Delta+，港沪科技精英）课程，学生前两年半在港大校园学习，最后一年半在港大位于上海张江的教学科研基地学习，包括六个月合作实习，亲身体验上海的人工智能生态圈；获Delta+奖学金资助最高达35万港元。'
    ],
    'JS6004':[
      '建築學','Bachelor of Arts in Architectural Studies','建筑学',
      '香港大學建築學文學士課程為四年制建築學教育的第一階段，涵蓋建築設計、建築歷史與理論、城市設計及可持續發展，銜接建築學碩士專業資格。',
      'HKU\'s BA in Architectural Studies is the first stage of a four-year architectural education, covering design, history and theory, urban design and sustainability, leading to the professional Master of Architecture.',
      '香港大学建筑学文学士课程为四年制建筑学教育的第一阶段，涵盖建筑设计、建筑历史与理论、城市设计及可持续发展，衔接建筑学硕士专业资格。'
    ],
    'JS6717':[
      '社會科學','Bachelor of Social Sciences','社会科学',
      '香港大學社會科學學士課程提供經濟學、心理學、社會學、政治學及地理等主修選擇，培育學生掌握社會科學的分析和研究方法。',
      'HKU\'s Bachelor of Social Sciences offers majors in Economics, Psychology, Sociology, Politics and Geography, training students in social science analysis and research methods.',
      '香港大学社会科学学士课程提供经济学、心理学、社会学、政治学及地理等主修选择，培养学生掌握社会科学的分析及研究方法。'
    ],
    'JS4446':[
      '信息工程學','Information Engineering','信息工程学',
      '香港中文大學訊息工程學士課程涵蓋資訊科技、通訊網絡、人工智能與數據工程，培養學生在資訊及通訊科技領域的專業能力。',
      'CUHK\'s BEng in Information Engineering covers information technology, communication networks, artificial intelligence and data engineering, developing students\' professional capabilities in ICT.',
      '香港中文大学信息工程学士课程涵盖资讯科技、通讯网络、人工智能与数据工程，培养学生在资讯及通讯科技领域的专业能力。'
    ],
    'JS4434':[
      '電子工程學','Electronic Engineering','电子工程学',
      '香港中文大學電子工程學士課程涵蓋電子電路、通訊、集成電路與光電技術，為學生在電子工程及相關科技的行業發展奠定基礎。',
      'CUHK\'s BEng in Electronic Engineering covers electronic circuits, communications, integrated circuits and optoelectronics, laying a foundation for careers in electronic engineering and related technologies.',
      '香港中文大学电子工程学士课程涵盖电子电路、通讯、集成电路与光电技术，为学生 在电子工程及相关科技行业发展奠定基础。'
    ],
    'JS4408':[
      '機械與自動化工程學','Mechanical and Automation Engineering','机械与自动化工程学',
      '香港中文大學機械與自動化工程學士課程涵蓋機械設計、製造、自動化與機器人技術，培育學生在工程設計與智能製造的能力。',
      'CUHK\'s BEng in Mechanical and Automation Engineering covers mechanical design, manufacturing, automation and robotics, developing students\' capabilities in engineering design and smart manufacturing.',
      '香港中文大学机械与自动化工程学士课程涵盖机械设计、制造、自动化与机器人技术，培养学生在工程设计与智能制造方面的能力。'
    ],
    'JS4462':[
      '能源與環境工程學','Energy and Environmental Engineering','能源与环境工程学',
      '香港中文大學能源與環境工程學士課程涵蓋能源系統、環境保護、可持續發展與綠色科技，回應全球能源及環境挑戰。',
      'CUHK\'s BEng in Energy and Environmental Engineering covers energy systems, environmental protection, sustainability and green technology, addressing global energy and environmental challenges.',
      '香港中文大学能源与环境工程学士课程涵盖能源系统、环境保护、可持续发展与绿色科技，回应全球能源及环境挑战。'
    ],
    'JS4470':[
      '材料科學與工程學','Materials Science and Engineering','材料科学与工程学',
      '香港中文大學材料科學與工程學士課程涵蓋材料結構與性質、納米技術及先進材料，培訓學生在材料研發與工業應用的專業知識。',
      'CUHK\'s BEng in Materials Science and Engineering covers material structure and properties, nanotechnology and advanced materials, training students in materials R&D and industrial applications.',
      '香港中文大学材料科学与工程学士课程涵盖材料结构与性质、纳米技术及先进材料，培训学生在材料研发与工业应用的专业知识。'
    ],
    'JS4801':[
      '社會科學','Social Science','社会科学',
      '香港中文大學社會科學學士（基礎）課程讓學生修讀社會科學不同領域，建立跨學科視野，再選定主修方向。',
      'CUHK\'s broad-based Bachelor of Social Science programme allows students to explore different social science fields before choosing a major, building an interdisciplinary perspective.',
      '香港中文大学社会科学学士（基础）课程让学生修读社会科学不同领域，建立跨学科视野，再选定主修方向。'
    ],
    'JS4848':[
      '政治與行政學','Government and Public Administration','政治与行政学',
      '香港中文大學政府與公共行政學士課程涵蓋政治學、公共政策與行政理論，培育學生在公共事務及管治領域的專業素養。',
      'CUHK\'s BSc in Government and Public Administration covers political science, public policy and administrative theory, developing students\' professionalism in public affairs and governance.',
      '香港中文大学政府与公共行政学士课程涵盖政治学、公共政策与行政理论，培养学生在公共事务及管治领域的专业素养。'
    ],
    'JS5102':[
      '理學Ａ組','Science (Group A)','理学Ａ组',
      '香港科技大學理學士（A組）課程讓學生在生物、化學、物理、數學及環境科學等基礎科學領域探索，再選定主修。',
      'HKUST\'s BSc Science (Group A) programme lets students explore foundational sciences including biology, chemistry, physics, mathematics and environmental science before declaring a major.',
      '香港科技大学理学士（A组）课程让学生在生物、化学、物理、数学及环境科学等基础科学领域探索，再选定主修。'
    ],
    'JS3180':[
      '資訊及人工智能工程學','BEng (Hons)/BSc (Hons) Scheme in Information and Artificial Intelligence Engineering (Internet-of-Things / Artificial Intelligence / Information Security)','资讯及人工智能工程学',
      '香港理工大學資訊及人工智能工程課程涵蓋物聯網、人工智能與信息安全，培訓學生在智能系統與數據工程的專業能力。',
      'PolyU\'s Information and Artificial Intelligence Engineering scheme covers IoT, artificial intelligence and information security, training students in smart systems and data engineering.',
      '香港理工大学信息及人工智能工程课程涵盖物联网、人工智能与信息安全，培训学生在智能系统与数据工程方面的专业能力。'
    ],
    'JS3140':[
      '航空工程學','BEng (Hons) Scheme in Aviation Engineering (Aeronautical Engineering / Air Transport Engineering)','航空工程学',
      '香港理工大學航空工程課程涵蓋飛行器設計、航空運輸工程與飛行系統，為學生在航空業的發展奠定專業基礎。',
      'PolyU\'s Aviation Engineering scheme covers aircraft design, air transport engineering and flight systems, laying a professional foundation for careers in the aviation industry.',
      '香港理工大学航空工程课程涵盖飞行器设计、航空运输工程与飞行系统，为学生在航空业的发展奠定专业基础。'
    ],
    'JS3739':[
      '土木工程學','BEng (Hons) in Civil Engineering','土木工程学',
      '香港理工大學土木工程課程涵蓋結構、岩土、水利與交通工程，培育學生在基礎設施設計與建造的專業能力。',
      'PolyU\'s BEng in Civil Engineering covers structural, geotechnical, hydraulic and transportation engineering, developing students\' capabilities in infrastructure design and construction.',
      '香港理工大学土木工程课程涵盖结构、岩土、水利与交通工程，培养学生在基础设施设计与建造方面的专业能力。'
    ],
    'JS3150':[
      '生物醫學工程','BSc (Hons) in Biomedical Engineering','生物医学工程',
      '香港理工大學生物醫學工程課程結合工程學與生命科學，涵蓋醫療儀器、生物信號處理與醫療科技，培訓學生在醫療工程領域的專業知識。',
      'PolyU\'s BSc in Biomedical Engineering combines engineering with life sciences, covering medical devices, biomedical signal processing and healthcare technology.',
      '香港理工大学生物医学工程课程结合工程学与生命科学，涵盖医疗仪器、生物信号处理与医疗科技，培训学生在医疗工程领域的专业知识。'
    ],
    'JS3170':[
      '電機工程學','BEng (Hons) Scheme in Electrical Engineering (Electrical Engineering / Transportation Systems Engineering)','电机工程学',
      '香港理工大學電氣工程課程涵蓋電力系統、電子工程與運輸系統工程，為學生在能源及電力行業的發展做好準備。',
      'PolyU\'s Electrical Engineering scheme covers power systems, electronic engineering and transportation systems engineering, preparing students for careers in energy and power industries.',
      '香港理工大学电气工程课程涵盖电力系统、电子工程与运输系统工程，为学生在能源及电力行业的发展做好准备。'
    ],
    'JS3741':[
      '機械工程學','BEng (Hons) Scheme in Mechanical Engineering (Intelligent Robotics Engineering / Mechanical Engineering)','机械工程学',
      '香港理工大學機械工程課程涵蓋機械設計、製造、機器人與智能系統，培育學生在先進製造與工程設計的能力。',
      'PolyU\'s Mechanical Engineering scheme covers mechanical design, manufacturing, robotics and intelligent systems, developing students\' capabilities in advanced manufacturing and engineering design.',
      '香港理工大学机械工程课程涵盖机械设计、制造、机器人与智能系统，培养学生在先进制造与工程设计方面的能力。'
    ],
    'JS3211':[
      '建築科學及工程學','BEng (Hons) in Building Sciences and Engineering','建筑科学与工程学',
      '香港理工大學建築科學及工程課程涵蓋建築物理、能源效益、智能建築與建造科技，培訓學生在可持續建築環境的專業能力。',
      'PolyU\'s BEng in Building Sciences and Engineering covers building physics, energy efficiency, smart buildings and construction technology, training students in sustainable built environments.',
      '香港理工大学建筑科学与工程课程涵盖建筑物理、能源效益、智能建筑与建造科技，培训学生在可持续建筑环境的专业能力。'
    ],
    'JS3791':[
      '建築工程及管理學','BSc (Hons) in Building Engineering and Management','建筑工程及管理学',
      '香港理工大學建築工程管理課程涵蓋建築技術、項目管理、工料測量與可持續建造，培育學生在建築行業的管理專業能力。',
      'PolyU\'s BSc in Building Engineering and Management covers building technology, project management, quantity surveying and sustainable construction, developing management expertise in the building industry.',
      '香港理工大学建筑工程管理课程涵盖建筑技术、项目管理、工料测量与可持续建造，培养学生在建筑行业的管理专业能力。'
    ],
    'JS1210':[
      '材料科學及工程','BEng Materials Science and Engineering (Features: HKIE Accredited / Industrial and Research Internships / Overseas Double-degrees / Knowledge Transfer / World-leading Research)','材料科学与工程',
      '香港城市大學材料科學及工程課程獲香港工程師學會認可，涵蓋材料結構、加工與先進材料，並提供工業及研究實習與海外雙學位機會。',
      'CityUHK\'s BEng Materials Science and Engineering is HKIE-accredited, covering material structure, processing and advanced materials, with industrial and research internships and overseas double-degree opportunities.',
      '香港城市大学材料科学与工程课程获香港工程师学会认可，涵盖材料结构、加工与先进材料，并提供工业及研究实习与海外双学位机会。'
    ]
  };

  var CODES={
    //  SJ4446 为官网实际代码；表格中 JS4466 系误写，等同此专业
    'JS4466':'JS4446', 'JS4446':'JS4446',
    'JS3510':'JS3150', 'JS3150':'JS3150'
  };

  function norm(c){ c='JS'+String(c||'').replace(/^JS/,'').toUpperCase(); return CODES[c]||c; }
  function get(code,lang){
    var k=norm(code), row=P[k];
    if(!row) return null;
    if(lang==='en') return {name:row[1],intro:row[4]};
    if(lang==='zh-Hans') return {name:row[2],intro:row[5]};
    return {name:row[0],intro:row[3]};
  }
  function has(code){ return !!P[norm(code)]; }

  window.PROF_I18N={get:get,has:has,norm:norm};
})();
