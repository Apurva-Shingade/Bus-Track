import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Layout Component
import Navbars from "./pages/Navbars";

// Core Pages
import Home from "./pages/Home";
import RoutesPage from "./pages/Routes";
import Track from "./pages/Track";
import Contact from "./pages/Contact"; // <-- NEW IMPORT

// Auth & Registration Pages
import UserRegistration from "./pages/UserRegistration";
import StaffRegistration from "./pages/StaffRegistration";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import Logout from "./pages/Logout"; // <-- ADDED LOGOUT

// Tracking & Booking Pages
import LiveTrackerGovt from "./pages/LiveTrackerGovt";
import LiveTrackerPrivate from "./pages/LiveTrackerPrivate";
import PrivateBooking from "./pages/PrivateBooking";
import PassengerDetails from "./pages/PassengerDetails";
import DigitalPass from "./pages/DigitalPass";

// Account & Dashboard Sub-Pages
import AccountDashboard from "./pages/AccountDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import EditProfile from "./pages/EditProfile";
import TransitWallet from "./pages/TransitWallet";
import WalletHistory from './pages/WalletHistory';
import UserTickets from './pages/UserTickets';

// Helper component to auto-scroll page to top on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      {/* Scroll helper */}
      <ScrollToTop />

      {/* Main Persistent Navigation Bar */}
      <Navbars />

      {/* Application Routes */}
      <Routes>
        {/* Main Navigation Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/routes" element={<RoutesPage />} />
        <Route path="/track" element={<Track />} />
        <Route path="/contact" element={<Contact />} /> {/* <-- NEW ROUTE */}

        {/* User & Staff Authentication */}
        <Route path="/login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/logout" element={<Logout />} />
        
        {/* Registration Paths */}
        <Route path="/signup" element={<UserRegistration />} />
        <Route path="/staff-registration" element={<StaffRegistration />} />

        {/* Live GPS Trackers & Booking */}
        <Route path="/book-bus" element={<PrivateBooking />} /> 
        <Route path="/live-tracker" element={<LiveTrackerGovt />} />
        <Route path="/tracker-govt" element={<LiveTrackerGovt />} />
        <Route path="/tracker-private" element={<LiveTrackerPrivate />} />
        <Route path="/private-buses" element={<PassengerDetails />} />
        <Route path="/checkout" element={<PassengerDetails />} />
        <Route path="/digital-pass" element={<DigitalPass />} />

        {/* Account & Dashboards */}
        <Route path="/account" element={<AccountDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/staff-dashboard" element={<StaffDashboard />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/wallet" element={<TransitWallet />} />
        <Route path="/wallet-history" element={<WalletHistory />} />
        <Route path="/my-tickets" element={<UserTickets />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;