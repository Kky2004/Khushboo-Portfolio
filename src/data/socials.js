import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { profile } from "./profile";

export const socials = [
  { href: profile.links.github, label: "GitHub", icon: FaGithub },
  { href: profile.links.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: `mailto:${profile.email}`, label: "Email", icon: FiMail },
];
