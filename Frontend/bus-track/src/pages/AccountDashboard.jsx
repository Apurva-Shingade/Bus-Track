import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';


import editProfile from "../assets/Images/editprofilr.svg";
import wallet from "../assets/Images/wallet.svg";
import feedback from "../assets/Images/feedback.svg";
import admin from "../assets/Images/admin.svg";

const AccountDashboard = () => {
  return (
    <Container fluid className="py-5 px-4 px-lg-5 min-vh-100" style={{ backgroundColor: '#e5e6e5' }}>
      
      <div className="mb-5 text-center">
        <h3 className="font-poppins fw-bolder text-dark mb-1">My Account</h3>
        <p className="font-inter text-secondary text-085 m-0">Manage your profile, wallet, and settings</p>
      </div>

      <Row className="justify-content-center">
        <Col lg={8} md={10}>
          
          {/* TOP SECTION: User Profile Summary */}
          <Card className="border-0 shadow-sm rounded-4 mb-4 p-4 p-lg-5 text-center">
            <div className="avatar-circle-lg mx-auto mb-3 font-poppins fw-bolder">
              G
            </div>
            <h4 className="font-poppins fw-bolder text-dark mb-1">Gaurav Gawande</h4>
            <p className="font-inter text-secondary text-090 mb-3">+91 98765 43210</p>
            <div>
              <Badge bg="danger" className="font-poppins text-080 px-4 py-2 rounded-pill">
                Verified Commuter
              </Badge>
            </div>
          </Card>

          {/* MIDDLE SECTION: Navigation Features Grid */}
          <Row className="g-4 mb-4">
            
            {/* Edit Profile Route */}
            <Col md={6}>
              <Card as={Link} to="/edit-profile" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box bg-opacity-10 text-danger-custom me-3 fs-4">
                    <img
                                        src={editProfile}
                                        alt="Edit Profile"
                                        className="feature-image"
                                      />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Edit Profile</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Update your personal information, address, and profile picture.
                </p>
              </Card>
            </Col>

            {/* Transit Wallet Route */}
            <Col md={6}>
              <Card as={Link} to="/wallet" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box bg-opacity-20 text-success me-3 fs-4">
                     <img
                                        src={wallet}
                                        alt="Transit Wallet"
                                        className="feature-image"
                                      />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Transit Wallet</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Check your points balance, redeem passes, and view transactions.
                </p>
              </Card>
            </Col>

            {/* Feedback Route */}
            <Col md={6}>
              <Card as={Link} to="/feedback" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box  bg-opacity-10 text-primary me-3 fs-4">
                     <img
                                        src={feedback}
                                        alt="Feedback & Support"
                                        className="feature-image"
                                      />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Feedback & Support</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Share your experience, report issues, and help us improve the platform.
                </p>
              </Card>
            </Col>

            {/* Admin Dashboard Route */}
            <Col md={6}>
              <Card as={Link} to="/admin-login" className="account-feature-card h-100 border-0 shadow-sm rounded-4 text-decoration-none p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="feature-icon-box text-white me-3 fs-4">
                     <img
                                        src={admin}
                                        alt="Admin Dashboard"
                                        className="feature-image"
                                      />
                  </div>
                  <h5 className="font-poppins fw-bold text-dark m-0">Admin Dashboard</h5>
                </div>
                <p className="font-inter text-secondary text-085 m-0">
                  Restricted access portal for system oversight and fleet management.
                </p>
              </Card>
            </Col>

          </Row>

          {/* BOTTOM SECTION: Logout Button */}
          <Button 
            as={Link} 
            to="/login" 
            className="btn-custom-red w-40  font-poppins fw-bold rounded-4 shadow-sm text-white border-0" style={{ marginLeft: '350px' }}
          >
            Sign Out / Switch Account
          </Button>

        </Col>
      </Row>
    </Container>
  );
};

export default AccountDashboard;