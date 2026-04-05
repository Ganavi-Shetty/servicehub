import React, { useEffect, useState } from "react";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    fetch("http://localhost:8080/bookings")
      .then(res => res.json())
      .then(data => {
        const userBookings = data.filter(
          b => b.userEmail === user.email
        );
        setBookings(userBookings);
      });
  }, []);

  return (
    <div>
      <h2>My Bookings</h2>

      {bookings.map((b) => (
        <div key={b.id} style={{border: "1px solid gray", margin: "10px", padding: "10px"}}>

          <h3>{b.serviceName}</h3>

          <p>Status: {b.status}</p>

          {/* ✅ SHOW ONLY WHEN ACCEPTED */}
          {b.status === "ACCEPTED" && (
            <>
              <p><b>Provider:</b> {b.providerName}</p>
              <p><b>Phone:</b> {b.providerPhone}</p>
              <p><b>Rating:</b> ⭐ {b.rating}</p>

              {/* 📞 CALL BUTTON */}
              <a href={`tel:${b.providerPhone}`}>
                📞 Call Provider
              </a>
            </>
          )}

          {b.status === "PENDING" && (
            <p style={{ color: "orange" }}>
              Waiting for provider...
            </p>
          )}

        </div>
      ))}

    </div>
  );
}

export default MyBookings;