// Single source of content. Accuracy rules:
// (FEAST: full backend, fixed web FE, reworked mobile UI; Sajiin: same, web only; IoT: all but data labeling; HKI = copyright, no phone number, no Node/Express claim).
export const profile = {
  name: ['Dandi', 'Septian', 'Yusniawan'],
  fullName: 'Dandi Septian Yusniawan',
  mark: 'D4CE',
  nick: 'D4ce',
  heroText: 'Final-year Informatics student at Telkom University, based in Bandung. I build Python backends with Django REST Framework and FastAPI, ship them with Docker, and serve ML models behind clean APIs.',
  role: 'Backend & AI Engineer',
  stack: 'Python, Django REST, FastAPI',
  heroLine: 'Final-year Informatics student at Telkom University, based in Bandung. Open to backend, full-stack, data analyst and AI engineer roles.',
  // the hero cycles through these: "I'm <role>"
  roles: ['a backend developer', 'an AI engineer'],
  // draggable stickers in the "Off duty" board; <em> renders in the serif italic
  fun: ['FPS games', 'Persona <em>series</em>', 'Marvel movies', 'Anime'],
  email: 'dsyusniawan@gmail.com',
  github: { url: 'https://github.com/D4ce394', label: 'github.com/D4ce394' },
  linkedin: { url: 'https://www.linkedin.com/in/dandisy', label: 'linkedin.com/in/dandisy' },

  about: {
    body: [
      'Backend developer from Bandung. Final-year Informatics student at Telkom University (GPA 3.72/4.00, graduating 2027).',
      'I build Python backends with Django REST Framework and FastAPI: REST API design, auth and role-based access, PostgreSQL modeling, payment gateway integration, Docker deployment. I also work on the front end with React and serve ML models (PyTorch, YOLO) behind APIs.',
    ],
    offClock: 'Off the clock: FPS games, Persona, Marvel movies, and anime.',
  },

  facts: [
    ['Based in', 'Bandung, Indonesia'],
    ['Studying', 'Informatics, Telkom University'],
    ['GPA', '3.72/4.00'],
    ['Graduating', '2027'],
    ['Focus', 'Python backends: Django REST Framework, FastAPI'],
    ['Looking for', 'Backend, full-stack, data analyst, AI engineer'],
  ],

  // latest first
  experience: [
    {
      date: 'Oct 2026 – Present',
      role: 'Freelance Backend Developer',
      org: 'Satelit HR Administration System (client project)',
      desc: 'Backend for an HR admin system targeting 200+ users; designed the architecture end to end.',
      chips: ['Django REST Framework', 'React', 'PostgreSQL', 'Redis', 'Garage (S3)', 'Nginx', 'Docker + GitHub Actions'],
    },
    {
      date: 'Sep 2026 – Present',
      role: 'Practicum Assistant',
      org: 'Informatics Laboratory, Telkom University',
      desc: 'Run practicum sessions and review student code.',
      chips: ['REST API', 'PostgreSQL', 'JWT', 'React', 'Laravel', 'Testing'],
    },
    {
      date: 'Apr – Jun 2026',
      role: 'Backend Developer Intern',
      org: 'HUMIC Research Center, Telkom University',
      desc: 'MammoGuard: FastAPI backend with 19 REST endpoints serving a PyTorch model; admins upload and switch models without redeploying; CLAHE + Grad-CAM image pipeline; brush/mask tool; single and bulk report export; Cloudflare R2 storage, Docker deployment. All 10 black-box test scenarios passed.',
      chips: ['FastAPI', 'PyTorch', 'Cloudflare R2', 'Docker'],
    },
  ],

  // newest first; `cover` picks the illustration in Cover.astro
  projects: [
    {
      cover: 'rag',
      repo: 'https://github.com/D4ce394/rag-docqa',
      kind: 'AI · LLM / RAG',
      cats: ['ai', 'backend'],
      name: 'RAG DocQA',
      date: 'Dec 2026',
      desc: 'Ask questions about your PDFs and get answers that cite the file and page. When the documents have no answer, it says so instead of guessing.',
      part: 'built it end to end: FastAPI service, page-aware chunking, multilingual embeddings, vector search, citation checks, and a retrieval eval (hit@4 1.00, MRR 0.92 on 15 labelled questions). Works with any OpenAI-compatible LLM; Docker and tests included.',
      chips: ['FastAPI', 'RAG', 'Embeddings', 'LLM', 'Docker'],
    },
    {
      cover: 'satelit',
      kind: 'Backend · HR system',
      cats: ['backend'],
      name: 'Satelit',
      date: 'Oct 2026 – Present',
      desc: 'HR admin system architecture for 200+ users.',
      // private client work: no repo link; the only screenshot is the login page with the client name cropped out
      status: 'Client project, in progress',
      chips: ['Django REST Framework', 'React', 'PostgreSQL', 'Redis', 'Garage (S3)', 'Nginx', 'Docker + GitHub Actions'],
    },
    {
      cover: 'mammoguard',
      repo: 'https://github.com/DevZkafnd/MammoGuard-AI',
      kind: 'AI · Web app',
      cats: ['backend', 'ai'],
      name: 'MammoGuard',
      date: 'Apr – Jun 2026',
      featured: true,
      desc: 'AI mammogram analysis web app.',
      part: 'the FastAPI backend during the HUMIC internship: 19 REST endpoints, PyTorch model swappable without redeploying, R2 storage, Docker, report export. All 10 black-box test scenarios passed.',
      chips: ['FastAPI', 'PyTorch', 'Cloudflare R2', 'Docker'],
      note: 'Registered copyright (DJKI) No. 001456509',
    },
    {
      cover: 'iot',
      repo: 'https://github.com/D4ce394/Chicken-Poultry',
      kind: 'AI · Computer vision',
      cats: ['ai', 'fullstack'],
      name: 'IoT Poultry Counter',
      date: 'Apr – Jun 2026',
      desc: 'YOLO counts chickens from CCTV/video and sends real-time counts to Firebase, with a Svelte frontend.',
      part: 'everything except labeling the data: trained the YOLO model, sent the real-time counts to Firebase and built the Svelte dashboard.',
      chips: ['YOLO', 'Firebase', 'Svelte'],
    },
    {
      cover: 'feast',
      repo: 'https://github.com/FEAST-IF-4709',
      kind: 'Full-stack · F&B POS',
      cats: ['backend', 'fullstack'],
      name: 'FEAST',
      date: 'Feb – Jun 2026',
      desc: 'Multi-tenant F&B POS (web + mobile) with a Brand–Outlet model, per-brand RBAC, QRIS/cash payments.',
      part: 'full-stack: owned the whole backend, fixed up the web frontend a teammate started, and reworked much of the mobile UI to fit the features and the agreed design.',
      chips: ['Django REST', 'React'],
    },
    {
      cover: 'sajiin',
      repo: 'https://github.com/Cahyo-Techno-Infinity/Sajiin-POS-Website',
      kind: 'Full-stack · Web POS',
      cats: ['backend', 'fullstack'],
      name: 'Sajiin',
      date: 'Oct – Dec 2025',
      desc: 'Web POS.',
      part: 'full-stack, web only: owned the whole Django REST backend including the Midtrans payment integration, and fixed up the React frontend a teammate started.',
      chips: ['React', 'Midtrans', 'Django REST'],
    },
  ] as { cover: string; repo?: string; kind: string; cats: string[]; name: string; date: string; featured?: boolean; desc: string; part?: string; status?: string; note?: string; chips: string[] }[],

  // Undergraduate thesis paper. Keep the status honest; add a public link (DOI) once it exists.
  research: {
    status: 'Accepted',
    kind: 'Conference paper',
    title: 'Comparative Analysis of Explainable AI Methods for Multiclass Classification of Brain Tumors in MRI Images Using EfficientNet Model',
    desc: 'Compares three explainable-AI methods (Grad-CAM, SHAP, LIME) for explaining brain tumor MRI classification with EfficientNet.',
  },

  skills: [
    { title: 'Backend', items: ['Python', 'Django REST Framework', 'FastAPI', 'Flask', 'Laravel', 'Next.js', 'Spring', 'Postman'] },
    { title: 'Data & storage', items: ['PostgreSQL', 'Redis', 'Firebase', 'Cloudflare R2'] },
    { title: 'Infrastructure', items: ['Docker', 'GitHub Actions', 'Nginx', 'Linux', 'Git'] },
    { title: 'Frontend', items: ['React', 'Tailwind CSS'] },
    { title: 'Machine learning', items: ['PyTorch model serving', 'TensorFlow / Keras', 'scikit-learn', 'YOLO', 'Grad-CAM', 'SHAP', 'LIME'] },
    { title: 'Practices', items: ['REST API design', 'JWT auth', 'RBAC', 'Payment gateways (Midtrans, QRIS)', 'Testing', 'Code review'] },
  ],

  education: { school: 'Telkom University', degree: 'Bachelor of Informatics', period: '2023 – 2027', gpa: 'GPA 3.72/4.00' },

  certs: [
    { date: 'Jul 2026', name: 'Google IT Automation with Python', org: 'Google' },
    { date: 'Mar 2026', name: 'Microsoft Azure AI Fundamentals (AI-900)', org: 'Microsoft' },
    { date: 'Oct 2025', name: 'Data Classification and Summarization Using Granite', org: 'IBM' },
  ],

  contactLead: 'Open to backend, full-stack, data analyst and AI engineer roles.',
};

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
];
