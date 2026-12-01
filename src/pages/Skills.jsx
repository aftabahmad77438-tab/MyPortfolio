import SkillsSection from "../sections/SkillsSection.jsx";
import StrengthsSection from "../sections/StrengthsSection.jsx";
import CallToAction from "../sections/CallToAction.jsx";

export default function Skills() {
  return (
    <div className="page">
      <SkillsSection headingTag="h1" />
      <StrengthsSection />
      <CallToAction />
    </div>
  );
}
