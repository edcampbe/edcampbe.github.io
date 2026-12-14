import skills from "../data/skills.json";


export default function Skills() {


  const categories = [...new Set(skills.map(s => s.category))];

  return (
    <section>
      <p className="section-label">// skills</p>
      <h2 className="section-title">Skills</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {categories.map(cat => (
          <div key={cat}>
            <p style={{ fontSize: "0.72rem", color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>{cat}</p>
            <div className="grid-2">
              {skills.filter(s => s.category === cat).map(s => (
                <div key={s.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <span style={{ fontSize: "0.82rem" }}>{s.name}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>{s.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
