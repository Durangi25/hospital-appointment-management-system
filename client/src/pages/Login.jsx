import { useState } from "react";
import { Link, useNavigate } from "react-router";
import API from "../api/axios";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const redirectByRole = (role) => {
    if (role === "admin") {
      navigate("/admin/dashboard");
    } else if (role === "doctor") {
      navigate("/doctor/dashboard");
    } else {
      navigate("/patient/dashboard");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("userName", res.data.user.name);
      localStorage.setItem("userId", res.data.user.id);

      redirectByRole(res.data.user.role);
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-wrapper">
        <div className="auth-info">
          <div className="brand-mark">HMS</div>

          <h1>MediCare System</h1>

          <p>
            Secure hospital management platform for patients, doctors, and
            administrators.
          </p>

          <div className="auth-points">
            <div>Role-based access control</div>
            <div>Appointment management</div>
            <div>Prescription records</div>
            <div>Patient and doctor dashboards</div>
          </div>
        </div>

        <form className="auth-card" onSubmit={handleLogin}>
          <span className="form-badge">System Login</span>

          <h2>Login</h2>

          <p>Enter your registered email address and password.</p>

          {message && <div className="message error-message">{message}</div>}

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
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn primary full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="small-text">
            New patient? <Link to="/register">Create patient account</Link>
          </p>

          <Link to="/" className="back-home-link">
            Back to Home
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Login;