import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./ui/Reveal";
import { Section, SectionHeading } from "./ui/Section";
import VideoModal from "./ui/VideoModal";

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [playing, setPlaying] = useState(null);

  const visible = projects.filter((p) => filter === "all" || p.category === filter);
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <Section id="projects" aria-labelledby="projects-title">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="projects-title"
          index="03"
          kicker="Projects"
          title="Selected work."
          description="Production-style apps and applied-AI systems, with live links and video demos where available."
        />
        <Reveal className="mb-12 sm:mb-16">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex rounded-xl border border-line bg-surface p-1"
          >
            {categories.map((c) => {
              const count =
                c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length;
              const active = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilter(c.id)}
                  aria-pressed={active}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "text-accent-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 -z-0 rounded-lg bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {c.label} <span className="font-normal">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {featured.length > 0 && (
            <div className="space-y-8">
              {featured.map((p) => (
                <ProjectCard key={p.id} project={p} onPlay={setPlaying} featured />
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <>
              <h3 className="mb-6 mt-16 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted">
                More projects
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <ProjectCard key={p.id} project={p} onPlay={setPlaying} />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <VideoModal project={playing} onClose={() => setPlaying(null)} />
    </Section>
  );
}
