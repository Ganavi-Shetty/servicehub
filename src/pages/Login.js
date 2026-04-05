import React, { useState } from "react";
import "./Login.css";
import logo from "../components/logo.png";
import { toast } from "react-toastify"; // ✅

import { useNavigate } from "react-router-dom"; // ✅ ADD

// Firebase
import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

function Login() {

  const navigate = useNavigate(); // ✅

  // 🔹 STATE
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔐 GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      console.log("USER:", result.user);

      toast.success("Google Login Successful 🎉");

      // ✅ Delay navigation (IMPORTANT)
      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      console.log("ERROR:", error);
      toast.error("Google Login Failed ❌");
    }
  };

  // 🔐 BACKEND LOGIN
  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const text = await res.text();

      if (!text) {
        toast.error("Invalid credentials ❌"); // ✅
        return;
      }

      const data = JSON.parse(text);

      localStorage.setItem("user", JSON.stringify(data));

      window.dispatchEvent(new Event("storage")); // 🔥 Sync across tabs
      navigate("services"); // ✅ Navigate immediately

      toast.success("Login Successful 🎉"); // ✅

      // ✅ Delay navigation
      setTimeout(() => {
        navigate("/services");
      }, 1500);

    } catch (error) {
      console.log(error);
      toast.error("Error connecting to backend ❌"); // ✅
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div className="login-left">
        <div className="left-content">
          <img src={logo} alt="logo" className="login-logo" />
          <h1>Welcome to ServiceHub</h1>
          <p>
            Connect with verified professionals for all your service needs.
            Fast, reliable, and affordable.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="form-box">

          <h2>Welcome Back</h2>
          <p>Log in to your ServiceHub account</p>

          <input
            type="email"
            placeholder="you@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" onClick={handleLogin}>
            Log In
          </button>

          <p className="or">or continue with</p>

          <button onClick={handleGoogleLogin} className="google-btn">
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="google"
              className="google-icon"
            />
            Continue with Google
          </button>

          <p className="signup-text">
            Don’t have an account? <span>Sign Up</span>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;