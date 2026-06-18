import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function ManagePrescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/admin/prescriptions");
      setPrescriptions(res.data.prescriptions);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load prescriptions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="page-header">
          <div>
            <h1>Manage Prescriptions</h1>
            <p>View all prescription records added by doctors.</p>
          </div>
        </div>

        {message && <div className="message">{message}</div>}

        {loading ? (
          <p>Loading prescriptions...</p>
        ) : prescriptions.length === 0 ? (
          <div className="empty-box">
            <p>No prescriptions found.</p>
          </div>
        ) : (
          <div className="prescription-grid">
            {prescriptions.map((prescription) => (
              <div className="prescription-card" key={prescription._id}>
                <div className="prescription-header">
                  <div>
                    <h3>
                      Patient:{" "}
                      {prescription.patientId?.name || "Patient unavailable"}
                    </h3>

                    <p>
                      Doctor:{" "}
                      {prescription.doctorId?.userId?.name ||
                        "Doctor unavailable"}
                    </p>
                  </div>

                  <span className="date-badge">
                    {prescription.createdAt
                      ? new Date(prescription.createdAt).toLocaleDateString()
                      : "N/A"}
                  </span>
                </div>

                <div className="prescription-details">
                  <p>
                    <strong>Patient Email:</strong>{" "}
                    {prescription.patientId?.email || "N/A"}
                  </p>

                  <p>
                    <strong>Doctor Specialization:</strong>{" "}
                    {prescription.doctorId?.specialization || "N/A"}
                  </p>

                  <p>
                    <strong>Appointment Date:</strong>{" "}
                    {prescription.appointmentId?.appointmentDate || "N/A"}
                  </p>

                  <p>
                    <strong>Appointment Time:</strong>{" "}
                    {prescription.appointmentId?.appointmentTime || "N/A"}
                  </p>

                  <p>
                    <strong>Reason:</strong>{" "}
                    {prescription.appointmentId?.reason || "N/A"}
                  </p>
                </div>

                <h4>Medicines</h4>

                <div className="medicine-list">
                  {prescription.medicines.map((medicine, index) => (
                    <div className="medicine-item" key={index}>
                      <p>
                        <strong>Name:</strong> {medicine.name}
                      </p>

                      <p>
                        <strong>Dosage:</strong> {medicine.dosage}
                      </p>

                      <p>
                        <strong>Duration:</strong> {medicine.duration}
                      </p>
                    </div>
                  ))}
                </div>

                {prescription.notes && (
                  <div className="notes-box">
                    <strong>Doctor Notes:</strong>
                    <p>{prescription.notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default ManagePrescriptions;