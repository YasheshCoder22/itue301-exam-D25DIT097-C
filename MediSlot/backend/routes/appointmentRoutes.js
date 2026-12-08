
const express = require("express");

const {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
} = require("../controllers/appointmentController");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateAppointment = require("../middleware/validateAppointment");

const router = express.Router();

// Authentication required for all appointment routes
router.use(authGuard);

// Book appointment
router.post(
  "/",
  authorize("patient"),
  validateAppointment,
  bookAppointment
);

// View my appointments
router.get(
  "/my",
  authorize("patient"),
  getMyAppointments
);

// Cancel appointment
router.patch(
  "/:id/cancel",
  authorize("patient"),
  cancelAppointment
);

module.exports = router;
