import React from "react";
import "./Employee.css";
import {
  Search,
  Clock,
  ShieldCheck,
  TrendingUp,
  Award,
  Handshake,
  ArrowRight,
} from "lucide-react";

const BENEFITS = [
  {
    icon: Search,
    title: "Pre-vetted Shortlists",
    body: "Every candidate is carefully screened before reaching your interview panel."
  },
  {
    icon: Clock,
    title: "Fast Hiring",
    body: "Reduce hiring time with our efficient recruitment process."
  },
  {
    icon: ShieldCheck,
    title: "Quality Guarantee",
    body: "We provide reliable and skilled candidates for your organization."
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    body: "Salary benchmarking and recruitment trends for better hiring."
  },
  {
    icon: Award,
    title: "Expert Recruiters",
    body: "Experienced consultants specialized across multiple industries."
  },
  {
    icon: Handshake,
    title: "Flexible Hiring",
    body: "Permanent, contract and executive hiring solutions."
  }
];

const INDUSTRIES = [
  "Information Technology",
  "Healthcare",
  "Finance",
  "Manufacturing",
  "Retail",
  "Logistics",
  "Education"
];

export default function EmployeeSection() {
  return (
    <div className="employer">

      {/* Hero */}

      <section className="employer-hero">

        <div className="hero-left">

          <span className="hero-tag">
            FOR EMPLOYERS
          </span>

          <h1>
            Hire the Right Talent for Your Business
          </h1>

          <p>
            We partner with companies to find skilled professionals
            through sourcing, screening and recruitment support.
            Our experts help you build stronger teams faster.
          </p>

          <button className="hero-btn">
            Submit Hiring Request
            <ArrowRight size={18} />
          </button>

        </div>

        <div className="hero-right">

          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
            alt="Employer Recruitment"
          />

        </div>

      </section>

      {/* Benefits */}

      <section className="benefits">

        <h2>Why Employers Choose Us</h2>

        <div className="benefit-grid">

          {BENEFITS.map((item) => {

            const Icon = item.icon;

            return (

              <div className="benefit-card" key={item.title}>

                <Icon size={40} className="benefit-icon" />

                <h3>{item.title}</h3>

                <p>{item.body}</p>

              </div>

            );

          })}

        </div>

      </section>      {/* Industries */}

      <section className="industries">

        <h2>Industries We Recruit For</h2>

        <p className="industry-text">
          Our recruitment specialists help organizations hire talented
          professionals across multiple industries.
        </p>

        <div className="industry-grid">

          {INDUSTRIES.map((industry) => (
            <div className="industry-card" key={industry}>
              {industry}
            </div>
          ))}

        </div>

      </section>

      {/* Call To Action */}

      <section className="cta">

        <h2>Looking for Top Talent?</h2>

        <p>
          Let our recruitment experts help you hire qualified
          professionals quickly and efficiently.
        </p>

        <button className="cta-btn">
          Start Hiring Today
        </button>

      </section>

      {/* Contact */}

      <section className="contact-info">

        <div className="contact-card">
          <h3>Email</h3>
          <p>careers@smartlogixai.com</p>
        </div>

        <div className="contact-card">
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-card">
          <h3>Office Hours</h3>
          <p>Monday - Friday<br />9:00 AM - 6:00 PM</p>
        </div>

      </section>

    </div>
  );
}