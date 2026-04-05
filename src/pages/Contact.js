import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  // ✅ STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // ✅ SEND FUNCTION
  const handleSend = async () => {

    if (!name || !email || !message) {
      alert("Please fill all fields ❌");
      return;
    }

    try {
      await fetch("http://localhost:8080/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message
        })
      });

      alert("Message Sent Successfully ✅");

      // 🔄 RESET FORM
      setName("");
      setEmail("");
      setMessage("");

    } catch (error) {
      alert("Error sending message ❌");
    }
  };

  return (
    <div className="contact">

      {/* 🔵 HEADER */}
      <div className="contact-header">
        <h1>
          Contact <span>Us</span>
        </h1>
        <p>Have a question or feedback? We'd love to hear from you.</p>
      </div>

      {/* 📩 FORM + INFO */}
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>

          <button className="send-btn" onClick={handleSend}>
            Send Message
          </button>

        </div>

        {/* RIGHT SIDE */}
        <div className="contact-info">

          <div className="info-box">
            <span>📧</span>
            <div>
              <h4>Email</h4>
              <p>support@servicehub.com</p>
            </div>
          </div>

          <div className="info-box">
            <span>📞</span>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-box">
            <span>📍</span>
            <div>
              <h4>Address</h4>
              <p>Bangalore, Karnataka, India</p>
            </div>
          </div>

        </div>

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

export default Contact;