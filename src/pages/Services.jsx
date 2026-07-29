import { useState } from "react";
import { Link } from "react-router-dom";
import './Services.css'
const employerServices = [
  {
    title: "Executive search",
    text: "Retained search for leadership and senior specialist roles, run by consultants who know the sector.",
  },
  {
    title: "Contract & temporary staffing",
    text: "Vetted talent on short notice for seasonal demand, project teams, or coverage gaps.",
  },
  {
    title: "Recruitment process outsourcing",
    text: "We run part or all of your hiring pipeline, from sourcing to offer, under your employer brand.",
  },
  {
    title: "Background & reference screening",
    text: "Employment history, credentials, and references verified before an offer goes out.",
  },
  {
    title: "Workforce planning",
    text: "Headcount and skills forecasting so hiring lines up with where the business is going.",
  },
  {
    title: "Onboarding support",
    text: "Structured first-90-days plans that reduce early attrition on new hires.",
  },
];

const seekerServices = [
  {
    title: "Confidential career matching",
    text: "We learn what you actually want next and only bring forward roles that qualify.",
  },
  {
    title: "Resume & profile review",
    text: "Line-by-line feedback from a consultant who reads for the employers you're targeting.",
  },
  {
    title: "Interview preparation",
    text: "Mock interviews and role-specific coaching ahead of every introduction we make.",
  },
  {
    title: "Offer & negotiation support",
    text: "A second opinion on compensation, timing, and terms before you sign anything.",
  },
  {
    title: "Contract & interim placement",
    text: "Short-term and project-based roles for candidates who want flexibility over tenure.",
  },
  {
    title: "Career transition guidance",
    text: "Support for candidates changing industries, returning to work, or relocating.",
  },
];

function Glyph({ variant }) {
  const color = variant === "seeker" ? "#2f5f8a" : "#a67a2e";
  return (
    <svg className="glyph" viewBox="0 0 40 40" fill="none">
      <rect x="1" y="1" width="38" height="38" rx="3" stroke={color} strokeWidth="1.4" />
      <circle cx="20" cy="16" r="5" fill={color} />
      <path d="M9 32c1.5-7 8-9 11-9s9.5 2 11 9" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Services() {
  const [lane, setLane] = useState("employer");
  const list = lane === "employer" ? employerServices : seekerServices;

  return (
    <>
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="hero-head">
            <h1>Recruitment solutions for both sides of the hire.</h1>
            <p>
              Whether you're building a team or building a career, Northbridge runs the same
              disciplined process — only the lane changes.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="lane-tabs" role="tablist" aria-label="Choose an audience">
            <button
              className={`lane-tab ${lane === "employer" ? "active employer" : ""}`}
              role="tab"
              aria-selected={lane === "employer"}
              onClick={() => setLane("employer")}
            >
              For employers
            </button>
            <button
              className={`lane-tab ${lane === "seeker" ? "active seeker" : ""}`}
              role="tab"
              aria-selected={lane === "seeker"}
              onClick={() => setLane("seeker")}
            >
              For job seekers
            </button>
          </div>

          <div className="lane-list">
            {list.map((item) => (
              <div className="lane-item" key={item.title}>
                <Glyph variant={lane} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Northbridge</span>
            <h2>Efficiency without cutting corners.</h2>
            <p>Every engagement is built around three commitments, on either side of the table.</p>
          </div>
          <div className="card-grid">
            <div className="card">
              <div className="index">01</div>
              <h3>Real vetting</h3>
              <p>Every shortlist is screened by a consultant, not a keyword match.</p>
            </div>
            <div className="card">
              <div className="index">02</div>
              <h3>Clear timelines</h3>
              <p>You'll know what happens next and when, at every stage of the process.</p>
            </div>
            <div className="card">
              <div className="index">03</div>
              <h3>Confidentiality</h3>
              <p>Candidate and client information is handled under strict discretion by default.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="cta-band">
            <h2>Tell us what you're hiring for, or looking for.</h2>
            <Link to="/contact" className="btn btn-outline">
              Contact a consultant
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
