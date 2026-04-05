import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  const [method, setMethod] = useState("");

  const handlePayment = async () => {
    try {
      await fetch("http://localhost:8080/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      toast.success("Payment Successful 🎉");
      navigate("/provider-dashboard");

    } catch (err) {
      toast.error("Payment Failed ❌");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>💳 Select Payment Method</h2>

      <h3>Service: {bookingData?.serviceName}</h3>
      <p>Amount: ₹499</p>

      {/* ✅ PAYMENT OPTIONS */}
      <div style={{ margin: "20px" }}>
        <button onClick={() => setMethod("upi")}>UPI</button>
        <button onClick={() => setMethod("card")}>Card</button>
        <button onClick={() => setMethod("cod")}>Cash on Delivery</button>
      </div>

      {/* ✅ UPI SECTION */}
      {method === "upi" && (
        <div>
          <h3>Scan QR to Pay</h3>
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=test@upi"
            alt="QR Code"
          />
          <p>UPI ID: test@upi</p>
        </div>
      )}

      {/* ✅ CARD SECTION */}
      {method === "card" && (
        <div style={{ marginTop: "20px" }}>
          <h3>Enter Card Details</h3>

          <input placeholder="Card Number" /><br /><br />
          <input placeholder="Expiry Date" /><br /><br />
          <input placeholder="CVV" /><br /><br />

        </div>
      )}

      {/* ✅ COD SECTION */}
      {method === "cod" && (
        <div>
          <h3>Pay at Service Time 💵</h3>
        </div>
      )}

      {/* ✅ PAY BUTTON */}
      {method && (
        <button
          onClick={handlePayment}
          style={{ marginTop: "20px", padding: "10px 20px" }}
        >
          Confirm Payment
        </button>
      )}

    </div>
  );
}

export default Payment;