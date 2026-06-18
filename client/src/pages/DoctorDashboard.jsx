import { Link } from "react-router";
import Navbar from "../components/Navbar";

function DoctorDashboard() {
  const userName = localStorage.getItem("userName");

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-hero doctor-hero">
          <div>
            <span className="section-badge">Doctor Portal</span>
            <h1>Welcome, {userName}</h1>
            <p>
              Manage patient appointments, update appointment status, and add
              prescription records after consultations.
            </p>
          </div>

          <div className="hero-mini-card">
            <span>Doctor Access</span>
            <h3>Clinical Workflow</h3>
            <p>Handle appointments and prescriptions efficiently.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <Link to="/doctor/appointments" className="dashboard-card">
            <div className="module-label">Appointments</div>
            <h3>My Appointments</h3>
            <p>View all appointments booked with you by patients.</p>
            <span>Open</span>
          </Link>

          <Link to="/doctor/appointments" className="dashboard-card">
            <div className="module-label">Status</div>
            <h3>Update Status</h3>
            <p>Accept, reject, or complete patient appointments.</p>
            <span>Manage</span>
          </Link>

          <Link to="/doctor/appointments" className="dashboard-card">
            <div className="module-label">Prescription</div>
            <h3>Add Prescription</h3>
            <p>Add medicine details after appointment completion.</p>
            <span>Add</span>
          </Link>

          <Link to="/doctor/prescriptions" className="dashboard-card">
            <div className="module-label">History</div>
            <h3>Prescription History</h3>
            <p>View prescriptions you have already created.</p>
            <span>View</span>
          </Link>
        </div>
      </div>
    </>
  );
}

export default DoctorDashboard;