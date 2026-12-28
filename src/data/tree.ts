export interface TreeDetail {
  badge: string;
  title: string;
  subtitle: string;
  metric?: string;
  metricLabel?: string;
  body: string;
  bullets?: string[];
  tags?: string[];
  linkUrl?: string;
  linkLabel?: string;
  action?: 'scroll-neural' | 'scroll-log';
}

export interface TreeNode {
  id: string;
  label: string;
  kicker: string;
  summary: string;
  accent?: 'primary' | 'secondary' | 'warn';
  children?: TreeNode[];
  detail?: TreeDetail;
}

export const portfolioTree: TreeNode = {
  id: 'root',
  label: 'Satyam',
  kicker: 'origin · IIT KGP',
  summary: 'Pick a branch to unfurl',
  children: [
    {
      id: 'career',
      label: 'Career',
      kicker: '01 · work & builds',
      summary: 'Internships, ongoing startup & completed AI systems.',
      accent: 'primary',
      children: [
        {
          id: 'internships',
          label: 'Internships',
          kicker: '3 industry roles',
          summary: 'Fintech, Digital Media & BeautyTech ML.',
          accent: 'primary',
          children: [
            {
              id: 'perfios',
              label: 'Perfios',
              kicker: 'Jan – Apr 2026 · Fintech',
              summary: 'IFRS-9 default modeling · 0.997 ROC-AUC',
              accent: 'primary',
              detail: {
                badge: 'Data Science Intern',
                title: 'Perfios — Loan Default & IFRS-9 Risk',
                subtitle: 'Jan 2026 – Apr 2026 · Fintech',
                metric: '0.997',
                metricLabel: 'ROC-AUC · 2.5% FNR',
                body: 'Simulated a 12-month IFRS-9 Expected Credit Loss pipeline across 5,000+ synthetic borrowers, engineered 60+ behavioral NLP features from bank narratives, and built explainable calibrated LightGBM models.',
                bullets: [
                  '60+ behavioral NLP features flagging NACH bounces & payday loans.',
                  'Calibrated LightGBM via SMOTE-ENN (ROC-AUC 0.997, KS-Stat 0.955).',
                  'Explained borrower-level risk drivers using TreeExplainer SHAP.',
                ],
                tags: ['LightGBM', 'SHAP', 'SMOTE-ENN', 'NLP', 'Python'],
                linkUrl: '/projects/perfios-credit-risk',
                linkLabel: 'Open Model Card →',
              },
            },
            {
              id: 'yoshi',
              label: 'Yoshi Studio',
              kicker: 'Jul – Nov 2025 · Media',
              summary: 'Multimodal engagement · 0.89 R²',
              accent: 'secondary',
              detail: {
                badge: 'ML Intern',
                title: 'Yoshi Studio — Multimodal Engagement Scorer',
                subtitle: 'Jul 2025 – Nov 2025 · Digital Media',
                metric: '0.89 R²',
                metricLabel: 'owner-normalized score',
                body: 'Scored static posts with EfficientNetV2 + Grad-CAM and analyzed video reels using YOLO and WhisperX, removing follower-count bias to surface creative drivers.',
                bullets: [
                  'Log-normalized target scaled by owner ID removed follower bias.',
                  'Grad-CAM attention maps gave editors clear visual feedback.',
                  'RF regressor found mean motion pace as the #1 Reels ROI driver.',
                ],
                tags: ['EfficientNetV2', 'Grad-CAM', 'YOLO', 'WhisperX'],
                linkUrl: '/projects/yoshi-content-engagement',
                linkLabel: 'Open Model Card →',
              },
            },
            {
              id: 'jhumpa',
              label: 'Jhumpa Cosmetics',
              kicker: 'Jul – Aug 2025 · BeautyTech',
              summary: 'Real-time skin CV · 91.89% acc.',
              accent: 'warn',
              detail: {
                badge: 'Computer Vision Intern',
                title: 'Jhumpa Cosmetics — Skin Diagnostics',
                subtitle: 'Jul 2025 – Aug 2025 · BeautyTech',
                metric: '91.89%',
                metricLabel: 'skin-type accuracy',
                body: 'Built and deployed a real-time Flask facial diagnostic pipeline combining dual EfficientNetV2 classifiers with YOLOv7 pimple localization bounding boxes.',
                bullets: [
                  '85.0% accuracy on 10 skin diseases; 91.89% on 3 skin types.',
                  'YOLOv7 on 416 images (0.30 mAP@0.5) for lesion localization.',
                  'Flask backend wired directly to a real-time diagnostic UI.',
                ],
                tags: ['EfficientNetV2', 'YOLOv7', 'OpenCV', 'Flask'],
                linkUrl: '/projects/jhumpa-skin-diagnostics',
                linkLabel: 'Open Model Card →',
              },
            },
          ],
        },
        {
          id: 'ongoing',
          label: 'Projects Ongoing',
          kicker: 'live · shipping now',
          summary: 'MusiQ startup & current experiments.',
          accent: 'warn',
          children: [
            {
              id: 'musiq',
              label: 'MusiQ',
              kicker: 'Oct 2025 – Present · Startup',
              summary: 'Real-time AI guitar tutor · 10ms latency',
              accent: 'warn',
              detail: {
                badge: 'Co-Founder & ML Engineer',
                title: 'MusiQ — Real-Time AI Guitar Tutor',
                subtitle: 'Oct 2025 – Present · ACFA, IIT KGP',
                metric: '200×',
                metricLabel: '2s → 10ms latency',
                body: 'Leading a 5-person team building an interactive AI guitar tutor on a proprietary audiovisual dataset collected with ACFA, IIT Kharagpur.',
                bullets: [
                  'YOLOv11 custom OBB model hit 0.99 mAP@0.5 & 0.914 mAP@0.5:0.95.',
                  'FastAPI coordinate stream + client-side MediaPipe JS validation.',
                  'Swapped MERT for MFCC/Chroma/Mel to slash latency 2s → 10ms.',
                  'Rank 1 & 3 in RMSOEE startup contests; 3rd in AI Dept competition.',
                ],
                tags: ['YOLOv11 OBB', 'MediaPipe', 'FastAPI', 'Audio ML'],
                linkUrl: '/projects/musiq-ai-guitar-tutor',
                linkLabel: 'Open Model Card →',
              },
            },
            {
              id: 'field-log',
              label: 'Lab Log',
              kicker: 'regular updates',
              summary: 'What I am reading, building & trying.',
              accent: 'secondary',
              detail: {
                badge: 'Living Notebook',
                title: 'Regular Lab Log & Experiments',
                subtitle: 'Updated via Markdown in src/content/log/',
                metric: 'Live',
                metricLabel: 'updated regularly',
                body: 'A dated feed of small wins, benchmarks, reading notes, and daily experiments across MusiQ, chess, Matiks speed maths, and new AI papers.',
                bullets: [
                  'Building: MusiQ 10ms fret & audio robustness loop.',
                  'Experiment: Daily chess + Matiks + reading stack.',
                  'Shipped: This dynamic portfolio v2.',
                ],
                tags: ['Markdown', 'Updates', 'Experiments'],
                linkUrl: '/log',
                linkLabel: 'Open full Lab Log →',
                action: 'scroll-log',
              },
            },
          ],
        },
        {
          id: 'completed',
          label: 'Projects Completed',
          kicker: '3 shipped builds',
          summary: 'Multi-agent RAG, NLP & multimodal eval.',
          accent: 'secondary',
          children: [
            {
              id: 'venture',
              label: 'AI Venture Studio',
              kicker: 'Dec 2025 · Self Project',
              summary: '8-agent RAG DAG · 51-field JSON',
              accent: 'secondary',
              detail: {
                badge: 'Multi-Agent Systems',
                title: 'AI Venture Studio — 8-Agent Pipeline',
                subtitle: 'Dec 2025 · Self Project',
                metric: '51-field',
                metricLabel: 'strict JSON schema',
                body: 'Treated LLM agents like reliable backend services: fan-out barriers, semantic caching (0.25 threshold / 7-day TTL), token-bucket limits (0.25 RPS), and ChromaDB grounding.',
                bullets: [
                  '1.1× throughput gain via semantic caching + fan-out barriers.',
                  'HTTP 429 retry-then-degrade logic with semaphores & threading.',
                  'Grounded responses with a 128-doc ChromaDB RAG cache.',
                ],
                tags: ['LangGraph', 'ChromaDB', 'RAG', 'Concurrency'],
                linkUrl: '/projects/ai-venture-studio',
                linkLabel: 'Open Model Card →',
              },
            },
            {
              id: 'sentiment',
              label: 'Sentiment Platform',
              kicker: 'Jun 2026 · Self Project',
              summary: 'Sarcasm-aware NLP · 50% faster',
              accent: 'primary',
              detail: {
                badge: 'Real-Time NLP',
                title: 'Multi-Agent Sentiment Platform',
                subtitle: 'Jun 2026 · Self Project',
                metric: '50%',
                metricLabel: '66s → 33s runtime',
                body: 'Real-time Reddit & StockTwits pipeline fusing transformer sentiment with tabular equity data while filtering retail irony and cutting API usage by ~68%.',
                bullets: [
                  'ThreadPoolExecutor + strategic routing cut API volume ~68%.',
                  'Sarcasm-aware NLP & velocity-spike filtering for equity signals.',
                ],
                tags: ['Transformers', 'NLP', 'ThreadPoolExecutor'],
                linkUrl: '/projects/multi-agent-sentiment',
                linkLabel: 'Open Model Card →',
              },
            },
            {
              id: 'interview',
              label: 'AI Interview System',
              kicker: 'Nov 2025 · Course Project',
              summary: '5-stage WhisperX + DeepFace pipeline',
              accent: 'warn',
              detail: {
                badge: 'Multimodal Pipeline',
                title: 'AI Interview Assessment System',
                subtitle: 'Nov 2025 · IIT Kharagpur',
                metric: '5-stage',
                metricLabel: 'Dockerized workflow',
                body: 'Parses candidate CVs into 10 tailored questions, transcribes video with WhisperX, detects facial emotion with DeepFace, and delivers verdicts in a manager dashboard.',
                bullets: [
                  'Structured (question, answer, emotion) JSON serialization.',
                  'Dockerized dashboard with per-candidate video playback.',
                ],
                tags: ['WhisperX', 'DeepFace', 'Docker', 'LLM Agents'],
                linkUrl: '/projects/ai-interview-assessment',
                linkLabel: 'Open Model Card →',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'hobbies',
      label: 'Hobbies & Mind',
      kicker: '02 · beyond work',
      summary: 'Interactive neural map, magic, cubing, chess & more.',
      accent: 'secondary',
      children: [
        {
          id: 'neural-jump',
          label: 'Interactive Neural Map',
          kicker: '4 → 4 → 8 MLP',
          summary: 'Trace how curiosity connects to every hobby.',
          accent: 'secondary',
          detail: {
            badge: 'Live Neural Graph',
            title: 'Your Favorite Part — The Interactive Hobby MLP',
            subtitle: 'Scrolls straight to the live animated network below',
            metric: '16 nodes',
            metricLabel: '26 weighted edges',
            body: 'Hover or click any neuron in the interactive 4→4→8 diagram below to watch signal pulses travel from core drives (Try Everything, Pattern Hunger) through mental models to every hobby.',
            tags: ['Card Magic', 'Cubing', 'Chess', 'Matiks', 'YouTube'],
            linkUrl: '#hobbies-map',
            linkLabel: 'Jump to Neural Map ↓',
            action: 'scroll-neural',
          },
        },
        {
          id: 'perform',
          label: 'Create & Perform',
          kicker: 'story & craft',
          summary: 'Card magic, YouTube & Instagram reels.',
          accent: 'warn',
          children: [
            {
              id: 'magic-node',
              label: 'Card Magic',
              kicker: 'sleight of hand',
              summary: 'Timing, practice & human attention.',
              accent: 'warn',
              detail: {
                badge: 'Hobby · Performance',
                title: 'Card Magic & Misdirection',
                subtitle: 'Real-time human attention hacking',
                body: 'Learnt sleight of hand, pacing, and clean reveals. It is surprisingly similar to ML demo design: guide where someone looks, strip out friction, and practice until the mechanics disappear.',
                tags: ['Timing', 'Deliberate Practice', 'Showmanship'],
              },
            },
            {
              id: 'content-node',
              label: 'YouTube & Instagram',
              kicker: 'content creation',
              summary: 'Scripting, pacing & visual hooks.',
              accent: 'primary',
              detail: {
                badge: 'Hobby · Creator',
                title: 'YouTube Channel & Instagram Creation',
                subtitle: 'Short-form & long-form storytelling',
                body: 'Started creating both YouTube videos and Instagram content to get better at scripting, editing, hooks, and translating technical ideas into engaging visuals.',
                tags: ['Storytelling', 'Editing', 'Hooks'],
              },
            },
          ],
        },
        {
          id: 'sharpen',
          label: 'Sharpen & Compete',
          kicker: 'patterns & speed',
          summary: 'Cubing, chess, Matiks, puzzles & books.',
          accent: 'primary',
          children: [
            {
              id: 'cubing-node',
              label: 'Cubing & Puzzles',
              kicker: 'algorithms & logic',
              summary: 'Look-ahead & constraint snapping.',
              accent: 'secondary',
              detail: {
                badge: 'Hobby · Logic',
                title: 'Speedcubing & Puzzle Solving',
                subtitle: 'Chunking algorithms into muscle memory',
                body: 'Cubing builds calm look-ahead under a timer; logic puzzles train the instinct to spot the one constraint that collapses a messy search space.',
                tags: ['Speedcubing', 'Look-ahead', 'Logic Puzzles'],
              },
            },
            {
              id: 'chess-matiks',
              label: 'Chess & Matiks',
              kicker: 'daily reps',
              summary: 'Tactics & rapid mental arithmetic.',
              accent: 'primary',
              detail: {
                badge: 'Hobby · Competition',
                title: 'Chess & Matiks Speed Maths',
                subtitle: 'Tight feedback loops every day',
                body: 'Actively improving in chess (tactics, calculation, endgames) alongside regular speed-math sprints on Matiks to keep estimation and mental arithmetic razor sharp.',
                tags: ['Chess', 'Matiks', 'Speed Maths'],
              },
            },
            {
              id: 'books-node',
              label: 'Reading Books',
              kicker: 'broad priors',
              summary: 'Sampling across wide genres.',
              accent: 'warn',
              detail: {
                badge: 'Hobby · Learning',
                title: 'Reading Across Genres',
                subtitle: 'Better priors come from wide reading',
                body: 'Trying to read a diverse mix of books—psychology, startups, science, and stories—so my thinking never overfits to just one narrow domain.',
                tags: ['Non-Fiction', 'Startups', 'Psychology'],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'credentials',
      label: 'Credentials',
      kicker: '03 · resume snapshot',
      summary: 'Education, leadership, awards & tech stack.',
      accent: 'warn',
      children: [
        {
          id: 'education',
          label: 'Education',
          kicker: 'IIT Kharagpur',
          summary: 'Dual Degree (2028) · 8.52 CGPA',
          accent: 'primary',
          detail: {
            badge: 'Academic Background',
            title: 'IIT Kharagpur — M.Tech Dual Degree (5Y)',
            subtitle: '2023 – 2028 · Industrial Engg. & Management',
            metric: '8.52 / 10',
            metricLabel: 'CGPA · AI & CSE Minors',
            body: 'Pursuing B.Tech (Hons.) + M.Tech in Industrial Engineering & Management with dual 4-year minors in Artificial Intelligence and Computer Science & Engineering.',
            bullets: [
              'CBSE XII (2022): 94.6% — KV No.1, Cuttack',
              'CBSE X (2020): 97.4% — KV No.1, Cuttack',
              'Key labs: Statistical Learning, DSA, Algorithms, Simulation, OR I & II.',
            ],
            tags: ['AI Minor', 'CSE Minor', 'Stats', 'Algorithms'],
          },
        },
        {
          id: 'leadership',
          label: 'Leadership & Awards',
          kicker: 'impact & ranks',
          summary: 'E-Cell, PPGS, RMSOEE #1 & CodeChef Top 5%.',
          accent: 'warn',
          detail: {
            badge: 'Track Record',
            title: 'Leadership & Competition Honors',
            subtitle: 'Building teams & competing nationally',
            metric: 'Rank 1',
            metricLabel: 'RMSOEE Startup Comp.',
            body: 'Combined ML engineering with large-scale campus execution across E-Cell and PPGS while placing consistently in analytics, startup, and coding contests.',
            bullets: [
              'Associate Manager, E-Cell: GES & EAD 2024 — 50+ leaders, 10K+ attendees.',
              'Executive Head, PPGS: 10+ member team, 2K+ registrations, 25+ prof DB.',
              '3rd Open IIT Data Analytics · Top 5 GC Data Analytics (23 halls).',
              'CodeChef Starter 199D Top 5% · CaseQuesta Finalist · IMO State Rank 25.',
            ],
            tags: ['E-Cell', 'PPGS', 'Data Analytics', 'Competitive Coding'],
          },
        },
        {
          id: 'stack',
          label: 'Skills & Stack',
          kicker: 'honest inventory',
          summary: 'PyTorch, YOLO, LangGraph, FastAPI, Docker.',
          accent: 'secondary',
          detail: {
            badge: 'Technical Toolkit',
            title: 'Core Engineering & ML Stack',
            subtitle: 'Grouped cleanly — zero fake % bars',
            body: 'Hands-on shipping across the whole ML lifecycle: dataset curation, rotated object detection, classical tabular risk models, multi-agent orchestration, and low-latency APIs.',
            bullets: [
              'CV: YOLOv7, YOLOv11 OBB, EfficientNetV2, MediaPipe, OpenCV, Grad-CAM.',
              'DL & GenAI: PyTorch, TensorFlow, LLMs, LangGraph, ChromaDB RAG, WhisperX.',
              'ML & Data: LightGBM, Scikit-learn, SHAP, SMOTE-ENN, NumPy, Pandas.',
              'Backend: FastAPI, Flask, Docker, ONNX, Threading, Python, C/C++, JS.',
            ],
            tags: ['Python', 'PyTorch', 'YOLO', 'FastAPI', 'Docker'],
            linkUrl: '/resume.pdf',
            linkLabel: 'Download Resume PDF ↗',
          },
        },
      ],
    },
  ],
};
