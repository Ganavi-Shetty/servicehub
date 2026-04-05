import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import Booking from "./pages/Booking";
import ProviderDashboard from "./pages/ProviderDashboard";
import Payment from "./pages/Payment";
import MyBookings from "./pages/MyBookings";  

// ✅ ADD THESE TWO LINES
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/book/:serviceName" element={<Booking />} />
        <Route path="/provider-dashboard" element={<ProviderDashboard />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Routes>

      {/* ✅ ADD THIS LINE (VERY IMPORTANT) */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      
    </BrowserRouter>
  );
}

export default App;