import { useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function AddDoctor() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    age: "",
    specialization: "",
    qualification: "",
    experience: "",
    fees: "",
    availableDays: "",
    from: "",
    to: "",
    status: "active",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/admin/doctors", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        gender: formData.gender,
        age: formData.age ? Number(formData.age) : null,
        specialization: formData.specialization,
        qualification: formData.qualification,
        experience: Number(formData.experience),
        fees: Number(formData.fees),
        availableDays: formData.availableDays
          .split(",")
          .map((day) => day.trim())
          .filter((day) => day !== ""),
        availableTime: {
          from: formData.from,
          to: formData.to,
        },
        image: "",
        status: formData.status,
      });

      setMessage("Doctor account created successfully");

      setTimeout(() => {
        navigate("/admin/doctors");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to add doctor.");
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
            <h1>Add Doctor</h1>
            <p>Create a doctor login account and doctor profile.</p>
          </div>
        </div>

        {message && <div className="message">{message}</div>}

        <form className="appointment-form" onSubmit={handleAddDoctor}>
          <h2>Doctor Account Details</h2>

          <label>Doctor Name</label>
          <input
            type="text"
            name="name"
            placeholder="Example: Dr. Saman Perera"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Example: doctor@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Use a strong password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="8"
          />

          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            placeholder="Example: 0772222222"
            value={formData.phone}
            onChange={handleChange}
          />

          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          <label>Age</label>
          <input
            type="number"
            name="age"
            placeholder="Example: 40"
            value={formData.age}
            onChange={handleChange}
          />

          <h2>Doctor Professional Details</h2>

          <label>Specialization</label>
          <input
            type="text"
            name="specialization"
            placeholder="Example: Cardiology"
            value={formData.specialization}
            onChange={handleChange}
            required
          />

          <label>Qualification</label>
          <input
            type="text"
            name="qualification"
            placeholder="Example: MBBS, MD"
            value={formData.qualification}
            onChange={handleChange}
            required
          />

          <label>Experience</label>
          <input
            type="number"
            name="experience"
            placeholder="Example: 10"
            value={formData.experience}
            onChange={handleChange}
            required
          />

          <label>Consultation Fees</label>
          <input
            type="number"
            name="fees"
            placeholder="Example: 2500"
            value={formData.fees}
            onChange={handleChange}
            required
          />

          <label>Available Days</label>
          <input
            type="text"
            name="availableDays"
            placeholder="Example: Monday, Wednesday, Friday"
            value={formData.availableDays}
            onChange={handleChange}
            required
          />

          <label>Available Time From</label>
          <input
            type="time"
            name="from"
            value={formData.from}
            onChange={handleChange}
            required
          />

          <label>Available Time To</label>
          <input
            type="time"
            name="to"
            value={formData.to}
            onChange={handleChange}
            required
          />

          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <button type="submit" className="btn primary full" disabled={loading}>
            {loading ? "Creating Doctor..." : "Create Doctor Account"}
          </button>
        </form>
      </div>
    </>
  );
}

export default AddDoctor;