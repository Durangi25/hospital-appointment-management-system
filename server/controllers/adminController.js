const bcrypt = require("bcryptjs");

const User = require("../models/User");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const Prescription = require("../models/Prescription");

// Admin dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalPatients = await User.countDocuments({ role: "patient" });
    const totalDoctors = await User.countDocuments({ role: "doctor" });
    const totalAdmins = await User.countDocuments({ role: "admin" });

    const totalAppointments = await Appointment.countDocuments();

    const pendingAppointments = await Appointment.countDocuments({
      status: "pending",
    });

    const acceptedAppointments = await Appointment.countDocuments({
      status: "accepted",
    });

    const rejectedAppointments = await Appointment.countDocuments({
      status: "rejected",
    });

    const completedAppointments = await Appointment.countDocuments({
      status: "completed",
    });

    const totalPrescriptions = await Prescription.countDocuments();

    const recentAppointments = await Appointment.find()
      .populate("patientId", "name email phone")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone",
        },
      })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        totalPatients,
        totalDoctors,
        totalAdmins,
        totalAppointments,
        pendingAppointments,
        acceptedAppointments,
        rejectedAppointments,
        completedAppointments,
        totalPrescriptions,
      },
      recentAppointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get dashboard statistics",
      error: error.message,
    });
  }
};

// Admin creates doctor account and doctor profile
const createDoctorByAdmin = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      gender,
      age,
      specialization,
      qualification,
      experience,
      fees,
      availableDays,
      availableTime,
      image,
      status,
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !specialization ||
      !qualification ||
      experience === undefined ||
      fees === undefined ||
      !availableDays ||
      !availableTime ||
      !availableTime.from ||
      !availableTime.to
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required doctor details",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "A user already exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctorUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "doctor",
      phone,
      gender,
      age,
    });

    const doctorProfile = await Doctor.create({
      userId: doctorUser._id,
      specialization,
      qualification,
      experience,
      fees,
      availableDays,
      availableTime,
      image: image || "",
      status: status || "active",
    });

    const populatedDoctor = await Doctor.findById(doctorProfile._id).populate(
      "userId",
      "name email phone gender age role"
    );

    res.status(201).json({
      success: true,
      message: "Doctor account and profile created successfully",
      doctor: populatedDoctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create doctor",
      error: error.message,
    });
  }
};

// Admin views all patients
const getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: "patient" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: patients.length,
      patients,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get patients",
      error: error.message,
    });
  }
};

// Admin views all doctors
const getAllDoctorsForAdmin = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate("userId", "name email phone gender age role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: doctors.length,
      doctors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get doctors",
      error: error.message,
    });
  }
};

// Admin views all appointments
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email phone gender age")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone gender age",
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get appointments",
      error: error.message,
    });
  }
};

// Admin views all prescriptions
const getAllPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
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
      message: "Failed to get prescriptions",
      error: error.message,
    });
  }
};

// Admin deletes patient or doctor user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin user cannot be deleted from this API",
      });
    }

    if (user.role === "doctor") {
      await Doctor.deleteOne({ userId: user._id });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
  createDoctorByAdmin,
  getAllPatients,
  getAllDoctorsForAdmin,
  getAllAppointments,
  getAllPrescriptions,
  deleteUser,
};