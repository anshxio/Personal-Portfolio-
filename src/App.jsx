import Hero from "./components/Hero";
import Marque from "./components/Marque";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Process from "./components/Process";
import Project from "./components/Project";
import ProjectCard from "./components/ProjectCard";

function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marque />
      <About />
      <Process />
      <Project />
      <ProjectCard />
    </main>
  );
}

export default App
