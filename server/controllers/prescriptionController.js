const Prescription = require("../models/Prescription");
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Doctor adds prescription
const createPrescription = async (req, res) => {
  try {
    const { appointmentId, medicines, notes } = req.body;

    if (!appointmentId || !medicines || medicines.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Appointment ID and medicines are required",
      });
    }

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    if (appointment.status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "Prescription can be added only after appointment is completed",
      });
    }

    const doctorProfile = await Doctor.findOne({ userId: req.user._id });

    if (!doctorProfile) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found",
      });
    }

    if (appointment.doctorId.toString() !== doctorProfile._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can add prescription only for your own appointment",
      });
    }

    const existingPrescription = await Prescription.findOne({ appointmentId });

    if (existingPrescription) {
      return res.status(400).json({
        success: false,
        message: "Prescription already exists for this appointment",
      });
    }

    const prescription = await Prescription.create({
      appointmentId,
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      medicines,
      notes,
    });

    const populatedPrescription = await Prescription.findById(prescription._id)
      .populate("patientId", "name email phone gender age")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone gender age",
        },
      })
      .populate("appointmentId");

    res.status(201).json({
      success: true,
      message: "Prescription added successfully",
      prescription: populatedPrescription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add prescription",
      error: error.message,
    });
  }
};

// Patient views own prescriptions
const getPatientPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({
      patientId: req.user._id,
    })
      .populate("patientId", "name email phone gender age")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone gender age",
        },
      })
      .populate("appointmentId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: prescriptions.length,
      prescriptions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get patient prescriptions",
      error: error.message,
    });
  }
};

// Doctor views prescriptions they created
const getDoctorPrescriptions = async (req, res) => {
  try {
    const doctorProfile = await Doctor.findOne({ userId: req.user._id });

    if (!doctorProfile) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found",
      });
    }

    const prescriptions = await Prescription.find({
      doctorId: doctorProfile._id,
    })
      .populate("patientId", "name email phone gender age")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone gender age",
        },
      })
      .populate("appointmentId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: prescriptions.length,
      prescriptions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get doctor prescriptions",
      error: error.message,
    });
  }
};

module.exports = {
  createPrescription,
  getPatientPrescriptions,
  getDoctorPrescriptions,
};