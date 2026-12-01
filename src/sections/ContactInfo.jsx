import { profile } from "../data/portfolio.js";
import { MailIcon, PhoneIcon, PinIcon, GithubIcon, LinkedinIcon } from "../components/Icons.jsx";

export default function ContactInfo() {
  const items = [
    { icon: <MailIcon />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <PhoneIcon />, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: <PinIcon />, label: "Location", value: profile.location },
    { icon: <GithubIcon />, label: "GitHub", value: "aftabahmad77438-tab", href: profile.github, ext: true },
    { icon: <LinkedinIcon />, label: "LinkedIn", value: "aftab-ahmad", href: profile.linkedin, ext: true },
  ];
  return (
    <ul className="contact-info">
      {items.map((i) => (
        <li key={i.label}>
          <span className="contact-info__icon">{i.icon}</span>
          <span>
            <small>{i.label}</small>
            {i.href ? (
              <a href={i.href} {...(i.ext ? { target: "_blank", rel: "noreferrer" } : {})}>
                {i.value}
              </a>
            ) : (
              <span className="plain">{i.value}</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
