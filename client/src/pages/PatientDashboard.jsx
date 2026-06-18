import { Link } from "react-router";
import Navbar from "../components/Navbar";

function PatientDashboard() {
  const userName = localStorage.getItem("userName");

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-hero patient-hero">
          <div>
            <span className="section-badge">Patient Portal</span>
            <h1>Welcome, {userName}</h1>
            <p>
              Book appointments, view doctors, track appointment status, and
              access prescription history from your patient dashboard.
            </p>
          </div>

          <div className="hero-mini-card">
            <span>Patient Access</span>
            <h3>Healthcare Services</h3>
            <p>Manage your appointment activities in one place.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <Link to="/patient/doctors" className="dashboard-card">
            <div className="module-label">Doctors</div>
            <h3>View Doctors</h3>
            <p>Find available doctors by name or specialization.</p>
            <span>Open</span>
          </Link>

          <Link to="/patient/doctors" className="dashboard-card">
            <div className="module-label">Booking</div>
            <h3>Book Appointment</h3>
            <p>Select a doctor and book your appointment date and time.</p>
            <span>Book Now</span>
          </Link>

          <Link to="/patient/appointments" className="dashboard-card">
            <div className="module-label">Appointments</div>
            <h3>My Appointments</h3>
            <p>Track pending, accepted, rejected, and completed appointments.</p>
            <span>View Status</span>
          </Link>

          <Link to="/patient/prescriptions" className="dashboard-card">
            <div className="module-label">Records</div>
            <h3>Prescriptions</h3>
            <p>View prescription records added by your doctor.</p>
            <span>View Records</span>
          </Link>
        </div>
      </div>
    </>
  );
}

export default PatientDashboard;