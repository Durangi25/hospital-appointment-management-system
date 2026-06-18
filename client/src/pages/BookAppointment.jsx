import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [formData, setFormData] = useState({
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchDoctor = async () => {
    try {
      const res = await API.get(`/doctors/${doctorId}`);
      setDoctor(res.data.doctor);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load doctor.");
    }
  };

  useEffect(() => {
    fetchDoctor();
  }, [doctorId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/appointments", {
        doctorId,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        reason: formData.reason,
      });

      setMessage("Appointment booked successfully");

      setTimeout(() => {
        navigate("/patient/appointments");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to book appointment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="page-header">
          <div>
            <h1>Book Appointment</h1>
            <p>Select date, time, and reason for your appointment.</p>
          </div>
        </div>

        {message && <div className="message">{message}</div>}

        <div className="booking-layout">
          <div className="doctor-card">
            {doctor ? (
              <>
                <div className="doctor-avatar">
                  {doctor.userId?.name?.charAt(0) || "D"}
                </div>

                <h3>{doctor.userId?.name}</h3>
                <p className="specialization">{doctor.specialization}</p>

                <div className="doctor-info">
                  <p>
                    <strong>Qualification:</strong> {doctor.qualification}
                  </p>
                  <p>
                    <strong>Experience:</strong> {doctor.experience} years
                  </p>
                  <p>
                    <strong>Fees:</strong> Rs. {doctor.fees}
                  </p>
                  <p>
                    <strong>Available Days:</strong>{" "}
                    {doctor.availableDays?.join(", ")}
                  </p>
                  <p>
                    <strong>Available Time:</strong>{" "}
                    {doctor.availableTime?.from} - {doctor.availableTime?.to}
                  </p>
                </div>
              </>
            ) : (
              <p>Loading doctor details...</p>
            )}
          </div>

          <form className="appointment-form" onSubmit={handleBookAppointment}>
            <h2>Appointment Details</h2>

            <label>Appointment Date</label>
            <input
              type="date"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={handleChange}
              required
            />

            <label>Appointment Time</label>
            <input
              type="time"
              name="appointmentTime"
              value={formData.appointmentTime}
              onChange={handleChange}
              required
            />

            <label>Reason</label>
            <textarea
              name="reason"
              placeholder="Example: Fever, headache, chest pain..."
              value={formData.reason}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="btn primary full" disabled={loading}>
              {loading ? "Booking..." : "Book Appointment"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default BookAppointment;