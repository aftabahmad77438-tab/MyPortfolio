import { Link } from "react-router-dom";
import { FaDownload } from "react-icons/fa6";
import SectionTitle from "./SectionTitle.jsx";
import { profile, strengths } from "../data/profile.js";

export default function About({ compact = false }) {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle eyebrow="About me" title="Who I am" />
        <div className="about">
          <img
            src="/images/about.jpeg"
            alt="Portrait of Aftab Ahmad"
            className="about__img"
            loading="lazy"
          />
          <div className="about__text">
            <p>{profile.summary}</p>

            {!compact && (
              <div className="strengths">
                {strengths.map((s) => (
                  <div className="card strength" key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="about__cta">
              {compact ? (
                <Link to="/about" className="btn btn--primary">
                  More about me
                </Link>
              ) : (
                <Link to="/contact" className="btn btn--primary">
                  Get in touch
                </Link>
              )}
              <a href={profile.resume} download className="btn btn--ghost">
                <FaDownload /> Download resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
