import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/admin/doctors");
      setDoctors(res.data.doctors);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load doctors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const deleteDoctor = async (doctorUserId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor account and profile?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/admin/users/${doctorUserId}`);

      setMessage("Doctor account and profile deleted successfully");
      fetchDoctors();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to delete doctor account."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="page-header">
          <div>
            <h1>Manage Doctors</h1>
            <p>View, add, and manage all doctor profiles.</p>
          </div>

          <Link to="/admin/add-doctor" className="btn primary">
            Add Doctor
          </Link>
        </div>

        {message && <div className="message">{message}</div>}

        {loading ? (
          <p>Loading doctors...</p>
        ) : doctors.length === 0 ? (
          <div className="empty-box">
            <p>No doctors found.</p>
          </div>
        ) : (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Doctor Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Specialization</th>
                  <th>Qualification</th>
                  <th>Experience</th>
                  <th>Fees</th>
                  <th>Available Days</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {doctors.map((doctor) => (
                  <tr key={doctor._id}>
                    <td>{doctor.userId?.name || "N/A"}</td>

                    <td>{doctor.userId?.email || "N/A"}</td>

                    <td>{doctor.userId?.phone || "N/A"}</td>

                    <td>{doctor.specialization}</td>

                    <td>{doctor.qualification}</td>

                    <td>{doctor.experience} years</td>

                    <td>Rs. {doctor.fees}</td>

                    <td>{doctor.availableDays?.join(", ")}</td>

                    <td>
                      {doctor.availableTime?.from} - {doctor.availableTime?.to}
                    </td>

                    <td>
                      <span className="status-badge status-completed">
                        {doctor.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="small-btn reject-btn"
                        onClick={() => deleteDoctor(doctor.userId?._id)}
                        disabled={!doctor.userId?._id}
                      >
                        Delete
                      </button>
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

export default ManageDoctors;