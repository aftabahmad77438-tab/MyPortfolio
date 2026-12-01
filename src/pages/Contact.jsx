import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import ContactInfo from "../sections/ContactInfo.jsx";
import ContactForm from "../sections/ContactForm.jsx";

export default function Contact() {
  return (
    <div className="page">
      <section className="section container">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Let's work together"
          text="Send a message, call, or email. I usually reply within a day."
        />
        <div className="contact">
          <Reveal from="left">
            <div className="card pad hoverable">
              <ContactInfo />
            </div>
          </Reveal>
          <Reveal from="right">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
