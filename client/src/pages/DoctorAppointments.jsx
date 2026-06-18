import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchDoctorAppointments = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/appointments/doctor");
      setAppointments(res.data.appointments);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load doctor appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctorAppointments();
  }, []);

  const updateStatus = async (appointmentId, status) => {
    try {
      setMessage("");

      await API.put(`/appointments/${appointmentId}/status`, {
        status,
      });

      setMessage(`Appointment ${status} successfully`);
      fetchDoctorAppointments();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update appointment status."
      );
    }
  };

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
            <h1>Doctor Appointments</h1>
            <p>View patient appointments and update appointment status.</p>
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
                  <th>Phone</th>
                  <th>Age</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>{appointment.patientId?.name || "Patient deleted"}</td>

                    <td>{appointment.patientId?.phone || "N/A"}</td>

                    <td>{appointment.patientId?.age || "N/A"}</td>

                    <td>{appointment.appointmentDate}</td>

                    <td>{appointment.appointmentTime}</td>

                    <td>{appointment.reason}</td>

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
                      <div className="action-buttons">
                        {appointment.status === "pending" && (
                          <>
                            <button
                              className="small-btn accept-btn"
                              onClick={() =>
                                updateStatus(appointment._id, "accepted")
                              }
                            >
                              Accept
                            </button>

                            <button
                              className="small-btn reject-btn"
                              onClick={() =>
                                updateStatus(appointment._id, "rejected")
                              }
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {appointment.status === "accepted" && (
                          <button
                            className="small-btn complete-btn"
                            onClick={() =>
                              updateStatus(appointment._id, "completed")
                            }
                          >
                            Complete
                          </button>
                        )}

                        {appointment.status === "completed" && (
                          <>
                            <span className="done-text">Completed</span>

                            <Link
                              to={`/doctor/add-prescription/${appointment._id}`}
                              className="small-btn complete-btn text-decoration-none"
                            >
                              Add Prescription
                            </Link>
                          </>
                        )}

                        {appointment.status === "rejected" && (
                          <span className="reject-text">Rejected</span>
                        )}
                      </div>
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

export default DoctorAppointments;