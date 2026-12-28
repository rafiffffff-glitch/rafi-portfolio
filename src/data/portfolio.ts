export interface MetricItem {
  value: string;
  label: string;
}

export interface ProjectFigure {
  src: string;
  label: string;
  caption: string;
}

export type ProjectCategory = 'ALL' | 'AI & ML' | 'WEB & APPS' | 'IOT' | 'SECURITY & INFRA';

export type ProjectDiagramKey = 'focusmatrix' | 'esp32-iot' | 'nextcloud';

export interface ProjectFlowStep {
  stage: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  year: string;
  role: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  tech: string[];
  metrics: MetricItem[];
  flowSteps?: ProjectFlowStep[];
  figures?: ProjectFigure[];
  diagramKey?: ProjectDiagramKey;
  repoUrl?: string;
  featuredWide?: boolean;
}

export interface HonorItem {
  id: string;
  code: string;
  badge: string;
  accent: 'alarm' | 'cobalt';
  title: string;
  year: string;
  description: string;
  domains: string[];
}

export type CertIssuer = 'ALL' | 'GOOGLE' | 'ANTHROPIC' | 'OPENAI' | 'COMMUNITY';

export interface CertificateItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  issuerGroup: Exclude<CertIssuer, 'ALL'>;
  programType: string;
  issuedDate: string;
  credentialId?: string;
  verifyUrl?: string;
  image?: string;
  skills: string[];
}

export interface BentoPillar {
  code: string;
  title: string;
  description: string;
  featured?: boolean;
  diagram: 'ecg-wave' | 'calibration-funnel' | 'workflow-matrix' | 'security-layers';
  targetProjectId: string;
}

export const PROFILE = {
  brandName: 'RAFI IHSAN',
  fullName: 'Rafi Ihsan Santoso',
  roleHeadline:
    'Information Technology Undergraduate · AI/ML, Data Analytics & Full-Stack Engineering',
  location: 'Bandung, West Java, Indonesia',
  email: 'rafi5465646@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rafi-ihsan-santoso',
  linkedinHandle: 'linkedin.com/in/rafi-ihsan-santoso',
  githubUrl: 'https://github.com/rafiffffff-glitch',
  githubHandle: 'github.com/rafiffffff-glitch',
  heroSubIntro:
    'Turning raw signals, tabular datasets, and self-hosted systems into calibrated models, clean web software, and resilient infrastructure.',
  heroTelemetry: [
    { value: '98.76%', label: 'ECG Test Accuracy' },
    { value: '94.18%', label: 'Macro Recall (MIT-BIH)' },
    { value: '07', label: 'Verified Credentials' },
    { value: '2×', label: '2026 Competition Finalist' },
  ] as MetricItem[],
  bioParagraphs: [
    'I am an Information Technology undergraduate at Telkom University in Bandung focusing on applied artificial intelligence, data analytics, full-stack web engineering, and foundational cybersecurity.',
    'My work centers on end-to-end rigor: building preprocessing pipelines, training calibrated deep learning models for severely imbalanced biomedical signals at the Signal Processing for Intelligent System (SPIS) Laboratory, and shipping practical web tools like FocusMatrix with React, TypeScript, Vite, and Firebase.',
    'Outside coursework and research, I operate a hardened local Nextcloud server on Apache secured with UFW, Fail2Ban, two-factor authentication, and Cloudflare Tunnel—while exploring Go, AWS Cloud fundamentals, and competitive CTF forensics and cryptography.',
  ],
  bioFocusCallout:
    'Currently seeking internships and collaborative engineering projects in Data Analytics, AI Engineering, and Cloud Computing. Open to research, product prototypes, and technical partnerships.',
};

export const EXPERIENCE = {
  org: 'SPIS Laboratory',
  fullOrg: 'Signal Processing for Intelligent System Laboratory',
  unit: 'SPICE Expertise Group · School of Electrical Engineering, Telkom University',
  role: 'Study Group — Machine Learning & Deep Learning',
  period: 'Nov 2026 – Dec 2026',
  location: 'Bandung, Indonesia',
  summary:
    'Architected and evaluated a hybrid 1D Deep Learning pipeline (CoordConv-ResNet1D, BiGRU, Attention, and R-R interval feature engineering) to classify 5-class ECG arrhythmias across 109K samples from MIT-BIH. Mitigated extreme class imbalance and overconfidence via Focal Loss, Label Smoothing, Baseline Wander augmentation, TTA, Temperature Scaling, and Class Multiplier tuning.',
  metrics: [
    { value: '98.76%', label: '5-Class Accuracy' },
    { value: '94.18%', label: 'Macro Recall' },
    { value: '74.5% → 85.3%', label: 'Supraventricular (S)' },
    { value: '77.2% → 90.7%', label: 'Fusion Class (F)' },
  ] as MetricItem[],
};

export const EDUCATION = [
  {
    school: 'Telkom University (Universitas Telkom)',
    degree: 'B.Sc. in Information Technology',
    period: 'Aug 2026 – Present',
    location: 'Bandung, Indonesia',
    notes:
      'Focus on software engineering fundamentals, cloud computing, data analytics, and applied AI. Exploring Python deep learning pipelines, React/Vite/Firebase full-stack prototypes, and cybersecurity fundamentals with Go.',
  },
  {
    school: 'SMA Negeri 1 Gombong',
    degree: 'High School Diploma · GPA 86.86',
    period: 'Jul 2023 – May 2025',
    location: 'Central Java, Indonesia',
    notes:
      'Active member of Teknik Kepramukaan (Scout) and Dewan Kerja Ambalan (2023–2024), building cross-batch teamwork, field coordination, and fast analytical decision-making.',
  },
];

export const STACK_GROUPS = [
  {
    label: 'AI / ML & Data',
    items: ['Python', 'TensorFlow', 'ResNet1D', 'BiGRU', 'NumPy', 'pandas', 'scikit-learn', 'Generative AI'],
  },
  {
    label: 'Web & Backend',
    items: ['TypeScript', 'React', 'Vite', 'JavaScript', 'Go', 'Firebase', 'Express'],
  },
  {
    label: 'IoT, Sec & Infra',
    items: ['ESP32', 'Apache', 'Nextcloud', 'UFW', 'Fail2Ban', 'Cloudflare Tunnel', 'Git & GitHub', 'CTF / RSA'],
  },
];

export const BENTO_PILLARS: BentoPillar[] = [
  {
    code: 'PILLAR_01 · BIOMEDICAL AI',
    title: 'Calibrated ECG arrhythmia pipelines on 109K beats',
    description:
      'CoordConv-ResNet1D + BiGRU + Attention with Focal Loss, TTA, and Temperature Scaling to lift critical minority recall.',
    diagram: 'ecg-wave',
    targetProjectId: 'ecg-arrhythmia',
  },
  {
    code: 'PILLAR_02 · DATA RIGOR',
    title: 'Extreme imbalance & error analysis beyond raw accuracy',
    description:
      'Boosting Supraventricular recall from 74.5% to 85.3% and Fusion from 77.2% to 90.7% across MIT-BIH holdout evaluation.',
    featured: true,
    diagram: 'calibration-funnel',
    targetProjectId: 'ecg-arrhythmia',
  },
  {
    code: 'PILLAR_03 · WEB & IOT SYSTEMS',
    title: 'Full-stack web apps & power-gated ESP32 IoT',
    description:
      'Shipping FocusMatrix (React 19, Firebase, Gemini API) alongside sequential ESP32 smart-bin firmware with median filtering, Telegram alerts, and RTC deep sleep.',
    diagram: 'workflow-matrix',
    targetProjectId: 'esp32-smart-bin',
  },
  {
    code: 'PILLAR_04 · SECURITY & INFRA',
    title: 'CTF forensics, cryptanalysis & hardened self-hosting',
    description:
      'From Binwalk steganography and RSA e=3 CRT attacks to local Nextcloud protected by UFW, Fail2Ban, 2FA, and Cloudflare Tunnel.',
    diagram: 'security-layers',
    targetProjectId: 'ctf-cac-2026',
  },
];

export const HONORS: HonorItem[] = [
  {
    id: 'cac-2026',
    code: 'HNR_01',
    badge: 'FINALIST · 2026',
    accent: 'alarm',
    title: 'Cyber Security Cyan Academic Competition (CAC)',
    year: '2026',
    description:
      'Reached finalist standing in national academic cybersecurity competition. Solved digital forensics steganography (Aperi’Solve / Binwalk hidden ZIP extraction) and low-exponent RSA cryptanalysis using Håstad’s Broadcast Attack and CRT.',
    domains: ['Digital Forensics', 'Steganography', 'Cryptanalysis', 'CTF'],
  },
  {
    id: 'agera-2026',
    code: 'HNR_02',
    badge: 'FINALIST · 2026',
    accent: 'cobalt',
    title: 'Adikara Data Mining (AGERA)',
    year: '2026',
    description:
      'Named finalist in the AGERA data mining competition, demonstrating structured data preprocessing, exploratory analysis, predictive modeling, and quantitative evaluation on real-world tabular datasets.',
    domains: ['Data Mining', 'Preprocessing', 'Modeling', 'Analytics'],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'google-advanced-data-analytics',
    code: 'CRT_01',
    title: 'Google Advanced Data Analytics',
    issuer: 'Google · Coursera',
    issuerGroup: 'GOOGLE',
    programType: 'Professional Certificate · 7 Courses',
    issuedDate: 'Nov 22, 2026',
    image: '/assets/certificates/cert-google-advanced-data-analytics.png',
    skills: ['Statistics', 'Regression', 'Machine Learning', 'Capstone'],
  },
  {
    id: 'google-ai',
    code: 'CRT_02',
    title: 'Google AI',
    issuer: 'Google · Coursera',
    issuerGroup: 'GOOGLE',
    programType: 'Professional Certificate · 8 Courses',
    issuedDate: 'Oct 2, 2026',
    image: '/assets/certificates/cert-google-ai.png',
    skills: ['Prompt Engineering', 'AI Research', 'App Building', 'Deployment'],
  },
  {
    id: 'google-data-analysis-python',
    code: 'CRT_03',
    title: 'Google Data Analysis with Python',
    issuer: 'Google · Coursera',
    issuerGroup: 'GOOGLE',
    programType: 'Specialization · 6 Courses',
    issuedDate: 'Oct 18, 2026',
    image: '/assets/certificates/cert-google-data-analysis-python.png',
    skills: ['Python', 'NumPy', 'pandas', 'EDA & Validation'],
  },
  {
    id: 'claude-code-101',
    code: 'CRT_04',
    title: 'Claude Academy: Claude Code 101',
    issuer: 'Anthropic',
    issuerGroup: 'ANTHROPIC',
    programType: 'Course Completion Badge',
    issuedDate: 'Dec 25, 2026',
    credentialId: '79cb7accfa1a11dbd0c4900512878fec',
    verifyUrl: 'https://academy.claude.com/verify/79cb7accfa1a11dbd0c4900512878fec',
    image: '/assets/certificates/cert-claude-code-101.png',
    skills: ['Agentic Coding', 'Developer Workflows'],
  },
  {
    id: 'claude-101',
    code: 'CRT_05',
    title: 'Claude Academy: Claude 101',
    issuer: 'Anthropic',
    issuerGroup: 'ANTHROPIC',
    programType: 'Course Completion Badge',
    issuedDate: 'Dec 25, 2026',
    credentialId: '0a739e62be528b815c5015803561abab',
    verifyUrl: 'https://academy.claude.com/verify/0a739e62be528b815c5015803561abab',
    image: '/assets/certificates/cert-claude-101.png',
    skills: ['Prompt Design', 'Applied AI Systems'],
  },
  {
    id: 'openai-ai-foundations',
    code: 'CRT_06',
    title: 'AI Foundations',
    issuer: 'OpenAI',
    issuerGroup: 'OPENAI',
    programType: 'Credential · Valid until Jun 2027',
    issuedDate: 'Dec 2026',
    credentialId: '205309324',
    image: '/assets/certificates/cert-openai-ai-foundations.png',
    skills: ['AI Fundamentals', 'Responsible AI'],
  },
  {
    id: 'wordpress-campus-connect',
    code: 'CRT_07',
    title: 'WordPress Campus Connect',
    issuer: 'WordPress · Telkom University',
    issuerGroup: 'COMMUNITY',
    programType: 'Certificate of Participation',
    issuedDate: 'Dec 12, 2026',
    image: '/assets/certificates/cert-wordpress-campus-connect.png',
    skills: ['WordPress', 'Web Community'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecg-arrhythmia',
    code: 'PRJ_01',
    title: 'ECG Arrhythmia Classification on PhysioNet MIT-BIH',
    shortTitle: 'ECG Arrhythmia Classifier',
    category: 'AI & ML',
    year: '2026',
    role: 'ML & Deep Learning Study Group · SPIS Lab',
    featuredWide: true,
    summary:
      'Hybrid 1D deep learning classifier (CoordConv-ResNet1D, BiGRU, Attention, and R-R interval feature engineering) built to distinguish 5 ECG heartbeat classes across 109K MIT-BIH samples under severe class imbalance.',
    problem:
      'Clinical ECG datasets are overwhelmingly dominated by Normal beats, causing naive accuracy-optimized models to miss dangerous minority arrhythmias like Supraventricular (S) and Fusion (F) beats while producing overconfident wrong predictions.',
    approach:
      'Designed a CoordConv-ResNet1D + BiGRU + Attention architecture enriched with R-R interval features. Combined Focal Loss, Label Smoothing, Baseline Wander augmentation, Test-Time Augmentation (TTA), Temperature Scaling, and Class Multiplier tuning, then inspected the 6 highest-confidence residual errors post-calibration.',
    outcome:
      'Achieved 98.76% overall accuracy and 94.18% Macro Recall on the test holdout set, lifting Supraventricular (S) recall from 74.5% → 85.3% and Fusion (F) recall from 77.2% → 90.7%, while keeping Normal (99.4%), Ventricular (96.4%), and Unclassifiable (99.1%) sharp.',
    tech: ['Python', 'TensorFlow', 'CoordConv-ResNet1D', 'BiGRU', 'Attention', 'Calibration', 'SciPy'],
    metrics: [
      { value: '98.76%', label: 'Test Accuracy' },
      { value: '94.18%', label: 'Macro Recall' },
      { value: '109K', label: 'MIT-BIH Samples' },
    ],
    figures: [
      {
        src: '/assets/projects/ecg-confusion-matrix.png',
        label: 'Confusion Matrix',
        caption:
          '5×5 calibrated test-set confusion matrix: Normal 99.4% (18,010), S 85.3% (474), V 96.4% (1,396), F 90.7% (147), Q 99.1% (1,594).',
      },
      {
        src: '/assets/projects/ecg-error-analysis.png',
        label: 'Error Analysis',
        caption:
          'Post-calibration inspection of the 6 highest-confidence misclassifications comparing failed beat waveforms against true and predicted class means.',
      },
      {
        src: '/assets/projects/ecg-colab-pipeline.png',
        label: 'Colab Pipeline',
        caption:
          'SPIS PROJEK.ipynb notebook loading MIT-BIH CSV splits with deterministic seeding (SEED = 42) and stratified validation.',
      },
    ],
  },
  {
    id: 'ctf-cac-2026',
    code: 'PRJ_02',
    title: 'CTF CAC 2026 Write-Ups: Forensics & RSA Cryptanalysis',
    shortTitle: 'CTF CAC 2026 Write-Ups',
    category: 'SECURITY & INFRA',
    year: '2026',
    role: 'Finalist · Cyber Security Cyan Academic Competition',
    summary:
      'Documented forensic and cryptographic write-ups covering appended ZIP extraction via Aperi’Solve/Binwalk and low-exponent unpadded RSA recovery via Håstad’s Broadcast Attack and Chinese Remainder Theorem (CRT).',
    problem:
      'Two competition challenges concealed flags inside seemingly benign public artifacts: an organization PNG poster (`poster_ormawa.png`) and an RSA-encrypted academic transcript JSON (`nilai.json`) using small exponent e=3 without padding.',
    approach:
      'For forensics, inspected the PNG with Aperi’Solve and Binwalk to locate embedded ZIP archives (`flag.txt` and `catatan.txt`) at offsets 7794 and 7858. For cryptography, combined ciphertexts across distinct moduli using CRT and extracted the exact cube root with `gmpy2` and `pycryptodome`.',
    outcome:
      'Cleanly recovered both flags (`CAC26{png_4pp3nd3d_z1p}` and `CAC26{rs4_t4np4_p4dd1ng}`) and contributed to finalist placement at CAC 2026.',
    tech: ['Aperi’Solve', 'Binwalk', 'Python', 'gmpy2', 'pycryptodome', 'RSA / CRT'],
    metrics: [
      { value: 'Finalist', label: 'CAC 2026' },
      { value: '2', label: 'Solved Write-Ups' },
      { value: 'e = 3', label: 'RSA CRT Attack' },
    ],
    figures: [
      {
        src: '/assets/projects/ctf-poster-ormawa.png',
        label: 'Poster Ormawa (Forensics)',
        caption:
          'Aperi’Solve + Binwalk scan uncovering appended ZIP archive signatures inside poster_ormawa.png containing flag.txt.',
      },
      {
        src: '/assets/projects/ctf-rsa-crt.png',
        label: 'Transkrip Nilai (RSA CRT)',
        caption:
          'Python solver using gmpy2.iroot and pycryptodome to crack unpadded small-exponent RSA from nilai.json.',
      },
    ],
  },
  {
    id: 'focusmatrix',
    code: 'PRJ_03',
    title: 'FocusMatrix — AI Task & Calendar Workspace',
    shortTitle: 'FocusMatrix Workspace',
    category: 'WEB & APPS',
    year: '2026',
    role: 'Creator & Full-Stack Developer',
    summary:
      'Published web application for managing tasks and calendars with Google Gemini AI integration, responsive UI, and Firebase backend persistence.',
    problem:
      'Students and builders juggle assignments, schedules, and unstructured notes across fragmented apps that lack lightweight AI assistance for structuring priorities.',
    approach:
      'Engineered a modern TypeScript + React 19 + Vite workspace backed by Firebase and Express, integrating Google Gemini API (`@google/genai`) for intelligent task parsing and workflow assistance.',
    outcome:
      'Published publicly on GitHub as an active TypeScript/Vite project ready for iterative expansion and cloud deployment.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Firebase', 'Gemini API', 'Express'],
    metrics: [
      { value: 'Public', label: 'GitHub Repo' },
      { value: 'React 19', label: 'Frontend Stack' },
      { value: 'Gemini', label: 'AI Engine' },
    ],
    diagramKey: 'focusmatrix',
    repoUrl: 'https://github.com/rafiffffff-glitch/FocusMatrix',
  },
  {
    id: 'esp32-smart-bin',
    code: 'PRJ_04',
    title: 'ESP32 Power-Gated Smart Trash Bin (IoT)',
    shortTitle: 'ESP32 Smart Trash Bin',
    category: 'IOT',
    year: '2026',
    role: 'Embedded Systems & IoT Developer',
    summary:
      'Power-gated ESP32 smart waste bin engineered around sequential, non-overlapping hardware stages—combining dual 3× median-filtered ultrasonic sensors, soft-start servo actuation, on-demand Wi-Fi telemetry (Telegram + Excel), and scheduled RTC deep sleep.',
    problem:
      'Battery-powered IoT bins fail quickly when Wi-Fi radios, ultrasonic sensors, and servo motors stay active concurrently, while raw ultrasonic readings trigger false lid openings and sudden servo torque spikes cause brownouts.',
    approach:
      'Orchestrated every subsystem in alternating turns: boot power stabilization before brief NTP/Telegram Wi-Fi sync; front ultrasonic 3× median filtering (≤30 cm) driving soft-start +5° servo stepping (0°→75°, 3s hold, detach); post-closure inner 3× median fill sensing (≤10 cm lid lock, 8s Wi-Fi cap for Telegram + Excel logging); 10s re-polling auto-unlock (>15 cm); and 22:00–06:00 WIB deep sleep with full-state retention in RTC memory.',
    outcome:
      'Delivered a responsive, fault-tolerant smart bin that avoids Wi-Fi hangs via an 8-second connection cap, prevents brownouts via soft-start servo control, logs fill history to Telegram & Excel, and remembers full-bin lock state across overnight deep sleep.',
    tech: ['ESP32', 'C++ / Arduino', 'Dual Ultrasonic', 'Servo Soft-Start', 'Telegram Bot', 'Excel Logging', 'RTC Deep Sleep'],
    metrics: [
      { value: '3× Median', label: 'Sensor Filtering' },
      { value: '0° → 75°', label: 'Soft-Start Servo' },
      { value: '22–06 WIB', label: 'Deep Sleep + RTC' },
    ],
    flowSteps: [
      {
        stage: '01 · BOOTING',
        detail:
          'Power-stabilization delay (servo idle) → brief Wi-Fi ON for NTP time sync & Telegram active alert → Wi-Fi OFF.',
      },
      {
        stage: '02 · STANDBY & LID',
        detail:
          'Front ultrasonic (3× median) detects hand ≤ 30 cm → soft-start servo (+5° steps, 0° → 75°) → 3s hold → close 75° → 0° → detach.',
      },
      {
        stage: '03 · FILL CHECK',
        detail:
          'Inner ultrasonic (3× median) measures remaining clearance once lid settles. > 10 cm returns to standby; ≤ 10 cm locks lid & runs Wi-Fi (8s cap) for Telegram full alert + Excel log → Wi-Fi OFF.',
      },
      {
        stage: '04 · AUTO-RESET',
        detail:
          'While locked full, re-checks inner sensor every 10s → once emptied (> 15 cm), automatically unlocks lid, resets status, and dispatches Telegram emptied notice.',
      },
      {
        stage: '05 · NIGHT SLEEP',
        detail:
          'Scheduled deep sleep from 22:00 to 06:00 WIB with full-bin status persisted in RTC memory so the ESP32 restores exact lock state on morning wake.',
      },
    ],
    diagramKey: 'esp32-iot',
  },
  {
    id: 'nextcloud-server',
    code: 'PRJ_05',
    title: 'Hardened Self-Hosted Nextcloud Server',
    shortTitle: 'Self-Hosted Nextcloud',
    category: 'SECURITY & INFRA',
    year: '2026',
    role: 'Self-Hosting & Systems Administrator',
    summary:
      'Locally operated Nextcloud cloud storage deployment running on Apache, hardened in depth with UFW, Fail2Ban, 2FA, and zero-port-forwarding remote ingress via Cloudflare Tunnel.',
    problem:
      'Relying solely on third-party storage obscures how web servers, firewalls, intrusion prevention, and secure edge routing actually protect private data.',
    approach:
      'Provisioned Nextcloud on Apache, restricted ingress with UFW firewall rules, automated brute-force banning through Fail2Ban, enforced two-factor authentication, and exposed HTTPS access through Cloudflare Tunnel without opening router ports.',
    outcome:
      'Achieved reliable, private remote file sync and hands-on operational fluency across Linux administration, networking, and defense-in-depth hardening.',
    tech: ['Nextcloud', 'Apache', 'UFW', 'Fail2Ban', '2FA', 'Cloudflare Tunnel'],
    metrics: [
      { value: '4 Layers', label: 'Security Controls' },
      { value: '0 Ports', label: 'Router Exposed' },
      { value: '2FA + Ban', label: 'Auth Hardening' },
    ],
    diagramKey: 'nextcloud',
  },
];
