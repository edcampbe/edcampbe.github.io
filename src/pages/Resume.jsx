import data from "../data/resume.json";
import { Icon } from "../components/Graphics";

export default function Resume() {
  return (
    <section id="experience" className="wrap chapter">
      <div className="kicker">02 / Career</div>
      <div className="line">
        <h1>Experience</h1>
        <a
          href="https://www.linkedin.com/in/edcampbe/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <Icon up />
        </a>
      </div>
      <p className="summary">{data.summary}</p>
      <div id="jobs">
        {data.experience.map((job, i) => (
          <details
            key={job.id}
            id={job.company.toLowerCase().replaceAll(" ", "-")}
            open={i === 0}
          >
            <summary>
              <small>{job.period}</small>
              <strong>{job.company}</strong>
              <span>{job.assignment ?? job.role}</span>
            </summary>
            <div className="description">
              <p>
                {job.assignment && (
                  <>
                    {job.role}
                    {job.level && ` / ${job.level}`} ·{" "}
                  </>
                )}
                {job.location}
                {job.environment && ` · ${job.environment}`}
              </p>
              <ul>
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
      <h2>Selected projects</h2>
      {data.projects.map((p) => (
        <details className="career-project" key={p.name}>
          <summary>
            <strong>{p.name}</strong>
            <span>{p.period}</span>
          </summary>
          <div className="description">
            <p>{p.description}</p>
            {p.details?.length > 0 && (
              <dl>
                {p.details.map(({ label, text }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </details>
      ))}
      <h2>Education</h2>
      {data.education.map((e) => (
        <p className="summary" key={e.id}>
          {e.degree} · {e.institution} · {e.year}
        </p>
      ))}
    </section>
  );
}
