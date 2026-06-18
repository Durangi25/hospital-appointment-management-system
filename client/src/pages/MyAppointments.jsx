import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/appointments/my");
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
            <h1>My Appointments</h1>
            <p>View your appointment history and current status.</p>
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
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      {appointment.doctorId?.userId?.name || "Doctor deleted"}
                    </td>

                    <td>
                      {appointment.doctorId?.specialization || "N/A"}
                    </td>

                    <td>{appointment.appointmentDate}</td>

                    <td>{appointment.appointmentTime}</td>

                    <td>{appointment.reason}</td>

                    <td>
                      <span className={`status-badge ${getStatusClass(appointment.status)}`}>
                        {appointment.status}
                      </span>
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

export default MyAppointments;