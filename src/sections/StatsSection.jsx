import { stats } from "../data/portfolio.js";
import Reveal from "../components/Reveal.jsx";

export default function StatsSection() {
  return (
    <section className="container stats" aria-label="Quick facts">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 100}>
          <div className="stat card hoverable">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
