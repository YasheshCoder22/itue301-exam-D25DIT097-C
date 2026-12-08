
require("dotenv").config();

const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");

const doctors = [
  {
    name: "Dr. Amit Shah",
    specialization: "Cardiologist",
    consultationFee: 800,
    isAvailable: true,
  },
  {
    name: "Dr. Neha Patel",
    specialization: "Dermatologist",
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: "Dr. Raj Mehta",
    specialization: "Neurologist",
    consultationFee: 1000,
    isAvailable: false,
  },
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    for (const doctor of doctors) {
      await Doctor.findOneAndUpdate(
        { name: doctor.name },
        { $set: doctor },
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("Three doctors added successfully");
  } catch (error) {
    console.error("Seed Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedDoctors();
