
import { useEffect, useState } from "react";
import api from "../services/api";
import "./MyAppointmentsPage.css";

function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/appointments/my");

      setAppointments(response.data.appointments || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your appointments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const cancelAppointment = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      await api.patch(`/appointments/${id}/cancel`);
      fetchAppointments();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to cancel appointment."
      );
    }
  };

  return (
    <div className="appointments-page">
      <div className="appointments-container">

        <div className="appointments-heading">
          <h1>My Appointments</h1>
          <p>View and manage your clinic appointments.</p>
        </div>

        {loading && <p>Loading appointments...</p>}

        {error && <p className="appointment-error">{error}</p>}

        {!loading && !error && appointments.length === 0 && (
          <div className="empty-appointments">
            <h3>No Appointments Found</h3>
            <p>You have not booked any appointments yet.</p>
          </div>
        )}

        {!loading && appointments.map((appointment) => (
          <div className="appointment-card" key={appointment._id}>

            <div className="appointment-top">
              <h3>{appointment.doctorId?.name || "Doctor"}</h3>

              <span className={`status ${appointment.status}`}>
                {appointment.status}
              </span>
            </div>

            <p>
              <strong>Specialization:</strong>{" "}
              {appointment.doctorId?.specialization || "N/A"}
            </p>

            <p>
              <strong>Appointment No:</strong>{" "}
              {appointment.appointmentNo}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(appointment.date).toLocaleDateString("en-IN")}
            </p>

            <p>
              <strong>Time:</strong> {appointment.timeSlot}
            </p>

            <p>
              <strong>Visit Type:</strong> {appointment.visitType}
            </p>

            <p>
              <strong>Consultation Fee:</strong> ₹{appointment.fee}
            </p>

            {appointment.status === "booked" && (
              <button
                className="cancel-button"
                onClick={() => cancelAppointment(appointment._id)}
              >
                Cancel Appointment
              </button>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default MyAppointmentsPage;
