import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/admin/appointments");
      setAppointments(res.data.appointments);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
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
        <div className="page-header">
          <div>
            <h1>Manage Appointments</h1>
            <p>View all patient appointments and their current status.</p>
          </div>
        </div>

        {message && <div className="message">{message}</div>}

        {loading ? (
          <p>Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <div className="empty-box">
            <p>No appointments found.</p>
          </div>
        ) : (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Patient Phone</th>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Created Date</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>{appointment.patientId?.name || "N/A"}</td>

                    <td>{appointment.patientId?.phone || "N/A"}</td>

                    <td>{appointment.doctorId?.userId?.name || "N/A"}</td>

                    <td>{appointment.doctorId?.specialization || "N/A"}</td>

                    <td>{appointment.appointmentDate || "N/A"}</td>

                    <td>{appointment.appointmentTime || "N/A"}</td>

                    <td>{appointment.reason || "N/A"}</td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          appointment.status
                        )}`}
                      >
                        {appointment.status}
                      </span>
                    </td>

                    <td>
                      {appointment.createdAt
                        ? new Date(appointment.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default ManageAppointments;