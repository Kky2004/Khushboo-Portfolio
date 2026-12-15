import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiCheck, FiExternalLink, FiPlay } from "react-icons/fi";
import { TbBrain, TbStack2 } from "react-icons/tb";

const categoryLabel = { fullstack: "Full-Stack", ai: "AI / ML" };

function GeneratedCover({ project }) {
  const Icon = project.category === "ai" ? TbBrain : TbStack2;
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-alt p-6">
      <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:none]" />
      <Icon aria-hidden="true" className="relative text-4xl text-accent" />
      <p
        aria-hidden="true"
        className="relative my-4 font-display text-3xl font-bold leading-none text-fg/90 sm:text-4xl"
      >
        {project.title}
      </p>
      <p aria-hidden="true" className="relative font-mono text-xs leading-relaxed text-muted">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="block">
            <span className="text-accent">$</span> {t.toLowerCase()}
          </span>
        ))}
      </p>
    </div>
  );
}

function Media({ project, onPlay }) {
  const [previewing, setPreviewing] = useState(false);

  if (!project.video && !project.image) return <GeneratedCover project={project} />;

  const src = project.poster || project.image;
  return (
    <div
      className="group/media relative h-full w-full overflow-hidden bg-alt"
      onMouseEnter={() => project.video && setPreviewing(true)}
      onMouseLeave={() => setPreviewing(false)}
    >
      <img
        src={src}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition duration-500 group-hover/media:scale-[1.03]"
      />
      {/* Muted hover preview – only fetched when the pointer is over the card */}
      {previewing && (
        <video
          src={project.video}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-top motion-reduce:hidden"
        />
      )}
      {project.video && (
        <button
          type="button"
          onClick={() => onPlay(project)}
          className="absolute inset-0 grid place-items-center bg-gradient-to-t from-black/50 via-transparent to-transparent"
          aria-label={`Play ${project.title} demo video`}
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-fg shadow-card transition group-hover/media:scale-110">
            <FiPlay aria-hidden="true" className="ml-0.5 text-xl" />
          </span>
        </button>
      )}
    </div>
  );
}

function Actions({ project, onPlay }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary btn-sm">
          <FiExternalLink aria-hidden="true" /> Live
          <span className="sr-only"> site for {project.title}</span>
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
          <FaGithub aria-hidden="true" /> GitHub
          <span className="sr-only"> repository for {project.title}</span>
        </a>
      )}
      {project.video && (
        <button type="button" onClick={() => onPlay(project)} className="btn-ghost btn-sm">
          <FiPlay aria-hidden="true" /> Demo
          <span className="sr-only"> video for {project.title}</span>
        </button>
      )}
    </div>
  );
}

function Meta({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="badge">{categoryLabel[project.category]}</span>
      {project.subtitle && <span className="text-muted">{project.subtitle}</span>}
      {project.status && (
        <span className="rounded-md border border-line px-2 py-0.5 font-medium text-muted">
          {project.status}
        </span>
      )}
    </div>
  );
}

function TechList({ tech }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {tech.map((t) => (
        <li key={t} className="rounded-md border border-line px-2 py-0.5 text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project, onPlay, featured = false }) {
  if (featured) {
    return (
      <article className="card card-hover grid overflow-hidden lg:grid-cols-[1.15fr_1fr]">
        <div className="aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]">
          <Media project={project} onPlay={onPlay} />
        </div>
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <Meta project={project} />
          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">{project.title}</h3>
            <p className="mt-2 text-muted">{project.problem}</p>
          </div>
          <ul className="space-y-2.5 text-sm">
            {project.bullets.map((b) => (
              <li key={b} className="flex gap-2.5">
                <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <TechList tech={project.tech} />
          <div className="mt-auto pt-1">
            <Actions project={project} onPlay={onPlay} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <div className="aspect-[16/9]">
        <Media project={project} onPlay={onPlay} />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Meta project={project} />
        <div>
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="mt-1.5 text-sm text-muted">{project.problem}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {project.bullets.slice(0, 3).map((b) => (
            <li key={b} className="flex gap-2">
              <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <TechList tech={project.tech} />
        <div className="mt-auto pt-2">
          <Actions project={project} onPlay={onPlay} />
        </div>
      </div>
    </article>
  );
}
