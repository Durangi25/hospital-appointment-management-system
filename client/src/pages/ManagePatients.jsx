import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function ManagePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/admin/patients");
      setPatients(res.data.patients);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load patients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const deletePatient = async (patientId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/admin/users/${patientId}`);

      setMessage("Patient deleted successfully");
      fetchPatients();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete patient.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="page-header">
          <div>
            <h1>Manage Patients</h1>
            <p>View and manage all registered patient records.</p>
          </div>
        </div>

        {message && <div className="message">{message}</div>}

        {loading ? (
          <p>Loading patients...</p>
        ) : patients.length === 0 ? (
          <div className="empty-box">
            <p>No patients found.</p>
          </div>
        ) : (
          <div className="table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Gender</th>
                  <th>Age</th>
                  <th>Registered Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {patients.map((patient) => (
                  <tr key={patient._id}>
                    <td>{patient.name}</td>
                    <td>{patient.email}</td>
                    <td>{patient.phone || "N/A"}</td>
                    <td>{patient.gender || "N/A"}</td>
                    <td>{patient.age || "N/A"}</td>
                    <td>
                      {patient.createdAt
                        ? new Date(patient.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td>
                      <button
                        className="small-btn reject-btn"
                        onClick={() => deletePatient(patient._id)}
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

export default ManagePatients;