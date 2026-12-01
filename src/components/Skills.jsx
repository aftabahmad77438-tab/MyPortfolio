import SectionTitle from "./SectionTitle.jsx";
import { skills } from "../data/profile.js";

export default function Skills() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionTitle eyebrow="Skills" title="Tech I work with" />
        <div className="skills">
          {skills.map((g) => (
            <div className="card skill-group" key={g.group}>
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
