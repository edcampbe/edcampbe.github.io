import projects from "../data/projects.json";
export default function About({ setPage }) {
  return (
    <section>
      <div style={{ marginBottom: "4rem" }}>
        <p className="section-label">// about me</p>
        <h1 style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, lineHeight: 1.05, marginBottom: "1.5rem" }}>
          Edward<br /><span className="green">Campbell</span>
        </h1>
        <div className="terminal" style={{ maxWidth: 560, marginBottom: "2rem" }}>
          <p className="terminal-prompt">whoami</p>
          <p style={{ color: "var(--text-dim)", marginTop: "0.5rem" }}>
            Software Engineer <span className="green">@</span> Booz Allen Hamilton
          </p>
          <p className="terminal-prompt" style={{ marginTop: "1rem" }}>cat about.txt</p>
          <p style={{ color: "var(--text-dim)", marginTop: "0.5rem", lineHeight: 1.8 }}>
            6+ years building production systems. CS grad from Utica University.
            I build backend services with Java and .NET and use React to bring them to the web.
            Currently targeting <span className="green">Principal Software Engineer</span>.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button className="btn" onClick={() => setPage("projects")}>view_projects()</button>
          <button className="btn btn-ghost" onClick={() => setPage("resume")}>resume()</button>
        </div>
      </div>

      <div className="grid-2 stats" style={{ marginBottom: "3rem" }}>
        {[
          { label: "Years Experience", value: "6+",         color: "var(--green)" },
          { label: "Current Role",     value: "SWE II",     color: "var(--blue)" },
          { label: "Certifications",   value: "AWS + Sec+", color: "var(--purple)" },
          { label: "Target Role",      value: "Principal",  color: "var(--green)" },
        ].map(s => (
          <div className="card" key={s.label}>
            <p style={{ fontSize: "1.75rem", fontWeight: 700, color: s.color, fontFamily: "var(--font-sans)" }}>{s.value}</p>
            <p style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginTop: "0.25rem", letterSpacing: "0.1em" }}>{s.label.toUpperCase()}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <a className="green" href={projects[0].github}>Explore my Kubernetes architecture ↗</a><br/><br/>
        <p className="section-label" style={{ marginBottom: "1rem" }}>// selected_projects</p>
        {projects.map(p => (
          <div key={p.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <span><span className="green">→</span> {p.name}</span>
            <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>{p.stack.join(" · ")}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
