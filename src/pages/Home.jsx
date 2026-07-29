import React from "react";
import "./Home.css";
import {
  ArrowRight,
  Briefcase,
  Users,
  Building2,
  CheckCircle,
} from "lucide-react";

export default function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <p className="hero-subtitle">
            Recruitment Consultancy
          </p>

          <h1>
            Find the Right Talent <br />
            Build the Right Team
          </h1>

          <p className="hero-text">
            We connect talented professionals with trusted companies.
            Our recruitment experts help employers hire skilled candidates
            and assist job seekers in finding the right career opportunities.
          </p>

          <div className="hero-buttons">

            <button className="btn-primary">
              Explore Jobs
              <ArrowRight size={18} />
            </button>

            <button className="btn-secondary">
              Contact Us
            </button>

          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900"
            alt="Recruitment"
          />
        </div>

      </section>

      {/* Services */}

      <section className="services">

        <h2>Our Services</h2>

        <div className="service-grid">

          <div className="service-card">
            <Briefcase size={40} />
            <h3>Job Placement</h3>
            <p>
              Helping job seekers find opportunities in top companies.
            </p>
          </div>

          <div className="service-card">
            <Users size={40} />
            <h3>Candidate Screening</h3>
            <p>
              Professional screening and interview support for employers.
            </p>
          </div>

          <div className="service-card">
            <Building2 size={40} />
            <h3>Employer Solutions</h3>
            <p>
              Recruitment services designed for startups and enterprises.
            </p>
          </div>

          <div className="service-card">
            <CheckCircle size={40} />
            <h3>Career Guidance</h3>
            <p>
              Resume building, interview preparation and career advice.
            </p>
          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="stats">

        <div className="stats-grid">

          <div className="stat-card">
            <h2>500+</h2>
            <p>Companies</p>
          </div>

          <div className="stat-card">
            <h2>10K+</h2>
            <p>Candidates</p>
          </div>

          <div className="stat-card">
            <h2>95%</h2>
            <p>Success Rate</p>
          </div>

          <div className="stat-card">
            <h2>24/7</h2>
            <p>Support</p>
          </div>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="why">

        <h2>Why Choose Us?</h2>

        <div className="why-grid">

          <div className="why-card">
            <h3>Experienced Recruiters</h3>
            <p>
              Our experienced consultants help companies recruit
              the best talent quickly.
            </p>
          </div>

          <div className="why-card">
            <h3>Trusted Companies</h3>
            <p>
              We work with leading organizations across
              multiple industries.
            </p>
          </div>

          <div className="why-card">
            <h3>Fast Hiring</h3>
            <p>
              Efficient hiring process that saves time
              for employers and candidates.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}