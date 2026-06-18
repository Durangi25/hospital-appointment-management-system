import { useState } from "react";
import { Link, useNavigate } from "react-router";
import API from "../api/axios";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    age: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (formData.password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      setLoading(false);
      return;
    }

    try {
      const res = await API.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        gender: formData.gender,
        age: formData.age ? Number(formData.age) : null,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("userName", res.data.user.name);
      localStorage.setItem("userId", res.data.user.id);

      navigate("/patient/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-info">
          <div className="brand-mark">PAT</div>

          <h1>Patient Registration</h1>

          <p>
            Create your patient account and start booking appointments with
            available doctors.
          </p>

          <div className="auth-points">
            <div>View available doctors</div>
            <div>Book appointments</div>
            <div>Track appointment status</div>
            <div>View prescription history</div>
          </div>
        </div>

        <form className="auth-card" onSubmit={handleRegister}>
          <span className="form-badge">Patient Account</span>

          <h2>Create Account</h2>

          <p>Patients can register using their own email and password.</p>

          {message && <div className="message error-message">{message}</div>}

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a strong password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="8"
          />

          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
          />

          <div className="form-row">
            <div>
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label>Age</label>
              <input
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="btn primary full" disabled={loading}>
            {loading ? "Creating Account..." : "Register as Patient"}
          </button>

          <p className="small-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>

          <Link to="/" className="back-home-link">
            Back to Home
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Register;