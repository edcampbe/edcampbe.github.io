import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import { Logo, Symbols } from "./components/Graphics";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Skills from "./pages/Skills";

export default function App() {
  const [blue, setBlue] = useState(false);
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div className={blue ? "blue" : ""}>
      <Symbols />
      <Nav blue={blue} setBlue={setBlue} />
      <main>
        <About />
        <Projects />
        <Resume />
        <Skills />
      </main>
      <footer className="wrap">
        <Logo />
        <span>Edward Campbell</span>
        <a href="#about">Back to top ↑</a>
      </footer>
    </div>
  );
}
