
import {
  GraduationCap,
  ShieldCheck,
  Users,
  Database,
  LayoutDashboard
} from "lucide-react";

function About() {
  return (
    <div className="dashboard-page about-page">
      <section className="welcome-banner about-banner">
        <div>
          <span className="banner-label">ABOUT EDUMANAGE</span>
          <h1>Meet EduManage</h1>
          <p>
            A clear, friendly workspace for organizing student records and
            supporting everyday academic administration.
          </p>
        </div>
        <div className="about-banner-icon" aria-hidden="true">
          <GraduationCap size={85} />
        </div>
      </section>

      <section
        className="about-section"
        aria-labelledby="about-features-title"
      >
        <div className="section-heading">
          <h2 id="about-features-title">What We Offer</h2>
          <p>Everything you need to manage student records efficiently.</p>
        </div>

        <div className="about-features">
          <article className="about-card">
            <div className="about-icon blue">
              <Users size={28} />
            </div>
            <h3>Student Management</h3>
            <p>
              Organize and maintain student profiles, academic details, and
              enrollment status in one convenient place.
            </p>
          </article>

          <article className="about-card">
            <div className="about-icon green">
              <ShieldCheck size={28} />
            </div>
            <h3>Easy Access</h3>
            <p>
              Find student information quickly through a straightforward,
              user-friendly interface.
            </p>
          </article>

          <article className="about-card">
            <div className="about-icon purple">
              <Database size={28} />
            </div>
            <h3>Data Organization</h3>
            <p>
              Keep courses, academic years, and student statuses organized
              for easier everyday management.
            </p>
          </article>

          <article className="about-card">
            <div className="about-icon orange">
              <LayoutDashboard size={28} />
            </div>
            <h3>Simple Dashboard</h3>
            <p>
              Review student totals, status, and recent registrations from a
              clean dashboard overview.
            </p>
          </article>
        </div>
      </section>

      <footer className="about-footer">
        <div className="about-footer-brand">
          <GraduationCap size={19} aria-hidden="true" />
          <strong>EduManage</strong>
        </div>
        <span>Student Portal</span>
        <small>© {new Date().getFullYear()} EduManage</small>
      </footer>
    </div>
  );
}

export default About;
