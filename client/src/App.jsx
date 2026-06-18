import { Routes, Route, Navigate } from "react-router";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import ViewDoctors from "./pages/ViewDoctors";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import Prescriptions from "./pages/Prescriptions";

import DoctorAppointments from "./pages/DoctorAppointments";
import AddPrescription from "./pages/AddPrescription";
import DoctorPrescriptions from "./pages/DoctorPrescriptions";

import ManagePatients from "./pages/ManagePatients";
import ManageDoctors from "./pages/ManageDoctors";
import ManageAppointments from "./pages/ManageAppointments";
import ManagePrescriptions from "./pages/ManagePrescriptions";
import AddDoctor from "./pages/AddDoctor";

function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/" />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Patient Routes */}
      <Route
        path="/patient/dashboard"
        element={
          <ProtectedRoute allowedRole="patient">
            <PatientDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/doctors"
        element={
          <ProtectedRoute allowedRole="patient">
            <ViewDoctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/book-appointment/:doctorId"
        element={
          <ProtectedRoute allowedRole="patient">
            <BookAppointment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/appointments"
        element={
          <ProtectedRoute allowedRole="patient">
            <MyAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/patient/prescriptions"
        element={
          <ProtectedRoute allowedRole="patient">
            <Prescriptions />
          </ProtectedRoute>
        }
      />

      {/* Doctor Routes */}
      <Route
        path="/doctor/dashboard"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor/appointments"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor/add-prescription/:appointmentId"
        element={
          <ProtectedRoute allowedRole="doctor">
            <AddPrescription />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor/prescriptions"
        element={
          <ProtectedRoute allowedRole="doctor">
            <DoctorPrescriptions />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/patients"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManagePatients />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/doctors"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManageDoctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/add-doctor"
        element={
          <ProtectedRoute allowedRole="admin">
            <AddDoctor />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/appointments"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManageAppointments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/prescriptions"
        element={
          <ProtectedRoute allowedRole="admin">
            <ManagePrescriptions />
          </ProtectedRoute>
        }
      />

      {/* Wrong URL Redirect */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;