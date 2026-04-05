import React, { useState } from "react";

function Feedback() {
  const [serviceName, setServiceName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    // ✅ VALIDATION
    if (!serviceName || !comment) {
      alert("Please fill all fields ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail: user.email,
          serviceName,
          rating,
          comment,
        }),
      });

      if (res.ok) {
        alert("Feedback submitted ✅");

        // 🔥 CLEAR FORM
        setServiceName("");
        setRating(5);
        setComment("");
      } else {
        alert("Failed to submit feedback ❌");
      }

    } catch (error) {
      console.error(error);
      alert("Error connecting to backend ❌");
    }
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>⭐ Give Feedback</h2>

      <input
        value={serviceName}
        placeholder="Service Name"
        onChange={(e) => setServiceName(e.target.value)}
        style={{ padding: "10px", margin: "10px", width: "250px" }}
      />

      <br />

      <input
        value={rating}
        type="number"
        min="1"
        max="5"
        placeholder="Rating (1-5)"
        onChange={(e) => setRating(e.target.value)}
        style={{ padding: "10px", margin: "10px", width: "250px" }}
      />

      <br />

      <textarea
        value={comment}
        placeholder="Write your feedback"
        onChange={(e) => setComment(e.target.value)}
        style={{ padding: "10px", margin: "10px", width: "250px", height: "80px" }}
      />

      <br />

      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Submit Feedback
      </button>
    </div>
  );
}

export default Feedback;