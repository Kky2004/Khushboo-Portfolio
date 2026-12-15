import { FiAward, FiBookOpen, FiBriefcase, FiCheckSquare } from "react-icons/fi";
import { timeline } from "../data/experience";
import Reveal from "./ui/Reveal";
import { Section, SectionHeading } from "./ui/Section";

const icons = {
  achievement: FiAward,
  assessment: FiCheckSquare,
  education: FiBookOpen,
  experience: FiBriefcase,
};

export default function Experience() {
  return (
    <Section id="experience" aria-labelledby="experience-title" className="bg-alt">
      <SectionHeading
        id="experience-title"
        index="04"
        kicker="Experience & Achievements"
        title="Milestones so far."
      />

      <ol className="relative mx-auto max-w-3xl">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-accent via-line to-transparent"
        />
        {timeline.map((item, i) => {
          const Icon = icons[item.type] ?? FiAward;
          return (
            <Reveal as="li" key={item.title} delay={i * 0.05} className="relative pb-10 pl-16 last:pb-0">
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-accent">
                <Icon aria-hidden="true" />
              </span>
              <div className="card card-hover p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <span className="badge">{item.date}</span>
                </div>
                {item.org && <p className="mt-1 text-sm font-medium text-accent">{item.org}</p>}
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
