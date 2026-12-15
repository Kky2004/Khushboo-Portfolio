import {
  SiPython, SiJavascript, SiTypescript, SiHtml5, SiCss, SiReact, SiTailwindcss,
  SiBootstrap, SiStreamlit, SiNodedotjs, SiExpress, SiFastapi, SiMongodb, SiMysql,
  SiSupabase, SiSqlite, SiGit, SiGithub, SiRender, SiRazorpay, SiGooglemaps,
  SiOllama, SiGooglegemini, SiLangchain, SiHuggingface, SiUltralytics, SiVite,
  SiChartdotjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbApi, TbDatabaseSearch, TbRoute, TbTestPipe } from "react-icons/tb";

export const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "Streamlit", icon: SiStreamlit },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "REST APIs", icon: TbApi },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL (Supabase)", icon: SiSupabase },
    ],
  },
  {
    title: "AI / ML",
    skills: [
      { name: "RAG", icon: TbDatabaseSearch },
      { name: "LangGraph", icon: SiLangchain },
      { name: "Gemini", icon: SiGooglegemini },
      { name: "Llama 3 (Ollama)", icon: SiOllama },
      { name: "Sentence Transformers", icon: SiHuggingface },
    ],
  },
  {
    title: "Tools & Deployment",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vite", icon: SiVite },
      { name: "Render", icon: SiRender },
      { name: "Razorpay", icon: SiRazorpay },
      { name: "TDD", icon: TbTestPipe },
    ],
  },
];
