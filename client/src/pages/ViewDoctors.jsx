import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchDoctors = async (searchValue = "") => {
    try {
      setLoading(true);
      setMessage("");

      const query = searchValue.trim();

      const res = await API.get(
        query ? `/doctors?search=${encodeURIComponent(query)}` : "/doctors"
      );

      setDoctors(res.data.doctors || []);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load doctors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors(search);
  };

  const handleClear = () => {
    setSearch("");
    fetchDoctors();
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="page-header doctors-header">
          <div>
            <span className="section-badge">Patient Doctor Directory</span>
            <h1>Available Doctors</h1>
            <p>
              Search doctors by doctor name or specialization and book an
              appointment with the most suitable doctor.
            </p>
          </div>
        </div>

        <div className="doctor-search-panel">
          <form className="doctor-search-form" onSubmit={handleSearch}>
            <div className="doctor-search-field">
              <label>Search Doctor</label>

              <input
                type="text"
                className="doctor-search-input"
                placeholder="Enter doctor name or specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="doctor-search-actions">
              <button type="submit" className="btn primary">
                Search
              </button>

              <button
                type="button"
                className="btn light-btn"
                onClick={handleClear}
              >
                Clear
              </button>
            </div>
          </form>

          <p className="search-help-text">
            Example: Search by doctor name such as “Saman” or specialization
            such as “Cardiology”.
          </p>
        </div>

        {message && <div className="message error-message">{message}</div>}

        {loading ? (
          <p className="loading-text">Loading doctors...</p>
        ) : doctors.length === 0 ? (
          <div className="empty-box">
            <p>No doctors found. Try another doctor name or specialization.</p>
          </div>
        ) : (
          <div className="doctor-grid professional-doctor-grid">
            {doctors.map((doctor) => (
              <div className="doctor-card professional-doctor-card" key={doctor._id}>
                <div className="doctor-card-top">
                  <div>
                    <span className="doctor-label">Doctor Profile</span>
                    <h3>{doctor.userId?.name || "Doctor Name Not Available"}</h3>
                    <p className="doctor-specialization">
                      {doctor.specialization}
                    </p>
                  </div>

                  <span
                    className={`doctor-status ${
                      doctor.status === "active"
                        ? "doctor-status-active"
                        : "doctor-status-inactive"
                    }`}
                  >
                    {doctor.status}
                  </span>
                </div>

                <div className="doctor-info-list">
                  <div>
                    <span>Qualification</span>
                    <strong>{doctor.qualification}</strong>
                  </div>

                  <div>
                    <span>Experience</span>
                    <strong>{doctor.experience} years</strong>
                  </div>

                  <div>
                    <span>Consultation Fees</span>
                    <strong>Rs. {doctor.fees}</strong>
                  </div>

                  <div>
                    <span>Available Days</span>
                    <strong>{doctor.availableDays?.join(", ")}</strong>
                  </div>

                  <div>
                    <span>Available Time</span>
                    <strong>
                      {doctor.availableTime?.from} - {doctor.availableTime?.to}
                    </strong>
                  </div>
                </div>

                <Link
                  to={`/patient/book-appointment/${doctor._id}`}
                  className="btn primary full"
                >
                  Book Appointment
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default ViewDoctors;