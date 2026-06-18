const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Patient books appointment
const createAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime, reason } = req.body;

    if (!doctorId || !appointmentDate || !appointmentTime || !reason) {
      return res.status(400).json({
        success: false,
        message: "Doctor, date, time, and reason are required",
      });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    if (doctor.status !== "active") {
      return res.status(400).json({
        success: false,
        message: "Doctor is not active",
      });
    }

    const appointment = await Appointment.create({
      patientId: req.user._id,
      doctorId,
      appointmentDate,
      appointmentTime,
      reason,
      status: "pending",
    });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate("patientId", "name email phone gender age")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone gender age",
        },
      });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment: populatedAppointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to book appointment",
      error: error.message,
    });
  }
};

// Patient views own appointments
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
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

// Doctor views own appointments
const getDoctorAppointments = async (req, res) => {
  try {
    const doctorProfile = await Doctor.findOne({ userId: req.user._id });

    if (!doctorProfile) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found",
      });
    }

    const appointments = await Appointment.find({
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
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get doctor appointments",
      error: error.message,
    });
  }
};

// Doctor or admin updates appointment status
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const allowedStatuses = ["pending", "accepted", "rejected", "completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment status",
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    // If doctor updates status, check whether appointment belongs to that doctor
    if (req.user.role === "doctor") {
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
          message: "You can update only your own appointments",
        });
      }
    }

    appointment.status = status;
    await appointment.save();

    const updatedAppointment = await Appointment.findById(appointment._id)
      .populate("patientId", "name email phone gender age")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email phone gender age",
        },
      });

    res.status(200).json({
      success: true,
      message: "Appointment status updated successfully",
      appointment: updatedAppointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update appointment status",
      error: error.message,
    });
  }
};

module.exports = {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
};