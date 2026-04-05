import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import logo from "./logo.png";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  // 🔥 Sync both Firebase + Local user
  useEffect(() => {
    // Firebase user
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        // fallback to localStorage
        const local = JSON.parse(localStorage.getItem("user"));
        setUser(local);
      }
    });

    // ALSO check localStorage manually
    const local = JSON.parse(localStorage.getItem("user"));
    if (local) setUser(local);

    return () => unsubscribe();
  }, []);

  // 🚪 Logout
  const handleLogout = async () => {
    try {
      await signOut(auth); // firebase logout (safe even if not logged in)

      localStorage.removeItem("user");

      setUser(null); // 🔥 update instantly

      navigate("/login");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo" onClick={() => navigate("/")}>
        <img src={logo} alt="logo" />
        <span>ServiceHub</span>
      </div>

      {/* LINKS */}
      <ul className="nav-links">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/services")}>Services</li>
        <li onClick={() => navigate("/about")}>About</li>
        <li onClick={() => navigate("/contact")}>Contact</li>
      </ul>

      {/* BUTTONS */}
      <div className="nav-buttons">

        {!user ? (
          <>
            <button className="login-btn" onClick={() => navigate("/login")}>
              Log In
            </button>

            <button className="start-btn" onClick={() => navigate("/signup")}>
              Get Started
            </button>
          </>
        ) : (
          <>
            <span className="user-name">
              {user.displayName || user.email || "User"}
            </span>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;