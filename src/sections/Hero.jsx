import { Link } from "react-router-dom";
import { profile } from "../data/portfolio.js";
import { ArrowIcon, DownloadIcon } from "../components/Icons.jsx";

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero__card">
        <img
          className="hero__img"
          src="/images/header.jpeg"
          alt="Aftab Ahmad working on a laptop"
          width="1600"
          height="900"
          fetchpriority="high"
        />
        <div className="hero__content">
          <span className="badge">
            <i className="dot" /> {profile.status}
          </span>
          <h1 id="hero-title">
            Hi, I'm <span className="grad">{profile.name}</span>
          </h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__text">{profile.summary}</p>
          <div className="hero__cta">
            <Link to="/projects" className="btn btn--primary">
              View projects <ArrowIcon width={16} height={16} />
            </Link>
            <a className="btn btn--light" href={profile.resume} download>
              <DownloadIcon width={16} height={16} /> Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
