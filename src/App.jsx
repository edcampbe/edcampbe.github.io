import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import { Icon, Logo, Symbols } from "./components/Graphics";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Skills from "./pages/Skills";

const pages = [
  { id: "about", name: "About", href: "/", Page: About },
  { id: "projects", name: "Projects", href: "/projects/", Page: Projects },
  { id: "experience", name: "Experience", href: "/experience/", Page: Resume },
  { id: "skills", name: "Skills", href: "/skills/", Page: Skills },
];

function readAccent() {
  try {
    return localStorage.getItem("portfolio-accent") === "blue";
  } catch {
    return false;
  }
}

export default function App({ page }) {
  const index = pages.findIndex((p) => p.id === page);
  const { Page } = pages[index];
  const next = pages[(index + 1) % pages.length];
  const [blue, setBlue] = useState(readAccent);

  function chooseAccent(value) {
    setBlue(value);
    try {
      localStorage.setItem("portfolio-accent", value ? "blue" : "pink");
    } catch {
      // The palette still works when browser storage is disabled.
    }
  }

  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView({ behavior: "instant" });
    function restoreAccent(event) {
      if (event.persisted) setBlue(readAccent());
    }
    window.addEventListener("pageshow", restoreAccent);
    return () => window.removeEventListener("pageshow", restoreAccent);
  }, []);

  return (
    <div id="top" className={blue ? "blue" : ""}>
      <Symbols />
      <Nav pages={pages} page={page} blue={blue} setBlue={chooseAccent} />
      <main>
        <Page />
      </main>
      {page !== "about" && (
        <footer className="wrap">
          <Logo />
          <a href="#top">Back to top ↑</a>
          <a href={next.href}>
            {next.name} <Icon />
          </a>
        </footer>
      )}
    </div>
  );
}
