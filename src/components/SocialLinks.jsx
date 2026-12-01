import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";
import { profile } from "../data/profile.js";

export default function SocialLinks() {
  return (
    <div className="socials">
      {profile.github && (
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
      )}
      {profile.linkedin && (
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
      )}
      <a href={`mailto:${profile.email}`} aria-label="Email">
        <FaEnvelope />
      </a>
    </div>
  );
}
