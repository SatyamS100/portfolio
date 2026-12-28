export interface ExperienceItem {
  role: string;
  org: string;
  category: string;
  timeframe: string;
  summary: string;
  metric?: string;
}

export interface EducationItem {
  year: string;
  degree: string;
  institute: string;
  score: string;
  note?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface AwardItem {
  rank: string;
  detail: string;
}

export const profile = {
  name: 'Satyam Subham Sahoo',
  shortName: 'Satyam Sahoo',
  headline: 'ML & Computer Vision Engineer',
  subheadline: 'Dual Degree @ IIT Kharagpur (2028) · Co-Founder @ MusiQ',
  availability: 'Open to ML / CV / AI Internships',
  location: 'Kharagpur, India · Open to Remote / Relocation',
  email: 'satyamsubham100@gmail.com',
  resumeUrl: '/resume.pdf',
  /**
   * Paste a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxx")
   * to make the footer form submit directly. When empty, it gracefully
   * opens the visitor's email client with the message pre-filled.
   */
  contactEndpoint: '',
  metaDescription:
    'Portfolio of Satyam Subham Sahoo — AI, Machine Learning & Computer Vision Engineer at IIT Kharagpur. Building real-time perception, fintech risk models, and low-latency ML systems.',
  introSummary:
    'I study Industrial Engineering & Management with minors in AI and CSE at IIT Kharagpur, and spend most of my time shipping measurable ML systems—from a 10ms real-time guitar tutor (MusiQ) to calibrated fintech default models and multimodal evaluation pipelines.',
  links: {
    linkedin: 'https://www.linkedin.com/in/satyamsubham100/',
    github: 'https://github.com/SatyamS100/',
    codeforces: 'https://codeforces.com/profile/satyams100',
  },
  features: {
    /** Flip to true once the Act 4 Agentic AI chat island is built. */
    agenticChat: false,
  },
  quickMetrics: [
    { value: '200×', label: 'MusiQ latency cut', sub: '2s → 10ms' },
    { value: '0.99', label: 'mAP@0.5 · YOLOv11', sub: 'custom OBB dataset' },
    { value: '0.997', label: 'ROC-AUC · Perfios', sub: '2.5% baseline FNR' },
    { value: '8.52', label: 'CGPA / 10 · IIT KGP', sub: 'B.Tech + M.Tech (2028)' },
  ],
  experiences: [
    {
      role: 'Co-Founder & ML Engineer',
      org: 'MusiQ',
      category: 'Startup · AI Guitar Tutor',
      timeframe: 'Oct 2025 – Present',
      summary:
        'Leading a 5-person team building a real-time AI guitar tutor with ACFA, IIT KGP. Trained YOLOv11 OBB (0.99 mAP@0.5), deployed FastAPI + client-side MediaPipe, and cut latency from 2s to 10ms. Ranked 1st & 3rd in RMSOEE startup competitions and 3rd in the AI dept competition.',
      metric: '10ms inference',
    },
    {
      role: 'Data Science Intern',
      org: 'Perfios',
      category: 'Fintech',
      timeframe: 'Jan 2026 – Apr 2026',
      summary:
        'Built an IFRS-9 ECL synthetic loan-default pipeline across 5k+ borrowers, engineered 60+ behavioral NLP features cutting baseline FNR to 2.5%, and trained a calibrated LightGBM (ROC-AUC 0.997, KS 0.955) explained via TreeExplainer SHAP.',
      metric: '0.997 ROC-AUC',
    },
    {
      role: 'Machine Learning Intern',
      org: 'Yoshi Studio',
      category: 'Digital Media',
      timeframe: 'Jul 2025 – Nov 2025',
      summary:
        'Built a multimodal content-engagement scorer using EfficientNetV2, YOLO & WhisperX. Hit 0.89 R² on image engagement via owner-normalized scoring and Grad-CAM; identified mean motion pace as the top Reels ROI driver.',
      metric: '0.89 R² score',
    },
    {
      role: 'Computer Vision Intern',
      org: 'Jhumpa Cosmetics',
      category: 'BeautyTech',
      timeframe: 'Jul 2025 – Aug 2025',
      summary:
        'Shipped a real-time Flask diagnostic app powered by dual EfficientNetV2 classifiers (85.0% across 10 skin diseases, 91.89% across 3 skin types) and YOLOv7 pimple localization (0.30 mAP@0.5 on 416 images).',
      metric: '91.89% acc.',
    },
    {
      role: 'Associate Manager',
      org: 'Entrepreneurship Cell, IIT KGP',
      category: 'Leadership',
      timeframe: '2024',
      summary:
        'Led GES and EAD 2024 with 50+ leaders and 15+ sessions, driving 10,000+ attendees toward student startup culture.',
    },
    {
      role: 'Executive Head',
      org: 'PPGS, IIT KGP',
      category: 'Leadership',
      timeframe: '2024',
      summary:
        'Directed a 10+ member team delivering 2,000+ event registrations and compiled a 25+ professor internship database.',
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      year: '2028',
      degree: 'B.Tech (Hons.) + M.Tech Dual Degree (5Y) — Industrial Engg. & Management',
      institute: 'IIT Kharagpur',
      score: '8.52 / 10',
      note: 'Minors in Artificial Intelligence (4Y) and Computer Science & Engg. (4Y)',
    },
    {
      year: '2022',
      degree: 'CBSE Class XII',
      institute: 'Kendriya Vidyalaya No.1, Cuttack',
      score: '94.6%',
    },
    {
      year: '2020',
      degree: 'CBSE Class X',
      institute: 'Kendriya Vidyalaya No.1, Cuttack',
      score: '97.4%',
    },
  ] satisfies EducationItem[],
  skills: [
    {
      group: 'Computer Vision',
      items: ['YOLOv7', 'YOLOv11 (OBB)', 'EfficientNetV2', 'MediaPipe', 'OpenCV', 'DeepFace', 'Grad-CAM'],
    },
    {
      group: 'Deep Learning & GenAI',
      items: ['PyTorch', 'TensorFlow', 'Generative LLMs', 'LangGraph', 'Multi-Agent Systems', 'ChromaDB RAG', 'WhisperX'],
    },
    {
      group: 'Classical ML & Data',
      items: ['LightGBM', 'Scikit-learn', 'SHAP', 'SMOTE-ENN', 'NumPy', 'Pandas', 'Statistical Modeling'],
    },
    {
      group: 'Backend & MLOps',
      items: ['FastAPI', 'Flask', 'Docker', 'ONNX', 'Concurrency / Threading', 'Git'],
    },
    {
      group: 'Languages',
      items: ['Python', 'C / C++', 'SQL', 'JavaScript'],
    },
  ] satisfies SkillGroup[],
  coursework: [
    'Probability & Statistics',
    'Programming & Data Structures*',
    'Algorithms Lab',
    'Statistical Learning with Application*',
    'Linear Algebra',
    'Advanced & Transform Calculus',
    'Numerical Analysis',
    'Simulation*',
    'Operations Research I & II*',
    'Economics & Engineering Economy',
  ],
  awards: [
    {
      rank: 'Rank 1 & 3',
      detail: 'RMSOEE startup competitions (MusiQ); 3rd place in the AI Department competition, IIT KGP',
    },
    {
      rank: '3rd · Top 5',
      detail: 'Open IIT Data Analytics (3rd) and GC Data Analytics (Top 5 across 23 halls)',
    },
    {
      rank: 'Finalist',
      detail: 'CaseQuesta National Case Study Competition, Apogee 2024 — BITS Pilani',
    },
    {
      rank: 'Top 5%',
      detail: 'CodeChef Starter 199D (1,377 / 28,000+); SOF IMO State Rank 25 (Assam)',
    },
  ] satisfies AwardItem[],
};
