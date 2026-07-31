import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import editProfile from "../assets/Images/editprofilr.svg";
import wallet from "../assets/Images/wallet.svg";
import feedback from "../assets/Images/feedback.svg";
import admin from "../assets/Images/admin.svg";

const AccountDashboard = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  const [userData, setUserData] = useState({
    name: '',
    mobileNumber: '',
    initial: 'U'
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5000/api/user-dashboard/profile/${userId}`);
        if (res.data.success) {
          setUserData(res.data.data);
        }
      } catch (err) {
        setError('Could not load user profile details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [userId]);

  const handleSignOut = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Container fluid className="py-5 px-4 px-lg-5 min-vh-100" style={{ backgroundColor: '#e5e6e5' }}>
      
      <div className="mb-5 text-center">
        <h3 className="font-poppins fw-bolder text-dark mb-1">My Account</h3>
        <p className="font-inter text-secondary text-085 m-0">Manage your profile, wallet, and settings</p>
      </div>

      <Row className="justify-content-center">
        <Col lg={8} md={10}>
          
          {error && (
            <Alert variant="danger" className="font-poppins text-085 rounded-3 mb-4">
              {error}
            </Alert>
          )}

          <Card className="border-0 shadow-sm rounded-4 mb-4 p-4 p-lg-5 text-center bg-white">
            {loading ? (
              <div className="py-3">
                <Spinner animation="border" variant="danger" />
                <p className="font-inter text-secondary text-085 mt-2 mb-0">Loading account...</p>
              </div>
            ) : (
              <>
                <div 
                  className="avatar-circle-lg mx-auto mb-3 font-poppins fw-bolder bg-danger text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                  style={{ width: '70px', height: '70px', fontSize: '1.8rem' }}
                >
                  {userData.initial || 'U'}
                </div>
                <h4 className="font-poppins fw-bolder text-dark mb-1">
                  {userData.name || 'Commuter'}
                </h4>
                <p className="font-inter text-secondary text-090 mb-3">
                  {userData.mobileNumber ? `+91 ${userData.mobileNumber}` : ''}
                </p>
                <div>
                  <Badge bg="danger" className="font-poppins text-080 px-4 py-2 rounded-pill">
                    Verified Commuter
                  </Badge>
                </div>
              </>
            )}
          </Card>

          <Row className="g-4 mb-4">
            <Col md={6}>
              <Card as={Link} to="/edit-profile" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4 bg-white">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box me-3">
                    <img src={editProfile} alt="Edit Profile" className="feature-image" />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Edit Profile</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Update your personal information, address, and profile picture.
                </p>
              </Card>
            </Col>

            <Col md={6}>
              <Card as={Link} to="/wallet" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4 bg-white">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box me-3">
                    <img src={wallet} alt="Transit Wallet" className="feature-image" />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Transit Wallet</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Check your points balance, redeem passes, and view transactions.
                </p>
              </Card>
            </Col>

            <Col md={6}>
              <Card as={Link} to="/feedback" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4 bg-white">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box me-3">
                    <img src={feedback} alt="Feedback & Support" className="feature-image" />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Feedback & Support</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Share your experience, report issues, and help us improve the platform.
                </p>
              </Card>
            </Col>

            <Col md={6}>
              <Card as={Link} to="/admin-login" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4 bg-white">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box me-3">
                    <img src={admin} alt="Admin Dashboard" className="feature-image" />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Admin Dashboard</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Restricted access portal for system oversight and fleet management.
                </p>
              </Card>
            </Col>
          </Row>

          <div className="text-center">
            <Button 
              onClick={handleSignOut}
              className="btn-custom-red px-5 py-3 font-poppins fw-bold rounded-4 shadow-sm text-white border-0"
            >
              Sign Out / Switch Account
            </Button>
          </div>

        </Col>
      </Row>
    </Container>
  );
};

export default AccountDashboard;