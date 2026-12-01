import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import { skills } from "../data/portfolio.js";
import { ArrowIcon, CodeIcon, LayoutIcon, ServerIcon, DatabaseIcon, ToolIcon } from "../components/Icons.jsx";

const icons = {
  Languages: CodeIcon,
  Frontend: LayoutIcon,
  Backend: ServerIcon,
  Databases: DatabaseIcon,
  Tools: ToolIcon,
};

export default function SkillsSection({ compact = false, headingTag }) {
  const groups = compact
    ? skills.filter((g) => ["Frontend", "Backend", "Databases"].includes(g.title))
    : skills;

  return (
    <section className="section container">
      <SectionHeading
        as={headingTag}
        eyebrow="Skills"
        title="Tools I build with"
        text={compact ? undefined : "Grouped by area. I use these across my deployed projects."}
      />
      <div className="grid grid--3">
        {groups.map((g, i) => {
          const Icon = icons[g.title] || CodeIcon;
          return (
            <Reveal key={g.title} delay={i * 100}>
              <div className="card pad skill hoverable">
                <div className="skill__head">
                  <span className="skill__icon">
                    <Icon width={20} height={20} />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="skill__list">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
      {compact && (
        <Link to="/skills" className="link-arrow">
          All skills <ArrowIcon width={16} height={16} />
        </Link>
      )}
    </section>
  );
}
