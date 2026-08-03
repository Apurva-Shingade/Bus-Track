import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbars from "./pages/Navbars";
import Sidebar from "./pages/Sidebar";
import AdminDashboard from "./pages/AdminDashboard";
import ManageRoutes from "./pages/ManageRoutes"; 
import AdminContact from "./pages/AdminContact"; 
import PrivateBuses from "./pages/PrivateBuses";// Import AdminContact

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      
      <div className="d-flex min-vh-100 bg-admin-dashboard w-100">
        <Sidebar />

      {/* Application Routes */}
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-routes" element={<ManageRoutes />} /> 
        <Route path="/admin-contact" element={<AdminContact />} /> 
        <Route path="/private-buses" element={<PrivateBuses />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;