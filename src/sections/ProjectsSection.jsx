import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/portfolio.js";
import { ArrowIcon } from "../components/Icons.jsx";

export default function ProjectsSection({ compact = false, headingTag }) {
  return (
    <section className="section container">
      <SectionHeading
        as={headingTag}
        eyebrow="Projects"
        title={compact ? "Selected work" : "Things I've built and deployed"}
        text="Each project is live. Storefronts come with a separate admin panel."
      />
      <div className={`grid ${compact ? "grid--3" : "grid--2"}`}>
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 120}>
            <ProjectCard project={p} detailed={!compact} />
          </Reveal>
        ))}
      </div>
      {compact && (
        <Link to="/projects" className="link-arrow">
          See all projects <ArrowIcon width={16} height={16} />
        </Link>
      )}
    </section>
  );
}
