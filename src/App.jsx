import { useState } from "react";
import About from "./pages/About";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Nav from "./components/Nav";

export default function App() {
  const [page, setPage] = useState("about");

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-name">Edward Campbell</span>
            <span className="logo-bracket"> /&gt;</span>
          </div>
          <Nav page={page} setPage={setPage} />
        </div>
      </header>
      <main className="main">
        {page === "about"    && <About setPage={setPage} />}
        {page === "resume"   && <Resume />}
        {page === "projects" && <Projects />}
        {page === "skills"   && <Skills />}
      </main>
      <footer className="footer">
        <span className="footer-text">
          <span className="green">// </span><a className="green" href="https://github.com/edcampbe">github.com/edcampbe ↗</a>
        </span>
      </footer>
    </div>
  );
}
