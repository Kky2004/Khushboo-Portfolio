import { FiArrowUp } from "react-icons/fi";
import { navLinks, profile } from "../data/profile";
import { socials } from "../data/socials";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-alt">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_auto] md:items-start">
        <div>
          <a href="#top" className="flex items-center gap-2.5 font-display font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-sm text-accent-fg">
              {profile.initials}
            </span>
            {profile.name}
          </a>
          <p className="mt-3 max-w-xs text-sm text-muted">{profile.role}. Building useful software in {profile.location}.</p>
          <ul className="mt-5 flex gap-2" aria-label="Social links">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="icon-btn h-9 w-9"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className="kicker">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted transition hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#top" className="btn-ghost btn-sm w-fit">
          <FiArrowUp aria-hidden="true" /> Back to top
        </a>
      </div>

      <div className="border-t border-line/70">
        <p className="container py-5 text-xs text-muted">
          © {year} {profile.name}. Built with React, Vite, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
