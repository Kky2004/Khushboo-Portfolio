import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import { profile } from "../data/profile";
import { socials } from "../data/socials";
import { useTypewriter } from "../hooks/useTypewriter";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const typed = useTypewriter(profile.rotatingRoles);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-20 pt-12 sm:pb-28 sm:pt-20"
    >
      {/* Decorative background */}
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />

      <div className="container grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div className="min-w-0 text-center lg:text-left">
          <motion.p {...fadeUp(0)} className="kicker">
            {profile.role}
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            id="hero-title"
            className="mt-5 text-[2.75rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient sm:whitespace-nowrap">{profile.name}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 font-display text-xl font-medium text-fg sm:text-2xl"
          >
            <span className="sr-only">{profile.rotatingRoles.join(", ")}</span>
            <span aria-hidden="true">
              <span className="text-accent">&gt;</span> {typed}
              <span className="ml-0.5 inline-block w-[2px] animate-blink bg-accent align-middle">
                &nbsp;
              </span>
            </span>
          </motion.p>

          <motion.p
            {...fadeUp(0.24)}
            className="mx-auto mt-5 max-w-prose text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <a href="#projects" className="btn-primary">
              View Projects <FiArrowRight aria-hidden="true" />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <FiDownload aria-hidden="true" /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <FiMail aria-hidden="true" /> Contact
            </a>
          </motion.div>

          <motion.ul
            {...fadeUp(0.4)}
            className="mt-8 flex justify-center gap-3 lg:justify-start"
            aria-label="Social links"
          >
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rotate-3 rounded-[2.25rem] border border-line"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="899"
              height="1316"
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          {/* <div className="card absolute -bottom-5 -left-3 flex items-center gap-3 px-4 py-3 sm:-left-8">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-alt font-display text-sm font-bold text-accent">
              {profile.education.cgpa}
            </span>
            <span className="text-left text-xs leading-tight">
              <span className="block font-semibold text-fg">CGPA · Final year</span>
              <span className="text-muted">MIT ADT University</span>
            </span>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
}
