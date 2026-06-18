const express = require("express");

const {
  createPrescription,
  getPatientPrescriptions,
  getDoctorPrescriptions,
} = require("../controllers/prescriptionController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, authorize("doctor"), createPrescription);

router.get(
  "/patient",
  protect,
  authorize("patient"),
  getPatientPrescriptions
);

router.get(
  "/doctor",
  protect,
  authorize("doctor"),
  getDoctorPrescriptions
);

module.exports = router;