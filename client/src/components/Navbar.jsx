import { Link, useNavigate } from "react-router";

function Navbar() {
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");

    navigate("/login");
  };

  const getDashboardLink = () => {
    if (role === "admin") return "/admin/dashboard";
    if (role === "doctor") return "/doctor/dashboard";
    return "/patient/dashboard";
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to={getDashboardLink()} className="logo">
          <span className="logo-mark">HMS</span>
          <span>MediCare</span>
        </Link>
      </div>

      <div className="nav-center">
        {role === "patient" && (
          <>
            <Link to="/patient/dashboard" className="nav-link">
              Dashboard
            </Link>
            <Link to="/patient/doctors" className="nav-link">
              Doctors
            </Link>
            <Link to="/patient/appointments" className="nav-link">
              Appointments
            </Link>
            <Link to="/patient/prescriptions" className="nav-link">
              Prescriptions
            </Link>
          </>
        )}

        {role === "doctor" && (
          <>
            <Link to="/doctor/dashboard" className="nav-link">
              Dashboard
            </Link>
            <Link to="/doctor/appointments" className="nav-link">
              Appointments
            </Link>
            <Link to="/doctor/prescriptions" className="nav-link">
              Prescriptions
            </Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link to="/admin/dashboard" className="nav-link">
              Dashboard
            </Link>
            <Link to="/admin/patients" className="nav-link">
              Patients
            </Link>
            <Link to="/admin/doctors" className="nav-link">
              Doctors
            </Link>
            <Link to="/admin/appointments" className="nav-link">
              Appointments
            </Link>
            <Link to="/admin/prescriptions" className="nav-link">
              Prescriptions
            </Link>
          </>
        )}
      </div>

      <div className="nav-right">
        <div className="user-pill">
          <span>{userName || "User"}</span>
          <small>{role}</small>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;