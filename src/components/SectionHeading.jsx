import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, text, as: Tag = "h2" }) {
  return (
    <Reveal className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag>{title}</Tag>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
