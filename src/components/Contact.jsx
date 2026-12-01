import { useState } from "react";
import { FaEnvelope, FaPhone, FaLocationDot, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import SectionTitle from "./SectionTitle.jsx";
import { profile } from "../data/profile.js";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function Contact() {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!ACCESS_KEY) {
      setStatus({
        state: "error",
        message: "The contact form isn't configured yet. Please email me directly.",
      });
      return;
    }

    setStatus({ state: "sending", message: "" });
    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", `New portfolio message from ${data.get("name")}`);
    data.append("from_name", "Portfolio Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus({ state: "success", message: "Thanks! Your message was sent. I'll reply soon." });
        form.reset();
      } else {
        setStatus({ state: "error", message: json.message || "Something went wrong. Try again." });
      }
    } catch (err) {
      setStatus({ state: "error", message: "Network error. Please try again or email me." });
    }
  }

  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Contact"
          title="Let's work together"
          subtitle="Open to internships and full-stack projects. Send a message and I'll get back to you."
        />

        <div className="contact">
          <div className="card contact__info">
            <ul>
              <li>
                <FaEnvelope />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <FaPhone />
                <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
              </li>
              <li>
                <FaLocationDot />
                <span>{profile.location}</span>
              </li>
              {profile.github && (
                <li>
                  <FaGithub />
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
              )}
              {profile.linkedin && (
                <li>
                  <FaLinkedinIn />
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
              {profile.fiverr && (
                <li>
                  <span className="fiverr-dot">fi</span>
                  <a href={profile.fiverr} target="_blank" rel="noreferrer">
                    Fiverr
                  </a>
                </li>
              )}
            </ul>
          </div>

          <form className="card contact__form" onSubmit={onSubmit}>
            {/* Web3Forms honeypot spam protection */}
            <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" />

            <label>
              Name
              <input type="text" name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" name="email" required placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" required placeholder="How can I help?" />
            </label>

            <button type="submit" className="btn btn--primary" disabled={status.state === "sending"}>
              {status.state === "sending" ? "Sending..." : "Send message"}
            </button>

            {status.message && (
              <p className={`form-status form-status--${status.state}`} role="status">
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
