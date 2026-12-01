import SectionTitle from "./SectionTitle.jsx";
import { education } from "../data/profile.js";

export default function Education() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionTitle eyebrow="Education" title="Where I've studied" />
        <div className="timeline">
          {education.map((e) => (
            <article className="card timeline__item" key={e.title}>
              <div className="timeline__head">
                <div>
                  <h3>{e.title}</h3>
                  <p className="muted">{e.org}</p>
                </div>
                <span className="badge">{e.period}</span>
              </div>
              {e.note && <p className="muted">{e.note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
