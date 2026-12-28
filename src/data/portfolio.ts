export type Lang = 'id' | 'en';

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

export interface PortfolioContent {
  ui: {
    pageTitle: string;
    metaDescription: string;
    nav: {
      portofolio: string;
      bio: string;
      projek: string;
      contact: string;
      awardsLink: string;
      menuOpen: string;
      menuClose: string;
      brandAria: string;
      navAria: string;
      mobileNavAria: string;
      langGroupAria: string;
    };
    hero: {
      sectionAria: string;
      topLeft: string;
      topRight: string;
      ctaProjects: string;
      ctaContact: string;
      metricsAria: string;
      bentoTag: string;
      bentoHeading: string;
      bentoViewAll: string;
      goDeeper: string;
    };
    bio: {
      tag: string;
      headingStart: string;
      headingHighlight1: string;
      headingMiddle: string;
      headingHighlight2: string;
      headingEnd: string;
      ctaAwards: string;
      calloutLabel: string;
      schemaAria: string;
      schemaHeaderLeft: string;
      schemaHeaderRight: string;
      expTitle: string;
      eduTitle: string;
      eduRange: string;
      stackTitle: string;
      stackRight: string;
    };
    awards: {
      tag: string;
      headingStart: string;
      headingHighlight: string;
      recordCount: string;
      honorsSubhead: string;
      certsSubhead: string;
      filterAria: string;
      filters: Array<{ id: CertIssuer; label: string }>;
      inspect: string;
      verify: string;
      verifyCredential: string;
      issuedPrefix: string;
      closePreviewAria: string;
      prev: string;
      next: string;
    };
    projects: {
      tag: string;
      headingStart: string;
      headingHighlight: string;
      filterAria: string;
      filters: Array<{ id: ProjectCategory; label: string }>;
      categoryLabels: Record<Exclude<ProjectCategory, 'ALL'>, string>;
      figuresBadge: (count: number) => string;
      diagramBadge: string;
      goDeeper: string;
      githubLabel: string;
      openStudyAria: (title: string) => string;
      closeModalAria: string;
      figuresTabAria: string;
      figPrefix: (num: number) => string;
      storyProblem: string;
      storyApproach: string;
      storyOutcome: string;
      flowHeader: string;
      flowStagesCount: (count: number) => string;
      openRepoBtn: string;
    };
    contact: {
      tag: string;
      heading: string;
      mission: string;
      emailLabel: string;
      copyEmail: string;
      copied: string;
      linkedinLabel: string;
      linkedinBtn: string;
      githubLabel: string;
      githubBtn: string;
      locationLabel: string;
      locationValue: string;
      formTitle: string;
      formToPrefix: string;
      nameLabel: string;
      namePlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      defaultSubject: string;
      defaultBody: string;
      fromPrefix: string;
      statusNote: (subject: string, email: string) => string;
      footerNote: string;
      copyrightText: string;
    };
  };
  profile: {
    roleHeadline: string;
    heroSubIntro: string;
    heroTelemetry: MetricItem[];
    bioParagraphs: string[];
    bioFocusCallout: string;
  };
  experience: {
    org: string;
    role: string;
    period: string;
    location: string;
    summary: string;
    metrics: MetricItem[];
  };
  education: Array<{
    school: string;
    degree: string;
    period: string;
    location: string;
    notes: string;
  }>;
  stackGroups: Array<{
    label: string;
    items: string[];
  }>;
  bentoPillars: BentoPillar[];
  honors: HonorItem[];
  certificates: CertificateItem[];
  projects: ProjectItem[];
}

export const CONTACT_INFO = {
  brandName: 'RAFI IHSAN',
  fullName: 'Rafi Ihsan Santoso',
  email: 'rafi5465646@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rafi-ihsan-santoso',
  linkedinHandle: 'linkedin.com/in/rafi-ihsan-santoso',
  githubUrl: 'https://github.com/rafiffffff-glitch',
  githubHandle: 'github.com/rafiffffff-glitch',
};

const CONTENT_BY_LANG: Record<Lang, PortfolioContent> = {
  id: {
    ui: {
      pageTitle: 'Rafi Ihsan Santoso | Portofolio AI/ML, Data Analytics & Web Engineering',
      metaDescription:
        'Portofolio Rafi Ihsan Santoso, mahasiswa S1 Teknologi Informasi Universitas Telkom. Berisi proyek machine learning, web development, IoT ESP32, dan keamanan siber.',
      nav: {
        portofolio: 'PORTOFOLIO',
        bio: 'BIO',
        projek: 'PROJEK',
        contact: 'KONTAK',
        awardsLink: 'Penghargaan',
        menuOpen: 'Menu',
        menuClose: 'Tutup',
        brandAria: 'Rafi Ihsan Santoso, kembali ke atas',
        navAria: 'Navigasi utama',
        mobileNavAria: 'Navigasi mobile',
        langGroupAria: 'Pilih bahasa',
      },
      hero: {
        sectionAria: 'Ringkasan portofolio',
        topLeft: '[01 / PORTOFOLIO · 2026]',
        topRight: 'BANDUNG, INDONESIA · TERBUKA UNTUK MAGANG',
        ctaProjects: 'LIHAT PROJEK ↓',
        ctaContact: 'HUBUNGI SAYA',
        metricsAria: 'Metrik utama portofolio',
        bentoTag: '[FOKUS_TEKNIS · 04]',
        bentoHeading: 'Bidang yang saya kerjakan',
        bentoViewAll: 'SEMUA 05 PROJEK',
        goDeeper: 'lihat detail',
      },
      bio: {
        tag: '[02 / BIO · TENTANG SAYA]',
        headingStart: 'Membangun ',
        headingHighlight1: 'model ML',
        headingMiddle: ', aplikasi web & ',
        headingHighlight2: 'sistem IoT',
        headingEnd: '',
        ctaAwards: 'PENGHARGAAN & SERTIFIKAT ↓',
        calloutLabel: '[FOKUS SAAT INI · KOLABORASI]',
        schemaAria: 'Ringkasan profil, pengalaman, pendidikan, dan teknologi',
        schemaHeaderLeft: 'PROFIL_RINGKAS.JSON',
        schemaHeaderRight: 'LOKASI: BANDUNG, ID',
        expTitle: 'PENGALAMAN_01',
        eduTitle: 'PENDIDIKAN',
        eduRange: '2023 - SEKARANG',
        stackTitle: 'TEKNOLOGI_UTAMA',
        stackRight: 'KETERAMPILAN',
      },
      awards: {
        tag: '[02.1 / PENGHARGAAN & SERTIFIKASI]',
        headingStart: 'Penghargaan, finalis & ',
        headingHighlight: 'sertifikat resmi',
        recordCount: 'CATATAN 2026 · 02 PENGHARGAAN · 07 SERTIFIKAT',
        honorsSubhead: 'Penghargaan Kompetisi',
        certsSubhead: 'Sertifikasi & Lencana Terverifikasi',
        filterAria: 'Filter sertifikat berdasarkan penerbit',
        filters: [
          { id: 'ALL', label: 'SEMUA [07]' },
          { id: 'GOOGLE', label: 'GOOGLE [03]' },
          { id: 'ANTHROPIC', label: 'ANTHROPIC [02]' },
          { id: 'OPENAI', label: 'OPENAI [01]' },
          { id: 'COMMUNITY', label: 'KOMUNITAS [01]' },
        ],
        inspect: 'Perbesar',
        verify: 'Verifikasi',
        verifyCredential: 'VERIFIKASI KREDENSIAL',
        issuedPrefix: 'Terbit',
        closePreviewAria: 'Tutup pratinjau sertifikat',
        prev: 'SEBELUMNYA',
        next: 'BERIKUTNYA',
      },
      projects: {
        tag: '[03 / PROJEK · KARYA PILIHAN]',
        headingStart: 'Riset, perangkat & ',
        headingHighlight: 'proyek yang saya bangun',
        filterAria: 'Filter projek berdasarkan kategori',
        filters: [
          { id: 'ALL', label: 'SEMUA [05]' },
          { id: 'AI & ML', label: 'AI & ML [01]' },
          { id: 'WEB & APPS', label: 'WEB & APP [01]' },
          { id: 'IOT', label: 'IOT [01]' },
          { id: 'SECURITY & INFRA', label: 'KEAMANAN & INFRA [02]' },
        ],
        categoryLabels: {
          'AI & ML': 'AI & ML',
          'WEB & APPS': 'WEB & APP',
          IOT: 'IOT',
          'SECURITY & INFRA': 'KEAMANAN & INFRA',
        },
        figuresBadge: (count) => `${count} GAMBAR`,
        diagramBadge: 'DIAGRAM SISTEM',
        goDeeper: 'lihat detail',
        githubLabel: 'GitHub',
        openStudyAria: (title) => `Buka detail studi kasus untuk ${title}`,
        closeModalAria: 'Tutup detail projek',
        figuresTabAria: 'Gambar projek',
        figPrefix: (num) => `GAMBAR_0${num}:`,
        storyProblem: '01 / Masalah',
        storyApproach: '02 / Pendekatan',
        storyOutcome: '03 / Hasil',
        flowHeader: 'ALUR_SISTEM',
        flowStagesCount: (count) => `${count} TAHAP`,
        openRepoBtn: 'BUKA REPO GITHUB',
      },
      contact: {
        tag: '[04 / KONTAK · HUBUNGI SAYA]',
        heading: 'Mari terhubung',
        mission:
          'TERBUKA UNTUK MAGANG DAN PROYEK KOLABORASI DI DATA ANALYTICS, AI ENGINEERING, SERTA CLOUD COMPUTING.',
        emailLabel: 'EMAIL · UTAMA',
        copyEmail: 'SALIN EMAIL',
        copied: 'TERSALIN',
        linkedinLabel: 'LINKEDIN',
        linkedinBtn: 'TERHUBUNG',
        githubLabel: 'GITHUB',
        githubBtn: 'LIHAT REPO',
        locationLabel: 'LOKASI',
        locationValue: 'Bandung, Jawa Barat, Indonesia',
        formTitle: 'Kirim Pesan',
        formToPrefix: 'KE:',
        nameLabel: 'Nama Kamu',
        namePlaceholder: 'Budi Santoso / Tim Engineering',
        subjectLabel: 'Subjek',
        subjectPlaceholder: 'Magang AI Engineering / Kolaborasi Proyek',
        messageLabel: 'Pesan',
        messagePlaceholder: 'Tulis informasi posisi, topik riset, atau proyek yang ingin dibahas...',
        submitBtn: 'KIRIM PESAN',
        defaultSubject: 'Pesan Portofolio: Kolaborasi / Magang',
        defaultBody: 'Halo Rafi, saya melihat portofolio kamu dan ingin terhubung.',
        fromPrefix: 'Dari:',
        statusNote: (subject, email) =>
          `Membuka aplikasi email untuk mengirim "${subject}" ke ${email}.`,
        footerNote: 'Terima kasih sudah berkunjung.',
        copyrightText: 'React, Vite & Vanilla CSS',
      },
    },
    profile: {
      roleHeadline: 'Mahasiswa S1 Teknologi Informasi · AI/ML, Data Analytics & Web Engineering',
      heroSubIntro:
        'Saya mahasiswa Teknologi Informasi di Universitas Telkom. Saya mengerjakan data analytics, machine learning, web development, dan perangkat IoT berbasis ESP32.',
      heroTelemetry: [
        { value: '98.76%', label: 'Akurasi Uji ECG' },
        { value: '94.18%', label: 'Macro Recall (MIT-BIH)' },
        { value: '07', label: 'Sertifikat Terverifikasi' },
        { value: '2×', label: 'Finalis Kompetisi 2026' },
      ],
      bioParagraphs: [
        'Saya kuliah di S1 Teknologi Informasi Universitas Telkom, Bandung. Fokus utama saya ada di data analytics, machine learning, dan web development, sambil terus memperdalam jaringan komputer serta keamanan siber.',
        'Saya menyelesaikan Google Advanced Data Analytics Professional Certificate dan Google Data Analysis with Python Specialization. Di Signal Processing for Intelligent System (SPIS) Laboratory, saya bergabung di study group Machine Learning dan Deep Learning lalu membangun model klasifikasi sinyal ECG menggunakan ResNet1D dan BiGRU.',
        'Di sisi perangkat lunak, saya merilis FocusMatrix untuk manajemen tugas dan kalender dengan React, Vite, TypeScript, dan Firebase. Di luar kelas, saya merancang tempat sampah pintar berbasis ESP32 dan mengelola server Nextcloud lokal di Apache dengan UFW, Fail2Ban, 2FA, serta Cloudflare Tunnel.',
      ],
      bioFocusCallout:
        'Saya mencari kesempatan magang dan proyek kolaborasi di bidang Data Analytics, AI Engineering, serta Cloud Computing. Jika kamu engineer, peneliti, atau recruiter, silakan hubungi saya.',
    },
    experience: {
      org: 'SPIS Laboratory',
      role: 'Study Group: Machine Learning & Deep Learning',
      period: 'Nov 2026 - Des 2026',
      location: 'Bandung, Indonesia',
      summary:
        'Saya merancang dan menguji pipeline Deep Learning 1D (CoordConv-ResNet1D, BiGRU, Attention, dan fitur R-R interval) untuk mengklasifikasikan 5 kelas aritmia ECG pada 109K sampel MIT-BIH. Saya memakai Focal Loss, Label Smoothing, augmentasi Baseline Wander, TTA, Temperature Scaling, dan tuning Class Multiplier untuk mengatasi ketimpangan kelas.',
      metrics: [
        { value: '98.76%', label: 'Akurasi 5-Kelas' },
        { value: '94.18%', label: 'Macro Recall' },
        { value: '74.5% → 85.3%', label: 'Supraventricular (S)' },
        { value: '77.2% → 90.7%', label: 'Kelas Fusion (F)' },
      ],
    },
    education: [
      {
        school: 'Universitas Telkom',
        degree: 'S1 Teknologi Informasi',
        period: 'Agt 2026 - Sekarang',
        location: 'Bandung, Indonesia',
        notes:
          'Mempelajari dasar rekayasa perangkat lunak, cloud computing, data analytics, dan AI terapan. Di luar materi kuliah, saya membangun pipeline Python untuk sinyal ECG, prototipe web (React, Vite, Firebase), serta belajar dasar keamanan siber memakai Go.',
      },
      {
        school: 'SMA Negeri 1 Gombong',
        degree: 'SMA · Nilai 86.86',
        period: 'Jul 2023 - Mei 2025',
        location: 'Jawa Tengah, Indonesia',
        notes:
          'Aktif di Teknik Kepramukaan dan Dewan Kerja Ambalan (2023-2024). Pengalaman ini melatih saya bekerja dalam tim lintas angkatan, mengatur kegiatan lapangan, dan mengambil keputusan di situasi dinamis.',
      },
    ],
    stackGroups: [
      {
        label: 'AI / ML & Data',
        items: ['Python', 'TensorFlow', 'ResNet1D', 'BiGRU', 'NumPy', 'pandas', 'scikit-learn', 'Generative AI'],
      },
      {
        label: 'Web & Backend',
        items: ['TypeScript', 'React', 'Vite', 'JavaScript', 'Go', 'Firebase', 'Express'],
      },
      {
        label: 'IoT, Keamanan & Server',
        items: ['ESP32', 'Apache', 'Nextcloud', 'UFW', 'Fail2Ban', 'Cloudflare Tunnel', 'Git & GitHub', 'CTF / RSA'],
      },
    ],
    bentoPillars: [
      {
        code: '01 · AI BIOMEDIS',
        title: 'Klasifikasi aritmia ECG pada 109K detak',
        description:
          'Saya melatih CoordConv-ResNet1D, BiGRU, dan Attention dengan Focal Loss, TTA, serta Temperature Scaling.',
        diagram: 'ecg-wave',
        targetProjectId: 'ecg-arrhythmia',
      },
      {
        code: '02 · EVALUASI MODEL',
        title: 'Menangani ketimpangan kelas di MIT-BIH',
        description:
          'Recall kelas Supraventricular naik dari 74.5% ke 85.3%, dan kelas Fusion naik dari 77.2% ke 90.7% pada data uji.',
        featured: true,
        diagram: 'calibration-funnel',
        targetProjectId: 'ecg-arrhythmia',
      },
      {
        code: '03 · WEB & IOT',
        title: 'Aplikasi web & tempat sampah pintar ESP32',
        description:
          'Saya merilis FocusMatrix (React 19, Firebase, Gemini API) dan merancang firmware ESP32 hemat daya dengan filter median dan deep sleep.',
        diagram: 'workflow-matrix',
        targetProjectId: 'esp32-smart-bin',
      },
      {
        code: '04 · KEAMANAN & SERVER',
        title: 'CTF forensics, kriptografi & server Nextcloud',
        description:
          'Dari analisis Binwalk dan serangan RSA CRT di CAC 2026 hingga server Nextcloud lokal dengan UFW, Fail2Ban, 2FA, dan Cloudflare Tunnel.',
        diagram: 'security-layers',
        targetProjectId: 'ctf-cac-2026',
      },
    ],
    honors: [
      {
        id: 'cac-2026',
        code: 'HNR_01',
        badge: 'FINALIS · 2026',
        accent: 'alarm',
        title: 'Cyber Security Cyan Academic Competition (CAC)',
        year: '2026',
        description:
          'Saya lolos sebagai finalis kompetisi keamanan siber CAC 2026. Saya mengekstrak arsip ZIP tersembunyi di file PNG memakai Aperi’Solve dan Binwalk, lalu memecahkan enkripsi RSA eksponen kecil dengan Håstad’s Broadcast Attack dan CRT.',
        domains: ['Digital Forensics', 'Steganografi', 'Kriptanalisis', 'CTF'],
      },
      {
        id: 'agera-2026',
        code: 'HNR_02',
        badge: 'FINALIS · 2026',
        accent: 'cobalt',
        title: 'Adikara Data Mining (AGERA)',
        year: '2026',
        description:
          'Saya menjadi finalis kompetisi data mining AGERA 2026 dengan mengerjakan pembersihan data, analisis eksploratif, pemodelan prediktif, dan evaluasi pada dataset tabular.',
        domains: ['Data Mining', 'Preprocessing', 'Pemodelan', 'Analitik'],
      },
    ],
    certificates: [
      {
        id: 'google-advanced-data-analytics',
        code: 'CRT_01',
        title: 'Google Advanced Data Analytics',
        issuer: 'Google · Coursera',
        issuerGroup: 'GOOGLE',
        programType: 'Sertifikat Profesional · 7 Kursus',
        issuedDate: '22 Nov 2026',
        image: '/assets/certificates/cert-google-advanced-data-analytics.png',
        skills: ['Statistik', 'Regresi', 'Machine Learning', 'Capstone'],
      },
      {
        id: 'google-ai',
        code: 'CRT_02',
        title: 'Google AI',
        issuer: 'Google · Coursera',
        issuerGroup: 'GOOGLE',
        programType: 'Sertifikat Profesional · 8 Kursus',
        issuedDate: '2 Okt 2026',
        image: '/assets/certificates/cert-google-ai.png',
        skills: ['Prompt Engineering', 'Riset AI', 'Pembuatan Aplikasi', 'Deployment'],
      },
      {
        id: 'google-data-analysis-python',
        code: 'CRT_03',
        title: 'Google Data Analysis with Python',
        issuer: 'Google · Coursera',
        issuerGroup: 'GOOGLE',
        programType: 'Spesialisasi · 6 Kursus',
        issuedDate: '18 Okt 2026',
        image: '/assets/certificates/cert-google-data-analysis-python.png',
        skills: ['Python', 'NumPy', 'pandas', 'EDA & Validasi'],
      },
      {
        id: 'claude-code-101',
        code: 'CRT_04',
        title: 'Claude Academy: Claude Code 101',
        issuer: 'Anthropic',
        issuerGroup: 'ANTHROPIC',
        programType: 'Lencana Penyelesaian Kursus',
        issuedDate: '25 Des 2026',
        credentialId: '79cb7accfa1a11dbd0c4900512878fec',
        verifyUrl: 'https://academy.claude.com/verify/79cb7accfa1a11dbd0c4900512878fec',
        image: '/assets/certificates/cert-claude-code-101.png',
        skills: ['Agentic Coding', 'Alur Kerja Developer'],
      },
      {
        id: 'claude-101',
        code: 'CRT_05',
        title: 'Claude Academy: Claude 101',
        issuer: 'Anthropic',
        issuerGroup: 'ANTHROPIC',
        programType: 'Lencana Penyelesaian Kursus',
        issuedDate: '25 Des 2026',
        credentialId: '0a739e62be528b815c5015803561abab',
        verifyUrl: 'https://academy.claude.com/verify/0a739e62be528b815c5015803561abab',
        image: '/assets/certificates/cert-claude-101.png',
        skills: ['Desain Prompt', 'Sistem AI Terapan'],
      },
      {
        id: 'openai-ai-foundations',
        code: 'CRT_06',
        title: 'AI Foundations',
        issuer: 'OpenAI',
        issuerGroup: 'OPENAI',
        programType: 'Kredensial · Berlaku hingga Jun 2027',
        issuedDate: 'Des 2026',
        credentialId: '205309324',
        image: '/assets/certificates/cert-openai-ai-foundations.png',
        skills: ['Dasar AI', 'AI Bertanggung Jawab'],
      },
      {
        id: 'wordpress-campus-connect',
        code: 'CRT_07',
        title: 'WordPress Campus Connect',
        issuer: 'WordPress · Universitas Telkom',
        issuerGroup: 'COMMUNITY',
        programType: 'Sertifikat Partisipasi',
        issuedDate: '12 Des 2026',
        image: '/assets/certificates/cert-wordpress-campus-connect.png',
        skills: ['WordPress', 'Komunitas Web'],
      },
    ],
    projects: [
      {
        id: 'ecg-arrhythmia',
        code: 'PRJ_01',
        title: 'Klasifikasi Aritmia ECG pada PhysioNet MIT-BIH',
        shortTitle: 'Klasifikasi Aritmia ECG',
        category: 'AI & ML',
        year: '2026',
        role: 'Study Group ML & Deep Learning · SPIS Lab',
        featuredWide: true,
        summary:
          'Model Deep Learning 1D (CoordConv-ResNet1D, BiGRU, Attention, dan fitur R-R interval) untuk membedakan 5 kelas detak ECG dari 109K sampel MIT-BIH.',
        problem:
          'Dataset ECG didominasi detak Normal. Model yang hanya mengejar akurasi total gagal menangkap kelas minoritas seperti Supraventricular (S) dan Fusion (F) serta menghasilkan probabilitas yang terlalu tinggi pada prediksi salah.',
        approach:
          'Saya memakai arsitektur CoordConv-ResNet1D + BiGRU + Attention dengan fitur R-R interval. Untuk menekan ketimpangan kelas dan overconfidence, saya menerapkan Focal Loss, Label Smoothing, augmentasi Baseline Wander, Test-Time Augmentation (TTA), Temperature Scaling, dan tuning Class Multiplier, lalu memeriksa 6 kesalahan dengan confidence tertinggi.',
        outcome:
          'Pada data uji, model mencapai akurasi 98.76% dan Macro Recall 94.18%. Recall Supraventricular (S) naik dari 74.5% ke 85.3%, Fusion (F) naik dari 77.2% ke 90.7%, dengan Normal 99.4%, Ventricular 96.4%, dan Unclassifiable 99.1%.',
        tech: ['Python', 'TensorFlow', 'CoordConv-ResNet1D', 'BiGRU', 'Attention', 'Calibration', 'SciPy'],
        metrics: [
          { value: '98.76%', label: 'Akurasi Uji' },
          { value: '94.18%', label: 'Macro Recall' },
          { value: '109K', label: 'Sampel MIT-BIH' },
        ],
        figures: [
          {
            src: '/assets/projects/ecg-confusion-matrix.png',
            label: 'Confusion Matrix',
            caption:
              'Confusion matrix 5×5 setelah kalibrasi: Normal 99.4% (18.010), S 85.3% (474), V 96.4% (1.396), F 90.7% (147), Q 99.1% (1.594).',
          },
          {
            src: '/assets/projects/ecg-error-analysis.png',
            label: 'Analisis Error',
            caption:
              'Pemeriksaan 6 salah prediksi dengan confidence tertinggi pasca kalibrasi, dibandingkan dengan rata-rata bentuk gelombang kelas asli dan prediksi.',
          },
          {
            src: '/assets/projects/ecg-colab-pipeline.png',
            label: 'Pipeline Colab',
            caption:
              'Notebook SPIS PROJEK.ipynb yang memuat split CSV MIT-BIH dengan SEED = 42 dan validasi terstratifikasi.',
          },
        ],
      },
      {
        id: 'ctf-cac-2026',
        code: 'PRJ_02',
        title: 'Write-Up CTF CAC 2026: Forensics & RSA CRT',
        shortTitle: 'Write-Up CTF CAC 2026',
        category: 'SECURITY & INFRA',
        year: '2026',
        role: 'Finalis · Cyber Security Cyan Academic Competition',
        summary:
          'Dokumentasi penyelesaian dua soal CAC 2026: ekstraksi arsip ZIP tersembunyi di PNG dengan Binwalk dan pemecahan RSA eksponen kecil memakai Chinese Remainder Theorem (CRT).',
        problem:
          'Panitia menyembunyikan flag di dua file: poster kegiatan PNG (`poster_ormawa.png`) dan data JSON enkripsi RSA (`nilai.json`) dengan eksponen e=3 tanpa padding.',
        approach:
          'Untuk soal forensics, saya memindai file PNG di Aperi’Solve dan menemukan signature arsip ZIP (`flag.txt` dan `catatan.txt`) lewat Binwalk pada offset 7794 dan 7858. Untuk soal kriptografi, saya menggabungkan ciphertext beda modulus dengan CRT lalu mengambil akar pangkat 3 menggunakan `gmpy2` dan `pycryptodome`.',
        outcome:
          'Saya memperoleh kedua flag (`CAC26{png_4pp3nd3d_z1p}` dan `CAC26{rs4_t4np4_p4dd1ng}`) dan lolos ke tahap final CAC 2026.',
        tech: ['Aperi’Solve', 'Binwalk', 'Python', 'gmpy2', 'pycryptodome', 'RSA / CRT'],
        metrics: [
          { value: 'Finalis', label: 'CAC 2026' },
          { value: '2', label: 'Write-Up Selesai' },
          { value: 'e = 3', label: 'Serangan RSA CRT' },
        ],
        figures: [
          {
            src: '/assets/projects/ctf-poster-ormawa.png',
            label: 'Poster Ormawa (Forensics)',
            caption:
              'Hasil scan Aperi’Solve dan Binwalk yang menemukan arsip ZIP berisi flag.txt di dalam poster_ormawa.png.',
          },
          {
            src: '/assets/projects/ctf-rsa-crt.png',
            label: 'Transkrip Nilai (RSA CRT)',
            caption:
              'Skrip Python dengan gmpy2.iroot dan pycryptodome untuk memecahkan RSA e=3 tanpa padding dari nilai.json.',
          },
        ],
      },
      {
        id: 'focusmatrix',
        code: 'PRJ_03',
        title: 'FocusMatrix: Aplikasi Tugas & Kalender AI',
        shortTitle: 'FocusMatrix',
        category: 'WEB & APPS',
        year: '2026',
        role: 'Pembuat & Full-Stack Developer',
        summary:
          'Aplikasi web untuk mengelola tugas dan kalender dengan integrasi Google Gemini API serta penyimpanan backend di Firebase.',
        problem:
          'Mahasiswa sering memisahkan catatan tugas, jadwal harian, dan daftar prioritas di beberapa aplikasi tanpa bantuan AI ringan untuk merapikannya.',
        approach:
          'Saya membangun antarmuka React 19, TypeScript, dan Vite yang terhubung ke Firebase dan Express, lalu menambahkan integrasi `@google/genai` untuk membantu penyusunan tugas.',
        outcome:
          'Repositori FocusMatrix sudah tayang di GitHub sebagai proyek aktif yang siap dikembangkan dan di-deploy.',
        tech: ['React 19', 'TypeScript', 'Vite', 'Firebase', 'Gemini API', 'Express'],
        metrics: [
          { value: 'Publik', label: 'Repo GitHub' },
          { value: 'React 19', label: 'Frontend' },
          { value: 'Gemini', label: 'AI Engine' },
        ],
        diagramKey: 'focusmatrix',
        repoUrl: 'https://github.com/rafiffffff-glitch/FocusMatrix',
      },
      {
        id: 'esp32-smart-bin',
        code: 'PRJ_04',
        title: 'Tempat Sampah Pintar ESP32 (IoT)',
        shortTitle: 'Tempat Sampah Pintar ESP32',
        category: 'IOT',
        year: '2026',
        role: 'Pengembang Sistem Embedded & IoT',
        summary:
          'Tempat sampah pintar berbasis ESP32 dengan alur kerja bergantian agar konsumsi daya rendah. Memakai dua sensor ultrasonik berfilter median 3×, servo soft-start, notifikasi Telegram + Excel, dan deep sleep RTC.',
        problem:
          'Jika Wi-Fi, sensor ultrasonik, dan motor servo menyala bersamaan, baterai cepat habis. Selain itu, pantulan palsu sensor memicu tutup membuka sendiri dan tarikan awal servo bisa membuat daya turun mendadak.',
        approach:
          'Saya menjalankan tiap komponen secara bergantian. Saat boot, ESP32 menstabilkan daya sebelum menyalakan Wi-Fi sebentar untuk sinkronisasi jam dan kirim notifikasi aktif ke Telegram. Sensor depan memakai median 3× (≤30 cm) untuk menggerakkan servo bertahap (+5° sampai 75°), tahan 3 detik, kembali ke 0°, lalu detach. Setelah tutup stabil, sensor dalam (median 3×) mengecek isi: jika ≤10 cm, tutup dikunci dan Wi-Fi menyala maksimal 8 detik untuk mengirim status ke Telegram dan Excel. Saat penuh, sensor dalam mengecek ulang tiap 10 detik dan membuka kunci saat jarak >15 cm. Jam 22.00 sampai 06.00 WIB, alat masuk deep sleep dengan status penuh tersimpan di memori RTC.',
        outcome:
          'Alat tidak macet saat Wi-Fi gagal tersambung karena batas waktu 8 detik, tarikan servo lebih halus, riwayat penuh tercatat di Telegram dan Excel, serta status kunci tetap terjaga saat bangun dari deep sleep pagi hari.',
        tech: ['ESP32', 'C++ / Arduino', '2× Ultrasonik', 'Servo Soft-Start', 'Telegram Bot', 'Log Excel', 'RTC Deep Sleep'],
        metrics: [
          { value: '3× Median', label: 'Filter Sensor' },
          { value: '0° → 75°', label: 'Servo Soft-Start' },
          { value: '22-06 WIB', label: 'Deep Sleep + RTC' },
        ],
        flowSteps: [
          {
            stage: '01 · BOOTING',
            detail:
              'Jeda stabilisasi daya tanpa menggerakkan servo → Wi-Fi ON sesaat (sinkron jam dan notif Telegram aktif) → Wi-Fi OFF.',
          },
          {
            stage: '02 · STANDBY & TUTUP',
            detail:
              'Sensor 1 (depan, median 3×) mendeteksi tangan ≤ 30 cm → servo soft-start +5° (0° → 75°) → tahan 3 detik → tutup 75° → 0° → detach.',
          },
          {
            stage: '03 · CEK VOLUME',
            detail:
              'Sensor 2 (dalam, median 3×) mengecek sisa jarak setelah tutup stabil. Jika > 10 cm, kembali standby; jika ≤ 10 cm, kunci tutup dan nyalakan Wi-Fi (batas 8 detik) untuk kirim Telegram dan log Excel → Wi-Fi OFF.',
          },
          {
            stage: '04 · RESET OTOMATIS',
            detail:
              'Saat penuh, sensor dalam mengecek ulang tiap 10 detik → begitu jarak > 15 cm, kunci terbuka, status normal, dan notif pengosongan terkirim ke Telegram.',
          },
          {
            stage: '05 · DEEP SLEEP',
            detail:
              'Jadwal tidur malam pukul 22.00 sampai 06.00 WIB. Status penuh disimpan di memori RTC agar langsung diingat saat alat bangun pagi.',
          },
        ],
        diagramKey: 'esp32-iot',
      },
      {
        id: 'nextcloud-server',
        code: 'PRJ_05',
        title: 'Server Nextcloud Lokal dengan Pengamanan Berlapis',
        shortTitle: 'Server Nextcloud Lokal',
        category: 'SECURITY & INFRA',
        year: '2026',
        role: 'Admin Self-Hosting & Sistem',
        summary:
          'Server Nextcloud pribadi di Apache yang saya lindungi dengan UFW, Fail2Ban, autentikasi dua faktor (2FA), dan akses luar lewat Cloudflare Tunnel.',
        problem:
          'Menyimpan file di cloud pihak ketiga tidak memberi pengalaman langsung soal cara kerja web server, firewall, proteksi brute-force, dan routing jarak jauh yang aman.',
        approach:
          'Saya memasang Nextcloud di Apache, membatasi akses masuk dengan aturan UFW, mengaktifkan pemblokiran brute-force lewat Fail2Ban, mewajibkan 2FA, lalu membuka akses HTTPS melalui Cloudflare Tunnel tanpa port forwarding di router.',
        outcome:
          'Sinkronisasi file pribadi berjalan dari jarak jauh tanpa membuka port router, dan memberi saya praktik langsung administrasi Linux serta jaringan.',
        tech: ['Nextcloud', 'Apache', 'UFW', 'Fail2Ban', '2FA', 'Cloudflare Tunnel'],
        metrics: [
          { value: '4 Lapis', label: 'Kontrol Keamanan' },
          { value: '0 Port', label: 'Port Router Terbuka' },
          { value: '2FA + Ban', label: 'Proteksi Login' },
        ],
        diagramKey: 'nextcloud',
      },
    ],
  },
  en: {
    ui: {
      pageTitle: 'Rafi Ihsan Santoso | AI/ML, Data Analytics & Web Engineering Portfolio',
      metaDescription:
        'Portfolio of Rafi Ihsan Santoso, Information Technology undergraduate at Telkom University. Covers machine learning, web apps, ESP32 IoT, and cybersecurity.',
      nav: {
        portofolio: 'PORTFOLIO',
        bio: 'BIO',
        projek: 'PROJECTS',
        contact: 'CONTACT',
        awardsLink: 'Awards',
        menuOpen: 'Menu',
        menuClose: 'Close',
        brandAria: 'Rafi Ihsan Santoso, back to top',
        navAria: 'Primary sections',
        mobileNavAria: 'Mobile sections',
        langGroupAria: 'Choose language',
      },
      hero: {
        sectionAria: 'Portfolio overview',
        topLeft: '[01 / PORTFOLIO · 2026]',
        topRight: 'BANDUNG, INDONESIA · OPEN TO INTERNSHIPS',
        ctaProjects: 'VIEW PROJECTS ↓',
        ctaContact: 'CONTACT ME',
        metricsAria: 'Key portfolio metrics',
        bentoTag: '[TECHNICAL_FOCUS · 04]',
        bentoHeading: 'What I work on',
        bentoViewAll: 'ALL 05 PROJECTS',
        goDeeper: 'go deeper',
      },
      bio: {
        tag: '[02 / BIO · ABOUT]',
        headingStart: 'Building ',
        headingHighlight1: 'ML models',
        headingMiddle: ', web apps & ',
        headingHighlight2: 'IoT systems',
        headingEnd: '',
        ctaAwards: 'AWARDS & CERTIFICATES ↓',
        calloutLabel: '[CURRENT FOCUS · OPEN ROLES]',
        schemaAria: 'Profile summary, experience, education, and stack',
        schemaHeaderLeft: 'IDENTITY_SCHEMA.JSON',
        schemaHeaderRight: 'LOC: BANDUNG, ID',
        expTitle: 'EXPERIENCE_01',
        eduTitle: 'EDUCATION',
        eduRange: '2023 - PRESENT',
        stackTitle: 'CORE_STACK',
        stackRight: 'SKILLS',
      },
      awards: {
        tag: '[02.1 / AWARDS & CERTIFICATIONS]',
        headingStart: 'Awards, honors & ',
        headingHighlight: 'verified certificates',
        recordCount: '2026 RECORD · 02 HONORS · 07 CERTIFICATES',
        honorsSubhead: 'Competition Finalist Honors',
        certsSubhead: 'Verified Certificates & Badges',
        filterAria: 'Filter certificates by issuer',
        filters: [
          { id: 'ALL', label: 'ALL [07]' },
          { id: 'GOOGLE', label: 'GOOGLE [03]' },
          { id: 'ANTHROPIC', label: 'ANTHROPIC [02]' },
          { id: 'OPENAI', label: 'OPENAI [01]' },
          { id: 'COMMUNITY', label: 'COMMUNITY [01]' },
        ],
        inspect: 'Inspect',
        verify: 'Verify',
        verifyCredential: 'VERIFY CREDENTIAL',
        issuedPrefix: 'Issued',
        closePreviewAria: 'Close certificate preview',
        prev: 'PREV',
        next: 'NEXT',
      },
      projects: {
        tag: '[03 / PROJECTS · SELECTED WORK]',
        headingStart: 'Research, hardware & ',
        headingHighlight: 'projects I built',
        filterAria: 'Filter projects by category',
        filters: [
          { id: 'ALL', label: 'ALL [05]' },
          { id: 'AI & ML', label: 'AI & ML [01]' },
          { id: 'WEB & APPS', label: 'WEB & APPS [01]' },
          { id: 'IOT', label: 'IOT [01]' },
          { id: 'SECURITY & INFRA', label: 'SECURITY & INFRA [02]' },
        ],
        categoryLabels: {
          'AI & ML': 'AI & ML',
          'WEB & APPS': 'WEB & APPS',
          IOT: 'IOT',
          'SECURITY & INFRA': 'SECURITY & INFRA',
        },
        figuresBadge: (count) => `${count} FIGURES`,
        diagramBadge: 'SYSTEM DIAGRAM',
        goDeeper: 'go deeper',
        githubLabel: 'GitHub',
        openStudyAria: (title) => `Open case study for ${title}`,
        closeModalAria: 'Close project details',
        figuresTabAria: 'Project figures',
        figPrefix: (num) => `FIG_0${num}:`,
        storyProblem: '01 / Problem',
        storyApproach: '02 / Approach',
        storyOutcome: '03 / Outcome',
        flowHeader: 'SYSTEM_FLOW',
        flowStagesCount: (count) => `${count} STAGES`,
        openRepoBtn: 'OPEN GITHUB REPO',
      },
      contact: {
        tag: '[04 / CONTACT · GET IN TOUCH]',
        heading: 'Get in touch',
        mission:
          'OPEN FOR INTERNSHIPS AND COLLABORATIVE PROJECTS IN DATA ANALYTICS, AI ENGINEERING, AND CLOUD COMPUTING.',
        emailLabel: 'EMAIL · PRIMARY',
        copyEmail: 'COPY EMAIL',
        copied: 'COPIED',
        linkedinLabel: 'LINKEDIN',
        linkedinBtn: 'CONNECT',
        githubLabel: 'GITHUB',
        githubBtn: 'VIEW REPOS',
        locationLabel: 'LOCATION',
        locationValue: 'Bandung, West Java, Indonesia',
        formTitle: 'Send a Message',
        formToPrefix: 'TO:',
        nameLabel: 'Your Name',
        namePlaceholder: 'Alex Pratama / Engineering Team',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'AI Engineering Internship / Project Collaboration',
        messageLabel: 'Message',
        messagePlaceholder: 'Share details on the role, research topic, or project...',
        submitBtn: 'SEND MESSAGE',
        defaultSubject: 'Portfolio Inquiry: Collaboration / Internship',
        defaultBody: 'Hi Rafi, I visited your portfolio and would like to connect.',
        fromPrefix: 'From:',
        statusNote: (subject, email) =>
          `Opening your email client to send "${subject}" to ${email}.`,
        footerNote: 'Thank you for visiting.',
        copyrightText: 'React, Vite & Vanilla CSS',
      },
    },
    profile: {
      roleHeadline: 'IT Undergraduate · AI/ML, Data Analytics & Web Engineering',
      heroSubIntro:
        'I study Information Technology at Telkom University. I build data analytics pipelines, machine learning models, web apps, and ESP32 IoT devices.',
      heroTelemetry: [
        { value: '98.76%', label: 'ECG Test Accuracy' },
        { value: '94.18%', label: 'Macro Recall (MIT-BIH)' },
        { value: '07', label: 'Verified Certificates' },
        { value: '2×', label: '2026 Competition Finalist' },
      ],
      bioParagraphs: [
        'I study Information Technology at Telkom University in Bandung. I work on data analytics, machine learning, and web development, and I am building my networking and cybersecurity skills.',
        "I completed the Google Advanced Data Analytics Professional Certificate and the Google Data Analysis with Python Specialization. At Telkom University's Signal Processing for Intelligent System (SPIS) Laboratory, I joined the Machine Learning and Deep Learning study group and built an ECG signal classifier using ResNet1D and BiGRU.",
        'On the web side, I built and published FocusMatrix for tasks and calendars with React, Vite, TypeScript, and Firebase. Outside class, I built an ESP32 smart trash bin and run a local Nextcloud server on Apache secured with UFW, Fail2Ban, 2FA, and Cloudflare Tunnel.',
      ],
      bioFocusCallout:
        'I am looking for internships and collaborative projects in Data Analytics, AI Engineering, and Cloud Computing. If you are an engineer, researcher, or recruiter, get in touch.',
    },
    experience: {
      org: 'SPIS Laboratory',
      role: 'Study Group: Machine Learning & Deep Learning',
      period: 'Nov 2026 - Dec 2026',
      location: 'Bandung, Indonesia',
      summary:
        'I built and tested a hybrid 1D deep learning pipeline (CoordConv-ResNet1D, BiGRU, Attention, and R-R interval features) to classify 5 ECG arrhythmia classes across 109K MIT-BIH samples. I used Focal Loss, Label Smoothing, Baseline Wander augmentation, TTA, Temperature Scaling, and Class Multiplier tuning to handle class imbalance and calibration.',
      metrics: [
        { value: '98.76%', label: '5-Class Accuracy' },
        { value: '94.18%', label: 'Macro Recall' },
        { value: '74.5% → 85.3%', label: 'Supraventricular (S)' },
        { value: '77.2% → 90.7%', label: 'Fusion Class (F)' },
      ],
    },
    education: [
      {
        school: 'Telkom University',
        degree: 'B.Sc. in Information Technology',
        period: 'Aug 2026 - Present',
        location: 'Bandung, Indonesia',
        notes:
          'Coursework covers software engineering fundamentals, cloud computing, data analytics, and applied AI. Outside lectures, I build Python deep learning pipelines, React and Firebase web apps, and Go cybersecurity scripts.',
      },
      {
        school: 'SMA Negeri 1 Gombong',
        degree: 'High School · GPA 86.86',
        period: 'Jul 2023 - May 2025',
        location: 'Central Java, Indonesia',
        notes:
          'Active in Teknik Kepramukaan (Scout) and Dewan Kerja Ambalan (2023-2024). I worked with cross-batch teams, coordinated field events, and handled fast operational decisions.',
      },
    ],
    stackGroups: [
      {
        label: 'AI / ML & Data',
        items: ['Python', 'TensorFlow', 'ResNet1D', 'BiGRU', 'NumPy', 'pandas', 'scikit-learn', 'Generative AI'],
      },
      {
        label: 'Web & Backend',
        items: ['TypeScript', 'React', 'Vite', 'JavaScript', 'Go', 'Firebase', 'Express'],
      },
      {
        label: 'IoT, Security & Infra',
        items: ['ESP32', 'Apache', 'Nextcloud', 'UFW', 'Fail2Ban', 'Cloudflare Tunnel', 'Git & GitHub', 'CTF / RSA'],
      },
    ],
    bentoPillars: [
      {
        code: '01 · BIOMEDICAL AI',
        title: 'ECG arrhythmia classification on 109K beats',
        description:
          'I trained CoordConv-ResNet1D, BiGRU, and Attention with Focal Loss, TTA, and Temperature Scaling.',
        diagram: 'ecg-wave',
        targetProjectId: 'ecg-arrhythmia',
      },
      {
        code: '02 · MODEL EVALUATION',
        title: 'Handling class imbalance on MIT-BIH',
        description:
          'Supraventricular recall rose from 74.5% to 85.3%, and Fusion recall rose from 77.2% to 90.7% on the test split.',
        featured: true,
        diagram: 'calibration-funnel',
        targetProjectId: 'ecg-arrhythmia',
      },
      {
        code: '03 · WEB & IOT',
        title: 'Web apps & ESP32 smart trash bin',
        description:
          'I built FocusMatrix with React 19, Firebase, and Gemini API, plus power-gated ESP32 firmware with median filtering and deep sleep.',
        diagram: 'workflow-matrix',
        targetProjectId: 'esp32-smart-bin',
      },
      {
        code: '04 · SECURITY & SERVER',
        title: 'CTF forensics, cryptography & Nextcloud',
        description:
          'From Binwalk forensics and RSA CRT at CAC 2026 to a local Nextcloud server behind UFW, Fail2Ban, 2FA, and Cloudflare Tunnel.',
        diagram: 'security-layers',
        targetProjectId: 'ctf-cac-2026',
      },
    ],
    honors: [
      {
        id: 'cac-2026',
        code: 'HNR_01',
        badge: 'FINALIST · 2026',
        accent: 'alarm',
        title: 'Cyber Security Cyan Academic Competition (CAC)',
        year: '2026',
        description:
          "I reached the finals of the CAC 2026 cybersecurity competition. I extracted hidden ZIP archives inside a PNG poster with Aperi'Solve and Binwalk, and cracked low-exponent RSA using Håstad's Broadcast Attack and CRT.",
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
          'I reached the finals of the AGERA 2026 data mining competition by running preprocessing, exploratory analysis, predictive modeling, and evaluation on tabular datasets.',
        domains: ['Data Mining', 'Preprocessing', 'Modeling', 'Analytics'],
      },
    ],
    certificates: [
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
    ],
    projects: [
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
          'A hybrid 1D deep learning model (CoordConv-ResNet1D, BiGRU, Attention, and R-R interval features) that classifies 5 heartbeat types across 109K MIT-BIH samples.',
        problem:
          'MIT-BIH has far more Normal beats than arrhythmia beats. Models trained for raw accuracy miss minority classes like Supraventricular (S) and Fusion (F), and they output overconfident probabilities when wrong.',
        approach:
          'I designed a CoordConv-ResNet1D + BiGRU + Attention model with R-R interval features. I applied Focal Loss, Label Smoothing, Baseline Wander augmentation, Test-Time Augmentation (TTA), Temperature Scaling, and Class Multiplier tuning, then inspected the 6 highest-confidence errors.',
        outcome:
          'On the holdout test split, the model hit 98.76% accuracy and 94.18% Macro Recall. Supraventricular (S) recall rose from 74.5% to 85.3%, Fusion (F) rose from 77.2% to 90.7%, Normal hit 99.4%, Ventricular hit 96.4%, and Unclassifiable hit 99.1%.',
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
              'Calibrated 5×5 test-set confusion matrix: Normal 99.4% (18,010), S 85.3% (474), V 96.4% (1,396), F 90.7% (147), Q 99.1% (1,594).',
          },
          {
            src: '/assets/projects/ecg-error-analysis.png',
            label: 'Error Analysis',
            caption:
              'Post-calibration plot of the 6 highest-confidence misclassifications against true and predicted class means.',
          },
          {
            src: '/assets/projects/ecg-colab-pipeline.png',
            label: 'Colab Pipeline',
            caption:
              'SPIS PROJEK.ipynb loading MIT-BIH CSV splits with SEED = 42 and stratified validation.',
          },
        ],
      },
      {
        id: 'ctf-cac-2026',
        code: 'PRJ_02',
        title: 'CTF CAC 2026 Write-Ups: Forensics & RSA CRT',
        shortTitle: 'CTF CAC 2026 Write-Ups',
        category: 'SECURITY & INFRA',
        year: '2026',
        role: 'Finalist · Cyber Security Cyan Academic Competition',
        summary:
          'Write-ups for two CAC 2026 challenges: hidden ZIP extraction from a PNG using Binwalk, and small-exponent RSA recovery using the Chinese Remainder Theorem (CRT).',
        problem:
          'Two files hid competition flags: a public campus poster PNG (`poster_ormawa.png`) and a JSON transcript (`nilai.json`) holding unpadded RSA ciphertexts encrypted with e=3.',
        approach:
          "For forensics, I scanned the PNG in Aperi'Solve and spotted embedded ZIP signatures (`flag.txt` and `catatan.txt`) via Binwalk at offsets 7794 and 7858. For cryptography, I combined ciphertexts across moduli with CRT and computed the cube root using `gmpy2` and `pycryptodome`.",
        outcome:
          'I recovered both flags (`CAC26{png_4pp3nd3d_z1p}` and `CAC26{rs4_t4np4_p4dd1ng}`) and reached the CAC 2026 finals.',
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
              "Aperi'Solve and Binwalk scan locating appended ZIP archives with flag.txt inside poster_ormawa.png.",
          },
          {
            src: '/assets/projects/ctf-rsa-crt.png',
            label: 'Transkrip Nilai (RSA CRT)',
            caption:
              'Python solver using gmpy2.iroot and pycryptodome to recover unpadded e=3 RSA from nilai.json.',
          },
        ],
      },
      {
        id: 'focusmatrix',
        code: 'PRJ_03',
        title: 'FocusMatrix: AI Task & Calendar Workspace',
        shortTitle: 'FocusMatrix',
        category: 'WEB & APPS',
        year: '2026',
        role: 'Creator & Full-Stack Developer',
        summary:
          'A web app for managing tasks and calendars with Google Gemini API integration and Firebase storage.',
        problem:
          'Students keep assignments, schedules, and notes scattered across separate apps without simple AI help to organize priorities.',
        approach:
          'I built the frontend in React 19, TypeScript, and Vite, wired storage to Firebase and Express, and connected `@google/genai` for task assistance.',
        outcome:
          'I published FocusMatrix on GitHub as an active project open for future updates and cloud hosting.',
        tech: ['React 19', 'TypeScript', 'Vite', 'Firebase', 'Gemini API', 'Express'],
        metrics: [
          { value: 'Public', label: 'GitHub Repo' },
          { value: 'React 19', label: 'Frontend' },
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
          'An ESP32 smart trash bin that runs hardware in alternating turns to save battery. It uses dual 3× median-filtered ultrasonic sensors, soft-start servo motion, Telegram + Excel logging, and RTC deep sleep.',
        problem:
          'Running Wi-Fi, ultrasonic sensors, and a servo at the same time drains batteries fast. Raw ultrasonic echoes also trigger false openings, and sudden servo jumps cause voltage drops.',
        approach:
          'I staggered each stage on the ESP32. At boot, power stabilizes before Wi-Fi wakes to sync NTP time and send a Telegram boot notice. The front sensor takes 3 readings and picks the median (≤30 cm) to step the servo up by +5° to 75°, hold 3 seconds, return to 0°, and detach. Once the lid settles, the inner sensor (3× median) checks fill depth: at ≤10 cm, the bin locks its lid and turns Wi-Fi on for up to 8 seconds to update Telegram and Excel. While full, it polls every 10 seconds and unlocks above 15 cm. From 22:00 to 06:00 WIB it enters deep sleep with the lock state stored in RTC memory.',
        outcome:
          'The 8-second Wi-Fi timeout stops the bin from hanging on bad networks, soft-start stepping smooths servo load, Telegram and Excel record fill history, and RTC memory retains the lock state overnight.',
        tech: ['ESP32', 'C++ / Arduino', 'Dual Ultrasonic', 'Servo Soft-Start', 'Telegram Bot', 'Excel Logging', 'RTC Deep Sleep'],
        metrics: [
          { value: '3× Median', label: 'Sensor Filtering' },
          { value: '0° → 75°', label: 'Soft-Start Servo' },
          { value: '22-06 WIB', label: 'Deep Sleep + RTC' },
        ],
        flowSteps: [
          {
            stage: '01 · BOOTING',
            detail:
              'Power stabilization delay (servo idle) → brief Wi-Fi ON for NTP time sync and Telegram boot alert → Wi-Fi OFF.',
          },
          {
            stage: '02 · STANDBY & LID',
            detail:
              'Front sensor (3× median) detects hand ≤ 30 cm → soft-start servo +5° steps (0° → 75°) → hold 3s → close 75° → 0° → detach.',
          },
          {
            stage: '03 · FILL CHECK',
            detail:
              'Inner sensor (3× median) reads clearance once the lid settles. > 10 cm returns to standby; ≤ 10 cm locks lid and runs Wi-Fi (8s cap) for Telegram alert + Excel log → Wi-Fi OFF.',
          },
          {
            stage: '04 · AUTO-RESET',
            detail:
              'While full, polls the inner sensor every 10s → above 15 cm, unlocks lid, resets status, and sends a Telegram emptied notice.',
          },
          {
            stage: '05 · DEEP SLEEP',
            detail:
              'Sleeps from 22:00 to 06:00 WIB and keeps the full-bin lock flag in RTC memory until morning wake.',
          },
        ],
        diagramKey: 'esp32-iot',
      },
      {
        id: 'nextcloud-server',
        code: 'PRJ_05',
        title: 'Self-Hosted Nextcloud Server with Layered Security',
        shortTitle: 'Self-Hosted Nextcloud',
        category: 'SECURITY & INFRA',
        year: '2026',
        role: 'Self-Hosting & Systems Administrator',
        summary:
          'A local Nextcloud server running on Apache with UFW, Fail2Ban, two-factor authentication (2FA), and remote HTTPS access through Cloudflare Tunnel.',
        problem:
          'Using third-party cloud storage hides how web servers, firewalls, brute-force protection, and remote routing work together.',
        approach:
          'I installed Nextcloud on Apache, added UFW firewall rules, set up Fail2Ban to block brute-force attempts, enforced 2FA, and routed HTTPS traffic via Cloudflare Tunnel without opening router ports.',
        outcome:
          'I sync personal files from outside my local network without exposed router ports and practice Linux administration and networking on live hardware.',
        tech: ['Nextcloud', 'Apache', 'UFW', 'Fail2Ban', '2FA', 'Cloudflare Tunnel'],
        metrics: [
          { value: '4 Layers', label: 'Security Controls' },
          { value: '0 Ports', label: 'Router Exposed' },
          { value: '2FA + Ban', label: 'Login Protection' },
        ],
        diagramKey: 'nextcloud',
      },
    ],
  },
};

export function getPortfolioContent(lang: Lang): PortfolioContent {
  return CONTENT_BY_LANG[lang];
}
