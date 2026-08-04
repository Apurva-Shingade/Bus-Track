import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./pages/Sidebar";
import AdminDashboard from "./pages/AdminDashboard";
import ManageRoutes from "./pages/ManageRoutes"; 
import AdminContact from "./pages/AdminContact"; 
import PrivateBuses from "./pages/PrivateBuses";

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

        {/* Main Content Area */}
        <div className="flex-grow-1" style={{ marginLeft: '250px' }}>
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/manage-routes" element={<ManageRoutes />} /> 
            <Route path="/admin-contact" element={<AdminContact />} /> 
            <Route path="/private-buses" element={<PrivateBuses />} />
            <Route path="/dashboard/private-booking" element={<PrivateBuses />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;