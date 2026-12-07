// Indonesian version of profile.ts. Facts and names stay the same; only wording is translated.
import { profile } from './profile';

const byKey = <T extends { cover: string }>(list: T[], patch: Record<string, Partial<T>>) =>
  list.map((x) => ({ ...x, ...patch[x.cover] }));

export const profileId = {
  ...profile,
  roles: ['backend developer', 'AI engineer'],
  heroText: 'Mahasiswa Informatika tingkat akhir di Telkom University, tinggal di Bandung. Saya membangun backend Python dengan Django REST Framework dan FastAPI, men-deploy-nya dengan Docker, dan menyajikan model ML lewat API yang rapi.',
  fun: ['Game FPS', 'Seri <em>Persona</em>', 'Film Marvel', 'Anime'],

  about: {
    ...profile.about,
    body: [
      'Backend developer dari Bandung. Mahasiswa Informatika tingkat akhir di Telkom University (IPK 3,72/4,00, lulus 2027).',
      'Saya membangun backend Python dengan Django REST Framework dan FastAPI: desain REST API, autentikasi dan akses berbasis peran, pemodelan PostgreSQL, integrasi payment gateway, dan deployment Docker. Saya juga mengerjakan front end dengan React dan menyajikan model ML (PyTorch, YOLO) lewat API.',
    ],
  },

  experience: [
    {
      ...profile.experience[0],
      date: 'Okt 2026 – Sekarang',
      org: 'Satelit HR Administration System (proyek klien)',
      desc: 'Backend untuk sistem administrasi HR dengan target 200+ pengguna; merancang arsitekturnya dari awal sampai akhir.',
    },
    {
      ...profile.experience[1],
      date: 'Sep 2026 – Sekarang',
      role: 'Asisten Praktikum',
      org: 'Laboratorium Informatika, Telkom University',
      desc: 'Mengajar sesi praktikum dan me-review kode mahasiswa.',
    },
    {
      ...profile.experience[2],
      desc: 'MammoGuard: backend FastAPI dengan 19 endpoint REST yang menyajikan model PyTorch; admin bisa mengunggah dan mengganti model tanpa deploy ulang; pipeline citra CLAHE + Grad-CAM; alat brush/mask; ekspor laporan tunggal dan massal; penyimpanan Cloudflare R2, deployment Docker. Lolos 10 dari 10 skenario uji black-box.',
    },
  ],

  projects: byKey(profile.projects, {
    rag: {
      kind: 'AI · LLM / RAG',
      date: 'Des 2026',
      desc: 'Tanya jawab dari PDF dengan jawaban yang menyebut file dan halamannya. Kalau dokumennya tidak memuat jawaban, ia bilang tidak ditemukan, bukan mengarang.',
      part: 'membangun semuanya: layanan FastAPI, chunking per halaman, embedding multibahasa, pencarian vektor, pengecekan sitasi, dan evaluasi retrieval (hit@4 1,00, MRR 0,92 pada 15 pertanyaan berlabel). Bisa dipakai dengan LLM apa pun yang kompatibel OpenAI; ada Docker dan test.',
    },
    satelit: { kind: 'Backend · Sistem HR', date: 'Okt 2026 – Sekarang', desc: 'Arsitektur sistem administrasi HR untuk 200+ pengguna.', status: 'Proyek klien, sedang berjalan' },
    mammoguard: {
      kind: 'AI · Aplikasi web',
      desc: 'Aplikasi web analisis mammogram berbasis AI.',
      part: 'backend FastAPI selama magang di HUMIC: 19 endpoint REST, model PyTorch bisa diganti tanpa deploy ulang, penyimpanan R2, Docker, ekspor laporan. Lolos 10 dari 10 skenario uji black-box.',
      note: 'Hak cipta terdaftar (DJKI) No. 001456509',
    },
    iot: {
      desc: 'YOLO menghitung ayam dari CCTV/video dan mengirim hitungan real-time ke Firebase, dengan frontend Svelte.',
      part: 'semuanya kecuali melabeli (memberi kotak) data: melatih model YOLO, mengirim hitungan real-time ke Firebase, dan membangun dashboard Svelte.',
    },
    feast: {
      kind: 'Full-stack · POS F&B',
      desc: 'POS F&B multi-tenant (web + mobile) dengan model Brand–Outlet, RBAC per brand, dan pembayaran QRIS/tunai.',
      part: 'full-stack: memegang penuh backend, memperbaiki frontend web yang dimulai rekan tim, dan merombak banyak tampilan mobile agar sesuai fitur dan desain yang disepakati.',
    },
    sajiin: { kind: 'Full-stack · POS web', date: 'Okt – Des 2025', desc: 'POS berbasis web.', part: 'full-stack, khusus web: memegang penuh backend Django REST termasuk integrasi pembayaran Midtrans, dan memperbaiki frontend React yang dimulai rekan tim.' },
  }),

  research: {
    ...profile.research,
    status: 'Diterima',
    kind: 'Paper konferensi',
    desc: 'Membandingkan tiga metode explainable AI (Grad-CAM, SHAP, LIME) untuk menjelaskan klasifikasi MRI tumor otak dengan EfficientNet.',
  },

  skills: profile.skills.map((g) => ({
    ...g,
    title: ({ 'Data & storage': 'Data & penyimpanan', Infrastructure: 'Infrastruktur', Practices: 'Praktik' } as Record<string, string>)[g.title] ?? g.title,
  })),

  education: { ...profile.education, degree: 'Sarjana Informatika', gpa: 'IPK 3,72/4,00' },

  certs: profile.certs.map((c) => ({ ...c, date: c.date.replace('Oct', 'Okt') })),
};
