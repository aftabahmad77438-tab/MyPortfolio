import { ExternalIcon, GithubIcon } from "./Icons.jsx";

export default function ProjectCard({ project, detailed = false }) {
  const { title, subtitle, tech, description, points, live, admin, github, accent, image } = project;
  const initials = title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <article className="card project">
      {image ? (
        <img className="project__img" src={image} alt={`${title} screenshot`} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "grid"; }} />
      ) : null}
      <div className={`project__cover project__cover--${accent}`} aria-hidden="true" style={image ? { display: "none" } : undefined}>
        <span className="project__initials">{initials}</span>
        <span className="project__browser">
          <i /><i /><i />
        </span>
      </div>
      <div className="project__body">
        <p className="project__sub">{subtitle}</p>
        <h3>{title}</h3>
        <p className="project__desc">{description}</p>

        {detailed && (
          <ul className="list">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}

        <ul className="tags" aria-label="Technologies">
          {tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="project__links">
          <a className="btn btn--primary btn--sm" href={live} target="_blank" rel="noreferrer">
            Live <ExternalIcon width={15} height={15} />
          </a>
          {admin && (
            <a className="btn btn--ghost btn--sm" href={admin} target="_blank" rel="noreferrer">
              Admin <ExternalIcon width={15} height={15} />
            </a>
          )}
          <a className="btn btn--ghost btn--sm" href={github} target="_blank" rel="noreferrer">
            <GithubIcon width={15} height={15} /> GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
