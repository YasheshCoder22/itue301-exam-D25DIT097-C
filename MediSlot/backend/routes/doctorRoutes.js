
const express = require("express");

const {
  getDoctors,
  getAvailableDoctors,
  getDoctorById,
} = require("../controllers/doctorController");

const router = express.Router();

router.get("/", getDoctors);
router.get("/available", getAvailableDoctors);
router.get("/:id", getDoctorById);

module.exports = router;
