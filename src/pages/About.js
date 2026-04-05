import "./About.css";

function About() {
  return (
    <div className="about">

      {/* 🔵 HEADER */}
      <div className="about-header">
        <h1>
          About <span>ServiceHub</span>
        </h1>
        <p>
          ServiceHub is a smart service marketplace that connects users with nearby,
          verified professionals for home repairs, education, tech support, and more —
          inspired by platforms like Urban Company.
        </p>
      </div>

      {/* ⭐ VALUES */}
      <h2 className="section-title">Our Values</h2>

      <div className="values-grid">

        <div className="value-card">
          <div className="icon">👥</div>
          <h3>Community First</h3>
          <p>We connect people with trusted professionals in their neighborhood.</p>
        </div>

        <div className="value-card">
          <div className="icon">🎯</div>
          <h3>Quality Assured</h3>
          <p>Every provider is verified and rated by real customers.</p>
        </div>

        <div className="value-card">
          <div className="icon">🏆</div>
          <h3>Excellence</h3>
          <p>We strive to deliver the best service experience every time.</p>
        </div>

        <div className="value-card">
          <div className="icon">❤️</div>
          <h3>Customer Love</h3>
          <p>Your satisfaction is our top priority — always.</p>
        </div>

      </div>

      {/* 🎯 MISSION */}
      <div className="mission">
        <h2>Our Mission</h2>
        <p>
          To make professional services accessible, affordable, and reliable for everyone —
          empowering both customers and service providers through technology.
        </p>
      </div>

      {/* 🔥 FOOTER */}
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

export default About;