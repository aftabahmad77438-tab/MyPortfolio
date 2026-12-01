import SectionTitle from "./SectionTitle.jsx";
import { experience } from "../data/profile.js";

export default function Experience() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle eyebrow="Experience" title="Where I've worked" />
        <div className="timeline">
          {experience.map((e) => (
            <article className="card timeline__item" key={e.title + e.org}>
              <div className="timeline__head">
                <div>
                  <h3>{e.title}</h3>
                  <p className="muted">{e.org}</p>
                </div>
                <span className="badge">{e.period}</span>
              </div>
              <ul className="bullets">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
