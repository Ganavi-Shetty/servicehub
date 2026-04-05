import "./Hero.css";

function Hero() {
  return (
    <div>

      {/* 🔵 HERO SECTION */}
      <div className="hero">
        <div className="hero-content">
          <p className="tag">🚀 #1 Service Marketplace Platform</p>

          <h1>
            Expert Services, <br />
            <span>At Your Doorstep</span>
          </h1>

          <p className="desc">
            Book trusted professionals for home repairs, beauty, education,
            tech support, and more.
          </p>

          <div className="buttons">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Explore Services</button>
          </div>

          {/* ✅ STATS */}
          <div className="stats">
            <div>
              <h2>50K+</h2>
              <p>Happy Customers</p>
            </div>
            <div>
              <h2>1000+</h2>
              <p>Verified Pros</p>
            </div>
            <div>
              <h2>25+</h2>
              <p>Service Categories</p>
            </div>
            <div>
              <h2>4.9★</h2>
              <p>Average Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* 🧩 SERVICES SECTION */}
      <div className="services">
        <h2>Browse Our Services</h2>
        <p>From home repairs to personal care — find the right professional in minutes.</p>
        

        <div className="service-grid">
          <div className="card">
            <h3>🏠 Home Services</h3>
            <p>⚡ Electrician</p>
            <p>🚿 Plumber</p>
            <p>🧹 Cleaner</p>
            <p>🎨 Painter</p>
            <p>🪚 Carpenter</p>
          </div>

          <div className="card">
            <h3>📚 Education</h3>
            <p>👨‍🏫 Tutor</p>
            <p>💻 Online Classes</p>
            <p>🎯 Skill Training</p>
          </div>

          <div className="card">
            <h3>💻 Tech Services</h3>
            <p>🖥 Laptop Repair</p>
            <p>📱 Mobile Repair</p>
            <p>🌐 WiFi Setup</p>
          </div>

          <div className="card">
            <h3>🚗 Utility Services</h3>
            <p>🚕 Driver</p>
            <p>📦 Delivery</p>
            <p>🚚 Moving Services</p>
          </div>
        </div>
      </div>

      {/* ⭐ WHY CHOOSE */}
<div className="why">
  <h2>Why Choose ServiceHub?</h2>
  <p className="why-sub">
    We make it easy, safe, and reliable to get things done.
  </p>

  <div className="why-grid">

    <div className="why-card">
      <div className="icon">🛡</div>
      <h3>Verified Professionals</h3>
      <p>Every provider is background-checked and verified for quality assurance.</p>
    </div>

    <div className="why-card">
      <div className="icon">⏱</div>
      <h3>Quick Booking</h3>
      <p>Book a service in under 60 seconds with our streamlined process.</p>
    </div>

    <div className="why-card">
      <div className="icon">⭐</div>
      <h3>Ratings & Reviews</h3>
      <p>Real reviews from real customers help you choose the best provider.</p>
    </div>

    <div className="why-card">
      <div className="icon">🎧</div>
      <h3>24/7 Support</h3>
      <p>Our support team is always available to help you with any issue.</p>
    </div>

  </div>
</div>

      {/* 🔥 CTA */}
      <div className="cta">
        <h2>Ready to Book Your First Service?</h2>
        <button className="btn-primary">Get Started Free</button>
      </div>

      {/* ✅ NEW FOOTER */}
      <div className="footer">
        <div className="footer-container">

          <div className="footer-grid">

            <div>
              <h3>ServiceHub</h3>
              <p>
                Your trusted marketplace for expert services. Book verified professionals for any need.
              </p>
            </div>

            <div>
              <h4>Services</h4>
              <p>Home Services</p>
              <p>Education</p>
              <p>Tech Services</p>
              <p>Personal Care</p>
            </div>

            <div>
              <h4>Company</h4>
              <p>About Us</p>
              <p>Contact</p>
              <p>Careers</p>
              <p>Blog</p>
            </div>

            <div>
              <h4>Support</h4>
              <p>Help Center</p>
              <p>Privacy Policy</p>
              <p>Terms of Service</p>
            </div>

          </div>

          <hr />

          <p className="copyright">
            © 2026 ServiceHub. All rights reserved.
          </p>

        </div>
      </div>

    </div>
  );
}

export default Hero;