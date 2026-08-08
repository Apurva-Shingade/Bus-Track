import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import editProfile from "../assets/Images/editprofilr.svg";
import wallet from "../assets/Images/wallet.svg";
import commuter from "../assets/Images/commuter.svg";
import clock from "../assets/Images/clock.svg";
import logo from '../assets/Images/Bus-track-logo.svg';
import { useUser } from '../context/UserContext';

const AccountDashboard = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');
  const { userProfile } = useUser();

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
    localStorage.removeItem('staffId');
    localStorage.removeItem('adminId');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <div className="bg-offwhite min-vh-100 d-flex flex-column justify-content-between" style={{ backgroundColor: '#e5e6e5' }}>
      <Container fluid className="py-5 px-4 px-lg-5">
        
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
                  {userProfile?.profileImage ? (
                    <img 
                      src={userProfile.profileImage} 
                      alt="Profile" 
                      className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center shadow-sm object-fit-cover"
                      style={{ width: '70px', height: '70px' }} 
                    />
                  ) : (
                    <div 
                      className="avatar-circle-lg mx-auto mb-3 font-poppins fw-bolder bg-danger text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                      style={{ width: '70px', height: '70px', fontSize: '1.8rem' }}
                    >
                      {userProfile?.initial || userData.initial || 'U'}
                    </div>
                  )}
                  <h4 className="font-poppins fw-bolder text-dark mb-1">
                    {userProfile?.name || userData.name || 'Commuter'}
                  </h4>
                  <p className="font-inter text-secondary text-090 mb-3">
                    {userProfile?.mobileNumber || userData.mobileNumber ? `+91 ${userProfile?.mobileNumber || userData.mobileNumber}` : ''}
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
              
              {/* Edit Profile */}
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

              {/* Transit Wallet */}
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

              {/* My Bookings */}
              <Col md={6}>
                <Card as={Link} to="/my-tickets" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4 bg-white">
                  <div className="d-flex align-items-center mb-3">
                    <div className="feature-icon-box me-3">
                      <img src={commuter} alt="My Bookings" className="feature-image" />
                    </div>
                    <h5 className="font-poppins fw-bold text-dark m-0">My Bookings</h5>
                  </div>
                  <p className="font-inter text-secondary text-085 m-0">
                    View active transit passes, bus ticket receipts, and travel details.
                  </p>
                </Card>
              </Col>

              {/* Transaction Statement */}
              <Col md={6}>
                <Card as={Link} to="/wallet-history" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4 bg-white">
                  <div className="d-flex align-items-center mb-3">
                    <div className="feature-icon-box me-3">
                      <img src={clock} alt="Transaction Statement" className="feature-image" />
                    </div>
                    <h5 className="font-poppins fw-bold text-dark m-0">Transaction Statement</h5>
                  </div>
                  <p className="font-inter text-secondary text-085 m-0">
                    Complete statement of transit points earned, pass redemptions, and activity.
                  </p>
                </Card>
              </Col>

            </Row>

            <div className="text-center mb-5">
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

      {/* Footer Section */}
      <footer className="footer-main">
        <Container fluid className="px-5">
          <Row className="mb-5">
            
            <Col lg={4} md={12} className="mb-5 mb-lg-0">
              <div className="d-flex align-items-center mb-3">
                <img src={logo} alt="Bus Mini Graphic" style={{ height: '55px', marginRight: '10px' }} />
              </div>
              <p className="text-secondary text-georgia" style={{ lineHeight: '1.6', maxWidth: '280px' }}>
                A crowd-powered, real-time bus tracking platform. Turning passengers into infrastructure.
              </p>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 className="fw-bolder text-white mb-4" style={{ letterSpacing: '0.5px' }}>PLATFORM</h6>
              <div className="d-flex flex-column gap-3 text-georgia">
                <Link to="/track" className="link-no-decor text-secondary">Track Live</Link>
                <Link to="/routes" className="link-no-decor text-secondary">Routes</Link>
                <Link to="/book-bus" className="link-no-decor text-secondary">Book Bus</Link>
                <Link to="/wallet" className="link-no-decor text-secondary">Transit Points</Link>
              </div>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 className="fw-bolder text-white mb-4" style={{ letterSpacing: '0.5px' }}>ACCOUNT</h6>
              <div className="d-flex flex-column gap-3 text-georgia">
                <Link to="/signup" className="link-no-decor text-secondary">User Registration</Link>
                
                <Link to="/admin-login" className="link-no-decor text-secondary">Admin Login</Link>
                
              </div>
            </Col>

            <Col lg={2} md={4} xs={6}>
              <h6 className="fw-bolder text-white mb-4" style={{ letterSpacing: '0.5px' }}>COMPANY</h6>
              <div className="d-flex flex-column gap-3 text-georgia">
                <Link to="/about" className="link-no-decor text-secondary">About</Link>
                <Link to="/privacy" className="link-no-decor text-secondary">Privacy Policy</Link>
                <Link to="/terms" className="link-no-decor text-secondary">Terms of Service</Link>
                <Link to="/contact" className="link-no-decor text-secondary">Contact</Link>
              </div>
            </Col>
          </Row>

          <div className="pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center text-secondary text-georgia" style={{ borderTop: '1px solid #222222' }}>
            <div className="mb-3 mb-md-0">
              © 2026 BUS TRACK · G.P. Khamgaon
            </div>
            <div className="d-flex gap-4">
              <Link to="/privacy" className="link-no-decor text-secondary">Privacy Policy</Link>
              <Link to="/terms" className="link-no-decor text-secondary">Terms of Service</Link>
              <Link to="/contact" className="link-no-decor text-secondary">Contact</Link>
            </div>
          </div>

        </Container>
      </footer>
    </div>
  );
};

export default AccountDashboard;