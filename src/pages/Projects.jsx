import { useState } from "react";
import projects from "../data/projects.json";
import { Icon } from "../components/Graphics";

const destinations = {
  architecture: "Explore architecture",
  explorer: "Open pipeline explorer",
  demo: "Open party board",
  swagger: "Open Swagger UI",
  github: "View repository",
};
export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(
    (p) =>
      filter === "All" ||
      (filter === "Live demos" ? p.feature : p.status === "In Progress"),
  );
  return (
    <section id="projects" className="wrap chapter">
      <div className="kicker">01 / Work</div>
      <div className="line">
        <div className="project-heading">
          <h2>Projects</h2>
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
          {["All", "Live demos", "In progress"].map((f) => (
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
            <strong>{p.name}</strong>
            <span>{p.stack.join(" · ")}</span>
          </summary>
          <div className="description">
            <p>{p.description}</p>
            <small>{p.status}</small>
            <div className="links">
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
