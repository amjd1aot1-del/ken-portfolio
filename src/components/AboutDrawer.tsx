import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useMotionValue,
  useSpring,
  useTransform,
  animate,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Phone,
  Menu,
  Sparkles,
  Play,
  Plus,
  Heart,
  Bookmark,
  Send,
  Compass,
  Flag,
  Triangle,
  X,
  Check,
  Layers,
  Cpu,
  ExternalLink,
  FileText,
  Globe,
} from 'lucide-react';
import { getProjects } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { HeroRocket, HeroClouds } from './HeroRocket';

interface PersonalHomeProps {
  onGoToProjects: () => void;
}

interface SkillCardItem {
  id: string;
  title: string;
  tag: string;
  hoverColor: string;
  description: string;
}

const SKILLS_GRID: SkillCardItem[] = [
  {
    id: 'react',
    title: 'React & Next.js',
    tag: 'هندسة الواجهات',
    hoverColor: '#5B9A68',
    description:
      'بناء تطبيقات ويب معمارية سريعة وقابلة للتوسع مع إدارة حالة متقدمة.',
  },
  {
    id: 'motion',
    title: 'Motion Physics',
    tag: 'حركة وانتقالات',
    hoverColor: '#E57373',
    description:
      'تصميم انتقالات مشتركة (Shared Elements) وفيزياء نوابض بسرعة 60 إطاراً/ثانية.',
  },
  {
    id: 'webgl',
    title: 'Three.js & WebGL',
    tag: 'تجارب ثلاثية الأبعاد',
    hoverColor: '#4F46E5',
    description:
      'دمج المشاهد ثلاثية الأبعاد والـ Shaders التفاعلية مباشرة داخل المتصفح.',
  },
  {
    id: 'uiux',
    title: 'UI / UX Design',
    tag: 'تصميم التجربة',
    hoverColor: '#EA6E6E',
    description:
      'تحويل المتطلبات المعقدة إلى مسارات مستخدم بديهية وواجهات صافية.',
  },
  {
    id: 'designsystems',
    title: 'Design Systems',
    tag: 'أنظمة التصميم',
    hoverColor: '#689F77',
    description:
      'تأسيس مكتبات مكونات موحدة ودليل ألوان وخطوط متكامل للفرق التقنية.',
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    tag: 'كود نظيف وآمن',
    hoverColor: '#2563EB',
    description:
      'كتابة كود برمجي موثوق، منظم، وسهل الصيانة للمشاريع الكبرى.',
  },
  {
    id: 'tailwind',
    title: 'Tailwind & CSS',
    tag: 'تصميم متجاوب',
    hoverColor: '#0D9488',
    description:
      'بناء تخطيطات دقيقة، متجاوبة، وعالية الأداء على كافة أحجام الشاشات.',
  },
  {
    id: 'prototyping',
    title: 'Interactive Prototypes',
    tag: 'النمذجة الحية',
    hoverColor: '#D97706',
    description:
      'اختبار الأفكار والحركات التفاعلية بنماذج حية قبل كتابة كود الإنتاج.',
  },
  {
    id: 'artdirection',
    title: 'Creative Direction',
    tag: 'الإخراج الفني',
    hoverColor: '#5E5044',
    description:
      'صياغة هوية بصرية متفردة تجمع بين فخامة الألوان، الخطوط، والإضاءة.',
  },
  {
    id: 'performance',
    title: 'Web Performance',
    tag: 'تحسين الأداء',
    hoverColor: '#7C3AED',
    description:
      'ضمان سرعة التحميل وسلاسة التمرير دون أي تقطيع (Zero Jank).',
  },
  {
    id: 'mobile',
    title: 'Mobile Experiences',
    tag: 'تطبيقات الجوال',
    hoverColor: '#E11D48',
    description:
      'تصميم إيماءات لمس طبيعية وتجارب مخصصة لشاشات الهواتف الذكية.',
  },
  {
    id: 'fullstack',
    title: 'Node & Cloud APIs',
    tag: 'تكامل الأنظمة',
    hoverColor: '#334155',
    description:
      'ربط الواجهات التفاعلية بقواعد البيانات والخدمات السحابية بكفاءة.',
  },
];

interface ExperienceMilestoneNode {
  id: string;
  icon: 'camp' | 'peak' | 'flag';
  title: string;
  subtitle: string;
  detail: string;
  elevationClass: string;
}

interface ExperienceStation {
  id: string;
  title: string;
  authorOrOrg: string;
  period: string;
  roleSummary: string;
  imageUrl: string;
  avatarGrad: string;
  accentColor: string;
  nodes: ExperienceMilestoneNode[];
}

const EXPERIENCE_STATIONS: ExperienceStation[] = [
  {
    id: 'exp-1',
    title: 'شركة كولكون (Colcon)',
    authorOrOrg: 'شريك ومطور نظام · 2026 — الآن',
    period: 'يوليو 2026 — الآن',
    roleSummary:
      'شريك في تأسيس شركة كولكون مع أنس التركي؛ طورت نظام كولكون (Colcon) للكول سنتر وجهزت المحرك الخلفي للعمل في السوق بنسبة 70%.',
    imageUrl: '/images/projects/cocoon.webp',
    avatarGrad: 'from-[#F28B8B] via-[#F7A8A8] to-[#94B48B]',
    accentColor: '#EA6E6E',
    nodes: [
      {
        id: 'n1',
        icon: 'camp',
        title: 'الشراكة والتأسيس',
        subtitle: 'كولكون · Colcon',
        detail:
          'تأسيس شركة متخصصة في أنظمة مراكز الاتصال والحلول البرمجية المخصصة بالشراكة مع أنس التركي.',
        elevationClass: 'md:translate-y-4',
      },
      {
        id: 'n2',
        icon: 'peak',
        title: 'تطوير نظام Colcon',
        subtitle: 'المحرك الخلفي والرد الآلي',
        detail:
          'بناء المحرك الخلفي لنظام الكول سنتر ودمج الرد الآلي بالذكاء الاصطناعي وإدارة الأداء.',
        elevationClass: 'md:-translate-y-3',
      },
      {
        id: 'n3',
        icon: 'flag',
        title: 'جاهزية السوق 70%',
        subtitle: 'نحو الإطلاق التجاري',
        detail:
          'إعداد وتجهيز البنية التشغيلية للنظام ليكون جاهزاً للعمل الفعلي في السوق بنسبة 70%.',
        elevationClass: 'md:translate-y-2',
      },
    ],
  },
  {
    id: 'exp-2',
    title: 'شركة مزايا للأنظمة',
    authorOrOrg: 'تسويق ودعم فني · 2023 — الآن',
    period: '2023 — حتى الآن',
    roleSummary:
      'العمل في التسويق والدعم الفني للنظام المحاسبي، استقطاب العملاء، والمشاركة التطبيقية في فهم وهيكلة الكود.',
    imageUrl: '/images/projects/nuqta.webp',
    avatarGrad: 'from-[#94B48B] via-[#7AA370] to-[#F28B8B]',
    accentColor: '#7AA370',
    nodes: [
      {
        id: 'n1',
        icon: 'camp',
        title: 'جلب العملاء والتسويق',
        subtitle: 'النظام المحاسبي',
        detail:
          'التواصل مع المنشآت التجارية وفهم احتياجاتها لتقديم حلول النظام المحاسبي واستقطاب عملاء جدد.',
        elevationClass: 'md:translate-y-4',
      },
      {
        id: 'n2',
        icon: 'peak',
        title: 'الدعم الفني المباشر',
        subtitle: 'شركة مزايا · 2023 — الآن',
        detail:
          'متابعة العملاء وحل المشكلات التشغيلية اليومية وضمان استقرار تجربتهم مع النظام.',
        elevationClass: 'md:-translate-y-3',
      },
      {
        id: 'n3',
        icon: 'flag',
        title: 'خبرة برمجية عملية',
        subtitle: 'التعلم من بيئة الإنتاج',
        detail:
          'المشاركة البسيطة في الكود لأغراض تعليمية وفهم طريقة عمل الأنظمة المحاسبية على أرض الواقع.',
        elevationClass: 'md:translate-y-2',
      },
    ],
  },
  {
    id: 'exp-3',
    title: 'تطوير المنصات التعليمية',
    authorOrOrg: 'تطوير شخصي · Puna+ & سِجل',
    period: '2024 — 2025',
    roleSummary:
      'تحليل وتصميم وتطوير منصات جامعية متكاملة مثل Puna+ ونظام الأرشيف الوطني لمشاريع التخرج (سِجل).',
    imageUrl: '/images/projects/puna.webp',
    avatarGrad: 'from-[#F28B8B] via-[#E57373] to-[#94B48B]',
    accentColor: '#E57373',
    nodes: [
      {
        id: 'n1',
        icon: 'camp',
        title: 'منصة Puna+',
        subtitle: 'تعليم إلكتروني LMS',
        detail:
          'بناء منصة تعليم إلكتروني جامعية بمستوى عالمي وواجهة مخصصة تنافس الأنظمة التقليدية.',
        elevationClass: 'md:translate-y-4',
      },
      {
        id: 'n2',
        icon: 'peak',
        title: 'الأرشيف الوطني سِجل',
        subtitle: 'تعدد المؤسسات والموافقات',
        detail:
          'نظام لأرشفة مشاريع التخرج والبحث عنها وإدارة الحسابات والملفات والموافقات الجامعية.',
        elevationClass: 'md:-translate-y-3',
      },
      {
        id: 'n3',
        icon: 'flag',
        title: 'StudentHub AI',
        subtitle: 'مساعد دراسي بـ Gemini',
        detail:
          'تنظيم مهام وواجبات الطلاب مع مساعد ذكي مبني على Gemini لتسهيل الاحتياجات الأكاديمية.',
        elevationClass: 'md:translate-y-2',
      },
    ],
  },
  {
    id: 'exp-4',
    title: 'الأمن السيبراني والتطبيقات',
    authorOrOrg: 'طالب مستوى 3 · أمن معلومات',
    period: 'الدراسة والتطبيق',
    roleSummary:
      'توظيف مفاهيم الأمن السيبراني وأمن المعلومات في تطوير تطبيقات موثوقة مثل تطبيق دَين (Deen) بالتوقيع الرقمي.',
    imageUrl: '/images/projects/deen.webp',
    avatarGrad: 'from-[#94B48B] via-[#A7C49E] to-[#E57373]',
    accentColor: '#689F77',
    nodes: [
      {
        id: 'n1',
        icon: 'camp',
        title: 'التخصص الأكاديمي',
        subtitle: 'أمن سيبراني · مستوى 3',
        detail:
          'دراسة مبادئ أمن الشبكات، التشفير، وحماية الأنظمة والتطبيقات مع تطبيقها عملياً في المشاريع.',
        elevationClass: 'md:translate-y-4',
      },
      {
        id: 'n2',
        icon: 'peak',
        title: 'تطبيق دَين (Deen)',
        subtitle: 'التوقيع الرقمي والتحقق',
        detail:
          'تطوير تطبيق لإدارة الديون يؤكد المعاملات بالتوقيع الرقمي ويعمل دون إنترنت مع المزامنة.',
        elevationClass: 'md:-translate-y-3',
      },
      {
        id: 'n3',
        icon: 'flag',
        title: 'حماية البيانات',
        subtitle: 'تحليل الثغرات والصلاحيات',
        detail:
          'مراعاة التحقق من سلامة البيانات وإدارة الصلاحيات في كافة الأنظمة المطورة.',
        elevationClass: 'md:translate-y-2',
      },
    ],
  },
  {
    id: 'exp-5',
    title: 'الألعاب والواجهات التفاعلية',
    authorOrOrg: 'تطوير شخصي · KINGDOMS & Ken',
    period: '2024 — 2026',
    roleSummary:
      'بناء لعبة KINGDOMS الاستراتيجية وتطوير الموقع الشخصي Ken Portfolio بتجربة سينمائية وحركة فيزيائية.',
    imageUrl: '/images/projects/kingdoms.webp',
    avatarGrad: 'from-[#F7A8A8] via-[#EA6E6E] to-[#94B48B]',
    accentColor: '#EA6E6E',
    nodes: [
      {
        id: 'n1',
        icon: 'camp',
        title: 'محاكاة الممالك',
        subtitle: 'لعبة KINGDOMS',
        detail:
          'تصميم أنظمة السكان، الوظائف، الاقتصاد، والفصائل في عالم من العصور الوسطى.',
        elevationClass: 'md:translate-y-4',
      },
      {
        id: 'n2',
        icon: 'peak',
        title: 'هندسة الواجهات',
        subtitle: 'Motion & UI/UX',
        detail:
          'تصميم واجهات سريعة وتجارب مستخدم متقنة بسرعة 60 إطاراً/ثانية في React وTypeScript.',
        elevationClass: 'md:-translate-y-3',
      },
      {
        id: 'n3',
        icon: 'flag',
        title: 'نظام نُقطة POS',
        subtitle: 'إدارة المتاجر والمخزون',
        detail:
          'بناء واجهة نقاط بيع عملية لتنظيم المبيعات والفواتير والمخزون في مكان واحد.',
        elevationClass: 'md:translate-y-2',
      },
    ],
  },
];

// Elastic, fluid ease-out curves matching the user's description and video
const ELASTIC_SMOOTH_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];
const EASE_OUT_SETTLE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CARD_EXPAND_SPRING = {
  type: 'spring' as const,
  stiffness: 175,
  damping: 26,
  mass: 0.78,
  restDelta: 0.0005,
};

const CAROUSEL_SLIDE_TRANSITION = {
  type: 'spring' as const,
  stiffness: 175,
  damping: 26,
  mass: 0.78,
  restDelta: 0.0005,
};

const CASE_CARD_SPRING = {
  type: 'spring' as const,
  stiffness: 82,
  damping: 21,
  mass: 0.92,
  restDelta: 0.0005,
};

const SKILLS_GRID_EN: SkillCardItem[] = [
  { id: 'react', title: 'React & Next.js', tag: 'Frontend Architecture', hoverColor: '#5B9A68', description: 'Building fast, scalable web applications with clean state architecture.' },
  { id: 'motion', title: 'Motion Physics', tag: 'Transitions & 60 FPS', hoverColor: '#E57373', description: 'Crafting shared element transitions and spring physics at 60 FPS.' },
  { id: 'webgl', title: 'Three.js & WebGL', tag: '3D Experiences', hoverColor: '#4F46E5', description: 'Integrating interactive 3D scenes and shaders directly in the browser.' },
  { id: 'uiux', title: 'UI / UX Design', tag: 'Experience Design', hoverColor: '#EA6E6E', description: 'Turning complex workflows into intuitive user journeys and clean interfaces.' },
  { id: 'designsystems', title: 'Design Systems', tag: 'Component Libraries', hoverColor: '#689F77', description: 'Establishing unified component libraries, tokens, and typography systems.' },
  { id: 'typescript', title: 'TypeScript', tag: 'Type-Safe Code', hoverColor: '#2563EB', description: 'Writing reliable, maintainable, strongly-typed production code.' },
  { id: 'tailwind', title: 'Tailwind & CSS', tag: 'Responsive Layouts', hoverColor: '#0D9488', description: 'Building pixel-accurate, responsive layouts across all screen sizes.' },
  { id: 'prototyping', title: 'Interactive Prototypes', tag: 'Live Prototyping', hoverColor: '#D97706', description: 'Validating ideas and motion interactions before production rollout.' },
  { id: 'artdirection', title: 'Creative Direction', tag: 'Visual Identity', hoverColor: '#5E5044', description: 'Shaping cohesive visual identities balancing color, type, and contrast.' },
  { id: 'performance', title: 'Web Performance', tag: 'Zero-Jank Speed', hoverColor: '#7C3AED', description: 'Optimizing asset delivery and GPU-composited rendering for instant loads.' },
  { id: 'mobile', title: 'Mobile Experiences', tag: 'Touch-First UX', hoverColor: '#E11D48', description: 'Designing natural touch gestures and responsive mobile workflows.' },
  { id: 'fullstack', title: 'Node & Cloud APIs', tag: 'Systems & Security', hoverColor: '#334155', description: 'Connecting interfaces with secure backends, sync engines, and APIs.' },
];

const EXPERIENCE_STATIONS_EN: ExperienceStation[] = [
  {
    id: 'exp-1',
    title: 'Colcon',
    authorOrOrg: 'Co-Founder & Developer · 2026 — Present',
    period: 'July 2026 — Present',
    roleSummary: 'Co-founded Colcon with Anas Alturki; engineered the Colcon Call Center system and backend core to 70% market readiness.',
    imageUrl: '/images/projects/cocoon.webp',
    avatarGrad: 'from-[#F28B8B] via-[#F7A8A8] to-[#94B48B]',
    accentColor: '#EA6E6E',
    nodes: [
      { id: 'n1', icon: 'camp', title: 'Co-Founding', subtitle: 'Colcon Partnership', detail: 'Co-founded a specialized software company focused on call-center and custom enterprise systems.', elevationClass: 'md:translate-y-4' },
      { id: 'n2', icon: 'peak', title: 'Colcon System', subtitle: 'Backend & AI Core', detail: 'Built the call-center backend engine with AI automated response and agent analytics.', elevationClass: 'md:-translate-y-3' },
      { id: 'n3', icon: 'flag', title: '70% Market Ready', subtitle: 'Commercial Launch', detail: 'Prepared operational workflows and infrastructure to 70% readiness for market deployment.', elevationClass: 'md:translate-y-2' },
    ],
  },
  {
    id: 'exp-2',
    title: 'Mazaya Systems',
    authorOrOrg: 'Marketing & Tech Support · 2023 — Present',
    period: '2023 — Present',
    roleSummary: 'Client acquisition and technical support for commercial accounting software, plus hands-on learning in production code.',
    imageUrl: '/images/projects/nuqta.webp',
    avatarGrad: 'from-[#94B48B] via-[#7AA370] to-[#F28B8B]',
    accentColor: '#7AA370',
    nodes: [
      { id: 'n1', icon: 'camp', title: 'Client Acquisition', subtitle: 'Accounting Suite', detail: 'Onboarded commercial businesses and matched their workflows with accounting solutions.', elevationClass: 'md:translate-y-4' },
      { id: 'n2', icon: 'peak', title: 'Technical Support', subtitle: 'Mazaya · 2023 — Present', detail: 'Delivered front-line support and resolved daily operational issues for clients.', elevationClass: 'md:-translate-y-3' },
      { id: 'n3', icon: 'flag', title: 'Code Exposure', subtitle: 'Production Learning', detail: 'Contributed minor code updates for learning and mastered real-world accounting structures.', elevationClass: 'md:translate-y-2' },
    ],
  },
  {
    id: 'exp-3',
    title: 'EdTech Platforms',
    authorOrOrg: 'Personal · Puna+ & Sijil',
    period: '2024 — 2025',
    roleSummary: 'Analyzed, designed, and built university-scale platforms including Puna+ LMS, Sijil Thesis Archive, and StudentHub AI.',
    imageUrl: '/images/projects/puna.webp',
    avatarGrad: 'from-[#F28B8B] via-[#E57373] to-[#94B48B]',
    accentColor: '#E57373',
    nodes: [
      { id: 'n1', icon: 'camp', title: 'Puna+ LMS', subtitle: 'Higher Education', detail: 'Built a modern e-learning platform rivaling Moodle with custom UI/UX and extensions.', elevationClass: 'md:translate-y-4' },
      { id: 'n2', icon: 'peak', title: 'Sijil Archive', subtitle: 'Multi-Institution', detail: 'National graduation project repository with search, file control, and approval flows.', elevationClass: 'md:-translate-y-3' },
      { id: 'n3', icon: 'flag', title: 'StudentHub AI', subtitle: 'Gemini Assistant', detail: 'Academic task planner integrated with Gemini AI to assist students daily.', elevationClass: 'md:translate-y-2' },
    ],
  },
  {
    id: 'exp-4',
    title: 'Cybersecurity & Apps',
    authorOrOrg: 'Level 3 Student · InfoSec',
    period: 'Academic & Applied',
    roleSummary: 'Applying cybersecurity principles and digital signatures in real-world software like Deen and role-isolated platforms.',
    imageUrl: '/images/projects/deen.webp',
    avatarGrad: 'from-[#94B48B] via-[#A7C49E] to-[#E57373]',
    accentColor: '#689F77',
    nodes: [
      { id: 'n1', icon: 'camp', title: 'Academic Focus', subtitle: 'Cybersecurity · Level 3', detail: 'Studying network security, cryptography, and secure application architecture.', elevationClass: 'md:translate-y-4' },
      { id: 'n2', icon: 'peak', title: 'Deen App', subtitle: 'Digital Signatures', detail: 'Offline-first debt ledger verifying transactions with digital signatures and sync.', elevationClass: 'md:-translate-y-3' },
      { id: 'n3', icon: 'flag', title: 'Web Hardening', subtitle: 'CSP & Access Control', detail: 'Enforcing strict CSP, HSTS, and role-based permissions across deployed apps.', elevationClass: 'md:translate-y-2' },
    ],
  },
  {
    id: 'exp-5',
    title: 'Games & Interactive UI',
    authorOrOrg: 'Personal · KINGDOMS & Ken',
    period: '2024 — 2026',
    roleSummary: 'Building KINGDOMS medieval strategy simulation, Nuqta POS, and the cinematic Ken Portfolio.',
    imageUrl: '/images/projects/kingdoms.webp',
    avatarGrad: 'from-[#F7A8A8] via-[#EA6E6E] to-[#94B48B]',
    accentColor: '#EA6E6E',
    nodes: [
      { id: 'n1', icon: 'camp', title: 'KINGDOMS Sim', subtitle: 'Strategy & Economy', detail: 'Designed population jobs, resource economies, and faction diplomacy systems.', elevationClass: 'md:translate-y-4' },
      { id: 'n2', icon: 'peak', title: 'Motion UI', subtitle: '60 FPS Engineering', detail: 'Crafted fluid React & TypeScript interfaces with GPU-composited animations.', elevationClass: 'md:-translate-y-3' },
      { id: 'n3', icon: 'flag', title: 'Nuqta POS', subtitle: 'Retail & Inventory', detail: 'Built a unified Point-of-Sale system for fast checkout, stock, and invoicing.', elevationClass: 'md:translate-y-2' },
    ],
  },
];

const NAV_SECTIONS = [
  { id: 'hero', label: 'الرئيسية', en: 'Home' },
  { id: 'why-us', label: 'لماذا أمجد؟', en: 'Why Us' },
  { id: 'experience', label: 'محطات الخبرة', en: 'Experience' },
  { id: 'skills', label: 'المهارات والأدوات', en: 'Our Experts' },
  { id: 'cases', label: 'دراسات الحالة', en: 'Our Cases' },
  { id: 'contact', label: 'تواصل معي', en: 'Contact' },
];

/**
 * Dynamic Website Scrolling Transition Variants (1:1 Match with Video 00:03 -> 00:06):
 * - Simultaneous vertical slide (`mode="popLayout"`):
 *   When scrolling down (`direction > 0`), the outgoing Hero section slides upward (`0` -> `-88vh`)
 *   carrying the clouds up, while the incoming section's solid `#FFFFFF` White Cover emerges
 *   immediately from right under the clouds (`68vh` -> `0vh`) with its UI elements directly on top of it!
 */
const sectionSlideVariants = {
  enter: () => ({
    y: '52vh',
    opacity: 1,
    zIndex: 30,
  }),
  center: {
    y: '0vh',
    opacity: 1,
    zIndex: 30,
    transition: {
      duration: 0.76,
      ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
    },
  },
  exit: () => ({
    y: '-46vh',
    opacity: 1,
    zIndex: 20,
    transition: {
      duration: 0.7,
      ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
    },
  }),
};

/**
 * Pure GPU-Composited Word-by-Word Illumination (`00:01–00:02`, `00:08–00:09`, `00:13–00:14`):
 * Uses `opacity` + `translate3d(0, y, 0)` on `#18181B` text instead of per-frame `color` interpolation
 * so text glyphs are never re-rasterized on the CPU during the Hero rocket launch!
 */
const WordLightUpHeading: React.FC<{
  text: string;
  className?: string;
  delayOffset?: number;
  stagger?: number;
}> = React.memo(({ text, className = '', delayOffset = 0.15, stagger = 0.085 }) => {
  const words = text.split(' ');
  return (
    <span className={`inline ${className}`}>
      {words.map((w, idx) => (
        <motion.span
          key={`${w}-${idx}`}
          initial={{ opacity: 0.28, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.52,
            delay: delayOffset + idx * stagger,
            ease: ELASTIC_SMOOTH_EASE,
          }}
          className="inline-block me-[0.26em] text-[#18181B] transform-gpu will-change-[transform,opacity]"
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
});

/**
 * Video-accurate live rolling number counter (`00:05–00:07`: `80% -> 94% -> 99%` and `1000 -> 1080 -> 1001`)
 */
const KeyframeCounter: React.FC<{
  keyframes: number[];
  suffix?: string;
  className?: string;
}> = ({ keyframes, suffix = '', className = '' }) => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
    const t1 = window.setTimeout(() => setStepIndex(1), 450);
    const t2 = window.setTimeout(() => setStepIndex(2), 1050);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [keyframes]);

  const currentVal = keyframes[stepIndex] ?? keyframes[keyframes.length - 1];

  return (
    <span className={`inline-flex items-baseline overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentVal}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT_SETTLE }}
          className="inline-block"
        >
          {currentVal}
          {suffix}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export const AboutDrawer: React.FC<PersonalHomeProps> = ({ onGoToProjects }) => {
  const { lang, toggleLang } = useLanguage();
  const isEn = lang === 'en';
  const projects = getProjects(lang);
  const activeSkillsGrid = isEn ? SKILLS_GRID_EN : SKILLS_GRID;
  const activeStations = isEn ? EXPERIENCE_STATIONS_EN : EXPERIENCE_STATIONS;

  // Active full-viewport section index (`0..5`) matching the 6 scenes in the video
  const [activeSection, setActiveSection] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  // Tracks which section index (`0..5`) is currently performing the upward cloud-curtain wipe
  const [wipingSection, setWipingSection] = useState<number | null>(null);
  const isCloudWipingUp = wipingSection === 0;

  // Automatic Hero Reveal Progress (0 -> 1):
  // Animates automatically when entering the Hero section so the clouds rise & part left/right
  // while the rocket launches from hidden below the clouds to the top crest of the pink sphere behind the heading.
  const heroRevealProgress = useMotionValue(0);
  const heroScrollProgress = useMotionValue(0);

  // Giant Pink Sun Sphere rises smoothly from y: 110 to y: 0 synchronized with heroRevealProgress (00:00 -> 00:03)
  const sunRiseY = useTransform(heroRevealProgress, [0, 1], [110, 0]);

  // 3D Mouse Parallax motion values for Hero layers (Sun = slow, Rocket/Blush Clouds = medium, White Clouds = fast)
  const rawHeroMouseX = useMotionValue(0);
  const rawHeroMouseY = useMotionValue(0);
  const heroMouseX = useSpring(rawHeroMouseX, { stiffness: 120, damping: 24, mass: 0.5 });
  const heroMouseY = useSpring(rawHeroMouseY, { stiffness: 120, damping: 24, mass: 0.5 });

  const sunParallaxX = useTransform(heroMouseX, [-1, 1], [-8, 8]);

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      // Avoid synchronous getBoundingClientRect() reflow during animation frames
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      const nx = (e.clientX / w - 0.5) * 2;
      const ny = (e.clientY / h - 0.5) * 2;
      rawHeroMouseX.set(nx);
      rawHeroMouseY.set(ny);
    },
    [rawHeroMouseX, rawHeroMouseY]
  );

  const handleHeroMouseLeave = useCallback(() => {
    rawHeroMouseX.set(0);
    rawHeroMouseY.set(0);
  }, [rawHeroMouseX, rawHeroMouseY]);

  useEffect(() => {
    if (activeSection !== 0) return;

    heroRevealProgress.set(0);
    heroScrollProgress.set(0);

    // Automatic smooth launch (00:00 -> 00:03): rocket ascends from below clouds to top crest while parting clouds
    const controls = animate(heroRevealProgress, 1, {
      duration: 2.6,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => {
      controls.stop();
    };
  }, [activeSection, heroRevealProgress, heroScrollProgress]);

  // Experience Stations carousel state (Section 2)
  const [virtualIdx, setVirtualIdx] = useState<number>(2);
  const [expandedSlot, setExpandedSlot] = useState<number | null>(null);
  const [activeNodeId, setActiveNodeId] = useState<string>('n2');

  // Case Studies preview state (Section 4 — `00:13–00:15`)
  const [casePreviewIdx, setCasePreviewIdx] = useState<number>(0);
  const [caseSlideDir, setCaseSlideDir] = useState<1 | -1>(1);
  const [likedCases, setLikedCases] = useState<Record<string, boolean>>({});

  // Contact form state (Section 5 — `00:16–00:17`)
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formSent, setFormSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Mobile navigation menu & touch-friendly skill selection state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const isMobileViewport = viewportWidth < 640;

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sectionLockRef = useRef<boolean>(false);
  const stageScrollRef = useRef<HTMLDivElement | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartScrollTopRef = useRef<number>(0);
  const didInternalTouchScrollRef = useRef<boolean>(false);
  const touchStartedAtTopRef = useRef<boolean>(true);
  const touchStartedAtBottomRef = useRef<boolean>(false);
  // Strict Stop-at-Boundary Gate refs:
  // Guarantees that scrolling inside a section ALWAYS stops cleanly at the bottom/top boundary first,
  // and only transitions to the next/previous section after the user pauses and scrolls again.
  const sectionEnteredAtRef = useRef<number>(performance.now());
  const lastInternalScrollTimeRef = useRef<number>(0);
  const lastWheelEventTimeRef = useRef<number>(0);
  const lastKnownScrollTopRef = useRef<number>(0);
  const boundaryRestedBottomRef = useRef<boolean>(false);
  const boundaryRestedTopRef = useRef<boolean>(false);
  const overscrollDownAccumRef = useRef<number>(0);
  const overscrollUpAccumRef = useRef<number>(0);

  // Live drag offset for Experience Stations carousel
  const rawDragX = useMotionValue(0);
  const smoothDragX = useSpring(rawDragX, {
    stiffness: 280,
    damping: 30,
    mass: 0.45,
  });
  const dragStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef<boolean>(false);
  const expandedCardRef = useRef<HTMLDivElement | null>(null);

  const closeExpandedCard = useCallback(() => {
    didSwipeRef.current = false;
    setExpandedSlot(null);
  }, []);

  const totalStations = activeStations.length;
  const activeStationIdx =
    ((virtualIdx % totalStations) + totalStations) % totalStations;
  const activeStation = activeStations[activeStationIdx];

  const expandedStationIdx =
    expandedSlot !== null
      ? ((expandedSlot % totalStations) + totalStations) % totalStations
      : null;
  const expandedStation =
    expandedStationIdx !== null
      ? activeStations[expandedStationIdx]
      : null;

  // Unified Section Transition across ALL sections (`0..5`):
  // 1. Outgoing section triggers `setWipingSection(activeSection)`: its content recedes upward while its
  //    multi-layered clouds + 160vh #FFFFFF curtain surge upward (`-78vh`) to cover the viewport (650ms).
  // 2. At 650ms, `setActiveSection(targetIdx)` mounts the next section, which slides upward (`55vh -> 0vh`)
  //    on top of the solid #FFFFFF cover while the cloud crests finish sweeping off the top edge!
  const goToSection = useCallback(
    (targetIdx: number) => {
      if (
        targetIdx < 0 ||
        targetIdx >= NAV_SECTIONS.length ||
        targetIdx === activeSection ||
        sectionLockRef.current
      ) {
        return;
      }

      sectionLockRef.current = true;
      overscrollDownAccumRef.current = 0;
      overscrollUpAccumRef.current = 0;
      boundaryRestedBottomRef.current = false;
      boundaryRestedTopRef.current = false;
      lastInternalScrollTimeRef.current = performance.now();
      const dir = targetIdx > activeSection ? 1 : -1;
      setSlideDirection(dir);
      setExpandedSlot(null);
      setIsMobileMenuOpen(false);

      setWipingSection(activeSection);
      if (activeSection === 0) {
        animate(heroScrollProgress, 1, {
          duration: 0.85,
          ease: [0.65, 0, 0.35, 1],
        });
      }

      // في قسم الهيرو ننتظر 650ms لارتفاع الغيوم والستارة البيضاء، وفي باقي الأقسام (بدون غيوم) 220ms لانزلاق المحتوى للأعلى ثم دخول القسم التالي
      const switchDelay = activeSection === 0 ? 650 : 220;

      window.setTimeout(() => {
        setActiveSection(targetIdx);
        if (stageScrollRef.current) {
          stageScrollRef.current.scrollTop = 0;
          lastKnownScrollTopRef.current = 0;
        }
        const now = performance.now();
        sectionEnteredAtRef.current = now;
        lastInternalScrollTimeRef.current = now;
        boundaryRestedBottomRef.current = false;
        boundaryRestedTopRef.current = false;
      }, switchDelay);

      window.setTimeout(() => {
        sectionLockRef.current = false;
        setWipingSection(null);
        overscrollDownAccumRef.current = 0;
        overscrollUpAccumRef.current = 0;
      }, switchDelay + 720);
    },
    [activeSection, heroScrollProgress]
  );

  // Wheel navigation between all sections:
  // Always lets the user finish scrolling inside the current section and STOP at the bottom/top boundary first!
  // Never jumps to the next section while there is remaining content or during scroll momentum.
  useEffect(() => {
    const el = stageScrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const currentTop = el.scrollTop;
      if (Math.abs(currentTop - lastKnownScrollTopRef.current) > 0.5) {
        lastInternalScrollTimeRef.current = performance.now();
        lastKnownScrollTopRef.current = currentTop;
        boundaryRestedBottomRef.current = false;
        boundaryRestedTopRef.current = false;
        overscrollDownAccumRef.current = 0;
        overscrollUpAccumRef.current = 0;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (expandedSlot !== null) return;
      if (Math.abs(e.deltaY) < 6) return;

      const now = performance.now();
      const gapSinceLastWheel = now - lastWheelEventTimeRef.current;
      lastWheelEventTimeRef.current = now;

      if (sectionLockRef.current) return;

      // Scene 0 (Hero) has no internal scroll — downward wheel launches the cloud curtain wipe immediately
      if (activeSection === 0 && e.deltaY > 24) {
        e.preventDefault();
        goToSection(1);
        return;
      }

      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      const currentTop = el.scrollTop;
      const isAtTop = currentTop <= 2;
      const isAtBottom = maxScroll - currentTop <= 2;

      // 1. If there is ANY remaining content in the scroll direction, let native scrolling proceed 100% uninterrupted!
      if (e.deltaY > 0 && !isAtBottom) {
        lastInternalScrollTimeRef.current = now;
        boundaryRestedBottomRef.current = false;
        overscrollDownAccumRef.current = 0;
        return;
      }
      if (e.deltaY < 0 && !isAtTop) {
        lastInternalScrollTimeRef.current = now;
        boundaryRestedTopRef.current = false;
        overscrollUpAccumRef.current = 0;
        return;
      }

      // 2. We are now at the physical boundary (top or bottom).
      // Ensure the user has come to a complete stop at the boundary before allowing a section transition!
      const timeSinceSectionEntry = now - sectionEnteredAtRef.current;
      const timeSinceInternalScroll = now - lastInternalScrollTimeRef.current;

      if (e.deltaY > 0 && isAtBottom && activeSection < NAV_SECTIONS.length - 1) {
        if (maxScroll > 4) {
          if (!boundaryRestedBottomRef.current) {
            if (timeSinceInternalScroll > 380 && gapSinceLastWheel > 160) {
              boundaryRestedBottomRef.current = true;
            } else {
              overscrollDownAccumRef.current = 0;
              return;
            }
          }
        } else if (timeSinceSectionEntry < 600) {
          overscrollDownAccumRef.current = 0;
          return;
        }

        overscrollDownAccumRef.current += e.deltaY;
        if (overscrollDownAccumRef.current >= 105) {
          e.preventDefault();
          overscrollDownAccumRef.current = 0;
          boundaryRestedBottomRef.current = false;
          goToSection(activeSection + 1);
        }
      } else if (e.deltaY < 0 && isAtTop && activeSection > 0) {
        if (maxScroll > 4) {
          if (!boundaryRestedTopRef.current) {
            if (timeSinceInternalScroll > 380 && gapSinceLastWheel > 160) {
              boundaryRestedTopRef.current = true;
            } else {
              overscrollUpAccumRef.current = 0;
              return;
            }
          }
        } else if (timeSinceSectionEntry < 600) {
          overscrollUpAccumRef.current = 0;
          return;
        }

        overscrollUpAccumRef.current += Math.abs(e.deltaY);
        if (overscrollUpAccumRef.current >= 105) {
          e.preventDefault();
          overscrollUpAccumRef.current = 0;
          boundaryRestedTopRef.current = false;
          goToSection(activeSection - 1);
        }
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('scroll', handleScroll);
      el.removeEventListener('wheel', handleWheel);
    };
  }, [activeSection, expandedSlot, goToSection]);

  // Keyboard navigation for Experience modal & section switching
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (expandedSlot !== null) {
        if (e.key === 'Escape') {
          setExpandedSlot(null);
        } else if (e.key === 'ArrowRight') {
          const nextSlot = expandedSlot - 1;
          setVirtualIdx(nextSlot);
          setExpandedSlot(nextSlot);
        } else if (e.key === 'ArrowLeft') {
          const nextSlot = expandedSlot + 1;
          setVirtualIdx(nextSlot);
          setExpandedSlot(nextSlot);
        }
        return;
      }

      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToSection(activeSection + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToSection(activeSection - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, expandedSlot, goToSection]);

  // Close expanded Experience card immediately on any click on empty space outside the card,
  // while allowing direct clicks on any other card or nav button to switch immediately without locking
  useEffect(() => {
    if (expandedSlot === null) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (expandedCardRef.current && expandedCardRef.current.contains(target)) {
        return;
      }
      if (
        target.closest('[data-exp-card-slot]') ||
        target.closest('[data-exp-nav]')
      ) {
        return;
      }
      closeExpandedCard();
    };
    document.addEventListener('click', handleOutsideClick, true);
    return () =>
      document.removeEventListener('click', handleOutsideClick, true);
  }, [expandedSlot, closeExpandedCard]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('amjd1aot1@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const rotateCarousel = (step: 1 | -1) => {
    rawDragX.set(0);
    setVirtualIdx((prev) => {
      const next = prev + step;
      if (expandedSlot !== null) {
        setExpandedSlot(next);
      }
      return next;
    });
  };

  const handleStagePointerDown = (e: React.PointerEvent) => {
    didSwipeRef.current = false;
    if (expandedSlot !== null) return;
    dragStartXRef.current = e.clientX;
  };

  const handleStagePointerMove = (e: React.PointerEvent) => {
    if (expandedSlot !== null || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 42) didSwipeRef.current = true;
    rawDragX.set(deltaX * 0.55);
  };

  const handleStagePointerUp = (e: React.PointerEvent) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    rawDragX.set(0);

    if (Math.abs(deltaX) > 42) {
      didSwipeRef.current = true;
      const steps = Math.abs(deltaX) > 220 ? 2 : 1;
      setVirtualIdx((prev) => prev + (deltaX > 0 ? -steps : steps));
      window.setTimeout(() => {
        didSwipeRef.current = false;
      }, 0);
    } else {
      didSwipeRef.current = false;
    }
  };

  const visibleSlots: number[] = [];
  for (let s = virtualIdx - 3; s <= virtualIdx + 3; s++) {
    visibleSlots.push(s);
  }

  const featuredCaseProject =
    projects[casePreviewIdx % projects.length] || projects[0];
  const sideCaseProjects = [
    projects[(casePreviewIdx + 1) % projects.length],
    projects[(casePreviewIdx + 2) % projects.length],
    projects[(casePreviewIdx + 3) % projects.length],
  ];

  const progressPercent =
    ((activeSection + 1) / NAV_SECTIONS.length) * 100;

  return (
    <div
      dir="rtl"
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (!touch) return;
        touchStartYRef.current = touch.clientY;
        touchStartXRef.current = touch.clientX;
        didInternalTouchScrollRef.current = false;
        const el = stageScrollRef.current;
        if (el) {
          touchStartScrollTopRef.current = el.scrollTop;
          const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
          const restedAfterScroll =
            performance.now() - lastInternalScrollTimeRef.current > 320;
          touchStartedAtTopRef.current =
            el.scrollTop <= 3 && (maxScroll <= 4 || restedAfterScroll);
          touchStartedAtBottomRef.current =
            maxScroll - el.scrollTop <= 3 &&
            (maxScroll <= 4 || restedAfterScroll);
        } else {
          touchStartScrollTopRef.current = 0;
          touchStartedAtTopRef.current = true;
          touchStartedAtBottomRef.current = true;
        }
      }}
      onTouchMove={() => {
        const el = stageScrollRef.current;
        if (
          el &&
          Math.abs(el.scrollTop - touchStartScrollTopRef.current) > 2
        ) {
          didInternalTouchScrollRef.current = true;
          lastInternalScrollTimeRef.current = performance.now();
        }
      }}
      onTouchEnd={(e) => {
        if (
          touchStartYRef.current === null ||
          touchStartXRef.current === null ||
          expandedSlot !== null
        ) {
          return;
        }
        const touch = e.changedTouches[0];
        if (!touch) return;
        const deltaY = touchStartYRef.current - touch.clientY;
        const deltaX = touchStartXRef.current - touch.clientX;
        touchStartYRef.current = null;
        touchStartXRef.current = null;

        // Never transition sections if this swipe scrolled content inside the current section!
        if (didInternalTouchScrollRef.current) {
          didInternalTouchScrollRef.current = false;
          return;
        }

        // Ignore predominantly horizontal swipes (e.g. Experience carousel)
        if (Math.abs(deltaX) > Math.abs(deltaY) * 0.8) return;
        if (Math.abs(deltaY) < 72) return;

        if (activeSection === 0 && deltaY > 52) {
          goToSection(1);
          return;
        }

        const el = stageScrollRef.current;
        const maxScroll = el ? Math.max(0, el.scrollHeight - el.clientHeight) : 0;
        const isAtTopNow = !el || el.scrollTop <= 3;
        const isAtBottomNow = !el || maxScroll - el.scrollTop <= 3;

        if (
          deltaY > 72 &&
          touchStartedAtBottomRef.current &&
          isAtBottomNow &&
          activeSection < NAV_SECTIONS.length - 1
        ) {
          goToSection(activeSection + 1);
        } else if (
          deltaY < -72 &&
          touchStartedAtTopRef.current &&
          isAtTopNow &&
          activeSection > 0
        ) {
          goToSection(activeSection - 1);
        }
      }}
      className="h-[100dvh] w-full overflow-hidden relative select-none text-[#18181B]"
      style={{
        background:
          activeSection === 0
            ? 'linear-gradient(180deg, #DCEBD8 0%, #E7F2E4 52%, #F4F9F2 100%)'
            : 'linear-gradient(180deg, #F5F8F4 0%, #FFFFFF 38%, #FFFFFF 75%, #F9F4F3 100%)',
      }}
    >
      {/* ============================================================
          TOP PROGRESS LINE (Video @ 00:05, 00:16 top edge bar)
      ============================================================ */}
      <div className="fixed top-0 inset-x-0 h-[3px] bg-black/[0.04] z-50 pointer-events-none">
        <motion.div
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.55, ease: EASE_OUT_SETTLE }}
          className="h-full bg-[#18181B]"
        />
      </div>

      {/* ============================================================
          PERSISTENT TOP NAVIGATION HEADER (`00:00–00:17`)
      ============================================================ */}
      <header
        className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 sm:px-8 md:px-14 py-3.5 sm:py-5 transition-colors duration-500 ${
          activeSection === 0
            ? 'bg-transparent'
            : 'bg-white/80 backdrop-blur-md border-b border-black/[0.04]'
        }`}
      >
        {/* Brand Identity (Right in RTL) */}
        <button
          onClick={() => goToSection(0)}
          className="flex items-center gap-2 sm:gap-2.5 text-right cursor-pointer group shrink-0"
        >
          <span className="w-8 h-8 rounded-xl bg-[#18181B] text-white flex items-center justify-center shadow-xs group-hover:bg-[#EA6E6E] transition-colors">
            <Layers className="w-4 h-4" />
          </span>
          <span className="font-serif-display font-extrabold text-sm sm:text-base tracking-tight text-[#18181B]">
            {isEn ? (
              <>Amjad Alturki <span className="hidden xs:inline">· Ken</span></>
            ) : (
              <>أمجد التركي <span className="hidden xs:inline">· Ken</span></>
            )}
          </span>
        </button>

        {/* Center Section Links (`Home`, `Why Us`, `Experience`, `Skills`, `Cases`, `Contact`) */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/55 backdrop-blur-xs px-2 py-1 rounded-full border border-black/[0.04] shadow-2xs">
          {NAV_SECTIONS.map((sec, idx) => {
            const isCurrent = activeSection === idx;
            return (
              <button
                key={sec.id}
                onClick={() => goToSection(idx)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isCurrent
                    ? 'text-[#18181B]'
                    : 'text-[#5A6058] hover:text-[#18181B]'
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="personal-top-nav-pill"
                    transition={{ duration: 0.4, ease: ELASTIC_SMOOTH_EASE }}
                    className="absolute inset-0 rounded-full bg-white/90 shadow-2xs -z-10"
                  />
                )}
                <span>{isEn ? sec.en : sec.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Left Action Cluster (`AR/EN` + `Get Consultation` + Projects Curtain Trigger + Mobile Menu) */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={toggleLang}
            aria-label={isEn ? 'Switch to Arabic' : 'التبديل للإنجليزية'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-full bg-white/90 hover:bg-white text-[11px] sm:text-xs font-extrabold text-[#18181B] border border-black/[0.06] shadow-2xs transition-all cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#EA6E6E]" />
            <span>{isEn ? 'AR' : 'EN'}</span>
          </button>

          <button
            onClick={() => goToSection(5)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-xs font-bold text-[#18181B] border border-black/[0.06] shadow-2xs transition-all cursor-pointer"
          >
            <span>{isEn ? 'Contact' : 'احجز استشارة'}</span>
            <span className="w-6 h-6 rounded-full bg-[#18181B] text-white flex items-center justify-center">
              <Phone className="w-3 h-3" />
            </span>
          </button>

          <button
            data-magnetic="button"
            data-magnetic-strength="0.3"
            onClick={onGoToProjects}
            className="group inline-flex items-center gap-1.5 sm:gap-2.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#18181B] hover:bg-[#EA6E6E] text-white text-[11px] sm:text-xs font-bold shadow-[0_10px_25px_rgba(24,24,27,0.16)] transition-all duration-300 cursor-pointer"
          >
            <span>{isEn ? 'Projects' : 'معرض المشاريع'}</span>
            <ArrowUpLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            onClick={() => {
              if (window.innerWidth < 1024) {
                setIsMobileMenuOpen((prev) => !prev);
              } else {
                goToSection((activeSection + 1) % NAV_SECTIONS.length);
              }
            }}
            aria-label="القائمة والأقسام"
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-black/[0.06] flex items-center justify-center text-[#18181B] shadow-2xs cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* ============================================================
          MOBILE & TABLET GLASSMORPHIC QUICK-JUMP MENU DRAWER
      ============================================================ */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: ELASTIC_SMOOTH_EASE }}
            className="fixed top-16 inset-x-4 z-50 lg:hidden rounded-[26px] bg-white/95 backdrop-blur-xl border border-black/[0.06] shadow-[0_24px_60px_rgba(0,0,0,0.14)] p-4"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_SECTIONS.map((sec, idx) => {
                const isCurrent = activeSection === idx;
                return (
                  <button
                    key={sec.id}
                    onClick={() => goToSection(idx)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#18181B] text-white shadow-sm'
                        : 'bg-[#F5F7F4] text-[#3A3F38] hover:bg-[#EAECE9]'
                    }`}
                  >
                    <span>{isEn ? sec.en : sec.label}</span>
                    <span className="text-[10px] opacity-60 font-sans">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================
          FLOATING SECTION DOTS ON RIGHT EDGE FOR QUICK SCRUBBING
      ============================================================ */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-2.5 bg-white/70 backdrop-blur-md py-3 px-2 rounded-full border border-black/[0.05] shadow-xs">
        {NAV_SECTIONS.map((sec, idx) => {
          const active = activeSection === idx;
          return (
            <button
              key={sec.id}
              onClick={() => goToSection(idx)}
              title={isEn ? sec.en : sec.label}
              className={`w-2 rounded-full transition-all duration-300 cursor-pointer ${
                active
                  ? 'h-6 bg-[#EA6E6E]'
                  : 'h-2 bg-[#18181B]/20 hover:bg-[#18181B]/45'
              }`}
            />
          );
        })}
      </div>

      {/* ============================================================
          MAIN FULL-VIEWPORT STAGE CONTAINER (`100vh`)
      ============================================================ */}
      <div
        ref={stageScrollRef}
        className="w-full h-[100dvh] overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y no-scrollbar pt-16 sm:pt-20 relative"
      >
        <AnimatePresence mode="popLayout" custom={slideDirection}>
          {/* ============================================================
              SCENE 0: HERO STAGE (`00:00 – 00:04`)
          ============================================================ */}
          {activeSection === 0 && (
            <motion.section
              key="scene-0-hero"
              custom={slideDirection}
              variants={sectionSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={handleHeroMouseLeave}
              style={{
                background:
                  'linear-gradient(180deg, #DCEBD8 0%, #E7F2E4 52%, #F4F9F2 100%)',
              }}
              className="relative w-full h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-5rem)] flex flex-col items-center justify-between overflow-visible px-4 sm:px-6 pt-3 sm:pt-6 pb-0"
            >
              {/* LAYER 1 (PARALLAX DEPTH - BACKGROUND): GIANT BLUSH-PINK SUN SPHERE */}
              <motion.div
                style={{
                  x: sunParallaxX,
                  y: sunRiseY,
                }}
                className="pointer-events-none absolute bottom-[-130px] sm:bottom-[-190px] left-1/2 -translate-x-1/2 w-[360px] sm:w-[640px] md:w-[720px] h-[360px] sm:h-[640px] md:h-[720px] z-0 transform-gpu will-change-transform"
              >
                <div
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(244,166,166,0.38) 0%, rgba(244,166,166,0.16) 58%, rgba(244,166,166,0) 76%)',
                  }}
                  className="absolute inset-[-55px] sm:inset-[-90px] rounded-full pointer-events-none"
                />
                <div
                  style={{
                    background:
                      'radial-gradient(circle at 46% 26%, #FCE3E1 0%, #F9C5C5 44%, #F4A6A6 80%, #EE9494 100%)',
                  }}
                  className="w-full h-full rounded-full"
                />
              </motion.div>

              {/* CENTER HERO TYPOGRAPHY & PILL BUTTONS (`z-20`, in front of rocket contrail `z-10`) */}
              <motion.div
                animate={
                  isCloudWipingUp
                    ? { y: -150, opacity: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.62,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="relative z-20 max-w-[920px] mx-auto text-center mt-1 sm:mt-6 transform-gpu will-change-[transform,opacity]"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: ELASTIC_SMOOTH_EASE }}
                  className="text-[11px] sm:text-sm font-bold text-[#2F352E] tracking-wide mb-2.5 sm:mb-3.5 transform-gpu will-change-[transform,opacity]"
                >
                  {isEn
                    ? 'Amjad Alturki (Ken) · Developer, Systems Analyst & Cybersecurity Student'
                    : 'أمجد التركي (Ken) · مطور واجهات، محلل نظم وطالب أمن سيبراني'}
                </motion.div>

                <h1 className="font-serif-display text-[28px] sm:text-6xl md:text-[66px] font-extrabold leading-[1.2] sm:leading-[1.15] tracking-tight mb-5 sm:mb-8">
                  <WordLightUpHeading
                    key={`hero-h1-${lang}`}
                    text={
                      isEn
                        ? 'Turning complex ideas into secure systems and interactive digital craft!'
                        : 'أحوّل الأفكار المعقدة إلى أنظمة آمنة وتجارب رقمية تفاعلية!'
                    }
                    delayOffset={0.28}
                    stagger={0.08}
                  />
                </h1>

                {/* Two Pill Controls (Pure GPU scale/translate/opacity — zero Flexbox width layout reflows!) */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
                  <motion.button
                    initial={{ scale: 0.88, opacity: 0, y: 14 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.48,
                      ease: ELASTIC_SMOOTH_EASE,
                    }}
                    onClick={onGoToProjects}
                    className="group h-11 sm:h-13 px-2 sm:px-2.5 rounded-full bg-[#18181B] hover:bg-[#27272B] text-white flex items-center gap-2.5 sm:gap-3 shadow-[0_14px_30px_rgba(24,24,27,0.18)] overflow-hidden whitespace-nowrap cursor-pointer transform-gpu will-change-[transform,opacity]"
                  >
                    <motion.span
                      initial={{ x: -22, scale: 0.82 }}
                      animate={{ x: 0, scale: 1 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.52,
                        ease: ELASTIC_SMOOTH_EASE,
                      }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-[#18181B] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-12 transform-gpu"
                    >
                      <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.62, ease: ELASTIC_SMOOTH_EASE }}
                      className="text-xs sm:text-sm font-bold pl-2.5 sm:pl-3 transform-gpu"
                    >
                      {isEn ? 'Explore Live Projects' : 'استعرض المشاريع الحية'}
                    </motion.span>
                  </motion.button>

                  <motion.button
                    initial={{ scale: 0.88, opacity: 0, y: 14 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.56,
                      ease: ELASTIC_SMOOTH_EASE,
                    }}
                    onClick={() => goToSection(1)}
                    className="group h-11 sm:h-13 px-2 sm:px-2.5 rounded-full bg-white/95 hover:bg-white text-[#18181B] border border-black/[0.05] flex items-center gap-2.5 sm:gap-3 shadow-[0_12px_26px_rgba(24,38,28,0.07)] overflow-hidden whitespace-nowrap cursor-pointer transform-gpu will-change-[transform,opacity]"
                  >
                    <motion.span
                      initial={{ x: -26, scale: 0.82 }}
                      animate={{ x: 0, scale: 1 }}
                      transition={{
                        duration: 0.88,
                        delay: 0.6,
                        ease: ELASTIC_SMOOTH_EASE,
                      }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#CBE0C6] text-[#35593E] flex items-center justify-center shrink-0 transform-gpu"
                    >
                      <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.7, ease: ELASTIC_SMOOTH_EASE }}
                      className="text-xs sm:text-sm font-bold pl-2.5 sm:pl-3 transform-gpu"
                    >
                      {isEn ? 'Discover Capabilities ↓' : 'استكشف الإمكانيات ↓'}
                    </motion.span>
                  </motion.button>
                </div>
              </motion.div>

              {/* LAYER 2 & 3: AUTOMATIC ROCKET LAUNCH (`00:00 -> 00:03`) + PARTING CLOUDS (`useTransform`) */}
              <div className="relative z-10 w-full h-[250px] sm:h-[360px] md:h-[400px] flex items-end justify-center overflow-visible">
                <HeroRocket
                  progress={heroRevealProgress}
                  scrollProgress={heroScrollProgress}
                  mouseX={heroMouseX}
                  mouseY={heroMouseY}
                  isWipingUp={isCloudWipingUp}
                />

                <HeroClouds
                  progress={heroRevealProgress}
                  scrollProgress={heroScrollProgress}
                  mouseX={heroMouseX}
                  mouseY={heroMouseY}
                  isWipingUp={isCloudWipingUp}
                />
              </div>
            </motion.section>
          )}

          {/* ============================================================
              SCENE 1: "لماذا أمجد؟" (`Why Us?` Bento Grid — Video @ `00:04 – 00:06`)
              - Emerges directly on top of the solid #FFFFFF White Cover right below the rising cloud crests (`80vh` -> `0vh`)
              - Internal Bento UI elements sit directly on the white cover and staggered fade-in + elastic pop into place!
          ============================================================ */}
          {activeSection === 1 && (
            <motion.section
              key="scene-1-why-us"
              custom={slideDirection}
              variants={sectionSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative w-full bg-[#FFFFFF] min-h-[calc(100vh-5rem)] flex flex-col justify-center overflow-visible"
            >
              <motion.div
                animate={
                  wipingSection === 1
                    ? { y: -150, opacity: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.62,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="w-full max-w-[1320px] mx-auto px-4 sm:px-10 md:px-14 pt-4 sm:pt-6 pb-20 sm:pb-14"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
                  {/* 1. Radar Orbit Card (`40 Qualified experts` -> `40+ مشروعاً ومنصة`) */}
                  <motion.div
                    initial={{ opacity: 0, y: 32, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.58, delay: 0.04, ease: ELASTIC_SMOOTH_EASE }}
                    className="sm:col-span-1 lg:col-span-4 h-[225px] sm:h-[250px] rounded-[28px] sm:rounded-[32px] bg-[#F7F8F6] border border-black/[0.04] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_-20px_rgba(0,0,0,0.06)]"
                  >
                    <div className="relative z-10">
                      <div className="font-serif-display text-3xl sm:text-4xl font-extrabold text-[#18181B]">
                        08
                      </div>
                      <div className="text-xs font-bold text-[#6E736D] mt-1 leading-snug">
                        {isEn ? (
                          <>
                            Real software projects
                            <br />
                            from concept to execution
                          </>
                        ) : (
                          <>
                            مشاريع حقيقية ومنصات
                            <br />
                            من الفكرة إلى التنفيذ
                          </>
                        )}
                      </div>
                    </div>

                    {/* Concentric Radar Arcs & Floating Avatars (`00:05–00:07`) */}
                    <div className="pointer-events-none absolute -bottom-20 -left-16 w-[280px] sm:w-[300px] h-[280px] sm:h-[300px] rounded-full border border-black/[0.08] flex items-center justify-center">
                      <div className="w-[195px] sm:w-[210px] h-[195px] sm:h-[210px] rounded-full border border-black/[0.08] flex items-center justify-center">
                        <div className="w-[115px] sm:w-[125px] h-[115px] sm:h-[125px] rounded-full border border-black/[0.08]" />
                      </div>
                    </div>

                    {/* Orbiting Miniature Avatar Nodes */}
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-10 left-24 w-9 h-9 rounded-full bg-[#EA6E6E] text-white text-[10px] font-bold flex items-center justify-center shadow-md border-2 border-white"
                    >
                      UI
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 3.4, repeat: Infinity }}
                      className="absolute bottom-14 left-36 w-9 h-9 rounded-full bg-[#7AA370] text-white text-[10px] font-bold flex items-center justify-center shadow-md border-2 border-white"
                    >
                      3D
                    </motion.div>
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 2.8, repeat: Infinity }}
                      className="absolute bottom-24 left-12 w-9 h-9 rounded-full bg-[#18181B] text-white text-[10px] font-bold flex items-center justify-center shadow-md border-2 border-white"
                    >
                      UX
                    </motion.div>

                    <button
                      onClick={() => goToSection(3)}
                      className="relative z-10 w-9 h-9 rounded-full bg-white hover:bg-[#18181B] text-[#18181B] hover:text-white border border-black/[0.06] flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </motion.div>

                  {/* 2. Center Portrait Card (`Convenient App` -> `واجهات ذكية وسلسة`) */}
                  <motion.div
                    initial={{ opacity: 0, y: 32, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.58, delay: 0.09, ease: ELASTIC_SMOOTH_EASE }}
                    onClick={onGoToProjects}
                    className="sm:col-span-1 lg:col-span-3 h-[225px] sm:h-[250px] rounded-[28px] sm:rounded-[32px] bg-[#9BB892] relative overflow-hidden p-6 flex flex-col justify-between cursor-pointer group shadow-[0_20px_50px_-20px_rgba(148,180,139,0.45)]"
                  >
                    <img
                      src="/images/avatar.webp"
                      alt="أمجد محمد التركي - Ken"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                    <div className="relative z-10 self-end w-9 h-9 rounded-full bg-white/30 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#18181B] transition-colors">
                      <ArrowUpLeft className="w-4 h-4" />
                    </div>

                    <div className="relative z-10 text-white font-bold text-sm tracking-wide">
                      {isEn ? 'Amjad Alturki · Ken' : 'أمجد التركي · Ken'}
                    </div>
                  </motion.div>

                  {/* 3. Top-Left Giant "Why Us?" Header + Coral-Pink Rolling Counter Banner (`1000 -> 1080 -> 1001`) */}
                  <motion.div
                    initial={{ opacity: 0, y: 32, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.58, delay: 0.14, ease: ELASTIC_SMOOTH_EASE }}
                    className="order-first lg:order-none sm:col-span-2 lg:col-span-5 flex flex-col justify-between gap-3 sm:gap-4"
                  >
                    <div className="flex items-center justify-between px-1 sm:px-2 pt-1 sm:pt-2">
                      <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#18181B] tracking-tight">
                        {isEn ? 'Why Ken?' : 'لماذا أمجد؟'}
                      </h2>

                      {/* Spinning Circular Stamp Button (`00:05–00:07`) */}
                      <button
                        onClick={() => goToSection(2)}
                        className="group relative w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-[#EEF3EC] hover:bg-[#18181B] text-[#18181B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span className="absolute inset-1 rounded-full border border-dashed border-current opacity-40 group-hover:rotate-90 transition-transform duration-700" />
                      </button>
                    </div>

                    {/* Coral-Pink Wave Counter Pill (`3+ سنوات خبرة`) */}
                    <div
                      style={{
                        background:
                          'linear-gradient(125deg, #F9B8B8 0%, #EA6E6E 52%, #F49797 100%)',
                      }}
                      className="h-[115px] sm:h-[132px] rounded-[26px] sm:rounded-[30px] px-6 sm:px-8 flex items-center justify-between text-white relative overflow-hidden shadow-[0_20px_45px_-18px_rgba(234,110,110,0.5)]"
                    >
                      <div className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/20 blur-xl" />
                      <KeyframeCounter
                        keyframes={[1, 2, 3]}
                        suffix="+"
                        className="font-serif-display text-4xl sm:text-6xl font-extrabold tracking-tight"
                      />
                      <div className="text-right text-xs sm:text-sm font-bold text-white/95 leading-snug max-w-[165px]">
                        {isEn ? (
                          <>
                            Years of applied &amp; academic
                            <br />
                            Cybersecurity Level 3
                          </>
                        ) : (
                          <>
                            سنوات خبرة عملية وأكاديمية
                            <br />
                            طالب مستوى 3 · أمن سيبراني
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* 4. Bottom-Right Sage Green Percentage Counter Card (`70% جاهزية كوكون`) */}
                  <motion.div
                    initial={{ opacity: 0, y: 32, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.58, delay: 0.19, ease: ELASTIC_SMOOTH_EASE }}
                    className="sm:col-span-1 lg:col-span-2 h-[200px] sm:h-[245px] rounded-[28px] sm:rounded-[32px] p-6 text-white flex flex-col justify-between relative overflow-hidden shadow-[0_20px_45px_-18px_rgba(122,163,112,0.5)]"
                    style={{
                      background:
                        'linear-gradient(145deg, #B5CFAF 0%, #86AB7C 55%, #6D9363 100%)',
                    }}
                  >
                    <div className="pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full bg-white/20 blur-xl" />
                    <KeyframeCounter
                      keyframes={[40, 55, 70]}
                      suffix="%"
                      className="font-serif-display text-4xl sm:text-5xl font-extrabold tracking-tight mt-2 sm:mt-4"
                    />
                    <div className="text-xs font-bold text-white/95 leading-relaxed">
                      {isEn ? (
                        <>
                          Colcon system market ready
                          <br />
                          Colcon Partnership
                        </>
                      ) : (
                        <>
                          تجهيز نظام كولكون للسوق
                          <br />
                          شركة كولكون · Colcon
                        </>
                      )}
                    </div>
                  </motion.div>

                  {/* 5. Bottom-Middle Coral Concentric Rings Card (`Comprehensive Consultation`) */}
                  <motion.div
                    initial={{ opacity: 0, y: 32, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.58, delay: 0.24, ease: ELASTIC_SMOOTH_EASE }}
                    onClick={() => goToSection(2)}
                    className="sm:col-span-1 lg:col-span-3 h-[215px] sm:h-[245px] rounded-[28px] sm:rounded-[32px] p-6 text-white flex flex-col justify-between relative overflow-hidden cursor-pointer group shadow-[0_20px_45px_-18px_rgba(234,110,110,0.45)]"
                    style={{
                      background:
                        'linear-gradient(145deg, #F8B4B4 0%, #EA6E6E 58%, #DC5B5B 100%)',
                    }}
                  >
                    {/* Concentric Ripple Circles */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="w-52 h-52 rounded-full border border-white/25 flex items-center justify-center">
                        <div className="w-36 h-36 rounded-full border border-white/30 flex items-center justify-center">
                          <div className="w-20 h-20 rounded-full border border-white/35" />
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 text-xs font-bold text-white/90 text-center">
                      {isEn ? 'Analysis · Design · InfoSec' : 'تحليل · تصميم · أمن معلومات'}
                    </div>

                    <div className="relative z-10 text-center font-serif-display text-lg font-extrabold leading-snug">
                      {isEn ? (
                        <>
                          Crafted UI &amp; reliable
                          <br />
                          secure system architecture
                        </>
                      ) : (
                        <>
                          واجهات متقنة وهندسة
                          <br />
                          أنظمة آمنة وموثوقة
                        </>
                      )}
                    </div>

                    <div className="relative z-10 flex justify-center">
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#18181B] text-[11px] font-extrabold shadow-sm group-hover:scale-105 transition-transform">
                        <span>{isEn ? 'Experience' : 'محطات الخبرة'}</span>
                        <ArrowUpLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>

                  {/* 6. Bottom-Left Wide Platform Features + iPhone Mockup Card (`00:05–00:07`) */}
                  <motion.div
                    initial={{ opacity: 0, y: 32, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.58, delay: 0.29, ease: ELASTIC_SMOOTH_EASE }}
                    className="sm:col-span-2 lg:col-span-7 min-h-[245px] sm:h-[245px] rounded-[28px] sm:rounded-[32px] bg-[#F7F8F6] border border-black/[0.04] p-6 sm:p-7 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.06)]"
                  >
                    <div className="space-y-2 max-w-[290px] z-10">
                      <div className="text-xs font-bold text-[#6E736D]">
                        Design · Analysis · Cybersecurity
                      </div>
                      <h3 className="font-serif-display text-xl sm:text-3xl font-extrabold text-[#18181B] leading-snug">
                        {isEn
                          ? 'Combining refined UI with systems analysis and cybersecurity'
                          : 'الجمع بين فخامة الواجهات وتحليل النظم وأمن المعلومات'}
                      </h3>
                    </div>

                    {/* Realistic iPhone Top-Half Mockup (`أهلاً، أنا أمجد (Ken)`) */}
                    <div className="relative w-full sm:w-[270px] h-[180px] sm:h-[220px] translate-y-2 sm:translate-y-6 rounded-t-[32px] sm:rounded-t-[36px] bg-[#18181B] p-2.5 shadow-2xl shrink-0">
                      {/* Dynamic Island Notch */}
                      <div className="w-20 h-4 bg-black rounded-full mx-auto mb-2" />
                      <div className="w-full h-full rounded-t-[24px] sm:rounded-t-[28px] bg-white p-4 text-right flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <div className="font-serif-display font-extrabold text-sm sm:text-base text-[#18181B]">
                            {isEn ? 'Hi, I am Amjad (Ken) 👋' : 'أهلاً، أنا أمجد (Ken) 👋'}
                          </div>
                          <span className="w-8 h-8 rounded-full bg-[#F8B4B4] text-[#18181B] font-bold text-xs flex items-center justify-center">
                            K
                          </span>
                        </div>

                        <div className="p-3 rounded-2xl bg-[#EEF3EC] flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-[#4E7D5B]">
                              {isEn ? 'Interactive Theater' : 'مسرح المشاريع التفاعلي'}
                            </div>
                            <div className="text-xs font-extrabold text-[#18181B]">
                              {isEn ? '08 Real Projects' : '08 مشاريع حقيقية'}
                            </div>
                          </div>
                          <button
                            onClick={onGoToProjects}
                            className="w-7 h-7 rounded-full bg-[#18181B] text-white flex items-center justify-center cursor-pointer"
                          >
                            <ArrowUpLeft className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* ============================================================
              SCENE 2: محطات الخبرة العملية (`EXPERIENCE_STATIONS` — Video @ `00:08–00:10`)
              - Section slides smoothly upwards from bottom
              - Internal elements staggered pop-in with elastic settlement
          ============================================================ */}
          {activeSection === 2 && (
            <motion.section
              key="scene-2-experience"
              custom={slideDirection}
              variants={sectionSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative w-full bg-[#FFFFFF] py-4 select-none min-h-[calc(100vh-5.5rem)] flex flex-col justify-between overflow-visible"
            >
              <motion.div
                animate={
                  wipingSection === 2
                    ? { y: -150, opacity: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.62,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="w-full flex-1 flex flex-col justify-between pb-16 sm:pb-12"
              >
              {/* Header with Staggered Entrance */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: ELASTIC_SMOOTH_EASE }}
                className="max-w-[1320px] w-full mx-auto px-6 sm:px-12 flex flex-wrap items-end justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-bold text-[#689F77] tracking-wider uppercase mb-1">
                    {isEn ? 'Career Journey · Experience' : 'محطات الخبرة العملية · Career Journey'}
                  </div>
                  <h2 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-[#18181B] leading-tight">
                    <WordLightUpHeading
                      key={`exp-h2-${lang}`}
                      text={
                        isEn
                          ? 'Milestones: Explore My Career Journey'
                          : 'محطات الخبرة: اكتشف مسيرتي المهنية'
                      }
                      delayOffset={0.15}
                      stagger={0.09}
                    />
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <p className="hidden md:block text-xs font-medium text-[#6E736D] max-w-[260px] leading-relaxed">
                    {isEn
                      ? 'Drag cards left or right, or click any milestone to expand smoothly.'
                      : 'اسحب البطاقات يميناً ويساراً أو انقر على أي محطة لتوسيعها بانسيابية فائقة.'}
                  </p>
                  <button
                    data-exp-nav="true"
                    onClick={() => rotateCarousel(-1)}
                    aria-label="تدوير لليمين"
                    className="w-10 h-10 rounded-full bg-white hover:bg-[#18181B] text-[#18181B] hover:text-white border border-black/[0.06] shadow-2xs flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    data-exp-nav="true"
                    onClick={() => rotateCarousel(1)}
                    aria-label="تدوير لليسار"
                    className="w-10 h-10 rounded-full bg-white hover:bg-[#18181B] text-[#18181B] hover:text-white border border-black/[0.06] shadow-2xs flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>

              {/* IN-PLACE SYNCHRONIZED CAROUSEL STAGE FOR EXPERIENCE CARDS (Zero Overlap, Constant Gap) */}
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.18, ease: ELASTIC_SMOOTH_EASE }}
              >
                <div
                  onPointerDown={handleStagePointerDown}
                  onPointerMove={handleStagePointerMove}
                  onPointerUp={handleStagePointerUp}
                  onPointerCancel={handleStagePointerUp}
                  onClick={(e) => {
                    if (didSwipeRef.current) return;
                    const target = e.target as HTMLElement | null;
                    if (
                      target &&
                      (target.closest('[data-exp-card-slot]') ||
                        target.closest('[data-exp-nav]') ||
                        (expandedCardRef.current &&
                          expandedCardRef.current.contains(target)))
                    ) {
                      return;
                    }
                    if (expandedSlot !== null) closeExpandedCard();
                  }}
                  className={`relative w-full h-[435px] sm:h-[500px] flex items-center justify-center overflow-hidden touch-pan-y ${
                    expandedSlot !== null
                      ? 'cursor-pointer'
                      : 'cursor-grab active:cursor-grabbing'
                  }`}
                >
                  <motion.div
                    style={{ x: expandedSlot === null ? smoothDragX : 0 }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    {visibleSlots.map((slot) => {
                      const offset = slot - virtualIdx;
                      const stationIndex =
                        ((slot % totalStations) + totalStations) %
                        totalStations;
                      const station = activeStations[stationIndex];

                      const isExpanded = expandedSlot === slot;
                      const isAnyExpanded = expandedSlot !== null;
                      const isOtherExpanded = isAnyExpanded && !isExpanded;

                      // Responsive non-overlapping card geometry:
                      // Guarantees a constant 32px–40px physical gap between the expanded card and its neighbors
                      // at every single millisecond of expansion, collapse, and card-to-card switching!
                      const isTablet =
                        viewportWidth >= 640 && viewportWidth < 1024;
                      const collapsedW = isMobileViewport
                        ? 236
                        : isTablet
                        ? 256
                        : 276;
                      const collapsedH = isMobileViewport
                        ? 360
                        : isTablet
                        ? 385
                        : 400;
                      const expandedW = isMobileViewport
                        ? Math.min(344, Math.max(290, viewportWidth - 32))
                        : isTablet
                        ? Math.min(580, viewportWidth - 80)
                        : Math.min(720, Math.max(580, viewportWidth - 360));
                      const expandedH = isMobileViewport
                        ? 420
                        : isTablet
                        ? 455
                        : 472;

                      const baseGap = isMobileViewport
                        ? 24
                        : isTablet
                        ? 28
                        : 32;
                      const expandedExtraGap = 8;
                      const CARD_STRIDE = collapsedW + baseGap;
                      const pushOutMagnitude =
                        (expandedW - collapsedW) / 2 + expandedExtraGap;

                      let targetX = offset * CARD_STRIDE;
                      if (isExpanded) {
                        targetX = 0;
                      } else if (isOtherExpanded) {
                        targetX =
                          offset * CARD_STRIDE +
                          (offset > 0 ? pushOutMagnitude : -pushOutMagnitude);
                      }

                      const targetW = isExpanded ? expandedW : collapsedW;
                      const targetH = isExpanded ? expandedH : collapsedH;

                      const targetScale = isExpanded
                        ? 1
                        : Math.abs(offset) >= 3
                        ? 0.88
                        : Math.abs(offset) === 2
                        ? 0.94
                        : offset === 0
                        ? 1
                        : 0.96;

                      let targetOpacity = 1;
                      if (Math.abs(offset) >= 3) {
                        targetOpacity = 0;
                      } else if (isOtherExpanded) {
                        targetOpacity =
                          Math.abs(offset) === 1
                            ? 0.94
                            : Math.abs(offset) === 2
                            ? 0.65
                            : 0;
                      } else if (Math.abs(offset) === 2) {
                        targetOpacity = 0.78;
                      }

                      return (
                        <motion.div
                          key={slot}
                          ref={isExpanded ? expandedCardRef : undefined}
                          data-exp-card-slot={slot}
                          initial={{
                            x: offset * CARD_STRIDE,
                            width: collapsedW,
                            height: collapsedH,
                            scale: 0.88,
                            opacity: 0,
                          }}
                          animate={{
                            x: targetX,
                            width: targetW,
                            height: targetH,
                            scale: targetScale,
                            opacity: targetOpacity,
                          }}
                          transition={CAROUSEL_SLIDE_TRANSITION}
                          onPointerDown={(e) => {
                            if (isExpanded) {
                              e.stopPropagation();
                            }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (didSwipeRef.current) return;
                            if (isExpanded) return;
                            didSwipeRef.current = false;
                            setVirtualIdx(slot);
                            setExpandedSlot(slot);
                            setActiveNodeId('n2');
                          }}
                          style={{
                            zIndex: isExpanded ? 35 : 25 - Math.abs(offset),
                            borderRadius: 28,
                            pointerEvents:
                              Math.abs(offset) >= 3 ? 'none' : 'auto',
                          }}
                          className={`absolute bg-white border overflow-hidden group transform-gpu will-change-[transform,width,height,opacity] ${
                            isExpanded
                              ? 'shadow-[0_38px_90px_-18px_rgba(20,20,35,0.22)] border-white cursor-default'
                              : 'shadow-[0_26px_55px_-14px_rgba(20,25,20,0.12)] hover:shadow-[0_34px_70px_-12px_rgba(20,25,20,0.18)] border-black/[0.04] cursor-pointer'
                          }`}
                        >
                          {/* Shared Background Image */}
                          <img
                            src={station.imageUrl}
                            alt={station.title}
                            referrerPolicy="no-referrer"
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 select-none pointer-events-none ${
                              !isExpanded ? 'group-hover:scale-105' : 'scale-100'
                            }`}
                          />

                          {/* 1. COLLAPSED CARD OVERLAY */}
                          <motion.div
                            initial={false}
                            animate={{
                              opacity: isExpanded ? 0 : 1,
                            }}
                            transition={{ duration: 0.22, ease: EASE_OUT_SETTLE }}
                            style={{
                              pointerEvents: isExpanded ? 'none' : 'auto',
                            }}
                            className="absolute inset-0"
                          >
                            <div
                              className="absolute inset-0 pointer-events-none"
                              style={{
                                background:
                                  'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 24%, rgba(255,255,255,0.18) 56%, rgba(255,255,255,0.88) 92%, #FFFFFF 100%)',
                              }}
                            />

                            <div className="absolute inset-x-0 top-0 pt-6 sm:pt-8 px-5 sm:px-6 text-center pointer-events-none">
                              <div className="font-serif-display text-xl sm:text-2xl font-bold text-[#18181B] tracking-tight mb-1">
                                {station.title}
                              </div>
                              <div className="text-[11px] sm:text-xs font-medium text-[#6E736D]">
                                {station.authorOrOrg}
                              </div>
                            </div>

                            <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between pointer-events-none">
                              <div
                                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr ${station.avatarGrad} p-0.5 shadow-sm`}
                              >
                                <div className="w-full h-full rounded-full bg-black/20 flex items-center justify-center text-[10px] font-bold text-white">
                                  0{stationIndex + 1}
                                </div>
                              </div>

                              <span className="text-[10px] sm:text-[11px] font-bold text-[#3F443E] bg-white/95 px-2.5 sm:px-3 py-1 rounded-full border border-black/[0.05] group-hover:bg-[#18181B] group-hover:text-white transition-colors">
                                انقر للتفاصيل
                              </span>
                            </div>
                          </motion.div>

                          {/* 2. EXPANDED CARD PANORAMA CONTENT */}
                          <motion.div
                            initial={false}
                            animate={{
                              opacity: isExpanded ? 1 : 0,
                            }}
                            transition={{
                              duration: isExpanded ? 0.28 : 0.16,
                              delay: isExpanded ? 0.05 : 0,
                              ease: ELASTIC_SMOOTH_EASE,
                            }}
                            style={{
                              pointerEvents: isExpanded ? 'auto' : 'none',
                            }}
                            className="relative z-10 w-full h-full overflow-y-auto md:overflow-hidden no-scrollbar flex flex-col justify-between p-4 sm:p-8"
                          >
                            <div
                              className="absolute inset-0 pointer-events-none -z-10"
                              style={{
                                background:
                                  'linear-gradient(180deg, rgba(248,250,247,0.96) 0%, rgba(244,247,243,0.82) 32%, rgba(238,243,236,0.42) 65%, rgba(244,247,243,0.94) 94%, #F5F8F4 100%)',
                              }}
                            />

                            <div className="flex items-start justify-between gap-3">
                              <div className="text-right">
                                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/95 border border-black/[0.06] text-[10px] sm:text-[11px] font-bold text-[#EA6E6E] mb-1 sm:mb-2 shadow-2xs">
                                  <span>محطة الخبرة 0{stationIndex + 1}</span>
                                  <span>·</span>
                                  <span>{station.period}</span>
                                </div>
                                <h3 className="font-serif-display text-xl sm:text-3xl lg:text-4xl font-extrabold text-[#18181B] tracking-tight">
                                  {station.title}
                                </h3>
                                <p className="text-[11px] sm:text-sm font-medium text-[#5A5D65] mt-0.5 sm:mt-1 max-w-xl line-clamp-2 sm:line-clamp-none">
                                  {station.roleSummary}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  closeExpandedCard();
                                }}
                                aria-label="إغلاق"
                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#18181B] text-[#18181B] hover:text-white border border-black/[0.06] flex items-center justify-center transition-colors shadow-xs cursor-pointer shrink-0"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2 sm:gap-5 items-stretch md:items-center my-auto py-1 sm:py-2">
                              {station.nodes.map((node) => {
                                const isSelectedNode = activeNodeId === node.id;
                                return (
                                  <div
                                    key={`${station.id}-${node.id}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActiveNodeId(node.id);
                                    }}
                                    className={`${node.elevationClass} group/node flex flex-col items-center text-center p-2.5 sm:p-4 rounded-[18px] sm:rounded-[22px] transition-all duration-200 cursor-pointer ${
                                      isSelectedNode
                                        ? 'bg-white/95 shadow-[0_18px_40px_-12px_rgba(20,20,35,0.14)] border border-black/[0.08] scale-[1.02]'
                                        : 'bg-white/88 hover:bg-white/95 border border-black/[0.04] shadow-xs'
                                    }`}
                                  >
                                    <div
                                      className={`mb-1.5 sm:mb-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors ${
                                        isSelectedNode
                                          ? 'bg-[#18181B] text-white shadow-xs'
                                          : 'bg-[#EEF3EC] text-[#3F443E] group-hover/node:bg-[#18181B] group-hover/node:text-white'
                                      }`}
                                    >
                                      {node.icon === 'camp' && (
                                        <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                      )}
                                      {node.icon === 'peak' && (
                                        <Triangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                      )}
                                      {node.icon === 'flag' && (
                                        <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                      )}
                                    </div>

                                    <div className="font-serif-display text-xs sm:text-base lg:text-lg font-extrabold text-[#18181B] mb-0.5">
                                      {node.title}
                                    </div>

                                    <div className="text-[9px] sm:text-[11px] font-bold text-[#EA6E6E] mb-1 line-clamp-1">
                                      {node.subtitle}
                                    </div>

                                    <p className="text-[10px] sm:text-xs text-[#4A4D55] leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                                      {node.detail}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>

                            <div className="flex items-center justify-between pt-1">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const prevSlot = slot - 1;
                                  setVirtualIdx(prevSlot);
                                  setExpandedSlot(prevSlot);
                                }}
                                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 hover:bg-white text-[11px] sm:text-xs font-bold text-[#18181B] border border-black/[0.06] shadow-2xs transition-colors cursor-pointer"
                              >
                                <ArrowRight className="w-3.5 h-3.5" />
                                <span>السابقة</span>
                              </button>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  closeExpandedCard();
                                }}
                                aria-label="إغلاق التفاصيل"
                                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#EA6E6E] hover:bg-[#DC5B5B] text-white flex items-center justify-center shadow-[0_14px_30px_rgba(234,110,110,0.45)] hover:scale-110 transition-transform duration-200 cursor-pointer"
                              >
                                <ArrowLeft className="w-4 h-4 -rotate-45" />
                              </button>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const nextSlot = slot + 1;
                                  setVirtualIdx(nextSlot);
                                  setExpandedSlot(nextSlot);
                                }}
                                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 hover:bg-white text-[11px] sm:text-xs font-bold text-[#18181B] border border-black/[0.06] shadow-2xs transition-colors cursor-pointer"
                              >
                                <span>التالية</span>
                                <ArrowLeft className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </motion.div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </div>
              </motion.div>

              {/* Bottom Station Dots & Caption */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: ELASTIC_SMOOTH_EASE }}
                className="max-w-[1240px] w-full mx-auto px-4 sm:px-12 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#18181B] text-white text-xs font-bold flex items-center justify-center">
                    0{activeStationIdx + 1}
                  </span>
                  <span className="font-serif-display text-xs sm:text-base font-bold text-[#18181B]">
                    {activeStation.title} ·{' '}
                    <span className="font-sans text-[11px] sm:text-xs font-normal text-[#6E736D]">
                      {activeStation.authorOrOrg}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {activeStations.map((st, i) => {
                    const active = i === activeStationIdx;
                    return (
                      <button
                        key={st.id}
                        data-exp-nav="true"
                        onClick={() => {
                          let diff = i - activeStationIdx;
                          if (diff > totalStations / 2) diff -= totalStations;
                          if (diff < -totalStations / 2) diff += totalStations;
                          const targetSlot = virtualIdx + diff;
                          setVirtualIdx(targetSlot);
                          if (expandedSlot !== null) setExpandedSlot(targetSlot);
                        }}
                        aria-label={st.title}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          active
                            ? 'w-7 bg-[#EA6E6E]'
                            : 'w-2 bg-[#18181B]/20 hover:bg-[#18181B]/40'
                        }`}
                      />
                    );
                  })}
                </div>
              </motion.div>
              </motion.div>
            </motion.section>
          )}

          {/* ============================================================
              SCENE 3: المهارات والأدوات (`SKILLS_GRID` — Video @ `00:10–00:12`)
          ============================================================ */}
          {activeSection === 3 && (
            <motion.section
              key="scene-3-skills"
              custom={slideDirection}
              variants={sectionSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative w-full bg-[#FFFFFF] min-h-[calc(100dvh-5rem)] flex flex-col justify-between overflow-visible"
            >
              <motion.div
                animate={
                  wipingSection === 3
                    ? { y: -150, opacity: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.62,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="w-full max-w-[1320px] mx-auto px-4 sm:px-10 md:px-14 pt-4 sm:pt-6 pb-20 sm:pb-14 flex-1 flex flex-col justify-between"
              >
              {/* TOP RADIAL FLOATING HEADER (`Meet Our Experts` @ `00:10–00:12`) */}
              <div className="relative py-3 sm:py-6 flex flex-col items-center justify-center text-center">
                {/* Floating Left/Right Pill Badges spreading out from center (`00:10 -> 00:12`) */}
                <motion.div
                  initial={{ x: -120, y: 60, opacity: 0, scale: 0.7 }}
                  animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: ELASTIC_SMOOTH_EASE }}
                  className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDE8E8] text-[#D9534F] text-xs font-extrabold shadow-xs absolute right-6 top-2"
                >
                  <span>{isEn ? '3+ years applied & academic' : '3 سنوات خبرة عملية وأكاديمية'}</span>
                </motion.div>

                <motion.div
                  initial={{ x: 120, y: 60, opacity: 0, scale: 0.7 }}
                  animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.18, ease: ELASTIC_SMOOTH_EASE }}
                  className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F2E6] text-[#4E7D5B] text-xs font-extrabold shadow-xs absolute left-8 top-2"
                >
                  <span>{isEn ? '8 real-world projects' : '8 مشاريع حقيقية متنوعة'}</span>
                </motion.div>

                <motion.div
                  initial={{ x: 90, y: -40, opacity: 0, scale: 0.7 }}
                  animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.24, ease: ELASTIC_SMOOTH_EASE }}
                  className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDE8E8] text-[#D9534F] text-xs font-extrabold shadow-xs absolute left-16 bottom-2"
                >
                  <span>{isEn ? 'Level 3 · Cybersecurity' : 'طالب مستوى 3 · أمن سيبراني'}</span>
                </motion.div>

                <motion.div
                  initial={{ x: -90, y: -40, opacity: 0, scale: 0.7 }}
                  animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.28, ease: ELASTIC_SMOOTH_EASE }}
                  className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEF3EC] text-[#18181B] text-xs font-extrabold shadow-xs absolute right-16 bottom-2"
                >
                  <span>{isEn ? 'Co-Founder & Dev at Colcon' : 'شريك ومطور في شركة كولكون'}</span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 25, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: ELASTIC_SMOOTH_EASE }}
                  className="font-serif-display text-3xl sm:text-6xl font-extrabold text-[#18181B] tracking-tight mb-3 sm:mb-5"
                >
                  {isEn ? 'Skills & Stack' : 'المهارات والأدوات'}
                </motion.h2>

                {/* Mobile & Tablet Compact Floating Badges Row */}
                <div className="flex lg:hidden flex-wrap items-center justify-center gap-1.5 mb-3.5">
                  <span className="px-3 py-1 rounded-full bg-[#FDE8E8] text-[#D9534F] text-[10px] font-extrabold">
                    {isEn ? '3+ yrs experience' : '3 سنوات خبرة'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#E8F2E6] text-[#4E7D5B] text-[10px] font-extrabold">
                    {isEn ? '8 real projects' : '8 مشاريع حقيقية'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EEF3EC] text-[#18181B] text-[10px] font-extrabold">
                    {isEn ? 'Cybersecurity · L3' : 'أمن سيبراني · مستوى 3'}
                  </span>
                </div>

                {/* Expanding Center Pill Controls (`00:11 -> 00:12`) */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  <motion.button
                    initial={{ scale: 0.88, opacity: 0, y: 12 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.3,
                      ease: ELASTIC_SMOOTH_EASE,
                    }}
                    onClick={onGoToProjects}
                    className="h-10 sm:h-11 px-4 sm:px-5 rounded-full bg-[#18181B] hover:bg-[#EA6E6E] text-white text-xs font-bold flex items-center gap-2 sm:gap-2.5 shadow-md overflow-hidden whitespace-nowrap transition-colors cursor-pointer transform-gpu will-change-[transform,opacity]"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'See in Action' : 'تطبيق عملي في المشاريع'}</span>
                  </motion.button>

                  <motion.button
                    initial={{ scale: 0.88, opacity: 0, y: 12 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.4,
                      ease: ELASTIC_SMOOTH_EASE,
                    }}
                    onClick={() => goToSection(4)}
                    className="h-10 sm:h-11 px-4 sm:px-5 rounded-full bg-[#EEF3EC] hover:bg-[#E1EBE0] text-[#18181B] text-xs font-bold flex items-center gap-2 overflow-hidden whitespace-nowrap transition-colors cursor-pointer transform-gpu will-change-[transform,opacity]"
                  >
                    <Cpu className="w-3.5 h-3.5 text-[#4E7D5B] shrink-0" />
                    <span>{isEn ? 'Explore Case Studies' : 'استكشف دراسات الحالة'}</span>
                  </motion.button>
                </div>
              </div>

              {/* ALL 12 USER SKILLS & TOOLS CARDS (Staggered Pop-In with Elastic Bounce + Touch Tap Support) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 my-auto">
                {activeSkillsGrid.map((skill, idx) => {
                  const isSkillActive = activeSkillId === skill.id;
                  return (
                    <motion.div
                      key={skill.id}
                      onClick={() =>
                        setActiveSkillId((prev) =>
                          prev === skill.id ? null : skill.id
                        )
                      }
                      initial={{
                        opacity: 0,
                        y: 35,
                        scale: 0.9,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.58,
                        delay: 0.12 + idx * 0.035,
                        ease: ELASTIC_SMOOTH_EASE,
                      }}
                      className="group relative h-34 sm:h-40 rounded-[22px] sm:rounded-[24px] bg-white/90 backdrop-blur-md border border-black/[0.05] shadow-[0_18px_40px_-15px_rgba(20,25,20,0.07)] overflow-hidden flex flex-col items-center justify-center p-3 sm:p-4 transition-all duration-300 cursor-pointer"
                    >
                      <div
                        style={{ backgroundColor: skill.hoverColor }}
                        className={`absolute inset-0 transition-opacity duration-300 ${
                          isSkillActive
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100'
                        }`}
                      />

                      <div
                        className={`relative z-10 text-center transition-transform duration-300 ${
                          isSkillActive
                            ? '-translate-y-2.5'
                            : 'group-hover:-translate-y-3'
                        }`}
                      >
                        <div
                          className={`text-[9px] sm:text-[10px] font-bold tracking-widest uppercase mb-1 sm:mb-1.5 transition-colors ${
                            isSkillActive
                              ? 'text-white/85'
                              : 'text-[#6E736D] group-hover:text-white/85'
                          }`}
                        >
                          {skill.tag}
                        </div>
                        <div
                          dir="ltr"
                          className={`font-sans font-extrabold text-sm sm:text-xl tracking-tight transition-colors ${
                            isSkillActive
                              ? 'text-white'
                              : 'text-[#18181B] group-hover:text-white'
                          }`}
                        >
                          {skill.title}
                        </div>
                      </div>

                      <p
                        className={`relative z-10 text-[10px] sm:text-[11px] text-white/95 text-center max-w-[215px] transition-all duration-300 leading-snug sm:leading-relaxed ${
                          isSkillActive
                            ? 'opacity-100 translate-y-1'
                            : 'opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-1.5'
                        }`}
                      >
                        {skill.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
              </motion.div>
            </motion.section>
          )}

          {/* ============================================================
              SCENE 4: "استكشف دراسات الحالة" (`Explore Our Case Studies` — Video @ `00:13 – 00:15`)
          ============================================================ */}
          {activeSection === 4 && (
            <motion.section
              key="scene-4-cases"
              custom={slideDirection}
              variants={sectionSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative w-full bg-[#FFFFFF] min-h-[calc(100dvh-5rem)] flex flex-col justify-between overflow-visible"
            >
              <motion.div
                animate={
                  wipingSection === 4
                    ? { y: -150, opacity: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.62,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="w-full max-w-[1320px] mx-auto px-4 sm:px-10 md:px-14 pt-4 sm:pt-6 pb-20 sm:pb-14 flex-1 flex flex-col justify-between"
              >
              {/* Top Row: Title on Right + "Get Full Access" Pill on Left (`00:14`) */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: ELASTIC_SMOOTH_EASE }}
                className="flex flex-wrap items-center justify-between gap-3 sm:gap-4"
              >
                <h2 className="font-serif-display text-3xl sm:text-6xl font-extrabold text-[#18181B] tracking-tight">
                  <WordLightUpHeading
                    key={`cases-h2-${lang}`}
                    text={
                      isEn
                        ? 'Explore Case Studies & Projects'
                        : 'استكشف دراسات الحالة والمشاريع'
                    }
                    delayOffset={0.12}
                    stagger={0.09}
                  />
                </h2>

                <button
                  onClick={onGoToProjects}
                  className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#EEF3EC] hover:bg-[#18181B] text-[#18181B] hover:text-white text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                >
                  <ArrowUpLeft className="w-4 h-4 text-[#4E7D5B]" />
                  <span>{isEn ? 'Open Interactive Theater' : 'فتح المسرح التفاعلي الكامل'}</span>
                </button>
              </motion.div>

              {/* Center Asymmetric Showcase Grid (`00:14–00:15`) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch my-auto py-3 sm:py-4">
                {/* Featured Case Card (5 cols) — Persistent Shell + Zero-Delay Spring Inner Transition */}
                <motion.div
                  initial={{ opacity: 0, y: 36, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.14, ease: ELASTIC_SMOOTH_EASE }}
                  className="lg:col-span-5 rounded-[28px] sm:rounded-[34px] bg-[#E9F0E6] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[320px] sm:min-h-[370px] shadow-[0_22px_55px_-20px_rgba(0,0,0,0.08)] transform-gpu"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={`featured-case-${featuredCaseProject.id}`}
                      initial={{
                        opacity: 0,
                        x: caseSlideDir > 0 ? -42 : 42,
                        scale: 0.96,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        x: caseSlideDir > 0 ? 42 : -42,
                        scale: 0.96,
                      }}
                      transition={{
                        x: CASE_CARD_SPRING,
                        scale: CASE_CARD_SPRING,
                        opacity: { duration: 0.52, ease: EASE_OUT_SETTLE },
                      }}
                      className="w-full h-full flex-1 flex flex-col justify-between transform-gpu will-change-[transform,opacity]"
                    >
                      <div className="flex items-start justify-between gap-3 sm:gap-4 relative z-10">
                        <div className="max-w-[270px]">
                          <div className="text-xs font-bold text-[#4E7D5B] mb-1.5">
                            {featuredCaseProject.client} · {featuredCaseProject.year}
                          </div>
                          <h3 className="font-serif-display text-xl sm:text-3xl font-extrabold text-[#18181B] leading-snug mb-2.5 sm:mb-3">
                            {featuredCaseProject.caseStudyHeadline}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#4A4F48] leading-relaxed line-clamp-3">
                            {featuredCaseProject.description}
                          </p>
                        </div>

                        <button
                          onClick={onGoToProjects}
                          aria-label="فتح المشروع"
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#18181B] text-[#18181B] hover:text-white flex items-center justify-center shadow-xs transition-colors shrink-0 cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Bottom Metric Pills (`24`, `128`) + Preview Image */}
                      <div className="flex items-end justify-between gap-3 sm:gap-4 mt-5 sm:mt-6 relative z-10">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white text-xs font-bold text-[#18181B] shadow-2xs">
                            <span>24</span>
                            <Bookmark className="w-3.5 h-3.5 text-[#6E736D]" />
                          </span>
                          <button
                            onClick={() =>
                              setLikedCases((prev) => ({
                                ...prev,
                                [featuredCaseProject.id]:
                                  !prev[featuredCaseProject.id],
                              }))
                            }
                            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white text-xs font-bold text-[#18181B] shadow-2xs cursor-pointer"
                          >
                            <span>
                              {likedCases[featuredCaseProject.id] ? 129 : 128}
                            </span>
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                likedCases[featuredCaseProject.id]
                                  ? 'fill-[#EA6E6E] text-[#EA6E6E]'
                                  : 'text-[#EA6E6E]'
                              }`}
                            />
                          </button>
                        </div>

                        <div
                          onClick={onGoToProjects}
                          className="w-34 sm:w-48 h-28 sm:h-36 rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-lg border-2 border-white cursor-pointer group shrink-0"
                        >
                          <img
                            src={
                              featuredCaseProject.phoneScreens[0]?.imageUrl ||
                              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
                            }
                            alt={featuredCaseProject.title}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 transform-gpu"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* Right 3 Vertical Cards + Bottom Description (`00:14–00:15`) with Silky Spring Morphing */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-5 sm:gap-6">
                  <LayoutGroup id="cases-preview-cards-group">
                    <div className="grid grid-cols-3 gap-2.5 sm:gap-4 h-[190px] sm:h-[250px] relative">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {sideCaseProjects.map((proj, idx) => {
                          const cardStyles = [
                            {
                              bg: '#F4F5F3',
                              text: 'text-[#18181B]',
                              sub: 'text-[#6E736D]',
                            },
                            {
                              bg: 'linear-gradient(145deg, #F8B4B4 0%, #EA6E6E 60%, #E05A5A 100%)',
                              text: 'text-white',
                              sub: 'text-white/85',
                            },
                            {
                              bg: 'linear-gradient(145deg, #B5CFAF 0%, #86AB7C 60%, #6D9363 100%)',
                              text: 'text-white',
                              sub: 'text-white/85',
                            },
                          ][idx];

                          return (
                            <motion.div
                              key={proj.id}
                              layout
                              initial={{
                                opacity: 0,
                                x: caseSlideDir > 0 ? -42 : 42,
                                scale: 0.92,
                              }}
                              animate={{
                                opacity: 1,
                                x: 0,
                                scale: 1,
                              }}
                              exit={{
                                opacity: 0,
                                x: caseSlideDir > 0 ? 42 : -42,
                                scale: 0.92,
                              }}
                              transition={CASE_CARD_SPRING}
                              onClick={() => {
                                setCaseSlideDir(1);
                                setCasePreviewIdx(
                                  (casePreviewIdx + idx + 1) % projects.length
                                );
                              }}
                              style={{ background: cardStyles.bg }}
                              className="rounded-[22px] sm:rounded-[30px] p-3.5 sm:p-6 flex flex-col justify-between relative overflow-hidden cursor-pointer group shadow-[0_18px_40px_-18px_rgba(0,0,0,0.1)] transform-gpu will-change-[transform,opacity]"
                            >
                              <div>
                                <div
                                  className={`text-[9px] sm:text-[11px] font-bold mb-1 transition-colors duration-300 truncate ${cardStyles.sub}`}
                                >
                                  {proj.client}
                                </div>
                                <h4
                                  dir="auto"
                                  className={`font-serif-display text-sm sm:text-xl font-extrabold leading-snug transition-colors duration-300 ${cardStyles.text}`}
                                >
                                  {proj.title}
                                </h4>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-[#18181B] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                </span>
                                <span
                                  className={`text-[9px] sm:text-[11px] font-bold transition-colors duration-300 ${cardStyles.sub}`}
                                >
                                  {proj.year}
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  </LayoutGroup>

                  {/* Bottom Editorial Description & "Explore In Details ->" Link (`00:14–00:15`) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.25, ease: ELASTIC_SMOOTH_EASE }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1 sm:px-2"
                  >
                    <div className="space-y-3 max-w-md">
                      <p className="text-xs sm:text-sm text-[#4A4F48] leading-relaxed">
                        اكتشف مجموعة مختارة من المشاريع الرقمية ودراسات الحالة التي تجمع بين الابتكار الحركي، عمق التجربة، والهندسة البرمجية المتقنة.
                      </p>
                      <button
                        onClick={onGoToProjects}
                        className="group inline-flex items-center gap-2 text-xs font-extrabold text-[#18181B] border-b border-[#18181B] pb-1 cursor-pointer"
                      >
                        <span>استعرض التفاصيل في مسرح المشاريع</span>
                        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                      </button>
                    </div>

                    {/* Prev/Next Circular Switchers (`00:14` bottom-left) */}
                    <div className="flex items-center gap-2.5 self-end sm:self-auto">
                      <button
                        onClick={() => {
                          setCaseSlideDir(-1);
                          setCasePreviewIdx(
                            (prev) =>
                              (prev - 1 + projects.length) % projects.length
                          );
                        }}
                        aria-label="المشروع السابق"
                        className="w-11 h-11 rounded-full bg-[#EEF3EC] hover:bg-[#18181B] text-[#18181B] hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setCaseSlideDir(1);
                          setCasePreviewIdx(
                            (prev) => (prev + 1) % projects.length
                          );
                        }}
                        aria-label="المشروع التالي"
                        className="w-11 h-11 rounded-full bg-[#EEF3EC] hover:bg-[#18181B] text-[#18181B] hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
              </motion.div>
            </motion.section>
          )}

          {/* ============================================================
              SCENE 5: "CONTACT US · تواصل معي" (Video @ `00:16 – 00:17`)
          ============================================================ */}
          {activeSection === 5 && (
            <motion.section
              key="scene-5-contact"
              custom={slideDirection}
              variants={sectionSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative w-full bg-[#FFFFFF] min-h-[calc(100dvh-5rem)] flex flex-col justify-between overflow-visible"
            >
              <motion.div
                animate={
                  wipingSection === 5
                    ? { y: -150, opacity: 0 }
                    : { y: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.62,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="w-full max-w-[1320px] mx-auto px-4 sm:px-10 md:px-14 pt-4 sm:pt-6 pb-20 sm:pb-14 flex-1 flex flex-col justify-between"
              >
              {/* TOP / CENTER GIANT "CONTACT US" + TILTED CORAL OVERLAY CARD (`00:16 -> 00:17`) */}
              <div className="relative z-10 flex-1 flex items-center justify-center my-auto py-16 sm:py-10">
                {/* Giant Display Text (`00:16`) */}
                <motion.div
                  initial={{ scale: 0.88, opacity: 0, y: 35 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: ELASTIC_SMOOTH_EASE }}
                  dir="ltr"
                  className="pointer-events-none font-sans font-extrabold text-[14vw] sm:text-[13vw] xl:text-[168px] leading-none tracking-tight text-[#18181B] select-none text-center whitespace-nowrap"
                >
                  CONTACT US
                </motion.div>

                {/* Tilted Coral-Pink Info Card dropping onto center of "CONTACT US" (`00:17`) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.72, rotate: -12, y: -40 }}
                  animate={{ opacity: 1, scale: 1, rotate: -4.5, y: 8 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.32,
                    ease: ELASTIC_SMOOTH_EASE,
                  }}
                  style={{
                    background:
                      'linear-gradient(135deg, #F9B4B4 0%, #EE7B7B 55%, #E56363 100%)',
                  }}
                  className="absolute z-20 w-[255px] sm:w-[320px] rounded-[24px] sm:rounded-[26px] p-4 sm:p-6 text-white shadow-[0_28px_60px_-15px_rgba(229,99,99,0.55)] border border-white/30 text-left"
                  dir="ltr"
                >
                  <div className="font-bold text-xs sm:text-base space-y-1 sm:space-y-1.5 leading-snug">
                    <div className="text-white font-extrabold text-sm sm:text-base">
                      Ken · Amjad Alturki
                    </div>
                    <a
                      href="tel:+967730015764"
                      className="block text-white/90 hover:text-white transition-colors"
                    >
                      +967 730 015 764
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="block text-white underline decoration-white/50 hover:decoration-white cursor-pointer"
                    >
                      {copiedEmail
                        ? 'Copied: amjd1aot1@gmail.com ✓'
                        : 'amjd1aot1@gmail.com'}
                    </button>
                    <div className="text-white/90">
                      Sana&apos;a, Yemen · Remote Worldwide
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* SOCIAL LINKS & DIRECT ACTIONS BAR */}
              <div className="relative z-30 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-4 pb-4 pointer-events-auto">
                <a
                  href="https://wa.me/967730015764"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EEF3EC] hover:bg-[#18181B] text-[#18181B] hover:text-white text-xs font-bold transition-colors"
                >
                  <span>{isEn ? 'WhatsApp' : 'واتساب مباشر'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/amjd1aot1-del"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F7F5] hover:bg-[#18181B] text-[#18181B] hover:text-white text-xs font-bold border border-black/[0.05] transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/%D8%A7%D9%85%D8%AC%D8%AF-%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A-252781419"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F7F5] hover:bg-[#0A66C2] text-[#18181B] hover:text-white text-xs font-bold border border-black/[0.05] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://instagram.com/ier7.t"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F7F5] hover:bg-[#E1306C] text-[#18181B] hover:text-white text-xs font-bold border border-black/[0.05] transition-colors"
                >
                  <span>Instagram · @ier7.t</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/cv.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#18181B] hover:bg-[#EA6E6E] text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Resume · CV' : 'السيرة الذاتية · CV'}</span>
                </a>
              </div>

              {/* BOTTOM CONTACT BENTO FORM (`00:17`) with Staggered Pop */}
              <motion.form
                initial={{ opacity: 0, y: 55, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.68,
                  delay: 0.38,
                  ease: ELASTIC_SMOOTH_EASE,
                }}
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (isSending) return;
                  setIsSending(true);
                  setFormError(null);
                  const web3Key =
                    (import.meta as unknown as { env?: Record<string, string> }).env
                      ?.VITE_WEB3FORMS_KEY || '2080376e-f548-4447-a509-b876b2ff85c6';
                  try {
                    const formData = new FormData();
                    formData.append('access_key', web3Key);
                    formData.append('from_name', 'Ken Portfolio Contact');
                    formData.append('name', contactForm.name);
                    formData.append('email', contactForm.email);
                    formData.append(
                      'subject',
                      contactForm.subject || 'رسالة جديدة من Ken Portfolio'
                    );
                    formData.append('message', contactForm.message);

                    const res = await fetch('https://api.web3forms.com/submit', {
                      method: 'POST',
                      body: formData,
                    });
                    const data = await res.json();
                    if (res.ok && data.success) {
                      setFormSent(true);
                      setContactForm({ name: '', email: '', subject: '', message: '' });
                      setIsSending(false);
                      setTimeout(() => setFormSent(false), 4000);
                      return;
                    }
                    setFormError(
                      data?.message ||
                        (isEn
                          ? 'Could not send message. Please try WhatsApp or email.'
                          : 'تعذر الإرسال حالياً، جرب واتساب أو البريد المباشر.')
                    );
                    setIsSending(false);
                    return;
                  } catch {
                    // Fallback to mailto below if offline
                  }
                  setIsSending(false);
                  setFormSent(true);
                  window.location.href = `mailto:amjd1aot1@gmail.com?subject=${encodeURIComponent(
                    contactForm.subject || 'مشروع جديد'
                  )}&body=${encodeURIComponent(
                    `${contactForm.name} (${contactForm.email}):\n\n${contactForm.message}`
                  )}`;
                  setTimeout(() => setFormSent(false), 3000);
                }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 pb-2"
              >
                {/* Right/Left 9 Columns: 3 Rounded Input Pills on Top + Wide Message Box Below */}
                <div className="lg:col-span-9 flex flex-col gap-3 sm:gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    <input
                      type="text"
                      required
                      placeholder={isEn ? 'Your Name' : 'الاسم · Name'}
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="h-13 sm:h-16 px-5 sm:px-6 rounded-[18px] sm:rounded-[22px] bg-[#F6F7F5] focus:bg-white border border-black/[0.04] focus:border-[#EA6E6E] outline-none text-xs sm:text-sm font-medium text-[#18181B] placeholder:text-[#8E938C] transition-all"
                    />
                    <input
                      type="email"
                      required
                      placeholder={isEn ? 'Email Address' : 'البريد الإلكتروني · E-mail'}
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="h-13 sm:h-16 px-5 sm:px-6 rounded-[18px] sm:rounded-[22px] bg-[#F6F7F5] focus:bg-white border border-black/[0.04] focus:border-[#EA6E6E] outline-none text-xs sm:text-sm font-medium text-[#18181B] placeholder:text-[#8E938C] transition-all"
                    />
                    <input
                      type="text"
                      placeholder={isEn ? 'Subject' : 'الموضوع · Subject'}
                      value={contactForm.subject}
                      onChange={(e) =>
                        setContactForm((p) => ({
                          ...p,
                          subject: e.target.value,
                        }))
                      }
                      className="h-13 sm:h-16 px-5 sm:px-6 rounded-[18px] sm:rounded-[22px] bg-[#F6F7F5] focus:bg-white border border-black/[0.04] focus:border-[#EA6E6E] outline-none text-xs sm:text-sm font-medium text-[#18181B] placeholder:text-[#8E938C] transition-all"
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    placeholder={isEn ? 'Project details or message...' : 'رسالتك أو تفاصيل المشروع · Message'}
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full p-5 sm:p-6 rounded-[22px] sm:rounded-[26px] bg-[#F6F7F5] focus:bg-white border border-black/[0.04] focus:border-[#EA6E6E] outline-none text-xs sm:text-sm font-medium text-[#18181B] placeholder:text-[#8E938C] resize-none transition-all"
                  />
                  {formError && (
                    <div className="text-xs font-bold text-[#DC2626] px-2">
                      {formError}
                    </div>
                  )}
                </div>

                {/* Tall Coral-Pink Gradient Send Square Card (`00:17`) */}
                <button
                  type="submit"
                  disabled={isSending}
                  style={{
                    background:
                      'linear-gradient(145deg, #FAD0C4 0%, #F59A9A 52%, #EA6E6E 100%)',
                  }}
                  className="lg:col-span-3 min-h-[78px] sm:min-h-[120px] lg:min-h-full rounded-[22px] sm:rounded-[28px] text-white flex sm:flex-col items-center justify-center gap-3 shadow-[0_20px_45px_-15px_rgba(234,110,110,0.45)] hover:scale-[1.02] disabled:opacity-75 transition-transform cursor-pointer group"
                >
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl border border-white/40 bg-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {formSent ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </span>
                  <span className="font-serif-display font-bold text-sm sm:text-base tracking-wide">
                    {isSending
                      ? isEn
                        ? 'Sending...'
                        : 'جاري الإرسال...'
                      : formSent
                      ? isEn
                        ? 'Sent ✓'
                        : 'تم الإرسال ✓'
                      : isEn
                      ? 'Send Message'
                      : 'إرسال · Send'}
                  </span>
                </button>
              </motion.form>
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
