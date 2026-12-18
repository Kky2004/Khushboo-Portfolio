// Portfolio projects. Leave `live`, `github` or `video` empty ("") and the
// matching button is hidden automatically.
//
// category: "fullstack" | "ai"
// featured: shown as a large card at the top of the Projects section.
// video:    Cloudinary MP4 – a poster frame is derived automatically.
// image:    optional static thumbnail in /public (used when there is no video).

const cloudinaryPoster = (videoUrl) =>
  videoUrl
    .replace("/video/upload/", "/video/upload/so_1,w_960,q_auto,f_auto/")
    .replace(/\.mp4$/, ".jpg");

const withPoster = (p) => ({
  ...p,
  poster: p.poster || (p.video ? cloudinaryPoster(p.video) : ""),
});

export const categories = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI / ML" },
];

export const projects = [
  {
    id: "locallink",
    title: "LocalLink",
    category: "fullstack",
    featured: true,
    problem:
      "A service marketplace that connects local providers with customers nearby.",
    bullets: [
      "Map-based provider discovery with the Google Maps API",
      "Secure checkout with Razorpay payments",
      "Role-based access control for customers, providers and admins",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "Maps API", "Razorpay"],
    live: "https://locallink-frontend.onrender.com",
    github: "https://github.com/Kky2004/LocalLink",
    video:
      "https://res.cloudinary.com/dqqnggodu/video/upload/v1768283365/LocalLink_ey12nz.mp4",
  },
  {
    id: "pricepulse",
    title: "PricePulse",
    category: "fullstack",
    featured: true,
    problem:
      "Competitive price intelligence that tracks products across Amazon, Flipkart and Meesho.",
    bullets: [
      "20+ REST endpoints organised across 6 FastAPI routers",
      "Client-side caching layer to cut repeat API calls",
      "Typed React + TypeScript frontend, deployed on Render",
    ],
    tech: ["Node.js", "Supabase", "PostgreSQL", "React",  "Vite", "Render"],
    live: "https://pricepulse-2-pdf5.onrender.com/",
    github: "https://github.com/Kky2004/PricePulse",
    video: "https://res.cloudinary.com/dqqnggodu/video/upload/v1797592987/Screen_Recording_2026-12-18_162326_rjrye9.mp4",
  },
  {
    id: "wanderlust",
    title: "Wanderlust",
    category: "fullstack",
    problem: "An Airbnb-style platform to list, explore and review stays.",
    bullets: [
      "Create, browse, edit and delete property listings",
      "Reviews and ratings on every listing",
      "RESTful routes on Express backed by MongoDB",
    ],
    tech: ["MongoDB", "Express", "Node.js", "REST APIs"],
    live: "https://majorpr1.onrender.com/listings",
    github: "https://github.com/Kky2004/MajorPr1",
    video:
      "https://res.cloudinary.com/dqqnggodu/video/upload/v1768284564/Airbnb_cn26hn.mp4",
  },
  {
    id: "research-agent",
    title: "Autonomous AI Research Agent",
    category: "ai",
    problem:
      "An agent that researches any topic on the web and writes a cited report.",
    bullets: [
      "LangGraph workflow: search (Tavily) → synthesise (Gemini) → report",
      "Generates structured Markdown reports with source citations",
      "FastAPI backend with a Streamlit interface",
    ],
    tech: ["LangGraph", "Gemini", "Tavily", "FastAPI", "Streamlit", "Python"],
    live: "https://autunomous-research-agent-1.onrender.com/",
    github: "https://github.com/Kky2004/Autunomous-Research-Agent",
    video: "https://res.cloudinary.com/dqqnggodu/video/upload/v1797595911/Screen_Recording_2026-12-18_173822_sj2kps.mp4",
  },
  {
    id: "rag-question-paper",
    title: "RAG Question Paper Generator",
    category: "ai",
    problem:
      "Generates exam question papers grounded in a course's own study material.",
    bullets: [
      "Retrieval with Sentence Transformers embeddings",
      "Question generation with Llama 3 running locally via Ollama",
      "Exports formatted, print-ready PDFs with ReportLab",
    ],
    tech: ["RAG", "Sentence Transformers", "Llama 3", "Ollama", "ReportLab", "Python"],
    live: "",
    github: "https://github.com/Kky2004/AI-Question-Paper-Generator",
    video: "https://res.cloudinary.com/dqqnggodu/video/upload/v1797598142/Video_Project_1_uqsirv.mp4",
  },
  {
    id: "ticket-booking",
    title: "Event Ticket Booking System",
    category: "fullstack",
    problem: "An event ticket booking platform, built test-first.",
    bullets: [
      "Developed with Test-Driven Development from the first commit",
      "Typed REST API in Node.js + Express",
      "React + TypeScript booking flow",
    ],
    tech: ["Node.js", "Express", "React", "TypeScript", "TDD"],
    live: "https://event-ticket-booking-system-ten.vercel.app/login",
    github: "https://github.com/Kky2004/event-ticket-booking-system",
    video: "https://res.cloudinary.com/dqqnggodu/video/upload/v1797596461/Screen_Recording_2026-12-18_174932_vd5hwa.mp4",
  },
  {
    id: "dyslexia-detection",
    title: "Dyslexia Detection",
    category: "ai",
    status: "In progress",
    problem:
      "Early dyslexia screening from handwriting samples in Hindi.",
    bullets: [
      "ML model trained on a Hindi handwriting dataset",
    ],
    tech: ["Python", "Machine Learning"],
    live: "",
    github: "",
    video: "",
  },
].map(withPoster);
