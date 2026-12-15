// Single source of truth for personal details and links.
// Edit here and every section (Navbar, Hero, Contact, Footer, SEO) picks it up.

export const profile = {
  name: "Khushboo Kumari",
  shortName: "Khushboo",
  initials: "KK",
  role: "Full-Stack & AI Engineer",
  rotatingRoles: [
    "Full-Stack Developer",
    "AI-ML Engineer",
  ],
  tagline:
    "I build production-ready web apps and applied-AI systems, from MERN marketplaces to computer-vision analytics and LLM agents.",
  location: "Pune, India",
  photo: "/kk.jpg",
  resume: "/Khushboo_Kumari_Resume.pdf",

  education: {
    degree: "B.Tech, Electronics & Computer Engineering",
    institute: "MIT ADT University, Pune",
    period: "2023 – 2027",
    year: "Final year",
    cgpa: "9.33",
  },

  email: "khushbookumari18082004@gmail.com",
  links: {
    github: "https://github.com/Kky2004",
    linkedin: "https://www.linkedin.com/in/khushboo-kumari-yadav-28333a2a2/",
  },
};

// EmailJS public identifiers (safe to ship to the browser).
// Override via .env: VITE_EMAILJS_SERVICE_ID / VITE_EMAILJS_TEMPLATE_ID / VITE_EMAILJS_PUBLIC_KEY
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_2o4pmzh",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_17xetwt",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "Sedh6kwb6oJAdw4Bl",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
