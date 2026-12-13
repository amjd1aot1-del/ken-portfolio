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
    coverImage: '/images/projects/deen.webp',
    secondaryImage: '/images/projects/deen.webp',
    detailImage: '/images/projects/deen.webp',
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
        imageUrl: '/images/projects/deen.webp',
      },
      {
        badge: 'الأمان والتحقق',
        title: 'التوقيع الرقمي',
        subtitle: 'تأكيد الطرفين ومنع التلاعب بالسجلات',
        metric: 'تحقق مشفر ✓',
        accent: '#F59E0B',
        dark: true,
        imageUrl: '/images/projects/deen.webp',
      },
      {
        badge: 'وضع الأوفلاين',
        title: 'مزامنة تلقائية',
        subtitle: 'حفظ محلي فوري ومزامنة بين الأجهزة',
        metric: 'Offline Ready',
        accent: '#10B981',
        dark: false,
        imageUrl: '/images/projects/deen.webp',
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
    coverImage: '/images/projects/kingdoms.webp',
    secondaryImage: '/images/projects/kingdoms.webp',
    detailImage: '/images/projects/kingdoms.webp',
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
        imageUrl: '/images/projects/kingdoms.webp',
      },
      {
        badge: 'الاقتصاد والسكان',
        title: 'الوظائف والإنتاج',
        subtitle: 'توجيه السكان وموازنة الضرائب والغذاء',
        metric: 'توازن ديناميكي',
        accent: '#E11D48',
        dark: true,
        imageUrl: '/images/projects/kingdoms.webp',
      },
      {
        badge: 'الفصائل والتحالفات',
        title: 'نحو اللعب الجماعي',
        subtitle: 'توسيع النفوذ والتفاعل بين الممالك',
        metric: 'Multiplayer Ready',
        accent: '#141414',
        dark: true,
        imageUrl: '/images/projects/kingdoms.webp',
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
    bgColor: '#F3F1ED',
    titleColor: '#ED3833',
    textColor: '#2B2927',
    navColor: '#181818',
    dotActiveColor: '#ED3833',
    dotInactiveColor: 'rgba(24, 24, 24, 0.22)',
    previewBorderColor: '#ED3833',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/studenthub.webp',
    secondaryImage: '/images/projects/studenthub.webp',
    detailImage: '/images/projects/studenthub.webp',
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
        imageUrl: '/images/projects/studenthub.webp',
      },
      {
        badge: 'Gemini AI',
        title: 'المساعد الأكاديمي',
        subtitle: 'شرح المفاهيم وتلخيص المحاضرات وتخطيط المذاكرة',
        metric: 'مدعوم بـ Gemini',
        accent: '#38BDF8',
        dark: true,
        imageUrl: '/images/projects/studenthub.webp',
      },
      {
        badge: 'التخطيط الأسبوعي',
        title: 'جدول الإنجاز',
        subtitle: 'متابعة التقدم في المواد الدراسية بوضوح',
        metric: 'تجربة سلسة',
        accent: '#10B981',
        dark: false,
        imageUrl: '/images/projects/studenthub.webp',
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
    bgColor: '#C5284D',
    titleColor: '#F6BAC7',
    textColor: '#FCE4E9',
    navColor: '#FFFFFF',
    dotActiveColor: '#F6BAC7',
    dotInactiveColor: 'rgba(255, 255, 255, 0.35)',
    previewBorderColor: '#FFFFFF',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/puna.webp',
    secondaryImage: '/images/projects/puna.webp',
    detailImage: '/images/projects/puna.webp',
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
        imageUrl: '/images/projects/puna.webp',
      },
      {
        badge: 'إدارة التدريس',
        title: 'التقييم والواجبات',
        subtitle: 'أدوات متقدمة لمتابعة الطلاب ورصد الدرجات',
        metric: 'LMS متكامل',
        accent: '#38BDF8',
        dark: true,
        imageUrl: '/images/projects/puna.webp',
      },
      {
        badge: 'الأمان والصلاحيات',
        title: 'إدارة الكليات',
        subtitle: 'تحكم دقيق بصلاحيات الإدارة والأقسام',
        metric: 'Multi-Role ✓',
        accent: '#A855F7',
        dark: false,
        imageUrl: '/images/projects/puna.webp',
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
    bgColor: '#F3F1ED',
    titleColor: '#ED3833',
    textColor: '#2B2927',
    navColor: '#181818',
    dotActiveColor: '#ED3833',
    dotInactiveColor: 'rgba(24, 24, 24, 0.22)',
    previewBorderColor: '#ED3833',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/sijil.webp',
    secondaryImage: '/images/projects/sijil.webp',
    detailImage: '/images/projects/sijil.webp',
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
        imageUrl: '/images/projects/sijil.webp',
      },
      {
        badge: 'مسار الاعتماد',
        title: 'الموافقات والملفات',
        subtitle: 'مراجعة المشرفين وإدارة الوثائق والمرفقات',
        metric: 'توثيق رسمي',
        accent: '#5E5044',
        dark: true,
        imageUrl: '/images/projects/sijil.webp',
      },
      {
        badge: 'لوحة الإحصائيات',
        title: 'تعدد المؤسسات',
        subtitle: 'دعم الجامعات والكليات وتقارير الأداء',
        metric: 'Multi-Tenant',
        accent: '#8C7A6B',
        dark: false,
        imageUrl: '/images/projects/sijil.webp',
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
    bgColor: '#C5284D',
    titleColor: '#F6BAC7',
    textColor: '#FCE4E9',
    navColor: '#FFFFFF',
    dotActiveColor: '#F6BAC7',
    dotInactiveColor: 'rgba(255, 255, 255, 0.35)',
    previewBorderColor: '#FFFFFF',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/portfolio.webp',
    secondaryImage: '/images/projects/portfolio.webp',
    detailImage: '/images/projects/portfolio.webp',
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
        imageUrl: '/images/projects/portfolio.webp',
      },
      {
        badge: 'مسرح المشاريع',
        title: 'انتقالات مشتركة',
        subtitle: 'تصفح مائل وسلس بين 8 مشاريع حقيقية',
        metric: 'GPU Composited',
        accent: '#00A699',
        dark: true,
        imageUrl: '/images/projects/portfolio.webp',
      },
      {
        badge: 'الهوية الكاملة',
        title: 'أمجد التركي · Ken',
        subtitle: 'تطوير واجهات، تحليل نظم، وأمن سيبراني',
        metric: 'RTL Support ✓',
        accent: '#FF5A5F',
        dark: true,
        imageUrl: '/images/projects/portfolio.webp',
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
    title: 'Colcon',
    subtitleTag: 'COLCON · نظام كول سنتر وذكاء اصطناعي',
    description:
      'نظام متكامل لإدارة مراكز الاتصال وخدمة العملاء، ينظم المكالمات ويتابع الأداء ويوفر رداً آلياً ذكياً بالذكاء الاصطناعي — من تطوير شركة كولكون (Colcon).',
    category: 'نظام مؤسسي وذكاء اصطناعي',
    status: 'إنتاج وتجهيز للسوق · 70%',
    techStack: ['Backend Engine', 'Call Center Core', 'AI Auto-Responder', 'Agent Analytics'],
    bgColor: '#F3F1ED',
    titleColor: '#ED3833',
    textColor: '#2B2927',
    navColor: '#181818',
    dotActiveColor: '#ED3833',
    dotInactiveColor: 'rgba(24, 24, 24, 0.22)',
    previewBorderColor: '#ED3833',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/cocoon.webp',
    secondaryImage: '/images/projects/cocoon.webp',
    detailImage: '/images/projects/cocoon.webp',
    caseStudyHeadline: 'تطوير المحرك الخلفي ونظام الكول سنتر الذكي لشركة كولكون (Colcon)',
    caseStudyIntro:
      'في إطار شراكتي في شركة «كولكون Colcon» مع أنس التركي، توليت تطوير نظام «Colcon (كولكون)» لإدارة مراكز الاتصال وخدمة العملاء، بهدف تنظيم تدفق المكالمات ورفع كفاءة فرق الدعم.',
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
        imageUrl: '/images/projects/cocoon.webp',
      },
      {
        badge: 'الذكاء الاصطناعي',
        title: 'الرد الآلي الذكي',
        subtitle: 'أتمتة الاستفسارات المتكررة وتقليل وقت الانتظار',
        metric: 'AI Powered',
        accent: '#C2410C',
        dark: true,
        imageUrl: '/images/projects/cocoon.webp',
      },
      {
        badge: 'تحليل الأداء',
        title: 'مؤشرات الفريق',
        subtitle: 'قياس سرعة الاستجابة وجودة خدمة العملاء',
        metric: 'جاهزية 70%',
        accent: '#8C4A3E',
        dark: false,
        imageUrl: '/images/projects/cocoon.webp',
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
        caption: 'واجهة نظام كولكون (Colcon) لإدارة مراكز الاتصال.',
      },
      {
        kicker: 'الرد الآلي بالذكاء الاصطناعي · AI AUTOMATION',
        headline: 'دمج الذكاء الاصطناعي لتخفيف العبء عن موظفي خدمة العملاء',
        paragraphs: [
          'يتولى الرد الآلي الذكي استقبال الاستفسارات الأولية وتوجيه العميل أو الإجابة عليه فورياً، مما يرفع جودة الخدمة ويقلل زمن الانتظار.',
        ],
        layout: 'three-phones',
        stageBg: '#8C4A3E',
        caption: 'مزايا التتبع والرد الآلي وتقارير الأداء في نظام Colcon.',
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
    bgColor: '#C5284D',
    titleColor: '#F6BAC7',
    textColor: '#FCE4E9',
    navColor: '#FFFFFF',
    dotActiveColor: '#F6BAC7',
    dotInactiveColor: 'rgba(255, 255, 255, 0.35)',
    previewBorderColor: '#FFFFFF',
    caseStudyCurtainColor: '#DFDFDF',
    coverImage: '/images/projects/nuqta.webp',
    secondaryImage: '/images/projects/nuqta.webp',
    detailImage: '/images/projects/nuqta.webp',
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
        imageUrl: '/images/projects/nuqta.webp',
      },
      {
        badge: 'إدارة المخزون',
        title: 'تتبع الكميات',
        subtitle: 'خصم تلقائي عند البيع وتنبيهات النقص',
        metric: 'دقة لحظية',
        accent: '#38BDF8',
        dark: true,
        imageUrl: '/images/projects/nuqta.webp',
      },
      {
        badge: 'التقارير المالية',
        title: 'الفواتير والمبيعات',
        subtitle: 'ملخص يومي وشهري للأرباح والمعاملات',
        metric: 'إدارة موحدة',
        accent: '#0EA5E9',
        dark: false,
        imageUrl: '/images/projects/nuqta.webp',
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

export const PROJECTS_EN: PortfolioProject[] = [
  {
    ...PROJECTS[0],
    title: 'Deen',
    subtitleTag: 'DEEN · Digital Debt & Verification',
    description:
      'A personal debt and financial ledger app that records transactions, confirms them via digital signatures, and works offline with seamless device sync.',
    category: 'FinTech & Security App',
    status: 'Personal · Completed',
    role: 'End-to-End Designer & Developer',
    roleList: [
      'Requirements & Data Architecture',
      'UI/UX Design & Flows',
      'Digital Signature & Verification',
      'Offline-First Storage & Sync',
    ],
    client: 'Personal Project · Amjad Alturki (Ken)',
    credits: 'Design, Engineering & Transaction Security',
    caseStudyHeadline: 'Securing personal debt records with digital signatures and offline sync',
    caseStudyIntro:
      'Deen solves a common everyday challenge in personal finance: unrecorded loans and missing proof. It provides an accurate ledger where both parties confirm transactions using verifiable digital signatures.',
    caseStudySubIntro:
      'Built with an offline-first architecture so users can record transactions anywhere, automatically syncing securely across devices once reconnected.',
    lessonTitle: 'Trust in financial apps starts with clarity and verification',
    lessonBody:
      'Combining a 3-second recording flow with cryptographic signature verification and offline reliability turns a simple ledger into a dependable daily tool.',
    phoneScreens: [
      {
        ...PROJECTS[0].phoneScreens[0],
        badge: 'Ledger',
        title: 'Debt Overview',
        subtitle: 'Clear tracking of receivables and payables',
        metric: 'Instant Proof',
      },
      {
        ...PROJECTS[0].phoneScreens[1],
        badge: 'Security',
        title: 'Digital Signature',
        subtitle: 'Two-party confirmation preventing tampering',
        metric: 'Verified ✓',
      },
      {
        ...PROJECTS[0].phoneScreens[2],
        badge: 'Offline Mode',
        title: 'Auto Sync',
        subtitle: 'Instant local persistence across devices',
        metric: 'Offline Ready',
      },
    ],
    sections: [
      {
        kicker: 'THE CONCEPT',
        headline: 'Protecting financial trust with a clean, verifiable interface',
        paragraphs: [
          'Deen replaces fragile paper notes with a structured digital ledger where every entry is signed and verifiable by both parties.',
        ],
        layout: 'full-bleed',
        stageBg: '#F3F1ED',
        caption: 'Deen main interface and transaction tracking dashboard.',
      },
      {
        kicker: 'OFFLINE & SECURITY',
        headline: 'Reliable recording offline with conflict-free synchronization',
        paragraphs: [
          'Local storage guarantees uninterrupted operation even in low-connectivity environments, syncing cleanly as soon as network access returns.',
        ],
        layout: 'three-phones',
        stageBg: '#E6E2DA',
        caption: 'Signature confirmation, verification, and sync flows.',
      },
    ],
  },
  {
    ...PROJECTS[1],
    title: 'KINGDOMS',
    subtitleTag: 'KINGDOMS · Medieval Strategy Simulation',
    description:
      'A medieval kingdom strategy and simulation game centered on city building, population jobs, economy balancing, factions, and multiplayer expansion.',
    category: 'Game Design & Simulation',
    status: 'Personal · Expanding',
    role: 'Game Designer & Systems Developer',
    roleList: [
      'Economy & Resource Systems',
      'Population & Job Logic',
      'Strategy UI & Controls',
      'Multiplayer Architecture Prep',
    ],
    client: 'Personal Project · Amjad Alturki (Ken)',
    credits: 'Game Systems & Simulation Engineering',
    caseStudyHeadline: 'A deep medieval economy and faction simulation built for scale',
    caseStudyIntro:
      'KINGDOMS delivers a strategic sandbox where players build cities from the ground up—assigning citizens to jobs, managing production chains, balancing taxes, and navigating faction diplomacy.',
    caseStudySubIntro:
      'The simulation core is decoupled from the UI layer to support scaling from solo play into competitive multiplayer.',
    lessonTitle: 'System balance is the soul of strategy games',
    lessonBody:
      'Designing interconnected formulas between production, consumption, and citizen morale requires continuous iteration to keep gameplay rewarding.',
    phoneScreens: [
      {
        ...PROJECTS[1].phoneScreens[0],
        badge: 'City Management',
        title: 'Kingdom Builder',
        subtitle: 'Plan districts and vital resource chains',
        metric: 'Live Sim',
      },
      {
        ...PROJECTS[1].phoneScreens[1],
        badge: 'Economy & Jobs',
        title: 'Workforce Engine',
        subtitle: 'Assign roles and balance food & taxation',
        metric: 'Dynamic Balance',
      },
      {
        ...PROJECTS[1].phoneScreens[2],
        badge: 'Factions',
        title: 'Multiplayer Ready',
        subtitle: 'Expand influence and forge alliances',
        metric: 'Multiplayer',
      },
    ],
    sections: [
      {
        kicker: 'SIMULATION CORE',
        headline: 'An interconnected economy reacting to every strategic choice',
        paragraphs: [
          'Every structure and job assignment in KINGDOMS directly impacts supply chains and population stability.',
        ],
        layout: 'full-bleed',
        stageBg: '#F4F4F6',
        caption: 'KINGDOMS interface showcasing resource and faction management.',
      },
      {
        kicker: 'MULTIPLAYER VISION',
        headline: 'Modular state architecture ready for shared worlds',
        paragraphs: [
          'Separating simulation logic from rendering allows smooth state synchronization for future multiplayer alliances and rivalries.',
        ],
        layout: 'three-phones',
        stageBg: '#F8DDE3',
        caption: 'Management, economy, and faction views.',
      },
    ],
  },
  {
    ...PROJECTS[2],
    title: 'StudentHub AI',
    subtitleTag: 'STUDENTHUB · AI Academic Workspace',
    description:
      'A student productivity platform for organizing coursework and deadlines, featuring an integrated Gemini AI study assistant.',
    category: 'AI Productivity Platform',
    status: 'Personal · Completed',
    role: 'Full-Stack Designer & Developer',
    roleList: [
      'Academic UX Research & Design',
      'Task & Deadline Workspace',
      'Gemini AI Integration',
      'Workflow & Data Structuring',
    ],
    client: 'Personal Project · Amjad Alturki (Ken)',
    credits: 'UI/UX, Frontend & Gemini AI Integration',
    caseStudyHeadline: 'Unifying student task management with context-aware Gemini AI',
    caseStudyIntro:
      'StudentHub AI reduces academic overwhelm by bringing schedules, assignments, and deadlines into one calm dashboard paired with an AI assistant.',
    caseStudySubIntro:
      'Powered by Gemini, students can break down complex projects into actionable steps, summarize concepts, and plan exam revision.',
    lessonTitle: 'AI is most valuable when embedded directly in the workflow',
    lessonBody:
      'Connecting the AI assistant to the student’s actual deadlines and courses multiplies daily productivity.',
    phoneScreens: [
      {
        ...PROJECTS[2].phoneScreens[0],
        badge: 'Task Hub',
        title: 'Courses & Deadlines',
        subtitle: 'Track priorities and upcoming submissions',
        metric: 'Smart Focus',
      },
      {
        ...PROJECTS[2].phoneScreens[1],
        badge: 'Gemini AI',
        title: 'Study Assistant',
        subtitle: 'Summarize lectures and generate study plans',
        metric: 'Gemini Powered',
      },
      {
        ...PROJECTS[2].phoneScreens[2],
        badge: 'Weekly Plan',
        title: 'Progress Tracker',
        subtitle: 'Clear visibility across all enrolled subjects',
        metric: 'Seamless UX',
      },
    ],
    sections: [
      {
        kicker: 'ACADEMIC WORKFLOW',
        headline: 'A distraction-free workspace built for daily student focus',
        paragraphs: [
          'Visual clutter is minimized so students see today’s priorities first, categorized by course and urgency.',
        ],
        layout: 'full-bleed',
        stageBg: '#F3F1ED',
        caption: 'StudentHub AI dashboard and Gemini assistant panel.',
      },
      {
        kicker: 'GEMINI INTEGRATION',
        headline: 'Turning large syllabi into step-by-step study plans',
        paragraphs: [
          'Gemini integration helps students clarify difficult topics and organize revision schedules before exams.',
        ],
        layout: 'split-screens',
        stageBg: '#FAF096',
        caption: 'AI study planning and schedule management.',
      },
    ],
  },
  {
    ...PROJECTS[3],
    title: 'Puna+',
    subtitleTag: 'PUNA+ · University E-Learning LMS',
    description:
      'A university-grade e-learning platform rivaling Moodle in capability, paired with a custom modern UI/UX and modular academic extensions.',
    category: 'Enterprise LMS Platform',
    status: 'Personal · Complete System',
    role: 'UI/UX Engineer & Platform Developer',
    roleList: [
      'Modern LMS Experience Design',
      'Responsive Student & Faculty Portals',
      'Modular Course & Grading Extensions',
      'Role-Based Access & Performance',
    ],
    client: 'Personal Project · Amjad Alturki (Ken)',
    credits: 'Product Design, Frontend & LMS Architecture',
    caseStudyHeadline: 'Reimagining university LMS platforms with speed and modern craft',
    caseStudyIntro:
      'Puna+ delivers the institutional depth of traditional LMS platforms like Moodle while replacing dated interfaces with a fast, intuitive experience for students and faculty.',
    caseStudySubIntro:
      'Includes course management, assignments, assessments, multi-role permissions, and custom functional plugins tailored for colleges.',
    lessonTitle: 'Powerful enterprise tools do not have to feel cluttered',
    lessonBody:
      'Streamlining access to lectures, assignments, and grades dramatically boosts adoption among both students and professors.',
    phoneScreens: [
      {
        ...PROJECTS[3].phoneScreens[0],
        badge: 'Student Portal',
        title: 'Courses & Content',
        subtitle: 'Fast access to lectures, files, and quizzes',
        metric: 'Modern UI',
      },
      {
        ...PROJECTS[3].phoneScreens[1],
        badge: 'Faculty Tools',
        title: 'Grading & Tasks',
        subtitle: 'Efficient tools to evaluate submissions',
        metric: 'Full LMS',
      },
      {
        ...PROJECTS[3].phoneScreens[2],
        badge: 'Access Control',
        title: 'College Admin',
        subtitle: 'Granular permissions across departments',
        metric: 'Multi-Role ✓',
      },
    ],
    sections: [
      {
        kicker: 'MODERN LMS',
        headline: 'Institutional power with bilingual Arabic & English polish',
        paragraphs: [
          'Puna+ balances deep academic features with crisp visual hierarchy across every screen.',
        ],
        layout: 'three-phones',
        stageBg: '#C5284D',
        caption: 'Student, instructor, and course views in Puna+.',
      },
      {
        kicker: 'EXTENSIBILITY',
        headline: 'Modular plugins adapting to each university’s regulations',
        paragraphs: [
          'The architecture supports adding attendance, grading, and analytics modules without destabilizing the core.',
        ],
        layout: 'full-bleed',
        stageBg: '#EAF2F5',
        caption: 'Main Puna+ university e-learning interface.',
      },
    ],
  },
  {
    ...PROJECTS[4],
    title: 'Sijil',
    subtitleTag: 'SIJIL · National Graduation Archive',
    description:
      'An electronic archive for university graduation projects featuring search, file management, user accounts, approvals, analytics, and multi-institution support.',
    category: 'Academic Archive & Search',
    status: 'Personal · Completed',
    role: 'Systems Analyst & Full-Stack Developer',
    roleList: [
      'Approval Workflow Analysis',
      'Search & Archive UI Design',
      'Multi-Institution Permissions',
      'Document & Analytics Management',
    ],
    client: 'Personal Project · Amjad Alturki (Ken)',
    credits: 'Systems Analysis, Design & Development',
    caseStudyHeadline: 'Preserving university research in a unified national archive',
    caseStudyIntro:
      'Sijil prevents lost theses and duplicated graduation ideas by centralizing projects, documents, and supervisor approvals in one searchable repository.',
    caseStudySubIntro:
      'Supports multi-institution tenancy, account management, advanced filtering, and executive analytics.',
    lessonTitle: 'Structured archiving turns files into living institutional memory',
    lessonBody:
      'A clear supervisor approval pipeline ensures every published project is verified and discoverable.',
    phoneScreens: [
      {
        ...PROJECTS[4].phoneScreens[0],
        badge: 'Smart Search',
        title: 'Explore Projects',
        subtitle: 'Filter by major, university, and year',
        metric: 'Indexed',
      },
      {
        ...PROJECTS[4].phoneScreens[1],
        badge: 'Approvals',
        title: 'Review Pipeline',
        subtitle: 'Supervisor verification and document control',
        metric: 'Verified',
      },
      {
        ...PROJECTS[4].phoneScreens[2],
        badge: 'Analytics',
        title: 'Multi-Institution',
        subtitle: 'Independent college management & stats',
        metric: 'Multi-Tenant',
      },
    ],
    sections: [
      {
        kicker: 'MULTI-INSTITUTION',
        headline: 'One unified platform respecting each university’s autonomy',
        paragraphs: [
          'Role isolation allows each institution to manage its own projects and reviewers while enabling public discovery of approved work.',
        ],
        layout: 'three-phones',
        stageBg: '#EAE6DF',
        caption: 'Search, approval workflow, and institution analytics in Sijil.',
      },
      {
        kicker: 'ARCHIVAL INTEGRITY',
        headline: 'Complete organization of abstracts, files, and team credits',
        paragraphs: [
          'Stores reference documents linked to student teams, supervisors, and graduation cohorts.',
        ],
        layout: 'split-screens',
        stageBg: '#F5F3EF',
        caption: 'Archive listing and project detail layout.',
      },
    ],
  },
  {
    ...PROJECTS[5],
    title: 'Ken Portfolio',
    subtitleTag: 'KEN · Digital Identity & Showcase',
    description:
      'My personal portfolio presenting my identity as a software developer and cybersecurity student with cinematic motion and shared transitions.',
    category: 'Interactive Web & Motion',
    status: 'Live · Production',
    role: 'Sole Designer & Developer',
    roleList: [
      'Motion Physics & Shared Transitions',
      'Bilingual RTL/LTR Engineering',
      'GPU-Composited Performance',
      'Security Hardening (CSP & HSTS)',
    ],
    client: 'Personal Brand · Amjad Alturki (Ken)',
    credits: 'React 19, TypeScript, Motion & Tailwind CSS',
    caseStudyHeadline: 'Cinematic web engineering built on 60 FPS GPU motion',
    caseStudyIntro:
      'Ken Portfolio goes beyond a static resume, pairing a skewed 3D project theater with an interactive personal showcase of experience, skills, and direct contact.',
    caseStudySubIntro:
      'Engineered with WebP assets, bilingual AR/EN switching, Web3Forms integration, and strict HTTP security headers.',
    lessonTitle: 'Smooth performance is an essential part of visual craft',
    lessonBody:
      'Animating GPU-composited transforms and opacity keeps transitions silky across desktop and mobile.',
    phoneScreens: [
      {
        ...PROJECTS[5].phoneScreens[0],
        badge: 'Hero Scene',
        title: 'Rocket Launch',
        subtitle: 'Synchronized clouds and mouse parallax',
        metric: '60 FPS',
      },
      {
        ...PROJECTS[5].phoneScreens[1],
        badge: 'Project Theater',
        title: 'Shared Transitions',
        subtitle: 'Smooth navigation across 8 real projects',
        metric: 'GPU Composited',
      },
      {
        ...PROJECTS[5].phoneScreens[2],
        badge: 'Identity',
        title: 'Amjad · Ken',
        subtitle: 'Development, Analysis & Cybersecurity',
        metric: 'AR / EN ✓',
      },
    ],
    sections: [
      {
        kicker: 'MOTION ENGINEERING',
        headline: 'Non-linear spring curves giving interfaces natural weight',
        paragraphs: [
          'Custom easing and spring physics connect cards seamlessly into full case study narratives.',
        ],
        layout: 'three-phones',
        stageBg: '#C5284D',
        caption: 'Ken Portfolio scenes and interactive cards.',
      },
      {
        kicker: 'BILINGUAL CRAFT',
        headline: 'Seamless RTL Arabic and LTR English support',
        paragraphs: [
          'Typography, spacing, and directional animations adapt cleanly between Arabic and English.',
        ],
        layout: 'full-bleed',
        stageBg: '#F7F7F7',
        caption: 'Live Hero showcase of Ken Portfolio.',
      },
    ],
  },
  {
    ...PROJECTS[6],
    title: 'Colcon',
    subtitleTag: 'COLCON · AI Call Center System',
    description:
      'An enterprise call-center and customer service platform organizing calls, tracking agent performance, and automating replies with AI — by Colcon.',
    category: 'Enterprise & AI System',
    status: 'Production Prep · 70%',
    role: 'Co-Founder & Backend/System Developer',
    roleList: [
      'Call Center Backend Engine',
      'Call Tracking & Agent Analytics',
      'AI Automated Response Integration',
      'Commercial Market Readiness (70%)',
    ],
    client: 'Colcon · Partnership with Anas Alturki',
    credits: 'Amjad Alturki & Anas Alturki · Colcon',
    caseStudyHeadline: 'Engineering the backend core and AI call-center platform at Colcon',
    caseStudyIntro:
      'Co-founded Colcon with Anas Alturki, where I architected and built the Colcon call-center system to streamline customer support operations and agent efficiency.',
    caseStudySubIntro:
      'Delivered the backend processing engine, AI auto-responder integration, and operational readiness to 70% toward market launch.',
    lessonTitle: 'Operational platforms demand rock-solid backend reliability',
    lessonBody:
      'For live call-center teams, predictable backend processing and fast AI triage directly define customer satisfaction.',
    phoneScreens: [
      {
        ...PROJECTS[6].phoneScreens[0],
        badge: 'Call Routing',
        title: 'Smart Queues',
        subtitle: 'Organize incoming calls and customer tickets',
        metric: 'Full Coverage',
      },
      {
        ...PROJECTS[6].phoneScreens[1],
        badge: 'AI Automation',
        title: 'AI Auto-Reply',
        subtitle: 'Resolve routine inquiries and cut wait times',
        metric: 'AI Powered',
      },
      {
        ...PROJECTS[6].phoneScreens[2],
        badge: 'Analytics',
        title: 'Agent Metrics',
        subtitle: 'Monitor response speed and service quality',
        metric: '70% Ready',
      },
    ],
    sections: [
      {
        kicker: 'BACKEND ARCHITECTURE',
        headline: 'A resilient backend core for real-time call-center workflows',
        paragraphs: [
          'Engineered to handle customer tickets, call logs, and performance reporting reliably for commercial deployment.',
        ],
        layout: 'full-bleed',
        stageBg: '#F4EBE6',
        caption: 'Colcon call-center management interface.',
      },
      {
        kicker: 'AI AUTOMATION',
        headline: 'Reducing agent workload with intelligent automated responses',
        paragraphs: [
          'AI triage handles initial customer questions and routes complex cases efficiently.',
        ],
        layout: 'three-phones',
        stageBg: '#F3F1ED',
        caption: 'Tracking, AI automation, and analytics in Colcon.',
      },
    ],
  },
  {
    ...PROJECTS[7],
    title: 'Nuqta',
    subtitleTag: 'NUQTA · Point of Sale & Inventory',
    description:
      'A retail Point-of-Sale system for managing sales, products, inventory, and invoices in one unified workspace.',
    category: 'Commercial POS System',
    status: 'Personal · Completed',
    role: 'End-to-End Designer & Developer',
    roleList: [
      'Fast Cashier (POS) Interface',
      'Product & Inventory Management',
      'Invoicing & Transaction Logs',
      'Daily Usability Optimization',
    ],
    client: 'Personal Project · Amjad Alturki (Ken)',
    credits: 'Design & Development · Nuqta POS',
    caseStudyHeadline: 'Unifying checkout speed, inventory, and invoicing in one clean POS',
    caseStudyIntro:
      'Nuqta empowers retail stores and businesses with a fast, intuitive checkout interface directly linked to real-time inventory.',
    caseStudySubIntro:
      'Consolidates product catalogs, stock alerts, invoice generation, and transaction history in one organized dashboard.',
    lessonTitle: 'Checkout speed is the #1 metric in retail POS design',
    lessonBody:
      'Minimizing clicks per invoice and surfacing stock levels instantly makes a tangible difference during peak store hours.',
    phoneScreens: [
      {
        ...PROJECTS[7].phoneScreens[0],
        badge: 'Point of Sale',
        title: 'Fast Checkout',
        subtitle: 'Streamlined cashier flow for items & discounts',
        metric: 'High Speed',
      },
      {
        ...PROJECTS[7].phoneScreens[1],
        badge: 'Inventory',
        title: 'Live Stock',
        subtitle: 'Automatic deduction and low-stock alerts',
        metric: 'Real-Time',
      },
      {
        ...PROJECTS[7].phoneScreens[2],
        badge: 'Reports',
        title: 'Sales & Invoices',
        subtitle: 'Daily and monthly transaction summaries',
        metric: 'Unified Hub',
      },
    ],
    sections: [
      {
        kicker: 'POS EFFICIENCY',
        headline: 'A cashier screen engineered for speed and fewer input errors',
        paragraphs: [
          'Key actions are positioned for rapid item selection and one-tap invoice completion.',
        ],
        layout: 'three-phones',
        stageBg: '#C5284D',
        caption: 'Checkout, inventory, and reporting flows in Nuqta.',
      },
      {
        kicker: 'UNIFIED DATA',
        headline: 'Instant sync between sales, stock counts, and invoices',
        paragraphs: [
          'Every completed sale updates inventory and financial logs immediately.',
        ],
        layout: 'full-bleed',
        stageBg: '#F4F7FA',
        caption: 'Main Nuqta POS interface.',
      },
    ],
  },
];

export const getProjects = (lang: 'ar' | 'en'): PortfolioProject[] =>
  lang === 'en' ? PROJECTS_EN : PROJECTS;
