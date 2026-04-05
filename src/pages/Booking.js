import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // ✅ merged import
import "./Booking.css";
import { toast } from "react-toastify";

function Booking() {
  const { serviceName } = useParams();
  const navigate = useNavigate(); // ✅ ADD

  // ✅ Decode service name
  const decodedService = decodeURIComponent(serviceName);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    location: "",
    date: "",
    time: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ UPDATED handleSubmit (PAYMENT FLOW)
  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user")) || {};

    const bookingData = {
      userEmail: user.email,
      serviceName: decodedService,
      customerName: form.customerName,
      phone: form.phone,
      location: form.location,
      date: form.date,
      time: form.time,
      notes: form.notes,
      status: "PENDING"
    };

    console.log("Sending:", bookingData);

    // ✅ TOAST
    toast.success("Proceeding to Payment 💳");

    // ✅ GO TO PAYMENT PAGE
    setTimeout(() => {
      navigate("/payment", { state: bookingData });
    }, 1000);
  };

  return (
    <div className="booking-container">
      <h2>Book Service</h2>

      <form className="booking-card" onSubmit={handleSubmit}>

        <h3>{decodedService}</h3>

        <div className="form-grid">

          <input
            name="customerName"
            placeholder="Your Name"
            value={form.customerName}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            name="location"
            placeholder="Location / Address"
            value={form.location}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
          />

        </div>

        <textarea
          name="notes"
          placeholder="Additional Instructions..."
          value={form.notes}
          onChange={handleChange}
        />

        <button type="submit">
          Confirm Booking
        </button>

      </form>
    </div>
  );
}

export default Booking;