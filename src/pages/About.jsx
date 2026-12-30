import { useState } from "react";
import projects from "../data/projects.json";
import data from "../data/resume.json";
import { Icon, Wordmark, DemoArt } from "../components/Graphics";
import CertificationBadges from "../components/CertificationBadges";

const demos = projects.filter((p) => p.demo);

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
        href={p.demo}
        target="_blank"
        rel="noopener noreferrer"
      >
        <DemoArt id={p.id} />
        <span>
          {p.name}
          <small>{p.feature || p.status}</small>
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
                I build distributed systems, cloud infrastructure, and developer
                tools. My work spans enterprise .NET applications, Kubernetes
                platforms, secure deployment automation, and AI-assisted software
                engineering.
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
                <a href="/Edward_Campbell_Software_Engineer.pdf" download>
                  Download résumé (PDF)
                </a>
              </div>
            </div>
          </div>
          <div className="facts">
            <a href="/experience/">
              <b>8+</b>Years of experience
            </a>
            <a
              href="/experience/#asg"
              aria-label="TIDE generated about $2 million in annual recurring revenue. Read about my work at ASG."
            >
              <b>~$2M</b>
              <span className="revenue-label">TIDE annual recurring revenue</span>
              <span className="revenue-short" title="Annual recurring revenue">
                TIDE ARR
              </span>
            </a>
            <a href="/skills/#certifications">
              <CertificationBadges compact />
              Certifications
            </a>
          </div>
          {demos.length > 0 && <Featured />}
        </div>
      </div>
    </section>
  );
}
