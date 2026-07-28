import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbars from "./pages/Navbars";
import AdminDashboard from "./pages/AdminDashboard";
import ManageRoutes from "./pages/ManageRoutes"; 

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      
      {/* Admin Navbar */}
      <Navbars />

      {/* Application Routes */}
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-routes" element={<ManageRoutes />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;