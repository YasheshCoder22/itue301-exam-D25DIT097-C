
const validateAppointment = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;

  if (!doctorId || !date || !timeSlot) {
    return res.status(400).json({
      message: "Doctor, date and time slot are required",
    });
  }

  const validSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
  ];

  if (!validSlots.includes(timeSlot)) {
    return res.status(400).json({
      message: "Invalid time slot",
    });
  }

  if (
    visitType &&
    !["in-person", "video"].includes(visitType)
  ) {
    return res.status(400).json({
      message: "Invalid visit type",
    });
  }

  const selectedDate = new Date(date);

  if (Number.isNaN(selectedDate.getTime())) {
    return res.status(400).json({
      message: "Invalid appointment date",
    });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return res.status(400).json({
      message: "Cannot book appointments in the past",
    });
  }

  next();
};

module.exports = validateAppointment;
