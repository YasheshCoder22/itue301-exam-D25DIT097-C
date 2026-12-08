
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Book Appointment
exports.bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, visitType } = req.body;

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    if (!doctor.isAvailable) {
      return res.status(400).json({
        message: "Doctor is unavailable",
      });
    }

    const existing = await Appointment.findOne({
      doctorId,
      date: new Date(date),
      timeSlot,
      status: { $ne: "cancelled" },
    });

    if (existing) {
      return res.status(409).json({
        message: "Time slot already booked",
      });
    }

    const appointment = await Appointment.create({
      appointmentNo: `APT-${Date.now()}`,
      patientId: req.user._id,
      doctorId,
      date: new Date(date),
      timeSlot,
      visitType: visitType || "in-person",
      fee: doctor.consultationFee,
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Time slot already booked",
      });
    }
    next(error);
  }
};

// Get My Appointments
exports.getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user._id,
    })
      .populate("doctorId", "name specialization consultationFee")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      appointments,
    });
  } catch (error) {
    next(error);
  }
};

// Cancel Appointment
exports.cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    if (appointment.status !== "booked") {
      return res.status(400).json({
        message: "Only booked appointments can be cancelled",
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    next(error);
  }
};
