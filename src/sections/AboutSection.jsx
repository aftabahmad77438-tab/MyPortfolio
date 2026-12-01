import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import { profile } from "../data/portfolio.js";
import { PinIcon, ArrowIcon } from "../components/Icons.jsx";

export default function AboutSection({ compact = false, headingTag }) {
  return (
    <section className="section container about">
      <Reveal from="left" className="about__photo">
        <img
          src="/images/about.jpeg"
          alt="Portrait of Aftab Ahmad"
          width="1122"
          height="1402"
          loading="lazy"
        />
      </Reveal>
      <Reveal from="right" className="about__text">
        <SectionHeading
          eyebrow="About me"
          title="Self-taught, shipping complete apps"
          as={headingTag}
        />
        {(compact ? profile.about.slice(0, 1) : profile.about).map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="meta">
          <PinIcon width={16} height={16} /> {profile.location}
        </p>
        {compact && (
          <Link to="/about" className="link-arrow">
            More about me <ArrowIcon width={16} height={16} />
          </Link>
        )}
      </Reveal>
    </section>
  );
}
