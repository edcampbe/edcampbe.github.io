import { useState } from "react";
import projects from "../data/projects.json";
import data from "../data/resume.json";
import { Icon, Wordmark, DemoArt } from "../components/Graphics";

const demos = projects.filter((p) => p.feature);
const count = (n) => String(n).padStart(2, "0");

function Featured() {
  const [index, setIndex] = useState(0);
  const p = demos[index];
  return (
    <aside aria-label="Featured projects">
      <div className="featurebar">
        <span>Featured work</span>
        <div>
          <button
            aria-label="Previous project"
            id="prev"
            onClick={() => setIndex((index + demos.length - 1) % demos.length)}
          >
            <Icon />
          </button>
          <button
            aria-label="Next project"
            id="next"
            onClick={() => setIndex((index + 1) % demos.length)}
          >
            <Icon />
          </button>
        </div>
      </div>
      <a
        id="featured"
        aria-live="polite"
        href={p.architecture || p.explorer || p.demo || p.swagger}
        target="_blank"
        rel="noopener noreferrer"
      >
        <DemoArt id={p.id} />
        <span>
          {p.feature}
          <small>{p.name}</small>
        </span>
        <Icon up />
      </a>
    </aside>
  );
}

export default function About() {
  return (
    <section id="about" className="hero">
      <div className="stage">
        <div className="portrait">
          <img alt="" src="/edward-visor.jpg" fetchPriority="high" />
        </div>
        <div className="wrap grid">
          <div className="copy">
            <div className="eyebrow">
              <i />
              {data.experience[0].company}
            </div>
            <h1 aria-label="Edward Campbell">
              <Wordmark />
            </h1>
            <div className="lead">
              <h2>{data.experience[0].role}</h2>
              <p>
                I build APIs and data platforms with C#, .NET and Azure. My side
                projects explore Kubernetes, automation and how games work.
              </p>
              <div className="buttons">
                <a href="/projects/" className="primary">
                  View projects <Icon />
                </a>
                <a
                  href="https://github.com/edcampbe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="gh" /> GitHub
                </a>
              </div>
            </div>
          </div>
          <div className="facts">
            <a href="/experience/">
              <b>8+</b>Years of experience
            </a>
            <a href="/projects/">
              <b>{count(projects.length)}</b>Projects
            </a>
            <a href="/skills/#certifications">
              <b>
                {count(
                  data.certifications.filter((c) => c.status === "Completed")
                    .length,
                )}
              </b>
              Certifications
            </a>
          </div>
          {demos.length > 0 && <Featured />}
        </div>
      </div>
    </section>
  );
}
