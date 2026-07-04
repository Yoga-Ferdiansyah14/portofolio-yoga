// ============================================================
//  CONFIG.JS — Edit semua konten portofolio di sini saja
//  Tidak perlu ubah file lain untuk update data personal
// ============================================================

const CONFIG = {

  // ── Personal Info ──────────────────────────────────────────
  name: "Ahmad Yoga Ferdiansyah",
  nickname: "Yoga",
  role: "Full Stack & Mobile Developer",
  tagline: "Building elegant digital experiences with Flutter & Laravel",
  summary: "Mahasiswa D-4 Manajemen Informatika Universitas Negeri Surabaya semester 5. Passionate dalam membangun aplikasi mobile dan web yang fungsional, estetis, dan bertenaga AI. Siap berkontribusi di dunia industri melalui magang sebagai Software Engineer.",
  email: "ahmadyogaferdiansyah@gmail.com",
  phone: "085604548084",
  location: "Mojokerto, Jawa Timur",
  university: "Universitas Negeri Surabaya",
  major: "D-4 Manajemen Informatika",
  semester: "5",
  gpa: "3.89",
  graduationYear: "2028",

  // ── Profile Photo ──────────────────────────────────────────
  // Ganti path ini dengan foto profesional kamu
  photo: "assets/img/profile.jpg",
  // Fallback jika foto belum ada (initials avatar)
  photoFallback: "YF",

  // ── Open Graph / SEO ──────────────────────────────────────
  siteUrl: "https://yoga-ferdiansyah14.github.io",
  ogImage: "assets/img/og-image.jpg",
  siteDescription: "Portfolio of Ahmad Yoga Ferdiansyah — Full Stack & Mobile Developer specializing in Flutter and Laravel.",

  // ── Social Links ──────────────────────────────────────────
  socials: [
    { name: "GitHub",    icon: "fab fa-github",    url: "https://github.com/Yoga-Ferdiansyah14",              color: "#6e5494" },
    { name: "LinkedIn",  icon: "fab fa-linkedin",  url: "https://linkedin.com/in/ahmadyogaferdiansyah",       color: "#0077b5" },
    { name: "Instagram", icon: "fab fa-instagram", url: "https://instagram.com/yogaa_ferdiansyah",            color: "#e1306c" },
    { name: "YouTube",   icon: "fab fa-youtube",   url: "https://youtube.com/@yogaferdiansyahh",              color: "#ff0000" },
    { name: "TikTok",    icon: "fab fa-tiktok",    url: "https://tiktok.com/@yogaa_ferdiansyah",              color: "#69c9d0" },
    { name: "Email",     icon: "fas fa-envelope",  url: "mailto:ahmadyogaferdiansyah@gmail.com",              color: "#ea4335" },
  ],

  // ── Navigation ────────────────────────────────────────────
  navLinks: [
    { label: "Home",       href: "#home"       },
    { label: "About",      href: "#about"      },
    { label: "Skills",     href: "#skills"     },
    { label: "Projects",   href: "#projects"   },
    { label: "Experience", href: "#experience" },
    { label: "Contact",    href: "#contact"    },
  ],

  // ── Stats (About Section) ─────────────────────────────────
  stats: [
    { value: "3.89", label: "IPK", suffix: "" },
    { value: "5",    label: "Semester", suffix: "" },
    { value: "3",    label: "Projects", suffix: "+" },
    { value: "10",   label: "Tech Stack", suffix: "+" },
  ],

  // ── Skills ────────────────────────────────────────────────
  skillGroups: [
    {
      category: "Languages",
      icon: "fas fa-code",
      skills: ["PHP", "Dart", "JavaScript", "HTML5", "CSS3", "SQL"],
    },
    {
      category: "Frameworks",
      icon: "fas fa-layer-group",
      skills: ["Laravel", "Flutter", "Tailwind CSS", "Bootstrap"],
    },
    {
      category: "Database",
      icon: "fas fa-database",
      skills: ["MySQL", "Firebase Firestore", "SQLite"],
    },
    {
      category: "AI & API",
      icon: "fas fa-robot",
      skills: ["Gemini API", "Groq API", "Prompt Engineering", "REST API"],
    },
    {
      category: "Tools",
      icon: "fas fa-tools",
      skills: ["VS Code", "Android Studio", "GitHub", "Postman", "Figma", "Laragon"],
    },
    {
      category: "UI/UX",
      icon: "fas fa-pen-ruler",
      skills: ["Figma", "Wireframing", "Prototyping", "Responsive Design", "Google Stitch"],
    },
  ],

  // ── Projects ──────────────────────────────────────────────
  projects: [
    {
      id: "nexproject",
      title: "NexProject",
      subtitle: "Project Management System",
      description: "Sistem Informasi Manajemen berbasis website yang dirancang untuk CV Fenomena guna mengelola seluruh aspek operasional proyek secara terintegrasi, efisien, dan real-time.",
      tech: ["Laravel", "MySQL", "Blade", "Bootstrap", "REST API"],
      category: "web",
      image: "assets/img/projects/nexproject.jpg",
      github: "https://github.com/Yoga-Ferdiansyah14",
      demo: null,
      featured: true,
    },
    {
      id: "bodybase",
      title: "BodyBase",
      subtitle: "Health Tracker App",
      description: "Aplikasi mobile health tracker berbasis Flutter untuk membantu pengguna memantau pola makan, kualitas tidur, dan aktivitas fisik dengan Firebase authentication.",
      tech: ["Flutter", "Dart", "Firebase", "SQLite", "REST API"],
      category: "mobile",
      image: "assets/img/projects/bodybase.jpg",
      github: "https://github.com/Yoga-Ferdiansyah14",
      demo: null,
      featured: true,
    },
    {
      id: "rideeasy",
      title: "RideEasy",
      subtitle: "Motor Rental Marketplace",
      description: "Website rental motor modern dengan tampilan cinematic menggunakan video background. Dirancang untuk wisatawan dan mahasiswa Yogyakarta yang butuh layanan rental cepat dan transparan.",
      tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      category: "web",
      image: "assets/img/projects/rideeasy.jpg",
      github: "https://github.com/Yoga-Ferdiansyah14",
      demo: null,
      featured: false,
    },
  ],

  // ── Experience / Kepanitiaan ───────────────────────────────
  experiences: [
    {
      title: "Penanggung Jawab Acara",
      organization: "Kuliah Industri — Prodi Manajemen Informatika UNESA",
      year: "2026",
      type: "committee",
      description: "Mengkoordinasi pembawa materi dan peserta dari seluruh angkatan 2024 dan 2025 Program Studi Manajemen Informatika.",
      icon: "fas fa-users",
    },
    {
      title: "Mahasiswa Aktif",
      organization: "Universitas Negeri Surabaya",
      year: "2024 – Sekarang",
      type: "education",
      description: "D-4 Manajemen Informatika dengan IPK 3.89. Fokus pada pengembangan aplikasi mobile dan web serta integrasi AI API.",
      icon: "fas fa-graduation-cap",
    },
  ],

  // ── Internship Target ──────────────────────────────────────
  internshipTargets: [
    "Full Stack Developer",
    "Backend Developer",
    "Mobile Developer",
    "Software Engineer",
  ],

  // ── Availability ──────────────────────────────────────────
  availability: [
    "Bersedia WFO",
    "Bersedia WFH",
    "Bersedia ditempatkan di luar kota",
    "Memiliki laptop pribadi",
    "Memiliki kendaraan",
  ],

  // ── CV Download ───────────────────────────────────────────
  // Ganti dengan link Google Drive atau path file CV
  cvUrl: "assets/cv-yoga.pdf",

};
