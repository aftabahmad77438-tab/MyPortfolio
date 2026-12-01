import { useState } from "react";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) return; // honeypot

    if (!ACCESS_KEY) {
      setStatus("error");
      setError("The contact form isn't configured yet. Please email me directly.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New message from your portfolio",
          from_name: "Portfolio Contact Form",
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        throw new Error(json.message || "Something went wrong.");
      }
    } catch (err) {
      setStatus("error");
      setError(err.message || "Could not send. Please try again.");
    }
  }

  return (
    <form className="card pad form" onSubmit={onSubmit}>
      <h3>Send a message</h3>

      <label>
        Name
        <input name="name" type="text" required autoComplete="name" placeholder="Your name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" required placeholder="How can I help?" />
      </label>

      {/* honeypot field, hidden from people */}
      <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" />

      <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      <div aria-live="polite" className="form__status">
        {status === "success" && (
          <p className="ok">Thanks! Your message was sent. I'll reply soon.</p>
        )}
        {status === "error" && <p className="err">{error}</p>}
      </div>
    </form>
  );
}
