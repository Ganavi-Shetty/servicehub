import React, { useEffect, useState } from "react";
import "./Services.css";
import { useNavigate } from "react-router-dom";

function Services() {
const [search, setSearch] = useState("");
  const [services, setServices] = useState([]);
  const navigate = useNavigate(); // ✅ ADDED

  // 🔥 FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8080/services")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setServices(data);
      });
  }, []);

  return (
    <div className="services">

      <h2>All Services</h2>
      <p className="sub">
        Browse and book from our wide range of professional services.
      </p>
      <input
  type="text"
  placeholder="🔍 Search services..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    padding: "10px",
    width: "300px",
    margin: "20px 0",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
/>


      {/* 🔥 DYNAMIC SERVICES FROM BACKEND */}
      <h3 className="category">Live Services (From Backend)</h3>
      <div className="service-grid">
        {services
          .filter((service) => service.name.toLowerCase().includes(search.toLowerCase()))
          .map((service) => (
            <div className="service-card" key={service.id}>
              <span className="rating">⭐ 4.8</span>
              <h4>{service.name}</h4>
              <p>{service.description}</p>
              <h5>₹299</h5>

            {/* ✅ FIXED BUTTON */}
            <button onClick={() => navigate(`/book/${service.name}`)}>
              Book Now →
            </button>
          </div>
        ))}
      </div>

      {/* HOME SERVICES */}
      <h3 className="category">Home Services</h3>
      <div className="service-grid">

        <div className="service-card">
          <span className="rating">⭐ 4.8</span>
          <h4>⚡ Electrician</h4>
          <p>12k+ bookings</p>
          <h5>₹299</h5>
          <button onClick={() => navigate("/book/electrician")}>
            Book Now →
          </button>
        </div>

        <div className="service-card">
          <span className="rating">⭐ 4.7</span>
          <h4>🚿 Plumber</h4>
          <p>8k+ bookings</p>
          <h5>₹249</h5>
          <button onClick={() => navigate("/book/plumber")}>
            Book Now →
          </button>
        </div>

        <div className="service-card">
          <span className="rating">⭐ 4.9</span>
          <h4>🧹 Cleaner</h4>
          <p>15k+ bookings</p>
          <h5>₹199</h5>
          <button onClick={() => navigate("/book/cleaner")}>
            Book Now →
          </button>
        </div>

        <div className="service-card">
          <span className="rating">⭐ 4.6</span>
          <h4>🎨 Painter</h4>
          <p>5k+ bookings</p>
          <h5>₹499</h5>
          <button onClick={() => navigate("/book/painter")}>
            Book Now →
          </button>
        </div>

      </div>

      {/* EDUCATION */}
      <h3 className="category">Education</h3>
      <div className="service-grid">

        <div className="service-card">
          <span className="rating">⭐ 4.9</span>
          <h4>👨‍🏫 Tutor</h4>
          <p>10k+ bookings</p>
          <h5>₹499/hr</h5>
          <button onClick={() => navigate("/book/tutor")}>
            Book Now →
          </button>
        </div>

        <div className="service-card">
          <span className="rating">⭐ 4.8</span>
          <h4>💻 Online Classes</h4>
          <p>7k+ bookings</p>
          <h5>₹799/mo</h5>
          <button onClick={() => navigate("/book/online-classes")}>
            Book Now →
          </button>
        </div>

        <div className="service-card">
          <span className="rating">⭐ 4.7</span>
          <h4>🎯 Skill Training</h4>
          <p>3k+ bookings</p>
          <h5>₹999/mo</h5>
          <button onClick={() => navigate("/book/skill-training")}>
            Book Now →
          </button>
        </div>

      </div>

      {/* TECH SERVICES */}
      <h3 className="category">Tech Services</h3>
      <div className="service-grid">

        <div className="service-card">
          <span className="rating">⭐ 4.6</span>
          <h4>💻 Laptop Repair</h4>
          <p>4k+ bookings</p>
          <h5>₹499</h5>
          <button onClick={() => navigate("/book/laptop-repair")}>
            Book Now →
          </button>
        </div>

        <div className="service-card">
          <span className="rating">⭐ 4.7</span>
          <h4>📱 Mobile Repair</h4>
          <p>9k+ bookings</p>
          <h5>₹299</h5>
          <button onClick={() => navigate("/book/mobile-repair")}>
            Book Now →
          </button>
        </div>

        <div className="service-card">
          <span className="rating">⭐ 4.5</span>
          <h4>🌐 WiFi Setup</h4>
          <p>2k+ bookings</p>
          <h5>₹199</h5>
          <button onClick={() => navigate("/book/wifi-setup")}>
            Book Now →
          </button>
        </div>

      </div>

      {/* FOOTER */}
      <div className="footer">
        <div className="footer-container">

          <div className="footer-grid">

            <div>
              <h3>ServiceHub</h3>
              <p>
                Your trusted marketplace for expert services.
              </p>
            </div>

            <div>
              <h4>Services</h4>
              <p>Home Services</p>
              <p>Education</p>
              <p>Tech Services</p>
            </div>

            <div>
              <h4>Company</h4>
              <p>About Us</p>
              <p>Contact</p>
            </div>

            <div>
              <h4>Support</h4>
              <p>Help Center</p>
              <p>Privacy Policy</p>
            </div>

          </div>

          <hr />

          <p className="copyright">
            © 2026 ServiceHub
          </p>

        </div>
      </div>

    </div>
  );
}

export default Services;