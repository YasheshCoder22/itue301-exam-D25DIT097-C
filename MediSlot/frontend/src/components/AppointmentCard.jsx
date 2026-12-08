
function AppointmentCard({ appointment }) {
  return (
    <div className="appointment-card">
      <h3>{appointment.doctorName}</h3>

      <p>Date: {appointment.date}</p>
      <p>Time: {appointment.time}</p>
      <p>Status: {appointment.status}</p>

      <button>Cancel Appointment</button>
    </div>
  );
}

export default AppointmentCard;
