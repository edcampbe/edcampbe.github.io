import { useState } from "react";
import { Icon, Logo } from "./Graphics";

export default function Nav({ pages, page, blue, setBlue }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap heading">
        <Logo />
        <nav aria-label="Main" id="nav" className={open ? "open" : ""}>
          {pages.map(({ id, name, href }) => (
            <a
              key={id}
              aria-current={page === id ? "page" : undefined}
              onClick={() => setOpen(false)}
              href={href}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="actions">
          <div
            className="palette"
            role="group"
            aria-label="Visor and button color"
          >
            <button
              aria-label="Pink accent"
              aria-pressed={!blue}
              onClick={() => setBlue(false)}
              title="Pink accent"
            />
            <button
              aria-label="Blue accent"
              aria-pressed={blue}
              onClick={() => setBlue(true)}
              title="Blue accent"
            />
          </div>
          <a
            className="linkedin"
            href="https://www.linkedin.com/in/edcampbe/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <Icon up />
          </a>
          <button
            id="menu"
            aria-controls="nav"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={open ? "M4 4L20 20 M20 4L4 20" : "M1 8H23M1 16H23"}
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
