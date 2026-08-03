import React from 'react';
import { Container, Row, Col, Button, Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import logo from '../assets/Images/Bus-track-logo.svg';
import clock from '../assets/Images/clock.svg';
import crowd from '../assets/Images/crowd.svg';
import explore from '../assets/Images/explore.svg';
import gps from '../assets/Images/gps.svg';
import points from '../assets/Images/points.svg';
import share from '../assets/Images/share.svg';
import staff from '../assets/Images/staff.svg';
import track from '../assets/Images/track.svg';
import commuter from '../assets/Images/commuter.svg';

const Track = () => {
  return (
    <div className=" min-vh-100" style={{ backgroundColor: '#e8e5e5' }}>
      <div className="top-border-line"></div>

      {/* Breadcrumbs */}
      <Container fluid className="px-5 py-3">
        <div className="text-secondary fs-6 font-inter">
          <Link to="/" className="link-no-decor text-secondary">Home</Link> &rsaquo; <span className="text-danger fw-bold">Select Fleet</span>
        </div>
      </Container>

      <Container className="py-4">
        {/* Header Section */}
        <div className="text-center mb-4">
          <h2 className="fw-bolder text-dark heading-title font-poppins">
            Which fleet are you tracking today?
          </h2>
          <p className="text-secondary fs-5 font-inter">
            Select your preferred transport network to view live locations
          </p>
        </div>

        {/* Transit Points Pill */}
        <div className="d-flex justify-content-center mb-5">
          <div className="bg-white rounded-pill shadow-sm d-inline-flex align-items-center p-2 px-4 border border-light">
            <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center me-3 fw-bold tp-avatar font-poppins">
              TP
            </div>
            <div className="text-start">
              <div className="d-flex align-items-center gap-2 mb-1 font-inter">
                <span className="fw-bold text-dark text-095">Transit Points Balance:</span>
                <span className="text-danger fw-bolder fs-5 font-poppins">240 pts</span>
              </div>
              <div className="text-secondary text-080 font-georgia">
                Share location to earn more · Redeem for free passes
              </div>
            </div>
          </div>
        </div>

        {/* Main Selection Cards */}
        <div className="position-relative mb-5 cards-container">
          
          <div className="position-absolute top-50 start-50 translate-middle bg-white rounded-circle shadow-sm d-none d-lg-flex align-items-center justify-content-center fw-bold text-secondary or-divider font-poppins z-10">
            OR
          </div>

          <Row className="g-4">
            
            {/* Government Buses Card */}
            <Col lg={6}>
              <Card className="custom-card overflow-hidden h-100 border border-light shadow-sm transition-hover">
                <div className="bg-red-section position-relative d-flex flex-column align-items-center justify-content-center py-5">
                  <Badge className="bg-white bg-opacity-25 text-white px-3 py-2 position-absolute top-0 mt-4 rounded-pill badge-custom font-poppins border border-white border-opacity-25">
                    PUBLIC TRANSIT
                  </Badge>
                  <div className="rounded-circle bg-white bg-opacity-25 d-flex align-items-center justify-content-center mt-3 position-relative image-circle-lg">
                    <img src={commuter} alt="Government Bus" className="icon-lg-white" />
                  </div>
                </div>

                <Card.Body className="p-5 bg-white text-center">
                  <h3 className="fw-bolder text-dark mb-2 font-poppins">Government Buses</h3>
                  <p className="text-secondary mb-4 text-095 font-inter">MSRTC, Shivneri, and PMT City Networks</p>

                  <div className="text-start mb-5">
                    <div className="d-flex align-items-start mb-4">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={gps} alt="GPS" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Tier 1 Staff Telemetry</div>
                        <div className="text-secondary text-085 font-georgia">Authoritative live GPS from official drivers</div>
                      </div>
                    </div>

                    <div className="d-flex align-items-start mb-4">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={crowd} alt="Crowd" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Live Crowd Status</div>
                        <div className="text-secondary text-085 font-georgia">Know if the bus is Empty, Moderate, or Full</div>
                      </div>
                    </div>

                    <div className="d-flex align-items-start mb-4">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={clock} alt="Clock" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Real-Time ETAs</div>
                        <div className="text-secondary text-085 font-georgia">Accurate arrival predictions for every stop</div>
                      </div>
                    </div>

                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={track} alt="Track" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Integrated Dashboard</div>
                        <div className="text-secondary text-085 font-georgia">Search routes or broadcast your location</div>
                      </div>
                    </div>
                  </div>

                  <Button as={Link} to="/tracker-govt" variant="dark" className="w-100 py-3 rounded-3 fw-bold fs-5 font-poppins shadow-sm">
                    Track Government Buses &rarr;
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Private Buses Card */}
            <Col lg={6}>
              <Card className="custom-card overflow-hidden h-100 border border-light shadow-sm transition-hover">
                <div className="bg-dark-section position-relative d-flex flex-column align-items-center justify-content-center py-5">
                  <Badge className="bg-danger px-3 py-2 position-absolute top-0 mt-4 rounded-pill badge-custom font-poppins">
                    PRIVATE PARTNERS
                  </Badge>
                  <div className="rounded-circle bg-white bg-opacity-10 d-flex align-items-center justify-content-center mt-3 image-circle-lg">
                    <img src={staff} alt="Private Operators" className="icon-lg-white" style={{ filter: 'brightness(0) invert(1)' }} />
                  </div>
                </div>

                <Card.Body className="p-5 bg-white text-center">
                  <h3 className="fw-bolder text-dark mb-2 font-poppins">Private Buses</h3>
                  <p className="text-secondary mb-4 text-095 font-inter">Verified Commercial Fleet Operators</p>

                  <div className="text-start mb-5">
                    <div className="d-flex align-items-start mb-4">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={explore} alt="Explore" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Premium Operators</div>
                        <div className="text-secondary text-085 font-georgia">Track Neeta, VRL, Prasanna Purple & more</div>
                      </div>
                    </div>

                    <div className="d-flex align-items-start mb-4">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={share} alt="Crowdsourced" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Crowdsourced Network</div>
                        <div className="text-secondary text-085 font-georgia">Tier 2 GPS data driven by fellow passengers</div>
                      </div>
                    </div>

                    <div className="d-flex align-items-start mb-4">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={points} alt="Points" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Earn High Rewards</div>
                        <div className="text-secondary text-085 font-georgia">Gain +20 pts for verifying private routes</div>
                      </div>
                    </div>

                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1 d-flex align-items-center justify-content-center">
                        <img src={track} alt="Amenities" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark text-095 font-inter">Bus Amenities</div>
                        <div className="text-secondary text-085 font-georgia">View Sleeper, AC, and Multi-Axle details</div>
                      </div>
                    </div>
                  </div>

                  <Button as={Link} to="/tracker-private" className="btn btn-danger w-100 py-3 rounded-3 fw-bold fs-5 font-poppins shadow-sm">
                    Track Private Buses &rarr;
                  </Button>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </div>

        <div className="text-center mb-5">
          <div className="text-secondary mb-2 text-095 font-inter">
            You can switch fleets easily from inside the dashboard view
          </div>
          <div className="text-secondary text-085 font-georgia">
            🔒 Location shared only while you're active - Stops automatically on tab close
          </div>
        </div>
      </Container>

      {/* Footer Section */}
      <footer className="footer-main">
        <Container fluid className="px-5">
          <Row className="mb-5">
            <Col lg={4} md={12} className="mb-5 mb-lg-0">
              <div className="d-flex align-items-center mb-3">
                <img src={logo} alt="Bus Mini Graphic" className="footer-logo" />
              </div>
              <p className="text-secondary footer-desc font-georgia">
                A crowd-powered, real-time bus tracking platform. Turning passengers into infrastructure.
              </p>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 className="fw-bolder text-white mb-4 footer-heading font-poppins">PLATFORM</h6>
              <div className="d-flex flex-column gap-3 font-inter">
                <Link to="/track" className="link-no-decor text-secondary">Track Live</Link>
                <Link to="/routes" className="link-no-decor text-secondary">Routes</Link>
                <Link to="/book-bus" className="link-no-decor text-secondary">Book Bus</Link>
                <Link to="/wallet" className="link-no-decor text-secondary">Transit Points</Link>
              </div>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 className="fw-bolder text-white mb-4 footer-heading font-poppins">ACCOUNT</h6>
              <div className="d-flex flex-column gap-3 font-inter">
                <Link to="/signup" className="link-no-decor text-secondary">User Registration</Link>
                <Link to="/staff-registration" className="link-no-decor text-secondary">Staff Registration</Link>
                <Link to="/admin-login" className="link-no-decor text-secondary">Admin Login</Link>
                <Link to="/staff-login" className="link-no-decor text-secondary">Staff Login</Link>
              </div>
            </Col>

            <Col lg={2} md={4} xs={6}>
              <h6 className="fw-bolder text-white mb-4 footer-heading font-poppins">COMPANY</h6>
              <div className="d-flex flex-column gap-3 font-inter">
                <Link to="/about" className="link-no-decor text-secondary">About</Link>
                <Link to="/privacy" className="link-no-decor text-secondary">Privacy Policy</Link>
                <Link to="/terms" className="link-no-decor text-secondary">Terms of Service</Link>
                <Link to="/contact" className="link-no-decor text-secondary">Contact</Link>
              </div>
            </Col>
          </Row>

          <div className="pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center text-secondary footer-bottom font-georgia">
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

export default Track;