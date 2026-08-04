import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear all potential session data across the frontend app
    localStorage.removeItem('userId');
    localStorage.removeItem('staffId');
    localStorage.removeItem('adminId');
    localStorage.removeItem('token');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('role');
    
    // Redirect to home page
    navigate('/');
  }, [navigate]);

  return null;
};

export default Logout;
