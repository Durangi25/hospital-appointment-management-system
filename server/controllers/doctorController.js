const Doctor = require("../models/Doctor");
const User = require("../models/User");

// Create doctor profile
const createDoctor = async (req, res) => {
  try {
    const {
      userId,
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
      !userId ||
      !specialization ||
      !qualification ||
      experience === undefined ||
      fees === undefined ||
      !availableDays ||
      !availableTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required doctor details",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "doctor") {
      return res.status(400).json({
        success: false,
        message: "Selected user is not a doctor",
      });
    }

    const existingDoctor = await Doctor.findOne({ userId });

    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: "Doctor profile already exists for this user",
      });
    }

    const doctor = await Doctor.create({
      userId,
      specialization,
      qualification,
      experience,
      fees,
      availableDays,
      availableTime,
      image,
      status,
    });

    const populatedDoctor = await Doctor.findById(doctor._id).populate(
      "userId",
      "name email phone gender age role"
    );

    res.status(201).json({
      success: true,
      message: "Doctor profile created successfully",
      doctor: populatedDoctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create doctor profile",
      error: error.message,
    });
  }
};

// Get all doctors with search/filter
const getDoctors = async (req, res) => {
  try {
    const { search, specialization, status } = req.query;

    const query = {};

    if (specialization) {
      query.specialization = { $regex: specialization, $options: "i" };
    }

    if (status) {
      query.status = status;
    }

    let doctors = await Doctor.find(query)
      .populate("userId", "name email phone gender age role")
      .sort({ createdAt: -1 });

    if (search) {
      doctors = doctors.filter((doctor) => {
        const doctorName = doctor.userId?.name?.toLowerCase() || "";
        const doctorSpecialization =
          doctor.specialization?.toLowerCase() || "";

        return (
          doctorName.includes(search.toLowerCase()) ||
          doctorSpecialization.includes(search.toLowerCase())
        );
      });
    }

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

// Get single doctor
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate(
      "userId",
      "name email phone gender age role"
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    res.status(200).json({
      success: true,
      doctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get doctor",
      error: error.message,
    });
  }
};

// Update doctor profile
const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate("userId", "name email phone gender age role");

    res.status(200).json({
      success: true,
      message: "Doctor profile updated successfully",
      doctor: updatedDoctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update doctor profile",
      error: error.message,
    });
  }
};

// Delete doctor profile
const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    await doctor.deleteOne();

    res.status(200).json({
      success: true,
      message: "Doctor profile deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete doctor profile",
      error: error.message,
    });
  }
};

module.exports = {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
};