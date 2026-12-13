export interface CaseStudySection {
  kicker: string;
  headline: string;
  paragraphs: string[];
  layout: 'three-phones' | 'full-bleed' | 'split-screens' | 'editorial-grid';
  caption: string;
  stageBg?: string;
}

export interface PhoneScreenSpec {
  badge: string;
  title: string;
  subtitle: string;
  metric: string;
  accent: string;
  dark?: boolean;
  imageUrl: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  subtitleTag: string;
  description: string;
  category: string;
  status: string;
  techStack: string[];
  bgColor: string;
  titleColor: string;
  textColor: string;
  navColor: string;
  dotActiveColor: string;
  dotInactiveColor: string;
  previewBorderColor: string;
  caseStudyCurtainColor: string;
  coverImage: string;
  secondaryImage: string;
  detailImage: string;
  caseStudyHeadline: string;
  caseStudyIntro: string;
  caseStudySubIntro: string;
  role: string;
  roleList: string[];
  year: string;
  client: string;
  credits: string;
  lessonTitle: string;
  lessonBody: string;
  phoneScreens: [PhoneScreenSpec, PhoneScreenSpec, PhoneScreenSpec];
  sections: CaseStudySection[];
}

export const ROBIN_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export const WIPE_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const CAROUSEL_SPRING = {
  duration: 0.88,
  ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'deen',
    index: '01',
    title: 'دَين',
    subtitleTag: 'DEEN · إدارة الديون والتوثيق الرقمي',
    description:
      'تطبيق لإدارة الديون والمستحقات المالية بين الأشخاص، يتيح تسجيل المعاملات وتأكيدها بالتوقيع الرقمي والتحقق من صحتها مع العمل دون إنترنت.',
    category: 'تطبيق مالي وأمني',
    status: 'تطوير شخصي · مكتمل',
    techStack: ['React / Mobile UI', 'TypeScript', 'Digital Signatures', 'Offline-First Sync'],
    bgColor: '#F3F1ED',
    titleColor: '#ED3833',
    textColor: '#2B2927',
    navColor: '#181818',
    dotActiveColor: '#ED3833',
    dotInactiveColor: 'rgba(24, 24, 24, 0.22)',
    previewBorderColor: '#ED3833',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/deen.jpg',
    secondaryImage: '/images/projects/deen.jpg',
    detailImage: '/images/projects/deen.jpg',
    caseStudyHeadline: 'توثيق الديون الشخصية بالتوقيع الرقمي والمزامنة الذكية',
    caseStudyIntro:
      'انطلق مشروع «دَين» لمعالجة مشكلة شائعة في التعاملات المالية اليومية بين الأفراد: نسيان المبالغ أو غياب التوثيق الموثوق. يوفر التطبيق سجلاً دقيقاً لكل معاملة مع إمكانية تأكيدها بتوقيع رقمي والتحقق من سلامتها.',
    caseStudySubIntro:
      'صُممت البنية لتعمل بكفاءة تامة دون الحاجة لاتصال دائم بالإنترنت (Offline-First)، مع مزامنة تلقائية وآمنة بين الأجهزة فور عودة الاتصال.',
    role: 'مصمم ومطور التطبيق بالكامل',
    roleList: [
      'تحليل المتطلبات وهندسة البيانات',
      'تصميم واجهة وتجربة المستخدم UI/UX',
      'بناء آلية التوقيع والتحقق الرقمي',
      'المزامنة المحلية والعمل دون إنترنت',
    ],
    year: '2025',
    client: 'مشروع شخصي · أمجد التركي (Ken)',
    credits: 'تصميم، برمجة، وهندسة أمان المعاملات',
    lessonTitle: 'الثقة في التطبيقات المالية تبدأ من الوضوح والأمان',
    lessonBody:
      'الجمع بين بساطة تسجيل المعاملة خلال ثوانٍ وبين موثوقية التوقيع الرقمي والعمل بدون إنترنت يجعل التطبيق أداة عملية يعتمد عليها المستخدم يومياً.',
    phoneScreens: [
      {
        badge: 'سجل المعاملات',
        title: 'لوحة المستحقات',
        subtitle: 'متابعة دقيقة للديون التي لك والتي عليك',
        metric: 'توثيق فوري',
        accent: '#ED3833',
        dark: false,
        imageUrl: '/images/projects/deen.jpg',
      },
      {
        badge: 'الأمان والتحقق',
        title: 'التوقيع الرقمي',
        subtitle: 'تأكيد الطرفين ومنع التلاعب بالسجلات',
        metric: 'تحقق مشفر ✓',
        accent: '#F59E0B',
        dark: true,
        imageUrl: '/images/projects/deen.jpg',
      },
      {
        badge: 'وضع الأوفلاين',
        title: 'مزامنة تلقائية',
        subtitle: 'حفظ محلي فوري ومزامنة بين الأجهزة',
        metric: 'Offline Ready',
        accent: '#10B981',
        dark: false,
        imageUrl: '/images/projects/deen.jpg',
      },
    ],
    sections: [
      {
        kicker: 'الفكرة المحورية · THE CONCEPT',
        headline: 'حفظ الحقوق المالية بواجهة بسيطة وموثوقية عالية',
        paragraphs: [
          'يركز تطبيق «دَين» على تحويل الدفاتر الورقية التقليدية إلى نظام رقمي ذكي يحمي حقوق الطرفين عبر توثيق كل دفعة أو دين بتوقيع رقمي قابل للتحقق.',
        ],
        layout: 'full-bleed',
        stageBg: '#F3F1ED',
        caption: 'الواجهة الرئيسية لتطبيق دَين واستعراض المعاملات المالية.',
      },
      {
        kicker: 'العمل دون إنترنت · OFFLINE & SECURITY',
        headline: 'تسجيل فوري في أي وقت ومزامنة آمنة عند توفر الشبكة',
        paragraphs: [
          'تم بناء آلية تخزين محلية تضمن استمرار عمل التطبيق بسلاسة حتى في المناطق ذات الاتصال الضعيف، مع معالجة ذكية لتعارض البيانات عند المزامنة.',
        ],
        layout: 'three-phones',
        stageBg: '#E6E2DA',
        caption: 'مسارات التوقيع الرقمي والتحقق والمزامنة على الهواتف.',
      },
    ],
  },
  {
    id: 'kingdoms',
    index: '02',
    title: 'KINGDOMS',
    subtitleTag: 'KINGDOMS · لعبة استراتيجية وممالك',
    description:
      'لعبة استراتيجية ومحاكاة ممالك في عالم العصور الوسطى، تعتمد على بناء المدن وإدارة السكان والوظائف والاقتصاد والفصائل نحو اللعب الجماعي.',
    category: 'تطوير ألعاب ومحاكاة',
    status: 'تطوير شخصي · قيد التوسع',
    techStack: ['Game Logic', 'State Simulation', 'Economy Engine', 'Multiplayer Architecture'],
    bgColor: '#C5284D',
    titleColor: '#F6BAC7',
    textColor: '#FCE4E9',
    navColor: '#FFFFFF',
    dotActiveColor: '#F6BAC7',
    dotInactiveColor: 'rgba(255, 255, 255, 0.35)',
    previewBorderColor: '#FFFFFF',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/kingdoms.jpg',
    secondaryImage: '/images/projects/kingdoms.jpg',
    detailImage: '/images/projects/kingdoms.jpg',
    caseStudyHeadline: 'محاكاة اقتصادية واجتماعية متكاملة لعالم العصور الوسطى',
    caseStudyIntro:
      'تقدم لعبة «KINGDOMS» تجربة استراتيجية عميقة حيث يدير اللاعب مدينته من الصفر؛ بدءاً من توزيع السكان على الوظائف والموارد، مروراً ببناء التحالفات وإدارة الفصائل، وصولاً إلى توازن الاقتصاد.',
    caseStudySubIntro:
      'تم تصميم محرك اللعبة ليدعم التوسع التدريجي من اللعب الفردي إلى عالم اللعب الجماعي (Multiplayer) مع الحفاظ على واجهة واضحة لإدارة التفاصيل المعقدة.',
    role: 'مصمم اللعبة ومطور الأنظمة',
    roleList: [
      'تصميم أنظمة الاقتصاد والموارد',
      'بناء منطق السكان والوظائف',
      'تصميم واجهات التحكم والاستراتيجية',
      'تهيئة البنية للعب الجماعي',
    ],
    year: '2025',
    client: 'مشروع شخصي · أمجد التركي (Ken)',
    credits: 'تصميم الأنظمة البرمجية وتجربة اللعب',
    lessonTitle: 'توازن الأنظمة هو قلب الألعاب الاستراتيجية',
    lessonBody:
      'بناء معادلات متوازنة بين الإنتاج والاستهلاك وسعادة السكان يتطلب نمذجة دقيقة وتجربة مستمرة لضمان متعة اللعب دون تعقيد مفرط.',
    phoneScreens: [
      {
        badge: 'إدارة المدينة',
        title: 'بناء الممالك',
        subtitle: 'تخطيط المنشآت وتوزيع الموارد الحيوية',
        metric: 'محاكاة حية',
        accent: '#C5284D',
        dark: false,
        imageUrl: '/images/projects/kingdoms.jpg',
      },
      {
        badge: 'الاقتصاد والسكان',
        title: 'الوظائف والإنتاج',
        subtitle: 'توجيه السكان وموازنة الضرائب والغذاء',
        metric: 'توازن ديناميكي',
        accent: '#E11D48',
        dark: true,
        imageUrl: '/images/projects/kingdoms.jpg',
      },
      {
        badge: 'الفصائل والتحالفات',
        title: 'نحو اللعب الجماعي',
        subtitle: 'توسيع النفوذ والتفاعل بين الممالك',
        metric: 'Multiplayer Ready',
        accent: '#141414',
        dark: true,
        imageUrl: '/images/projects/kingdoms.jpg',
      },
    ],
    sections: [
      {
        kicker: 'عمق المحاكاة · SIMULATION CORE',
        headline: 'نظام اقتصادي واجتماعي يتفاعل مع كل قرار يتخذه اللاعب',
        paragraphs: [
          'كل مبنى أو وظيفة في KINGDOMS تؤثر بشكل مباشر على سلسلة الإمداد وحالة السكان، مما يدفع اللاعب للتفكير الاستراتيجي طويل المدى.',
        ],
        layout: 'full-bleed',
        stageBg: '#F4F4F6',
        caption: 'لقطة من واجهة لعبة KINGDOMS وإدارة الموارد والفصائل.',
      },
      {
        kicker: 'التوسع الجماعي · MULTIPLAYER VISION',
        headline: 'هيكلة قابلة للتوسع نحو التنافس والتحالفات الجماعية',
        paragraphs: [
          'تم فصل منطق المحاكاة عن واجهة العرض لتسهيل مزامنة حالة الممالك والفصائل مستقبلاً في بيئة لعب جماعي.',
        ],
        layout: 'three-phones',
        stageBg: '#F8DDE3',
        caption: 'استعراض شاشات الإدارة والاقتصاد وتفاعل الفصائل.',
      },
    ],
  },
  {
    id: 'studenthub',
    index: '03',
    title: 'StudentHub AI',
    subtitleTag: 'STUDENTHUB · مساعد الطالب الذكي',
    description:
      'منصة للطلاب لتنظيم المهام والواجبات الدراسية، تتضمن مساعداً ذكياً يعتمد على Gemini لمساعدة الطالب في احتياجاته الأكاديمية.',
    category: 'منصة إنتاجية بالذكاء الاصطناعي',
    status: 'تطوير شخصي · مكتمل',
    techStack: ['React', 'TypeScript', 'Gemini AI API', 'Task Management'],
    bgColor: '#5098C6',
    titleColor: '#E9ED69',
    textColor: '#EBF6FC',
    navColor: '#FFFFFF',
    dotActiveColor: '#E9ED69',
    dotInactiveColor: 'rgba(255, 255, 255, 0.35)',
    previewBorderColor: '#E9ED69',
    caseStudyCurtainColor: '#FAF096',
    coverImage: '/images/projects/studenthub.jpg',
    secondaryImage: '/images/projects/studenthub.jpg',
    detailImage: '/images/projects/studenthub.jpg',
    caseStudyHeadline: 'مساحة دراسية ذكية تجمع تنظيم المهام مع قوة Gemini AI',
    caseStudyIntro:
      'صُممت منصة «StudentHub AI» لتخفيف ضغط الدراسة الجامعية عن الطلاب عبر جمع الجداول، الواجبات، ومواعيد التسليم في لوحة واحدة واضحة، مدعومة بمساعد ذكي يفهم السياق الأكاديمي.',
    caseStudySubIntro:
      'يتيح تكامل Gemini للطلاب تلخيص المفاهيم، تقسيم المشاريع الكبيرة إلى خطوات عملية، وتنظيم خطط المذاكرة بسهولة.',
    role: 'مصمم ومطور المنصة بالكامل',
    roleList: [
      'تصميم تجربة المستخدم الأكاديمية',
      'تطوير واجهات إدارة المهام والواجبات',
      'ربط وتطويع نموذج Gemini AI',
      'هيكلة تدفق العمل والبيانات',
    ],
    year: '2025',
    client: 'مشروع شخصي · أمجد التركي (Ken)',
    credits: 'تصميم، تطوير واجهات، وتكامل ذكاء اصطناعي',
    lessonTitle: 'الذكاء الاصطناعي يكون أكثر فائدة عندما يندمج في سياق العمل',
    lessonBody:
      'بدلاً من مجرد نافذة دردشة معزولة، ربط المساعد الذكي بجدول الطالب ومهامه الفعلية يضاعف إنتاجيته اليومية.',
    phoneScreens: [
      {
        badge: 'تنظيم الدراسة',
        title: 'لوحة المهام والواجبات',
        subtitle: 'تتبع المواعيد النهائية والأولويات الدراسية',
        metric: 'إنتاجية ذكية',
        accent: '#5098C6',
        dark: true,
        imageUrl: '/images/projects/studenthub.jpg',
      },
      {
        badge: 'Gemini AI',
        title: 'المساعد الأكاديمي',
        subtitle: 'شرح المفاهيم وتلخيص المحاضرات وتخطيط المذاكرة',
        metric: 'مدعوم بـ Gemini',
        accent: '#38BDF8',
        dark: true,
        imageUrl: '/images/projects/studenthub.jpg',
      },
      {
        badge: 'التخطيط الأسبوعي',
        title: 'جدول الإنجاز',
        subtitle: 'متابعة التقدم في المواد الدراسية بوضوح',
        metric: 'تجربة سلسة',
        accent: '#10B981',
        dark: false,
        imageUrl: '/images/projects/studenthub.jpg',
      },
    ],
    sections: [
      {
        kicker: 'تنظيم أكاديمي · ACADEMIC WORKFLOW',
        headline: 'واجهة هادئة تساعد الطالب على التركيز وإنجاز واجباته',
        paragraphs: [
          'تم تقليل التشتيت البصري والتركيز على أولويات اليوم الدراسي، مع تصنيف ذكي للمهام حسب المادة وموعد التسليم.',
        ],
        layout: 'full-bleed',
        stageBg: '#5098C6',
        caption: 'واجهة منصة StudentHub AI وتكامل المساعد الذكي.',
      },
      {
        kicker: 'المساعد الذكي · GEMINI INTEGRATION',
        headline: 'رفيق دراسي فوري يحوّل الأهداف الكبيرة إلى مهام قابلة للتنفيذ',
        paragraphs: [
          'يساعد التكامل مع Gemini الطالب في صياغة خطط المراجعة، فهم النقاط الصعبة، وتنظيم الوقت قبل الاختبارات.',
        ],
        layout: 'split-screens',
        stageBg: '#FAF096',
        caption: 'تجربة التفاعل مع المساعد الذكي وإدارة الجدول الدراسي.',
      },
    ],
  },
  {
    id: 'puna',
    index: '04',
    title: 'Puna+',
    subtitleTag: 'PUNA+ · منصة تعليم إلكتروني جامعية',
    description:
      'منصة تعليم إلكتروني مخصصة للجامعات والكليات بمستويات عالمية وقوة تنافس Moodle، مع واجهة وتجربة مستخدم مخصصة وإضافات وظيفية متقدمة.',
    category: 'منصة تعليم إلكتروني LMS',
    status: 'تطوير شخصي · نظام متكامل',
    techStack: ['LMS Architecture', 'Custom UI/UX', 'Role-Based Access', 'Web Platform'],
    bgColor: '#345463',
    titleColor: '#AED9EA',
    textColor: '#D6EBF3',
    navColor: '#FFFFFF',
    dotActiveColor: '#AED9EA',
    dotInactiveColor: 'rgba(255, 255, 255, 0.32)',
    previewBorderColor: '#AED9EA',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/puna.jpg',
    secondaryImage: '/images/projects/puna.jpg',
    detailImage: '/images/projects/puna.jpg',
    caseStudyHeadline: 'إعادة تصور أنظمة التعليم الجامعي بواجهة حديثة وأداء مؤسسي',
    caseStudyIntro:
      'جاءت منصة «Puna+» لتقديم نظام إدارة تعلم (LMS) بمواصفات عالمية يضاهي منصات مثل Moodle في القوة والمرونة، ولكن بواجهة مستخدم عصرية وسريعة وسهلة الاستخدام للطلاب وأعضاء هيئة التدريس.',
    caseStudySubIntro:
      'تشمل المنصة إدارة المقررات، الواجبات، الاختبارات، وصلاحيات متعددة للأدوار، مع إضافات وظيفية مصممة خصيصاً لبيئة الجامعات والكليات.',
    role: 'مهندس واجهات ومطور المنصة',
    roleList: [
      'إعادة تصميم تجربة أنظمة LMS',
      'تطوير الواجهات المتجاوبة للطلاب والأساتذة',
      'بناء الإضافات الوظيفية للمقررات والتقييم',
      'تحسين الأداء وهيكلة الصلاحيات',
    ],
    year: '2025',
    client: 'مشروع شخصي · أمجد التركي (Ken)',
    credits: 'تصميم التجربة، التطوير، وهندسة النظام التعليمي',
    lessonTitle: 'الأنظمة القوية لا يجب أن تكون معقدة الاستخدام',
    lessonBody:
      'أكبر تحدٍ في أنظمة الجامعات التقليدية هو الواجهات المزدحمة؛ تبسيط الوصول للمقرر والواجب يرفع تفاعل الطلاب والأساتذة بشكل فوري.',
    phoneScreens: [
      {
        badge: 'بوابة الطالب',
        title: 'المقررات والمحتوى',
        subtitle: 'وصول سريع للمحاضرات والملفات والاختبارات',
        metric: 'تجربة حديثة',
        accent: '#FF4B72',
        dark: true,
        imageUrl: '/images/projects/puna.jpg',
      },
      {
        badge: 'إدارة التدريس',
        title: 'التقييم والواجبات',
        subtitle: 'أدوات متقدمة لمتابعة الطلاب ورصد الدرجات',
        metric: 'LMS متكامل',
        accent: '#38BDF8',
        dark: true,
        imageUrl: '/images/projects/puna.jpg',
      },
      {
        badge: 'الأمان والصلاحيات',
        title: 'إدارة الكليات',
        subtitle: 'تحكم دقيق بصلاحيات الإدارة والأقسام',
        metric: 'Multi-Role ✓',
        accent: '#A855F7',
        dark: false,
        imageUrl: '/images/projects/puna.jpg',
      },
    ],
    sections: [
      {
        kicker: 'تجربة التعلم · MODERN LMS',
        headline: 'منافسة الأنظمة العالمية بواجهة عربية وإنجليزية سلسة',
        paragraphs: [
          'صُممت Puna+ لتجمع بين عمق الميزات الأكاديمية التي تحتاجها الجامعات وبين سرعة الاستجابة والوضوح البصري في كل شاشة.',
        ],
        layout: 'three-phones',
        stageBg: '#345463',
        caption: 'واجهات الطالب والأستاذ ولوحة المقررات في Puna+.',
      },
      {
        kicker: 'التخصيص المؤسسي · EXTENSIBILITY',
        headline: 'إضافات وظيفية مرنة تتكيف مع لوائح كل جامعة وكلية',
        paragraphs: [
          'بنية المنصة تسمح بإضافة وحدات جديدة للتقييم، الحضور، والتقارير دون التأثير على استقرار النظام الأساسي.',
        ],
        layout: 'full-bleed',
        stageBg: '#EAF2F5',
        caption: 'الواجهة الرئيسية لمنصة التعليم الإلكتروني Puna+.',
      },
    ],
  },
  {
    id: 'sijil',
    index: '05',
    title: 'سِجل',
    subtitleTag: 'SIJIL · الأرشيف الوطني لمشاريع التخرج',
    description:
      'نظام إلكتروني لأرشفة مشاريع التخرج الجامعية، يتيح تسجيل المشاريع والبحث عنها وإدارة الملفات والحسابات والموافقات مع دعم تعدد المؤسسات.',
    category: 'نظام أرشفة وبحث أكاديمي',
    status: 'تطوير شخصي · مكتمل',
    techStack: ['Full-Stack Web', 'Multi-Tenant Architecture', 'Search & Indexing', 'Role Approvals'],
    bgColor: '#8C7A6B',
    titleColor: '#FAF8F5',
    textColor: '#EFECE6',
    navColor: '#FAF8F5',
    dotActiveColor: '#FAF8F5',
    dotInactiveColor: 'rgba(250, 248, 245, 0.35)',
    previewBorderColor: '#FAF8F5',
    caseStudyCurtainColor: '#EAE6DF',
    coverImage: '/images/projects/sijil.jpg',
    secondaryImage: '/images/projects/sijil.jpg',
    detailImage: '/images/projects/sijil.jpg',
    caseStudyHeadline: 'حفظ المعرفة الجامعية وتسهيل البحث عبر أرشيف وطني موحد',
    caseStudyIntro:
      'يعالج نظام «سِجل» مشكلة ضياع مشاريع التخرج أو تكرار أفكارها عبر الجامعات، من خلال منصة مركزية توثق المشاريع وملفاتها ونتائجها، مع مسار اعتماد وموافقات إلكتروني كامل.',
    caseStudySubIntro:
      'يدعم النظام تعدد المؤسسات التعليمية (Multi-Institution)، إدارة الحسابات، محرك بحث متقدم، ولوحة إحصائيات شاملة لمتابعة الإنتاج البحثي.',
    role: 'محلل ومطور النظام بالكامل',
    roleList: [
      'تحليل دورة الاعتماد والموافقات',
      'تصميم واجهات البحث والأرشفة',
      'بناء نظام تعدد المؤسسات والصلاحيات',
      'إدارة الملفات والإحصائيات',
    ],
    year: '2025',
    client: 'مشروع شخصي · أمجد التركي (Ken)',
    credits: 'تحليل النظم، التصميم، والتطوير الكامل',
    lessonTitle: 'الأرشفة المنظمة تمنع تكرار الجهود وتبني ذاكرة معرفية',
    lessonBody:
      'تصميم مسار واضح للموافقات وتصنيف المشاريع بدقة يحوّل الأرشيف من مجرد مستودع ملفات إلى مرجع بحثي حي للطلاب والمشرفين.',
    phoneScreens: [
      {
        badge: 'البحث الذكي',
        title: 'استكشاف المشاريع',
        subtitle: 'بحث وتصفية حسب التخصص والجامعة والسنة',
        metric: 'فهرسة دقيقة',
        accent: '#8C7A6B',
        dark: false,
        imageUrl: '/images/projects/sijil.jpg',
      },
      {
        badge: 'مسار الاعتماد',
        title: 'الموافقات والملفات',
        subtitle: 'مراجعة المشرفين وإدارة الوثائق والمرفقات',
        metric: 'توثيق رسمي',
        accent: '#5E5044',
        dark: true,
        imageUrl: '/images/projects/sijil.jpg',
      },
      {
        badge: 'لوحة الإحصائيات',
        title: 'تعدد المؤسسات',
        subtitle: 'دعم الجامعات والكليات وتقارير الأداء',
        metric: 'Multi-Tenant',
        accent: '#8C7A6B',
        dark: false,
        imageUrl: '/images/projects/sijil.jpg',
      },
    ],
    sections: [
      {
        kicker: 'تعدد المؤسسات · MULTI-INSTITUTION',
        headline: 'منصة واحدة تجمع الجامعات مع الحفاظ على خصوصية كل جهة',
        paragraphs: [
          'تم تصميم هيكل الصلاحيات بحيث تدير كل جامعة أو كلية مشاريعها ومشرفيها باستقلالية تامة، مع إتاحة البحث العام للمشاريع المعتمدة.',
        ],
        layout: 'three-phones',
        stageBg: '#EAE6DF',
        caption: 'واجهة البحث، مسار الموافقات، وإحصائيات المؤسسات في نظام سِجل.',
      },
      {
        kicker: 'حفظ الوثائق · ARCHIVAL INTEGRITY',
        headline: 'تنظيم كامل للملفات والمستخلصات وبيانات فرق التخرج',
        paragraphs: [
          'يتيح النظام رفع التقارير والملفات المرجعية وربطها بأسماء الطلبة والمشرفين وسنة التخرج لسهولة الاسترجاع لاحقاً.',
        ],
        layout: 'split-screens',
        stageBg: '#F5F3EF',
        caption: 'تصميم صفحة الأرشيف وتفاصيل مشاريع التخرج.',
      },
    ],
  },
  {
    id: 'ken-portfolio',
    index: '06',
    title: 'Ken Portfolio',
    subtitleTag: 'KEN · الهوية الرقمية ومعرض الأعمال',
    description:
      'موقعي الشخصي لعرض هويتي كمطوّر برمجيات وطالب أمن سيبراني، وأعمالي ومشاريعي ومهاراتي بتجربة مستخدم سينمائية وانتقالات بصرية متقدمة.',
    category: 'تصميم وهندسة واجهات تفاعلية',
    status: 'مكتمل · قيد النشر',
    techStack: ['React 19', 'TypeScript', 'Motion Physics', 'Tailwind CSS v4'],
    bgColor: '#1F2430',
    titleColor: '#FF5A5F',
    textColor: '#E2E8F0',
    navColor: '#FFFFFF',
    dotActiveColor: '#FF5A5F',
    dotInactiveColor: 'rgba(255, 255, 255, 0.32)',
    previewBorderColor: '#FF5A5F',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/portfolio.svg',
    secondaryImage: '/images/projects/portfolio.svg',
    detailImage: '/images/projects/portfolio.svg',
    caseStudyHeadline: 'تجربة ويب سينمائية تدمج هندسة الواجهات مع الحركة الفيزيائية',
    caseStudyIntro:
      'صُمم «Ken Portfolio» ليكون أكثر من مجرد سيرة ذاتية تقليدية؛ بل تجربة تفاعلية تعكس اهتمامي بدقة التفاصيل، سلاسة الانتقالات المشتركة (Shared Element Transitions)، وبناء واجهات تعمل بسرعة 60 إطاراً في الثانية.',
    caseStudySubIntro:
      'يجمع الموقع بين مسرح المشاريع ثلاثي الأبعاد المائل وبين قسم تعريفي متكامل يستعرض محطات الخبرة، المهارات، ووسائل التواصل المباشر.',
    role: 'مصمم ومطور الموقع بالكامل',
    roleList: [
      'هندسة الانتقالات والحركة الفيزيائية',
      'تصميم الواجهات باللغتين العربية والإنجليزية',
      'تحسين الأداء الرسومي على GPU',
      'بناء تجربة دراسة الحالة التفاعلية',
    ],
    year: '2026',
    client: 'مشروع شخصي · أمجد التركي (Ken)',
    credits: 'React, TypeScript, Motion & Tailwind CSS',
    lessonTitle: 'الأداء السلس هو جزء لا يتجزأ من جمال التصميم',
    lessonBody:
      'الاعتماد على خصائص GPU مثل transform و opacity بدلاً من إعادة حساب التخطيط يحافظ على نعومة التجربة على جميع الأجهزة.',
    phoneScreens: [
      {
        badge: 'المشهد الافتتاحي',
        title: 'انطلاقة الصاروخ',
        subtitle: 'تفاعل حركي متزامن مع الغيوم وحركة المؤشر',
        metric: '60 FPS',
        accent: '#FF5A5F',
        dark: false,
        imageUrl: '/images/projects/portfolio.svg',
      },
      {
        badge: 'مسرح المشاريع',
        title: 'انتقالات مشتركة',
        subtitle: 'تصفح مائل وسلس بين 8 مشاريع حقيقية',
        metric: 'GPU Composited',
        accent: '#00A699',
        dark: true,
        imageUrl: '/images/projects/portfolio.svg',
      },
      {
        badge: 'الهوية الكاملة',
        title: 'أمجد التركي · Ken',
        subtitle: 'تطوير واجهات، تحليل نظم، وأمن سيبراني',
        metric: 'RTL Support ✓',
        accent: '#FF5A5F',
        dark: true,
        imageUrl: '/images/projects/portfolio.svg',
      },
    ],
    sections: [
      {
        kicker: 'هندسة الحركة · MOTION ENGINEERING',
        headline: 'انتقالات غير خطية تحاكي الوزن والانسيابية الطبيعية',
        paragraphs: [
          'تم استخدام منحنيات تسارع وتباطؤ مخصصة وفيزياء نوابض (Springs) لضمان ترابط بصري سلس بين البطاقات وصفحات التفاصيل.',
        ],
        layout: 'three-phones',
        stageBg: '#1F2430',
        caption: 'استعراض شاشات الموقع الشخصي وتفاعل البطاقات.',
      },
      {
        kicker: 'التجربة العربية · RTL CRAFTSMANSHIP',
        headline: 'تصميم يضع الخط العربي والتخطيط من اليمين لليسار في المقدمة',
        paragraphs: [
          'تم ضبط التباين، المسافات، وتوازن الخطوط العربية والإنجليزية لتقديم تجربة قراءة وتصفح مريحة على الجوال وسطح المكتب.',
        ],
        layout: 'full-bleed',
        stageBg: '#F7F7F7',
        caption: 'الواجهة التفاعلية للموقع الشخصي Ken Portfolio.',
      },
    ],
  },
  {
    id: 'cocoon',
    index: '07',
    title: 'Cocoon',
    subtitleTag: 'COCOON · نظام كول سنتر وذكاء اصطناعي',
    description:
      'نظام متكامل لإدارة مراكز الاتصال وخدمة العملاء، ينظم المكالمات ويتابع الأداء ويوفر رداً آلياً ذكياً بالذكاء الاصطناعي — من تطوير شركة كولكون (Colcon).',
    category: 'نظام مؤسسي وذكاء اصطناعي',
    status: 'إنتاج وتجهيز للسوق · 70%',
    techStack: ['Backend Engine', 'Call Center Core', 'AI Auto-Responder', 'Agent Analytics'],
    bgColor: '#8C4A3E',
    titleColor: '#F7DFD4',
    textColor: '#F4E8E1',
    navColor: '#FFFFFF',
    dotActiveColor: '#F7DFD4',
    dotInactiveColor: 'rgba(255, 255, 255, 0.32)',
    previewBorderColor: '#F7DFD4',
    caseStudyCurtainColor: '#F4EBE6',
    coverImage: '/images/projects/cocoon.jpg',
    secondaryImage: '/images/projects/cocoon.jpg',
    detailImage: '/images/projects/cocoon.jpg',
    caseStudyHeadline: 'تطوير المحرك الخلفي ونظام الكول سنتر الذكي لشركة كولكون (Colcon)',
    caseStudyIntro:
      'في إطار شراكتي في شركة «كولكون Colcon» مع أنس التركي، توليت تطوير نظام «Cocoon (كوكون)» لإدارة مراكز الاتصال وخدمة العملاء، بهدف تنظيم تدفق المكالمات ورفع كفاءة فرق الدعم.',
    caseStudySubIntro:
      'شمل عملي بناء وتجهيز المحرك الخلفي (Backend Engine)، دمج قدرات الرد الآلي بالذكاء الاصطناعي، وإعداد النظام وتجهيزه للانطلاق في السوق بنسبة إنجاز بلغت 70%.',
    role: 'شريك ومطور النظام والمحرك الخلفي',
    roleList: [
      'تطوير المحرك الخلفي لنظام الكول سنتر',
      'هيكلة تتبع المكالمات وأداء الموظفين',
      'دمج الرد الآلي بالذكاء الاصطناعي',
      'تهيئة النظام للإطلاق التجاري (70%)',
    ],
    year: '2026 — الآن',
    client: 'شركة كولكون · Colcon (شراكة)',
    credits: 'أمجد التركي وأنس التركي · Colcon',
    lessonTitle: 'الأنظمة التشغيلية تحتاج استقراراً عالياً في المحرك الخلفي',
    lessonBody:
      'عند بناء نظام يعتمد عليه مركز اتصال حي، فإن موثوقية المعالجة الخلفية وسرعة استجابة الرد الآلي هما الأساس لنجاح المنتج في السوق.',
    phoneScreens: [
      {
        badge: 'إدارة المكالمات',
        title: 'توزيع ذكي',
        subtitle: 'تنظيم طوابير الاتصال ومتابعة حالات العملاء',
        metric: 'تغطية شاملة',
        accent: '#2563EB',
        dark: false,
        imageUrl: '/images/projects/cocoon.jpg',
      },
      {
        badge: 'الذكاء الاصطناعي',
        title: 'الرد الآلي الذكي',
        subtitle: 'أتمتة الاستفسارات المتكررة وتقليل وقت الانتظار',
        metric: 'AI Powered',
        accent: '#C2410C',
        dark: true,
        imageUrl: '/images/projects/cocoon.jpg',
      },
      {
        badge: 'تحليل الأداء',
        title: 'مؤشرات الفريق',
        subtitle: 'قياس سرعة الاستجابة وجودة خدمة العملاء',
        metric: 'جاهزية 70%',
        accent: '#8C4A3E',
        dark: false,
        imageUrl: '/images/projects/cocoon.jpg',
      },
    ],
    sections: [
      {
        kicker: 'المحرك الخلفي · BACKEND ARCHITECTURE',
        headline: 'بنية خلفية متينة لإدارة الاتصالات والعمليات اللحظية',
        paragraphs: [
          'تم التركيز على بناء نواة تشغيلية قادرة على إدارة تذاكر العملاء، سجلات المكالمات، وتقارير الأداء بكفاءة عالية تمهيداً للإطلاق التجاري.',
        ],
        layout: 'full-bleed',
        stageBg: '#F4EBE6',
        caption: 'واجهة نظام كوكون (Cocoon) لإدارة مراكز الاتصال.',
      },
      {
        kicker: 'الرد الآلي بالذكاء الاصطناعي · AI AUTOMATION',
        headline: 'دمج الذكاء الاصطناعي لتخفيف العبء عن موظفي خدمة العملاء',
        paragraphs: [
          'يتولى الرد الآلي الذكي استقبال الاستفسارات الأولية وتوجيه العميل أو الإجابة عليه فورياً، مما يرفع جودة الخدمة ويقلل زمن الانتظار.',
        ],
        layout: 'three-phones',
        stageBg: '#8C4A3E',
        caption: 'مزايا التتبع والرد الآلي وتقارير الأداء في نظام Cocoon.',
      },
    ],
  },
  {
    id: 'nuqta',
    index: '08',
    title: 'نُقطة',
    subtitleTag: 'NUQTA · نظام نقاط البيع والمخزون',
    description:
      'نظام لإدارة عمليات البيع في المتاجر والمنشآت التجارية، يسهّل تنفيذ المبيعات، إدارة المنتجات والمخزون، ومتابعة الفواتير في مكان واحد.',
    category: 'نظام تجاري ونقاط بيع POS',
    status: 'تطوير شخصي · مكتمل',
    techStack: ['POS System', 'Inventory Management', 'Invoicing', 'Modern UI'],
    bgColor: '#1B3B5A',
    titleColor: '#7CC6FE',
    textColor: '#D8EBF9',
    navColor: '#FFFFFF',
    dotActiveColor: '#7CC6FE',
    dotInactiveColor: 'rgba(255, 255, 255, 0.32)',
    previewBorderColor: '#7CC6FE',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/nuqta.jpg',
    secondaryImage: '/images/projects/nuqta.jpg',
    detailImage: '/images/projects/nuqta.jpg',
    caseStudyHeadline: 'تبسيط عمليات الكاشير والمخزون والفواتير في واجهة سريعة وموحدة',
    caseStudyIntro:
      'طُوّر نظام «نُقطة (Nuqta)» ليمنح أصحاب المتاجر والمنشآت التجارية أداة عملية وسريعة لتنفيذ عمليات البيع اليومية دون تعقيد، مع ربط مباشر بين الكاشير والمخزون.',
    caseStudySubIntro:
      'يجمع النظام إدارة الأصناف، تنبيهات المخزون، إصدار الفواتير، وتتبع المعاملات المالية في لوحة واحدة واضحة ومرتبة.',
    role: 'مصمم ومطور النظام بالكامل',
    roleList: [
      'تصميم شاشة البيع السريع (POS)',
      'بناء نظام إدارة المنتجات والمخزون',
      'هيكلة الفواتير وسجل المعاملات',
      'تحسين سرعة الاستخدام اليومي',
    ],
    year: '2025',
    client: 'مشروع شخصي · أمجد التركي (Ken)',
    credits: 'تصميم وتطوير نظام نقاط البيع والمخزون',
    lessonTitle: 'سرعة الكاشير هي المقياس الأول لنجاح أي نظام نقاط بيع',
    lessonBody:
      'تقليل عدد النقرات لإتمام الفاتورة وتوضيح حالة المخزون لحظياً يصنع فرقاً حقيقياً في بيئة العمل التجارية المزدحمة.',
    phoneScreens: [
      {
        badge: 'نقطة البيع',
        title: 'إتمام الفاتورة',
        subtitle: 'واجهة كاشير سريعة لإضافة الأصناف والخصومات',
        metric: 'سرعة فائقة',
        accent: '#0284C7',
        dark: false,
        imageUrl: '/images/projects/nuqta.jpg',
      },
      {
        badge: 'إدارة المخزون',
        title: 'تتبع الكميات',
        subtitle: 'خصم تلقائي عند البيع وتنبيهات النقص',
        metric: 'دقة لحظية',
        accent: '#38BDF8',
        dark: true,
        imageUrl: '/images/projects/nuqta.jpg',
      },
      {
        badge: 'التقارير المالية',
        title: 'الفواتير والمبيعات',
        subtitle: 'ملخص يومي وشهري للأرباح والمعاملات',
        metric: 'إدارة موحدة',
        accent: '#0EA5E9',
        dark: false,
        imageUrl: '/images/projects/nuqta.jpg',
      },
    ],
    sections: [
      {
        kicker: 'تجربة البيع · POS EFFICIENCY',
        headline: 'شاشة بيع مصممة للسرعة وتقليل أخطاء الإدخال',
        paragraphs: [
          'تم ترتيب عناصر شاشة البيع بحيث يصل البائع إلى المنتجات الأكثر طلباً وإصدار الفاتورة بأقل عدد ممكن من الخطوات.',
        ],
        layout: 'three-phones',
        stageBg: '#1B3B5A',
        caption: 'مسارات البيع والمخزون والتقارير في نظام نُقطة.',
      },
      {
        kicker: 'الربط المتكامل · UNIFIED DATA',
        headline: 'ترابط لحظي بين المبيعات والمخزون والفواتير',
        paragraphs: [
          'كل عملية بيع تحدّث المخزون وتُسجّل في سجل المعاملات فوراً لتمنح صاحب المتجر رؤية واضحة لوضع منشأته.',
        ],
        layout: 'full-bleed',
        stageBg: '#F4F7FA',
        caption: 'الواجهة الرئيسية لنظام نقاط البيع نُقطة (Nuqta).',
      },
    ],
  },
];
