import type { ReactNode } from "react";
import EmailIcon from "../../assets/icons/emailIcon";
import GithubIcon from "../../assets/icons/githubIcon";
import LinkedInIcon from "../../assets/icons/linkedInIcon";
import FigmaIcon from "../../assets/icons/figmaIcon";
import "./socialLinks.css";

type SocialLink = {
  label: string;
  href: string;
  icon: ReactNode;
};

const links: SocialLink[] = [
  { label: "Email", href: "mailto:Balstad4L@gmail.com", icon: <EmailIcon /> },
  {
    label: "GitHub",
    href: "https://github.com/LanceBalstad",
    icon: <GithubIcon />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lance-balstad/",
    icon: <LinkedInIcon />,
  },
  {
    label: "Figma",
    href: "https://www.figma.com/design/4gNZ4SLPOKLyRruWdr4Zl8/Portfolio",
    icon: <FigmaIcon />,
  },
];

const SocialLinks = () => {
  return (
    <ul className="social-links">
      {links.map(({ label, href, icon }) => (
        <li key={label} className="fade-in">
          <a
            href={href}
            aria-label={label}
            {...(href.startsWith("mailto:")
              ? {}
              : { target: "_blank", rel: "noreferrer" })}
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
