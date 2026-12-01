import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import { education } from "../data/portfolio.js";

export default function EducationSection() {
  return (
    <section className="section container">
      <SectionHeading eyebrow="Education" title="Academic background" />
      <ol className="timeline">
        {education.map((e, i) => (
          <Reveal as="li" key={e.title} className="timeline__item" delay={i * 100}>
            <div className="card pad hoverable">
              <span className="period">{e.period}</span>
              <h3>{e.title}</h3>
              <p className="org">
                {e.org}
                {e.note ? ` · ${e.note}` : ""}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
