import React, { useEffect, useState } from "react";
import "./Provider.css";
import { toast } from "react-toastify"; // ✅ ADD

function ProviderDashboard() {

  const [bookings, setBookings] = useState([]);

  // 🔥 Fetch all bookings
  const fetchBookings = () => {
    fetch("http://localhost:8080/bookings")
      .then(res => res.json())
      .then(data => setBookings(data));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // ✅ Accept booking
  const acceptBooking = async (id) => {
    await fetch(`http://localhost:8080/bookings/accept/${id}`);

    toast.success("Booking Accepted ✅"); // ✅ toast

    fetchBookings(); // ✅ NO RELOAD
  };

  // ❌ Reject booking
  const rejectBooking = async (id) => {
    await fetch(`http://localhost:8080/bookings/reject/${id}`);

    toast.error("Booking Rejected ❌"); // ✅ toast

    fetchBookings(); // ✅ NO RELOAD
  };

  return (
    <div className="provider">

      <h2>📋 Provider Dashboard</h2>

      <div className="booking-grid">
        {bookings.length === 0 ? (
          <p>No bookings yet 😕</p>
        ) : (
          bookings.map((b) => (
            <div className="booking-card" key={b.id}>

              <h3>{b.serviceName}</h3>

              <p><b>Name:</b> {b.customerName}</p>
              <p><b>Phone:</b> {b.phone}</p>
              <p><b>Location:</b> {b.location}</p>

              <p className={`status ${b.status}`}>
                {b.status}
              </p>

              {b.status === "PENDING" && (
                <div className="actions">
                  <button className="accept" onClick={() => acceptBooking(b.id)}>
                    Accept
                  </button>

                  <button className="reject" onClick={() => rejectBooking(b.id)}>
                    Reject
                  </button>
                </div>
              )}

            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default ProviderDashboard;