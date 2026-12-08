
import { useEffect, useState } from "react";
import api from "../services/api";
import "./BookAppointmentPage.css";

function BookAppointmentPage() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await api.get("/doctors/available");
        setDoctors(response.data.doctors || []);
      } catch (error) {
        setMessage("Unable to load doctors.");
        setMessageType("error");
      }
    };

    fetchDoctors();
  }, []);

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/appointments", {
        doctorId,
        date,
        timeSlot,
        visitType
      });

      setMessage(response.data.message);
      setMessageType("success");

      setDoctorId("");
      setDate("");
      setTimeSlot("");
      setVisitType("in-person");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Appointment booking failed."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-card">

        <div className="booking-heading">
          <h1>Book Your Appointment</h1>
          <p>
            Schedule your visit with our experienced doctors.
          </p>
        </div>

        <form onSubmit={handleBooking}>

          <div className="form-group">
            <label>Choose Doctor</label>
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              <option value="">Select a doctor</option>

              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name} - {doctor.specialization} (₹
                  {doctor.consultationFee})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Appointment Date</label>
            <input
              type="date"
              value={date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment Time</label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              required
            >
              <option value="">Select a time slot</option>

              {[
                "09:00", "09:30", "10:00", "10:30",
                "11:00", "11:30", "12:00", "12:30"
              ].map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Visit Type</label>
            <select
              value={visitType}
              onChange={(e) => setVisitType(e.target.value)}
            >
              <option value="in-person">In-person Consultation</option>
              <option value="video">Video Consultation</option>
            </select>
          </div>

          <button
            type="submit"
            className="booking-button"
            disabled={loading || doctors.length === 0}
          >
            {loading ? "Booking..." : "Confirm Appointment"}
          </button>

          {message && (
            <div className={`booking-message ${messageType}`}>
              {message}
            </div>
          )}

        </form>
      </div>
    </div>
  );
}

export default BookAppointmentPage;
