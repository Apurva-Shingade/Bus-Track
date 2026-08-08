import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(null);
  
  const refreshUser = async () => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      try {
        const res = await axios.get(`http://localhost:5000/api/user/profile/${userId}`);
        if (res.data.success) {
          const user = res.data.data;
          setUserProfile({
            name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'User',
            initial: (user.firstName || 'U').charAt(0).toUpperCase(),
            profileImage: user.profileImage ? `http://localhost:5000${user.profileImage}` : null,
            mobileNumber: user.mobileNumber || ''
          });
        }
      } catch (err) {
        console.error("Error fetching user profile details", err);
      }
    } else {
      setUserProfile(null);
    }
  };

  useEffect(() => {
    // Listen for storage changes in case of cross-tab login/logout
    const handleStorageChange = () => refreshUser();
    window.addEventListener('storage', handleStorageChange);
    
    // Initial fetch
    refreshUser();

    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <UserContext.Provider value={{ userProfile, refreshUser, setUserProfile }}>
      {children}
    </UserContext.Provider>
  );
};
