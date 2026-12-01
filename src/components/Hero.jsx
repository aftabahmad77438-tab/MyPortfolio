import { Link } from "react-router-dom";
import { FaDownload, FaLocationDot } from "react-icons/fa6";
import SocialLinks from "./SocialLinks.jsx";
import { profile } from "../data/profile.js";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="eyebrow">
            <FaLocationDot /> {profile.location}
          </span>
          <h1>
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <h2 className="hero__role">{profile.role}</h2>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__cta">
            <Link to="/projects" className="btn btn--primary">
              View my work
            </Link>
            <a href={profile.resume} download className="btn btn--ghost">
              <FaDownload /> Resume
            </a>
            <Link to="/contact" className="btn btn--ghost">
              Contact me
            </Link>
          </div>

          <SocialLinks />
        </div>

        <div className="hero__visual">
          <div className="hero__glow" />
          <img
            src="/images/header.jpeg"
            alt="Aftab Ahmad sitting with a laptop"
            className="hero__img"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>
  );
}
