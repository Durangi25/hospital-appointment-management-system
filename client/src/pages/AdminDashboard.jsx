import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function AdminDashboard() {
  const userName = localStorage.getItem("userName");

  const [stats, setStats] = useState(null);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/admin/dashboard");

      setStats(res.data.stats);
      setRecentAppointments(res.data.recentAppointments || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const getStatusClass = (status) => {
    if (status === "accepted") return "status-accepted";
    if (status === "rejected") return "status-rejected";
    if (status === "completed") return "status-completed";
    return "status-pending";
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-hero admin-hero">
          <div>
            <span className="section-badge">Admin Control Center</span>
            <h1>Welcome, {userName}</h1>
            <p>
              Monitor hospital records, manage doctors and patients, and view
              appointments and prescriptions from one dashboard.
            </p>
          </div>

          <div className="hero-mini-card">
            <span>Admin Access</span>
            <h3>System Control</h3>
            <p>Monitor hospital activities and manage core records.</p>
          </div>
        </div>

        {message && <div className="message error-message">{message}</div>}

        {loading ? (
          <p className="loading-text">Loading dashboard...</p>
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <span>Total Patients</span>
                <h3>{stats?.totalPatients || 0}</h3>
              </div>

              <div className="stat-card">
                <span>Total Doctors</span>
                <h3>{stats?.totalDoctors || 0}</h3>
              </div>

              <div className="stat-card">
                <span>Total Appointments</span>
                <h3>{stats?.totalAppointments || 0}</h3>
              </div>

              <div className="stat-card">
                <span>Total Prescriptions</span>
                <h3>{stats?.totalPrescriptions || 0}</h3>
              </div>

              <div className="stat-card">
                <span>Pending Appointments</span>
                <h3>{stats?.pendingAppointments || 0}</h3>
              </div>

              <div className="stat-card">
                <span>Accepted Appointments</span>
                <h3>{stats?.acceptedAppointments || 0}</h3>
              </div>

              <div className="stat-card">
                <span>Rejected Appointments</span>
                <h3>{stats?.rejectedAppointments || 0}</h3>
              </div>

              <div className="stat-card">
                <span>Completed Appointments</span>
                <h3>{stats?.completedAppointments || 0}</h3>
              </div>
            </div>

            <div className="dashboard-grid admin-actions">
              <Link to="/admin/patients" className="dashboard-card">
                <div className="module-label">Patients</div>
                <h3>Manage Patients</h3>
                <p>View and manage registered patient accounts.</p>
                <span>Open</span>
              </Link>

              <Link to="/admin/doctors" className="dashboard-card">
                <div className="module-label">Doctors</div>
                <h3>Manage Doctors</h3>
                <p>Add doctors and manage doctor profiles.</p>
                <span>Open</span>
              </Link>

              <Link to="/admin/appointments" className="dashboard-card">
                <div className="module-label">Appointments</div>
                <h3>Appointments</h3>
                <p>Monitor all patient appointment records.</p>
                <span>Open</span>
              </Link>

              <Link to="/admin/prescriptions" className="dashboard-card">
                <div className="module-label">Prescriptions</div>
                <h3>Prescriptions</h3>
                <p>View all prescription records created by doctors.</p>
                <span>Open</span>
              </Link>
            </div>

            <div className="table-card">
              <div className="table-header">
                <h2>Recent Appointments</h2>

                <Link to="/admin/appointments" className="text-link">
                  View All
                </Link>
              </div>

              {recentAppointments.length === 0 ? (
                <div className="empty-box">
                  <p>No recent appointments found.</p>
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentAppointments.map((appointment) => (
                      <tr key={appointment._id}>
                        <td>{appointment.patientId?.name || "N/A"}</td>
                        <td>{appointment.doctorId?.userId?.name || "N/A"}</td>
                        <td>{appointment.appointmentDate || "N/A"}</td>
                        <td>{appointment.appointmentTime || "N/A"}</td>

                        <td>
                          <span
                            className={`status-badge ${getStatusClass(
                              appointment.status
                            )}`}
                          >
                            {appointment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default AdminDashboard;