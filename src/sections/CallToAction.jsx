import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { ArrowIcon } from "../components/Icons.jsx";

export default function CallToAction() {
  return (
    <section className="container section">
      <Reveal>
        <div className="cta card">
          <h2>Looking for a developer who ships?</h2>
          <p>I'm open to work. Let's talk about your project or team.</p>
          <Link to="/contact" className="btn btn--primary">
            Get in touch <ArrowIcon width={16} height={16} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
