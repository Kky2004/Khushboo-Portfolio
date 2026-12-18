import { FiBookOpen, FiCpu, FiLayers, FiMapPin } from "react-icons/fi";
import { profile } from "../data/profile";
import Reveal from "./ui/Reveal";
import { Section, SectionHeading } from "./ui/Section";

const focus = [
  {
    icon: FiLayers,
    title: "Full-stack engineering",
    text: "MERN and FastAPI apps with auth, payments, maps and clean REST APIs.",
  },
  {
    icon: FiCpu,
    title: "Applied AI",
    text: "RAG pipelines, LangGraph agents and AI/ML that solve real problems.",
  },
];

export default function About() {
  const { education } = profile;
  return (
    <Section id="about" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        index="01"
        kicker="About"
        title="Engineer who ships both the product and the model."
      />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I&apos;m a <strong className="font-semibold text-fg">final-year B.Tech student</strong>{" "}
            in Electronics &amp; Computer Engineering at{" "}
            <strong className="font-semibold text-fg">{education.institute}</strong>{" "}
            ({education.period}), with a CGPA of{" "}
            <strong className="font-semibold text-fg">{education.cgpa}</strong>.
          </p>
         
          <p>
             My focus sits where <span className="text-fg">full-stack development</span> meets{" "}
            <span className="text-fg">applied AI. </span>
            My recent work includes a  <span className="text-fg">MERN </span> service marketplace with Razorpay payments, an autonomous web research agent built on LangGraph and Gemini, and a RAG-powered question paper generator that turns course material into structured exams. I also built SnapClass, a smart attendance system that automates check-ins with face recognition.
          </p>
          <p>
            I sharpen my fundamentals through DSA in Java and like to work
            test-first. I care about readable code that holds up in production.
          </p>

          <ul className="grid gap-4 pt-4 sm:grid-cols-2">
            {focus.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-5">
                <Icon aria-hidden="true" className="text-xl text-accent" />
                <h3 className="mt-3 text-base font-semibold text-fg">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="card h-fit p-6 sm:p-8">
          <p className="kicker flex items-center gap-2">
            <FiBookOpen aria-hidden="true" /> Education
          </p>
          <h3 className="mt-4 text-xl font-semibold">{education.degree}</h3>
          <p className="mt-1 text-muted">{education.institute}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">Period</dt>
              <dd className="mt-1 font-display font-semibold">{education.period}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">CGPA</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-accent">
                {education.cgpa}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs uppercase tracking-wider text-muted">Based in</dt>
              <dd className="mt-1 flex items-center gap-1.5 font-medium">
                <FiMapPin aria-hidden="true" className="text-accent" /> {profile.location}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
