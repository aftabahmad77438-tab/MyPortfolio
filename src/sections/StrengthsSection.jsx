import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import { strengths } from "../data/portfolio.js";

export default function StrengthsSection() {
  return (
    <section className="section container">
      <SectionHeading eyebrow="Strengths" title="What I bring to a team" />
      <div className="grid grid--3">
        {strengths.map((s, i) => (
          <Reveal key={s.title} delay={i * 110}>
            <div className="card pad hoverable">
              <span className="num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
