
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <h2>MediSlot</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/book">Book Appointment</Link>

        {user && <Link to="/appointments">My Appointments</Link>}

        {user?.role === "doctor" && (
          <Link to="/doctor">Doctor Panel</Link>
        )}

        {user ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
