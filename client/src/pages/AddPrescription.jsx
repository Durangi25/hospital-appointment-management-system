import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import Navbar from "../components/Navbar";
import API from "../api/axios";

function AddPrescription() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([
    {
      name: "",
      dosage: "",
      duration: "",
    },
  ]);

  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleMedicineChange = (index, field, value) => {
    const updatedMedicines = [...medicines];

    updatedMedicines[index][field] = value;

    setMedicines(updatedMedicines);
  };

  const addMedicineField = () => {
    setMedicines([
      ...medicines,
      {
        name: "",
        dosage: "",
        duration: "",
      },
    ]);
  };

  const removeMedicineField = (index) => {
    if (medicines.length === 1) {
      setMessage("At least one medicine is required");
      return;
    }

    const updatedMedicines = medicines.filter((_, i) => i !== index);
    setMedicines(updatedMedicines);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await API.post("/prescriptions", {
        appointmentId,
        medicines,
        notes,
      });

      setMessage("Prescription added successfully");

      setTimeout(() => {
        navigate("/doctor/appointments");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to add prescription."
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
            <h1>Add Prescription</h1>
            <p>Add medicines and doctor notes for the completed appointment.</p>
          </div>
        </div>

        {message && <div className="message">{message}</div>}

        <form className="prescription-form" onSubmit={handleSubmit}>
          <h2>Medicine Details</h2>

          {medicines.map((medicine, index) => (
            <div className="medicine-form-row" key={index}>
              <div>
                <label>Medicine Name</label>
                <input
                  type="text"
                  placeholder="Example: Paracetamol"
                  value={medicine.name}
                  onChange={(e) =>
                    handleMedicineChange(index, "name", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label>Dosage</label>
                <input
                  type="text"
                  placeholder="Example: 500mg twice a day"
                  value={medicine.dosage}
                  onChange={(e) =>
                    handleMedicineChange(index, "dosage", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label>Duration</label>
                <input
                  type="text"
                  placeholder="Example: 5 days"
                  value={medicine.duration}
                  onChange={(e) =>
                    handleMedicineChange(index, "duration", e.target.value)
                  }
                  required
                />
              </div>

              <button
                type="button"
                className="small-btn reject-btn remove-medicine-btn"
                onClick={() => removeMedicineField(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <button
            type="button"
            className="btn secondary"
            onClick={addMedicineField}
          >
            + Add Another Medicine
          </button>

          <div className="notes-section">
            <label>Doctor Notes</label>
            <textarea
              placeholder="Example: Take medicine after meals and drink enough water."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="btn primary full" disabled={loading}>
            {loading ? "Saving Prescription..." : "Save Prescription"}
          </button>
        </form>
      </div>
    </>
  );
}

export default AddPrescription;