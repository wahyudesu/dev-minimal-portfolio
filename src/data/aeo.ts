/**
 * Copy for the Indonesian landing pages and the homepage FAQ.
 *
 * Facts only: every number and event here comes from `src/data/portfolio.ts`,
 * `content/docs/*.mdx`, or the public profiles listed in that file.
 */

export type Faq = { q: string; a: string };

export type Service = {
  id: string;
  name: string;
  description: string;
};

export const proofStats = [
  { value: "8", label: "sesi speaking di 7 komunitas, 2025–2026" },
  { value: "940", label: "kontribusi GitHub sepanjang 2026" },
  { value: "800★", label: "repo open source nakama" },
  { value: "115★", label: "FastAPI AI Production Template" },
];

export const services: Service[] = [
  {
    id: "rag",
    name: "RAG chatbot untuk dokumen internal",
    description:
      "Chatbot yang menjawab pertanyaan dari dokumen perusahaan — SOP, kontrak, regulasi — dan selalu menyertakan sumber jawabannya.",
  },
  {
    id: "automation",
    name: "Otomasi laporan & data pipeline",
    description:
      "Query database diubah menjadi laporan terjadwal yang siap dibagikan, tanpa copy-paste manual.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp order bot",
    description:
      "Menerima pesanan dan menjawab pertanyaan pelanggan langsung di WhatsApp.",
  },
  {
    id: "dashboard",
    name: "Dashboard analitik untuk UMKM",
    description:
      "Ringkasan penjualan harian untuk usaha kecil — tanpa perlu mengurus spreadsheet.",
  },
  {
    id: "sop",
    name: "AI SOP writer",
    description: "Menyusun dan memperbarui SOP dari input bahasa sehari-hari.",
  },
  {
    id: "website",
    name: "Website company profile",
    description:
      "Website cepat, responsif, dan mudah dirawat untuk profil bisnis.",
  },
  {
    id: "training",
    name: "Pelatihan data science & AI untuk tim",
    description:
      "Workshop internal: dasar data science, LLM, dan AI agent sampai siap dipakai di production.",
  },
];

export const serviceSteps = [
  {
    name: "Discovery",
    detail: "Memetakan masalah, data yang tersedia, dan batasan operasional.",
  },
  {
    name: "Prototype",
    detail: "Versi kecil yang bisa langsung dicoba, bukan slide.",
  },
  {
    name: "Evaluasi",
    detail:
      "Mengukur kualitas jawaban atau hasil otomasi sebelum dipakai lebih luas.",
  },
  {
    name: "Deploy & serah terima",
    detail:
      "Rilis ke production, dokumentasi, dan pengetahuan yang tetap ada di tim.",
  },
];

export const speakingTopics = [
  {
    title: "AI agent: dari dasar sampai production",
    description:
      "Cara kerja agent, tool use, dan hal yang berubah saat dibawa ke production.",
    event: "JagoanHosting Tech Corner, November 2026",
  },
  {
    title: "Data science di era AI",
    description:
      "Posisi data science ketika model siap pakai makin mudah digunakan.",
    event: "GDGoC PENS, Maret 2026",
  },
  {
    title: "Membangun website dengan AI",
    description: "Alur praktis membangun website dengan bantuan AI.",
    event: "Dewatalks, Oktober 2026",
  },
  {
    title: "Web scraping untuk data",
    description:
      "Mengambil data publik secara bertanggung jawab, lalu mengolahnya jadi insight.",
    event: "Data Sorcerers, Desember 2025",
  },
  {
    title: "AI untuk mahasiswa",
    description: "Memakai AI untuk belajar tanpa bergantung padanya.",
    event: "Artifisial Community Meet Up #3, November 2025",
  },
  {
    title: "Dari kampus ke industri: karier data & AI",
    description: "Apa yang dicari industri dari lulusan data dan AI.",
    event: "Career talk, Desember 2026",
  },
];

export const speakingFormats = [
  {
    name: "Tech talk",
    detail: "45–60 menit, satu topik, ditutup tanya jawab.",
  },
  {
    name: "Workshop hands-on",
    detail: "2–4 jam, peserta membangun sesuatu sampai jalan.",
  },
  {
    name: "Corporate training",
    detail: "1–2 hari, materi disesuaikan dengan tim dan stack yang dipakai.",
  },
  {
    name: "Hackathon mentoring",
    detail: "Pendampingan ide dan eksekusi selama acara berlangsung.",
  },
];

export const servicesFaq: Faq[] = [
  {
    q: "Berapa biaya jasa implementasi AI?",
    a: "Biaya tergantung cakupan: satu chatbot internal berbeda dengan pipeline data dari beberapa sumber. Kirim konteks singkat lewat email, nanti dibalas dengan estimasi cakupan dan tahapannya.",
  },
  {
    q: "Apakah bisa kerja remote di luar Surabaya?",
    a: "Bisa. Basis di Surabaya, tetapi sebagian besar kolaborasi berjalan remote. Sesi tatap muka dimungkinkan untuk Surabaya dan sekitarnya.",
  },
  {
    q: "Berapa lama membuat RAG chatbot?",
    a: "Belum ada angka pasti sebelum dokumen dan alur kerjanya dilihat. Yang bisa dijanjikan: prototipe yang bisa dicoba lebih dulu, sebelum masuk tahap production.",
  },
  {
    q: "Apakah menerima proyek untuk UMKM?",
    a: "Ya. Dashboard penjualan dan WhatsApp bot adalah dua hal yang paling sering diminta usaha kecil.",
  },
  {
    q: "Apakah menyediakan pelatihan data science untuk pemula?",
    a: "Ya, lewat workshop. Materi disesuaikan dengan level peserta — dari dasar Python dan data sampai LLM dan AI agent.",
  },
];

export const speakingFaq: Faq[] = [
  {
    q: "Siapa AI speaker yang bisa mengisi event di Surabaya?",
    a: "Wahyu Ikbal Maulana, AI/ML Engineer yang berbasis di Surabaya. Sejak 2025 ia sudah mengisi 8 sesi untuk kampus dan komunitas teknologi, termasuk GDGoC PENS, Data Sorcerers, Dewatalks, JagoanHosting, dan Fydemy.",
  },
  {
    q: "Berapa lama durasi workshop AI yang tersedia?",
    a: "Umumnya 2–4 jam untuk workshop hands-on, dan 45–60 menit untuk tech talk. Durasi bisa disesuaikan dengan rundown acara.",
  },
  {
    q: "Apakah bisa mengisi training AI untuk tim perusahaan?",
    a: "Bisa. Materi corporate training disusun dari kasus nyata tim tersebut — termasuk RAG, LLM, dan AI agent — bukan materi generik.",
  },
  {
    q: "Apakah tersedia sesi online?",
    a: "Ya. Sesi online tersedia untuk peserta di luar Surabaya, dengan format talk maupun workshop.",
  },
  {
    q: "Apa bedanya 'jago AI' dan AI engineer?",
    a: "Jago AI itu soal bisa memakai alat AI. AI engineer bertanggung jawab membangun, mengevaluasi, dan merawat sistemnya di production — termasuk saat modelnya salah menjawab.",
  },
];

/** Q&A fed to the portfolio chat as knowledge. Not rendered in the UI. */
export const homeFaq: Faq[] = [
  {
    q: "Who is Wahyu Ikbal Maulana?",
    a: "An AI/ML Engineer based in Surabaya, Indonesia. He is currently an ML Engineer at Insignia.ai and has previously worked at Perfect10.ai, AIWorkerX, and 80& Company.",
  },
  {
    q: "What kind of AI systems does he build?",
    a: "Production systems, not demos: RAG chatbots grounded in company documents, report and data-pipeline automation, WhatsApp order bots, and analytics dashboards.",
  },
  {
    q: "Is he available for projects or collaboration?",
    a: "Yes. The fastest route is email at why@wahyuikbal.com with a short description of the problem and the constraints.",
  },
  {
    q: "Where has he spoken?",
    a: "Eight sessions since 2025, for GDGoC PENS, Data Sorcerers, Dewatalks, JagoanHosting Tech Corner, Artifisial, Fydemy, and TemanRemote — covering AI agents, data science, and AI careers.",
  },
  {
    q: "Does he train teams on data science and AI?",
    a: "Yes. Workshops range from Python and data fundamentals to LLMs and AI agents in production, and are tailored to the team's own stack and cases.",
  },
];
