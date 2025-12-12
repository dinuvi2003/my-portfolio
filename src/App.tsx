import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import EducationSection from "./sections/Education";
import ProjectsSection from "./sections/Projects";

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <EducationSection />
      <ProjectsSection />
    </div>
  );
}

export default App;

