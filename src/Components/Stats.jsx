import { profile } from "../data/profile";
import { projects } from "../data/projects";
import Reveal from "./ui/Reveal";

const stats = [
  { value: profile.education.cgpa, label: "CGPA", note: "B.Tech, final year" },
  { value: `${projects.length}+`, label: "Projects built", note: "Full-stack & AI/ML" },
  { value: "Java", label: "", note: "DSA & problem solving" },
];

export default function Stats() {
  return (
    <section aria-label="Highlights" className="border-y border-line bg-alt">
      <dl className="container grid grid-cols-2 divide-line/70 lg:grid-cols-4 lg:divide-x">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.06}
            className={`px-2 py-8 sm:px-6 lg:py-10 ${i % 2 === 0 ? "" : "border-l border-line/70 lg:border-l-0"} ${
              i < 2 ? "border-b border-line/70 lg:border-b-0" : ""
            }`}
          >
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold text-fg sm:text-4xl">
              {s.value}
            </dd>
            <dd className="mt-1 text-xs text-muted">{s.note}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
