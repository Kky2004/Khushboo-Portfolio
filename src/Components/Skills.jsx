import { skillGroups } from "../data/skills";
import Reveal from "./ui/Reveal";
import { Section, SectionHeading } from "./ui/Section";

export default function Skills() {
  return (
    <Section id="skills" aria-labelledby="skills-title" className="bg-alt">
      <SectionHeading
        id="skills-title"
        index="02"
        kicker="Skills"
        title="A toolkit for products and models."
        description="The languages, frameworks and tools I use to take ideas from prototype to deployment."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.06} className="card card-hover p-6">
            <h3 className="flex items-center justify-between text-lg font-semibold">
              {group.title}
              <span className="font-sans text-xs font-medium text-muted">
                {group.skills.length}
              </span>
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.skills.map(({ name, icon: Icon }) => (
                <li key={name} className="chip">
                  <Icon aria-hidden="true" className="shrink-0 text-accent" />
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
