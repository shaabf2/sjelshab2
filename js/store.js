const defaultData = {
  settings: {
    theme: 'light',
    showAdminCode: true,
    primaryColor: '#1E88E5',
    secondaryColor: '#4CAF50',
    backgroundImage: '',
    dataColor: '#121212',
    iconColor: '#1E88E5',
    bgOpacity: 0.7
  },
  home: {
    title: 'سجل احترافي عصري',
    description: 'سجل ديناميكي برمجي يواكب التقدم التقني',
    region: 'الإدارة العام للتعليم بمنطقة الرياض',
    school: 'الابتدائية الرابعة والستون بعد المائة بالخرج',
    teacher: 'سحاب الفيصل',
    principal: '0504281824',
    vision: 'نشأة تعليمية متميزة ترتكز على مبدأ الإبتكار والإبداع والتميز في كافة أنماط التعليم',
    mission: 'تعليم متميز عالي الجودة بكوادر تعليمية لبناء مواطن معتز بقيمه الوطنية ومنافس عالمياً',
    teacherMessage: 'السلام عليكم ورحمة الله',
    features: [
      { id: 'f1', title: 'سجل احترافي عصري', desc: 'سجل ديناميكي برمجي يواكب التقدم التقني', icon: '<svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10h8m-8 4h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' },
      { id: 'f2', title: 'سهولة ومرونة', desc: 'نظام وطريقة مرنة وسهلة وسريعة', icon: '<svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor"/></svg>' },
      { id: 'f3', title: 'الجاذبية والتناسق', desc: 'سجل متناسق من حيث الألوان والبنية للصفحات', icon: '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/></svg>' }
    ],
    sections: [
      { id: 's1', title: 'غاية التعليم وأهدافه العامة', desc: 'التعرف على الغايات الكبرى', link: 'text-page.html?id=s1', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>' },
      { id: 's2', title: 'ميثاق وأخلاقيات مهنة التعليم', desc: 'القيم والمبادئ المهنية', link: 'text-page.html?id=s2', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>' },
      { id: 's3', title: 'البيانات الشخصية', desc: 'معلومات المعلم الأساسية', link: 'personal-info.html', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
      { id: 's4', title: 'عناصر تقييم الأداء', desc: 'الشواهد والمعايير', link: 'performance-elements.html', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><path d="M10 9l-1 1-2-2"/></svg>' },
      { id: 's5', title: 'تقييم الأداء', desc: 'نتائج التقييم النهائي', link: 'evaluation.html', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>' },
      { id: 's6', title: 'الخاتمة', desc: 'كلمة الختام', link: 'text-page.html?id=s6', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' }
    ]
  },
  textPages: {
    s1: { title: 'غاية التعليم وأهدافه العامة', content: 'التعليم رسالة سامية وحق كفلته الدولة لجميع أفراد المجتمع...' },
    s2: { title: 'ميثاق وأخلاقيات مهنة التعليم', content: 'يتمثل الميثاق في النزاهة والإخلاص والتفاني في أداء المهام...' },
    s6: { title: 'الخاتمة', content: 'في الختام، نسأل الله الإخلاص والقبول والتوفيق في مسيرة التعليم والأداء المهني...' }
  },
  personalInfo: [
    { id: 'p1', label: 'الاسم', value: 'سحاب الفيصل', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
    { id: 'p2', label: 'السجل المدني', value: '0504281823', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' },
    { id: 'p3', label: 'المؤهل التعليمي', value: 'بكالوريوس', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>' },
    { id: 'p4', label: 'الجامعة', value: 'جامعة الإمام محمد بن سعود الإسلامية', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
    { id: 'p5', label: 'عام التخرج', value: '١٤٤٢هـ', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' },
    { id: 'p6', label: 'عام التعيين', value: '١٤٤٣هـ', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' },
    { id: 'p7', label: 'التخصص', value: 'الدراسات الإسلامية', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>' },
    { id: 'p8', label: 'المسمى الوظيفي', value: 'معلم ممارس', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="12" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/></svg>' }
  ],
  performanceElements: [
    {
      id: 'e1', title: 'أداء الواجبات الوظيفية', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
      fields: ['الالتزام بأوقات الدوام', 'تنفيذ المهام الموكلة', 'التقيد بالأنظمة', 'المحافظة على الممتلكات', 'التعاون مع الزملاء', 'المشاركة في الأنشطة']
    },
    { 
      id: 'e2', title: 'التفاعل مع المجتمع المهني', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      fields: ['المشاركة في ورش العمل', 'تبادل الخبرات', 'النمو المعرفي', 'الاستفادة من التغذية الراجعة', 'تقديم مساهمات لتطوير العمل', 'عضوية اللجان'] 
    },
    { 
      id: 'e3', title: 'التفاعل مع أولياء الأمور', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>',
      fields: ['التواصل الفعال والمستمر', 'الرد على الاستفسارات', 'إشراكهم في العملية التعليمية', 'حل المشكلات بودية', 'استخدام القنوات الرسمية', 'تقديم تقارير الأداء'] 
    },
    { 
      id: 'e4', title: 'التنويع في استراتيجيات التدريس', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-7 7c0 2 1.5 3.5 2 5h10c.5-1.5 2-3 2-5a7 7 0 0 0-7-7z"/></svg>',
      fields: ['استخدام التعليم التعاوني', 'تفعيل التعلم الذاتي', 'توظيف العصف الذهني', 'تطبيق حل المشكلات', 'تنفيذ المشروعات', 'مراعاة الفروق الفردية'] 
    },
    { 
      id: 'e5', title: 'تحسين نتائج المتعلمين', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
      fields: ['رفع المستوى التحصيلي', 'متابعة الخطط العلاجية', 'دعم الطلاب الموهوبين', 'تحفيز دافعية التعلم', 'قياس الأثر التعليمي', 'معالجة الفاقد التعليمي'] 
    },
    { 
      id: 'e6', title: 'إعداد وتنفيذ خطة التعلم', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
      fields: ['التحضير الكتابي/الذهني', 'وضوح الأهداف السلوكية', 'تسلسل الأفكار', 'توزيع الوقت بشكل مناسب', 'الربط بالواقع', 'المرونة في التنفيذ'] 
    },
    { 
      id: 'e7', title: 'توظيف تقنيات ووسائل التعلم المناسبة', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
      fields: ['استخدام المنصات الرقمية', 'تفعيل العروض التقديمية', 'توظيف المختبرات الافتراضية', 'استخدام النماذج المجسمة', 'إدماج التطبيقات التعليمية', 'استثمار مصادر التعلم'] 
    },
    { 
      id: 'e8', title: 'تهيئة البيئة التعليمية', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
      fields: ['ترتيب الفصل الدراسي', 'توفير وسائل السلامة', 'اللوحات الإرشادية والتحفيزية', 'التهوية والإضاءة المناسبة', 'النظافة العامة', 'توفير مناخ نفسي إيجابي'] 
    },
    { 
      id: 'e9', title: 'الإدارة الصفية', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>',
      fields: ['ضبط النظام والسلوك', 'إدارة وقت الحصة', 'تعزيز السلوك الإيجابي', 'معالجة السلوكيات السلبية', 'توزيع الأدوار والتكاليف', 'إشراك الجميع في الدرس'] 
    },
    { 
      id: 'e10', title: 'تحليل نتائج المتعلمين وتشخيص مستوياتهم', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      fields: ['تحليل الاختبارات الدورية', 'تصنيف مستويات الطلاب', 'تحديد نقاط القوة والضعف', 'وضع خطط إثرائية', 'وضع خطط علاجية', 'مقارنة الأداء المستمر'] 
    },
    { 
      id: 'e11', title: 'تنوع أساليب التقويم', driveLink: 'https://drive.google.com/drive/folders/1ZVR-ZE-RieDK7ZcQe1SwEdquVAj2m7Xt?usp=sharing', 
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      fields: ['التقويم القبلي', 'التقويم البنائي المستمر', 'التقويم الختامي', 'استخدام ملفات الإنجاز', 'الملاحظة المباشرة', 'المشاريع والبحوث'] 
    }
  ],
  evaluationItems: [
    { id: 'v1', text: 'أداء الواجبات الوظيفية', weight: '10%' },
    { id: 'v2', text: 'التفاعل مع المجتمع المهني', weight: '10%' },
    { id: 'v3', text: 'التفاعل مع أولياء الأمور', weight: '10%' },
    { id: 'v4', text: 'التنويع في استراتيجيات التدريس', weight: '10%' },
    { id: 'v5', text: 'تحسين نتائج المتعلمين', weight: '10%' },
    { id: 'v6', text: 'إعداد وتنفيذ خطة التعلم', weight: '10%' },
    { id: 'v7', text: 'توظيف تقنيات ووسائل التعلم المناسبة', weight: '10%' },
    { id: 'v8', text: 'تهيئة البيئة التعليمية', weight: '5%' },
    { id: 'v9', text: 'الإدارة الصفية', weight: '5%' },
    { id: 'v10', text: 'تحليل نتائج المتعلمين وتشخيص مستوياتهم', weight: '10%' },
    { id: 'v11', text: 'تنوع أساليب التقويم', weight: '10%' }
  ]
};

class Store {
  constructor() {
    this.init();
  }

  init() {
    let currentData = localStorage.getItem('performanceAppData');
    if (!currentData) {
      this.save(defaultData);
    } else {
      // Migration: Inject textPages, icons, and backgroundImage if missing
      try {
        currentData = JSON.parse(currentData);
        let updated = false;
        
        if (currentData.settings && currentData.settings.backgroundImage === undefined) {
          currentData.settings.backgroundImage = '';
          updated = true;
        }
        
        if (currentData.settings && currentData.settings.dataColor === undefined) {
          currentData.settings.dataColor = '#121212';
          updated = true;
        }

        if (currentData.settings && currentData.settings.titleColor === undefined) {
          currentData.settings.titleColor = '#1E88E5';
          updated = true;
        }

        if (currentData.settings && currentData.settings.iconColor === undefined) {
          currentData.settings.iconColor = '#1E88E5';
          updated = true;
        }

        if (!currentData.textPages) {
          currentData.textPages = defaultData.textPages;
          updated = true;
        }
        // Force update icons & links from defaultData
        if (currentData.home && currentData.home.sections) {
          currentData.home.sections.forEach((sec, i) => {
            if (defaultData.home.sections[i]) {
              sec.icon = defaultData.home.sections[i].icon;
              sec.link = defaultData.home.sections[i].link;
            }
          });
          updated = true;
        }
        if (currentData.performanceElements) {
          currentData.performanceElements.forEach((el, i) => {
            if (defaultData.performanceElements[i]) {
              el.icon = defaultData.performanceElements[i].icon;
            }
          });
          updated = true;
        }

        // Force update title and description as requested
        if (updated) this.save(currentData);
      } catch(e) {}
    }
  }

  getData() {
    return JSON.parse(localStorage.getItem('performanceAppData'));
  }

  save(data) {
    localStorage.setItem('performanceAppData', JSON.stringify(data));
  }
  
  update(key, partialData) {
    const data = this.getData();
    data[key] = { ...data[key], ...partialData };
    this.save(data);
  }
}

window.appStore = new Store();
