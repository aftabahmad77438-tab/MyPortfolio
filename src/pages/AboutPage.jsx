import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import Experience from "../components/Experience.jsx";
import Education from "../components/Education.jsx";

export default function AboutPage() {
  return (
    <div className="page">
      <About />
      <Skills />
      <Experience />
      <Education />
    </div>
  );
}
