import { Link } from "react-router";

function Home() {
  return (
    <div className="home-page">
      <div className="home-container">
        <div className="hero-left">
          <span className="hero-badge">MERN Stack Healthcare Platform</span>

          <h1>Hospital Appointment and Patient Management System</h1>

          <p>
            A secure and professional hospital management system for patients,
            doctors and administrators. Manage appointments, doctor profiles,
            patient records and prescriptions through one organized platform.
          </p>

          <div className="button-group">
            <Link to="/login" className="btn primary">
              Login to System
            </Link>

            <Link to="/register" className="btn secondary">
              Register as Patient
            </Link>
          </div>

          <div className="home-stats">
            <div>
              <h3>3</h3>
              <span>User Roles</span>
            </div>

            <div>
              <h3>JWT</h3>
              <span>Secure Access</span>
            </div>

            <div>
              <h3>MERN</h3>
              <span>Full Stack</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="system-panel">
            <div className="panel-header">
              <div className="logo-mark">HMS</div>
              <div>
                <h2>MediCare System</h2>
                <p>Hospital Management Dashboard</p>
              </div>
            </div>

            <div className="feature-list">
              <Link to="/register" className="feature-card">
                <span>Patient Module</span>
                <strong>Patient Registration</strong>
                <small>Create patient accounts and manage access.</small>
              </Link>

              <Link to="/login" className="feature-card">
                <span>Doctor Module</span>
                <strong>Doctor Management</strong>
                <small>Admins can create and manage doctor profiles.</small>
              </Link>

              <Link to="/login" className="feature-card">
                <span>Appointment Module</span>
                <strong>Appointment Booking</strong>
                <small>Patients can book appointments with doctors.</small>
              </Link>

              <Link to="/login" className="feature-card">
                <span>Prescription Module</span>
                <strong>Prescription Records</strong>
                <small>Doctors can add prescriptions after consultations.</small>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;