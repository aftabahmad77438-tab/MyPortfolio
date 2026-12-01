import ExperienceSection from "../sections/ExperienceSection.jsx";
import EducationSection from "../sections/EducationSection.jsx";
import CallToAction from "../sections/CallToAction.jsx";

export default function Experience() {
  return (
    <div className="page">
      <ExperienceSection headingTag="h1" />
      <EducationSection />
      <CallToAction />
    </div>
  );
}
