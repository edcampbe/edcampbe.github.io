import { useState } from "react";
import projects from "../data/projects.json";
import { Icon } from "../components/Graphics";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

const destinations = {
  swagger: "Open Swagger UI",
  github: "View repository",
};
export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(
    (p) => filter === "All" || p.category === filter,
  );
  return (
    <section id="projects" className="wrap chapter">
      <div className="kicker">01 / Work</div>
      <div className="line">
        <div className="project-heading">
          <h1>Projects</h1>
          <a
            className="linkedin"
            href="https://github.com/edcampbe"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="gh" />
            GitHub
          </a>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {visible.map((p, i) => (
        <details key={p.id}>
          <summary>
            <small>{String(i + 1).padStart(2, "0")}</small>
            <strong>
              {p.name}
              {!p.feature && (
                <small className="project-stage"> {p.status}</small>
              )}
            </strong>
            <span>{p.stack.join(" · ")}</span>
          </summary>
          <div className="description">
            <p>{p.description}</p>
            <small>
              {p.category}
              {p.feature && ` · ${p.status}`}
            </small>
            <div className="links">
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer">
                  {p.action} <Icon up />
                </a>
              )}
              {Object.entries(destinations).map(
                ([field, label]) =>
                  p[field] && (
                    <a
                      key={field}
                      href={p[field]}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label} <Icon up />
                    </a>
                  ),
              )}
            </div>
          </div>
        </details>
      ))}
    </section>
  );
}
