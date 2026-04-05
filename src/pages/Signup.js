import { useState } from "react";
import "./Login";
import logo from "../components/logo.png";
import {toast} from "react-toastify"; // ✅ ADD

function Signup() {

  // 🔹 STATE
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER");

  // 🔹 SIGNUP FUNCTION
  const handleSignup = async () => {
    try {
      const res = await fetch("http://localhost:8080/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
        }),
      });

      const data = await res.json();
      console.log(data);

      toast.success("Signup Successful ✅");

    } catch (error) {
      console.error(error);
      toast.error("Error connecting to backend ❌");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div className="left">
        <img src={logo} alt="logo" className="login-logo" />
        <h1>Welcome to ServiceHub</h1>
        <p>
          Connect with verified professionals for all your service needs.
          Fast, reliable, and affordable.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
  value={role}
  onChange={(e) => setRole(e.target.value)}
>
  <option value="CUSTOMER">Customer</option>
  <option value="PROVIDER">Provider</option>
  <option value="ADMIN">Admin</option>  {/* ✅ ADD HERE */}
</select>

        <button className="login-btn" onClick={handleSignup}>
          Create Account
        </button>

        {/* GOOGLE BUTTON */}
        <div className="google-btn">
          <img
            src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
            alt="google"
          />
          <span>Continue with Google</span>
        </div>
      </div>

    </div>
  );
}

export default Signup;