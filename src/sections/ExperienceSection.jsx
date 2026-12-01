import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import { experience } from "../data/portfolio.js";

export default function ExperienceSection({ headingTag }) {
  return (
    <section className="section container">
      <SectionHeading as={headingTag} eyebrow="Experience" title="Where I'm working now" />
      <ol className="timeline">
        {experience.map((e) => (
          <Reveal as="li" key={e.role} className="timeline__item">
            <div className="card pad hoverable">
              <span className="period">{e.period}</span>
              <h3>{e.role}</h3>
              <p className="org">{e.org}</p>
              <ul className="list">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
