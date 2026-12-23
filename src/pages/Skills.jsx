import { useState } from "react";
import skills from "../data/skills.json";
import data from "../data/resume.json";
import CertificationBadges from "../components/CertificationBadges";

const rated = skills
  .filter((s) => Number.isFinite(s.level))
  .sort((a, b) => b.level - a.level || a.name.localeCompare(b.name));

function groupBy(items, category) {
  const groups = new Map();
  for (const s of items) {
    const key = category(s);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }
  return [...groups];
}
const byCategory = groupBy(rated, (s) => s.ratingCategory ?? s.category);
const practices = groupBy(
  skills.filter(
    (s) => !Number.isFinite(s.level) || s.ratingCategory || s.toolCategory,
  ),
  (s) => s.toolCategory ?? s.category,
);

export default function Skills() {
  const [grouped, setGrouped] = useState(false);
  return (
    <section id="skills" className="wrap chapter">
      <div className="kicker">03 / Toolkit</div>
      <div className="line">
        <h1>Skills</h1>
        <div className="filters" role="group" aria-label="Skill order">
          <button aria-pressed={!grouped} onClick={() => setGrouped(false)}>
            Highest first
          </button>
          <button aria-pressed={grouped} onClick={() => setGrouped(true)}>
            By category
          </button>
        </div>
      </div>
      {(grouped ? byCategory : [["All skills", rated]]).map(([name, items]) => (
        <div key={name}>
          {grouped && <h2>{name}</h2>}
          <div className="ratings">
            {items.map((s) => (
              <div key={s.id}>
                <span>{s.name}</span>
                <small>{s.level}%</small>
                <progress value={s.level} max="100" aria-label={s.name} />
              </div>
            ))}
          </div>
        </div>
      ))}
      <h2>Tools &amp; practices</h2>
      <div id="groups">
        {practices.map(([name, items]) => (
          <div key={name} className="group">
            <b>{name}</b>
            <p>{items.map((s) => s.name).join(", ")}</p>
          </div>
        ))}
      </div>
      <div id="certifications">
        <h2>Certifications</h2>
        <CertificationBadges />
        <div id="certs">
          {data.certifications.map((c) => (
            <div key={c.id}>
              <b>{c.name}</b>
              <small>
                {c.status}
                {c.issued && " · " + c.issued}
              </small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
