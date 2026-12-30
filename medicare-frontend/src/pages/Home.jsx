
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Top Header */}
      <header className="home-header">
        <div className="brand">
          ❤️ MEDICARE
        </div>

        <div className="header-title">
          <h2>Hospital Management System</h2>
          <p>Better Care. Better Tomorrow.</p>
        </div>
      </header>

      {/* Hospital Image - No Text Overlay */}
      <section className="hero-section">
        <img
          src="/hospital.png"
          alt="MEDICARE Hospital"
          className="hero-image"
        />
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <h1>Welcome to MEDICARE</h1>
        <p>
          Your Health, Our Priority
        </p>
      </section>

      {/* About */}
      <section className="about-section">
        <h2>About MEDICARE</h2>

        <p>
          MediCare is a comprehensive Hospital Management System
          designed to manage hospital operations efficiently.
          It helps patients, doctors and administrators with a
          seamless and user-friendly interface.
        </p>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2>Our Key Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <span>👥</span>
            <h3>Patient Management</h3>
            <p>Register and manage patient information.</p>
          </div>

          <div className="feature-card">
            <span>👨‍⚕️</span>
            <h3>Doctor Management</h3>
            <p>Manage doctor details and availability.</p>
          </div>

          <div className="feature-card">
            <span>📅</span>
            <h3>Appointments</h3>
            <p>Schedule and manage appointments.</p>
          </div>

          <div className="feature-card">
            <span>💳</span>
            <h3>Billing & Payment</h3>
            <p>Manage billing and payment records.</p>
          </div>

          <div className="feature-card">
            <span>📋</span>
            <h3>Medical Records</h3>
            <p>Maintain patient medical records.</p>
          </div>

          <div className="feature-card">
            <span>📊</span>
            <h3>Reports & Analytics</h3>
            <p>View hospital reports and information.</p>
          </div>

        </div>
      </section>

      {/* Information */}
      <section className="information-section">

        <div className="info-card">
          <h2>System Architecture</h2>
          <p>Users → Web Application → Server → Database</p>
        </div>

        <div className="info-card">
          <h2>Modules</h2>
          <ul>
            <li>Patient Module</li>
            <li>Doctor Module</li>
            <li>Appointment Module</li>
            <li>Billing Module</li>
            <li>Medical Records Module</li>
          </ul>
        </div>

        <div className="info-card">
          <h2>Technologies Used</h2>
          <ul>
            <li>React.js – Frontend</li>
            <li>Python Flask – Backend</li>
            <li>MySQL – Database</li>
          </ul>
        </div>

        <div className="info-card">
          <h2>Benefits</h2>
          <ul>
            <li>Improves hospital workflow</li>
            <li>Reduces manual work</li>
            <li>Easy access to records</li>
            <li>Better patient care</li>
          </ul>
        </div>

      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>MEDICARE – Hospital Management System</h3>
        <p>Better Care. Better Tomorrow.</p>
        <p>© 2026 MEDICARE. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
