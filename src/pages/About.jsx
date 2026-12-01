import AboutSection from "../sections/AboutSection.jsx";
import StrengthsSection from "../sections/StrengthsSection.jsx";
import EducationSection from "../sections/EducationSection.jsx";
import CallToAction from "../sections/CallToAction.jsx";

export default function About() {
  return (
    <div className="page">
      <AboutSection headingTag="h1" />
      <StrengthsSection />
      <EducationSection />
      <CallToAction />
    </div>
  );
}
