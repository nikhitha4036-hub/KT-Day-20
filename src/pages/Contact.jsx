import { useState } from "react";
import './Contact.css'
const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function Contact() {
  const [audience, setAudience] = useState("employer");
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // No backend is wired up yet — this simply confirms receipt in the UI.
    setSubmitted(true);
  }

  return (
    <>
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="hero-head">
            <h1>Start a conversation.</h1>
            <p>
              Tell us whether you're hiring or looking, and a consultant will follow up within
              one business day.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 48 }}>
        <div className="container contact-grid">
          <div className="form-card">
            {submitted ? (
              <div className="form-success" role="status">
                Thanks, {form.name.split(" ")[0] || "there"} — your inquiry has been received.
                A Northbridge consultant will reach out within one business day.
              </div>
            ) : null}

            <form onSubmit={handleSubmit}>
              <div className="field" style={{ marginBottom: 20 }}>
                <label>I am a</label>
                <div className="audience-toggle">
                  <button
                    type="button"
                    className={`audience-option ${audience === "seeker" ? "selected seeker" : ""}`}
                    onClick={() => setAudience("seeker")}
                  >
                    Job seeker
                  </button>
                  <button
                    type="button"
                    className={`audience-option ${audience === "employer" ? "selected employer" : ""}`}
                    onClick={() => setAudience("employer")}
                  >
                    Employer
                  </button>
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jordan Blake"
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                />
              </div>

              <div className="field">
                <label htmlFor="message">
                  {audience === "employer" ? "Tell us about the role you're hiring for" : "Tell us what you're looking for"}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder={
                    audience === "employer"
                      ? "Role, seniority, team, and timeline..."
                      : "Target role, industry, and availability..."
                  }
                />
              </div>

              <button type="submit" className="btn btn-primary form-submit">
                Send inquiry
              </button>
            </form>
          </div>

          <div>
            <div className="detail-card">
              <h3>Consultancy details</h3>
              <div className="detail-row">
                <span className="k">title</span>
                <span className="v">Smart logix Recruitment Consultancy</span>
              </div>
              <div className="detail-row">
                <span className="k">Phone</span>
                <span className="v">+91 40 4567 8900</span>
              </div>
              <div className="detail-row">
                <span className="k">Email</span>
                <span className="v">smartlogix@ai.com</span>
              </div>
              <div className="detail-row">
                <span className="k">Hours</span>
                <span className="v">Mon–Fri, 9:30 AM – 6:30 PM IST</span>
              </div>
            </div>

            <div className="map-frame">
              <iframe
                title="Northbridge Talent Partners location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=4th%20Floor%20CWS%20One%20Hanuman%20Nagar%20Kondapur%20Hyderabad&t=&z=17&ie=UTF8&iwloc=&output=embed"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
