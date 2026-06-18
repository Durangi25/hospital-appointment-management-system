const express = require("express");

const {
  getDashboardStats,
  createDoctorByAdmin,
  getAllPatients,
  getAllDoctorsForAdmin,
  getAllAppointments,
  getAllPrescriptions,
  deleteUser,
} = require("../controllers/adminController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// All admin routes are protected.
// Only users with role: "admin" can access these routes.
router.get("/dashboard", protect, authorize("admin"), getDashboardStats);

router.get("/patients", protect, authorize("admin"), getAllPatients);

router.get("/doctors", protect, authorize("admin"), getAllDoctorsForAdmin);

router.post("/doctors", protect, authorize("admin"), createDoctorByAdmin);

router.get(
  "/appointments",
  protect,
  authorize("admin"),
  getAllAppointments
);

router.get(
  "/prescriptions",
  protect,
  authorize("admin"),
  getAllPrescriptions
);

router.delete("/users/:id", protect, authorize("admin"), deleteUser);

module.exports = router;