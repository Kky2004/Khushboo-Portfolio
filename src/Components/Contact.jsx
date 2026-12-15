import { useCallback, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiLoader, FiMail, FiSend } from "react-icons/fi";
import { emailjsConfig, profile } from "../data/profile";
import Reveal from "./ui/Reveal";
import { Section, SectionHeading } from "./ui/Section";
import Toast from "./ui/Toast";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Please add a short subject.";
  if (values.message.trim().length < 10)
    errors.message = "Your message should be at least 10 characters.";
  return errors;
}

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: FiMail },
  { label: "LinkedIn", value: "Khushboo Kumari Yadav", href: profile.links.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", value: "@Kky2004", href: profile.links.github, icon: FaGithub },
];

function Field({ id, label, error, as = "input", ...props }) {
  const Component = as;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <Component
        id={id}
        name={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`field ${error ? "border-danger focus:border-danger focus:ring-danger/30" : ""}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const dismissToast = useCallback(() => setToast(null), []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        { publicKey: emailjsConfig.publicKey }
      );
      setValues(initialForm);
      setToast({ type: "success", message: "Thanks! Your message is on its way. I'll reply soon." });
    } catch (err) {
      console.error("EmailJS error:", err);
      setToast({
        type: "error",
        message: `Couldn't send right now. Please email me directly at ${profile.email}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Section id="contact" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        index="05"
        kicker="Contact"
        title="Let's build something together."
        description="Have a role, project or idea in mind? Send a message below or reach me directly by email."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <Reveal as="ul" className="min-w-0 space-y-4">
          {channels.map(({ label, value, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="card card-hover group flex items-center gap-4 p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-alt text-accent">
                  <Icon aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-wider text-muted">{label}</span>
                  <span className="block truncate font-medium">{value}</span>
                </span>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>
            </li>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="card min-w-0 p-6 sm:p-8">
          <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Name" autoComplete="name" placeholder="Your name"
              value={values.name} onChange={onChange} error={errors.name} />
            <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@example.com"
              value={values.email} onChange={onChange} error={errors.email} />
            <div className="sm:col-span-2">
              <Field id="subject" label="Subject" placeholder="What's it about?"
                value={values.subject} onChange={onChange} error={errors.subject} />
            </div>
            <div className="sm:col-span-2">
              <Field id="message" label="Message" as="textarea" rows={5} placeholder="Tell me a bit about it…"
                value={values.message} onChange={onChange} error={errors.message} />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto">
                {sending ? (
                  <>
                    <FiLoader aria-hidden="true" className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <FiSend aria-hidden="true" /> Send message
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>

      <Toast toast={toast} onDismiss={dismissToast} />
    </Section>
  );
}
