export type Project = {
  id: number
  title: string
  cat: string
  desc: string
  tags: string[]
  icon: string
  link?: string
}

export type Experience = {
  id: number
  role: string
  company: string
  date: string
  desc: string
}

export type Contact = {
  id: number
  label: string
  icon: string
  val: string
}

export type Profile = {
  name: string
  role: string
  heroRole: string
  hdesc: string
  p1: string
  p2: string
  sp: string
  se: string
  sc: string
  photo?: string
}

export type PortfolioData = {
  profile: Profile
  skills: string[]
  projects: Project[]
  experience: Experience[]
  contacts: Contact[]
  contactTxt: { title: string; desc: string }
}

export const defaultData: PortfolioData = {
  profile: {
    name: "Akhza Fachrozy",
    role: "Full Stack Developer",
    heroRole: "FULL STACK DEVELOPER",
    hdesc: "Membangun pengalaman digital yang bermakna dengan kode yang bersih dan desain yang intuitif. Spesialis Next.js, React, dan Node.js.",
    p1: "Seorang pengembang web dengan passion di dunia teknologi dan desain. Saya percaya bahwa kode yang baik bukan hanya tentang fungsi, tapi juga tentang keeleganan dan keterbacaan.",
    p2: "Dengan pengalaman lebih dari 3 tahun di industri, saya telah membantu berbagai startup dan perusahaan mewujudkan visi digital mereka menjadi produk nyata.",
    sp: "24+",
    se: "3+",
    sc: "12+",
    photo: "",
  },
  skills: ["Next.js","React","TypeScript","Node.js","PostgreSQL","Tailwind CSS","Prisma","Docker","Git","Figma","GraphQL","Redis"],
  projects: [
    { id: 1, title: "E-Commerce Platform", cat: "Web App", desc: "Platform belanja online dengan fitur real-time inventory, payment gateway Stripe, dan dashboard admin lengkap.", tags: ["Next.js","Stripe","PostgreSQL"], icon: "🛒" },
    { id: 2, title: "Task Management App", cat: "SaaS", desc: "Aplikasi manajemen tugas kolaboratif dengan drag & drop, real-time updates, dan notifikasi push.", tags: ["React","Socket.io","MongoDB"], icon: "✅", link: "verly.akhzafachrozy.my.id" },
    { id: 3, title: "AI Content Generator", cat: "AI Tool", desc: "Tool berbasis GPT untuk menghasilkan konten marketing yang menarik dan SEO-friendly dalam hitungan detik.", tags: ["OpenAI","Next.js","Tailwind"], icon: "🤖" },
  ],
  experience: [
    { id: 1, role: "Senior Frontend Developer", company: "PT. Digital Kreatif Indonesia", date: "Mar 2023 – Sekarang", desc: "Memimpin tim frontend 5 orang, mengimplementasikan design system baru, dan meningkatkan performa aplikasi hingga 60%." },
    { id: 2, role: "Fullstack Developer", company: "Startup Nusantara Tech", date: "Jan 2022 – Feb 2023", desc: "Membangun MVP dari nol untuk produk SaaS B2B, bertanggung jawab atas arsitektur sistem dan API design." },
    { id: 3, role: "Junior Web Developer", company: "CV. Web Solution", date: "Jun 2021 – Des 2021", desc: "Mengembangkan website dan landing page untuk klien UMKM menggunakan best practices web modern." },
  ],
  contacts: [
    { id: 1, label: "Email", icon: "📧", val: "akhzaozy@gmail.com" },
    { id: 2, label: "LinkedIn", icon: "💼", val: "linkedin.com/in/akhzaozy" },
    { id: 3, label: "GitHub", icon: "🐙", val: "github.com/akhzaozy" },
    { id: 4, label: "WhatsApp", icon: "📱", val: "+62 812-3456-7890" },
  ],
  contactTxt: {
    title: "Mari\nBerkolaborasi!",
    desc: "Punya proyek menarik? Saya selalu terbuka untuk peluang baru. Jangan ragu untuk menghubungi saya!",
  },
}
