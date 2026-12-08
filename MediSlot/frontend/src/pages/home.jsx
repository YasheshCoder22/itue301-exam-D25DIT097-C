
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <h1>
            Your Health, <span>Our Priority</span>
          </h1>

          <p>
            Welcome to MediSlot! Book appointments with experienced
            doctors and manage your healthcare easily from anywhere.
          </p>

          <div className="hero-buttons">
            <Link to="/book" className="primary-btn">
              Book Appointment
            </Link>

            <Link to="/appointments" className="secondary-btn">
              My Appointments
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900"
            alt="Healthcare professional"
          />
        </div>
      </section>

      {/* Statistics */}
      <section className="home-section">
        <div className="section-heading">
          <h2>Your Healthcare Overview</h2>
          <p>Everything you need to manage your appointments.</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Easy Booking</h3>
            <h2>24/7</h2>
            <p>Book appointments anytime</p>
          </div>

          <div className="stat-card">
            <h3>Available Doctors</h3>
            <h2>2</h2>
            <p>Currently accepting appointments</p>
          </div>

          <div className="stat-card">
            <h3>Consultation Types</h3>
            <h2>02</h2>
            <p>In-person and video consultation</p>
          </div>

          <div className="stat-card">
            <h3>Healthcare</h3>
            <h2>Easy</h2>
            <p>Simple appointment management</p>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="home-section">
        <div className="section-heading">
          <h2>Our Available Doctors</h2>
          <p>Choose from our currently available specialists.</p>
        </div>

        <div className="doctors-grid">
          <div className="doctor-card">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
              alt="Doctor"
            />
            <h3>Dr. Amit Shah</h3>
            <p>Cardiologist</p>
            <p className="doctor-fee">₹800 / consultation</p>
          </div>

          <div className="doctor-card">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400"
              alt="Doctor"
            />
            <h3>Dr. Neha Patel</h3>
            <p>Dermatologist</p>
            <p className="doctor-fee">₹500 / consultation</p>
          </div>

          <div className="doctor-card">
            <div className="feature-icon">+</div>
            <h3>More Care Options</h3>
            <p>Explore our doctor availability.</p>
            <Link to="/book" className="primary-btn">
              View Doctors
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-section">
        <div className="section-heading">
          <h2>Why Choose MediSlot?</h2>
          <p>Making healthcare access simple and convenient.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Easy Appointment Booking</h3>
            <p>Book your preferred doctor and time slot easily.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👨‍⚕️</div>
            <h3>Qualified Specialists</h3>
            <p>Find doctors from different medical specializations.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Online Management</h3>
            <p>View and manage your appointments in one place.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="home-cta">
        <h2>Take the First Step Towards Better Health</h2>
        <p>Schedule your consultation with MediSlot today.</p>
        <Link to="/book">Book Your Appointment</Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>MediSlot</h3>
        <p>Your health, our priority.</p>
        <p>© 2026 MediSlot. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
