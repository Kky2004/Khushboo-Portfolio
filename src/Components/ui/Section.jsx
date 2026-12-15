import Reveal from "./Reveal";

export function Section({ id, className = "", children, ...rest }) {
  return (
    <section id={id} className={`section ${className}`} {...rest}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHeading({ index, kicker, title, description, id }) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <p className="kicker flex items-center gap-3">
        <span className="tabular-nums text-muted">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-[2.75rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
