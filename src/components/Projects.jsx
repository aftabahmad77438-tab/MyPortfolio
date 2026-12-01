import { Link } from "react-router-dom";
import SectionTitle from "./SectionTitle.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/profile.js";

export default function Projects({ limit, showAllLink = false }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Projects"
          title="Things I've built"
          subtitle="Full-stack apps with live demos and separate admin panels."
        />
        <div className="projects">
          {list.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        {showAllLink && (
          <div className="center">
            <Link to="/projects" className="btn btn--ghost">
              See all projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
