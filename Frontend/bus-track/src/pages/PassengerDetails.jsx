import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import axios from "axios";

import gift2 from '../assets/Images/gift2.svg'; 
import logo from '../assets/Images/Bus-track-logo.svg'; 
import "../index.css";

const PrivateBuses = () => {
  const [passengerName, setPassengerName] = useState("");
  const [mobile, setMobile] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const busData = location.state?.selectedBus;

  const [selectedSeat, setSelectedSeat] = useState("");
  const [travelMode, setTravelMode] = useState("travelling");

  const seatLayout = [
    ["1A", "1B", "empty", "1C", "1D"],
    ["2A", "2B", "empty", "2C", "2D"],
    ["3A", "3B", "empty", "3C", "3D"],
    ["4A", "4B", "empty", "4C", "4D"],
    ["5A", "5B", "empty", "5C", "5D"]
  ];

  const savePassenger = async () => {
    try {
      const data = {
        passengerName,
        mobile,
        busName: busData?.busName || "Neeta Travels",
        busNumber: busData?.busNumber || "PVT-PUN-BOM-88",
        from: busData?.from || "Pune",
        to: busData?.to || "Mumbai",
        departureTime: busData?.departureTime || busData?.departure || "07:00 AM",
        seat: selectedSeat,
        travelMode,
        price: busData?.price || 550,
      };

      const res = await axios.post(
        "http://localhost:5000/api/passenger/add",
        data
      );

      const currentUserId = localStorage.getItem('userId') || 'test-user-123';
      await axios.post(
        "http://localhost:5000/api/user-tickets/add",
        {
          userId: currentUserId,
          busNumber: data.busNumber,
          routeName: `${data.from} to ${data.to}`,
          boarding: data.from,
          destination: data.to,
          date: new Date(),
          seats: 1,
          totalAmount: data.price,
          status: 'Upcoming'
        }
      );

      navigate('/digital-pass', { state: { bookingData: res.data.data } });
    } catch (error) {
      console.log(error);
      alert("Failed to save passenger details");
    }
  };

  return (
    <div className="bg-light min-vh-100">
      <Container fluid className="py-4 px-4 px-lg-5">
        <Row className="g-4">
          {/* LEFT PANEL */}
          <Col lg={8} className="d-print-block">
            <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5 bg-white">
              <h3 className="font-poppins fw-bolder text-dark mb-1">Passenger Details & Seat Selection</h3>
                  <p className="font-inter text-secondary fw-bold mb-4">{busData ? `${busData.busName} — ${busData.busNumber}` : "NEETA TRAVELS — PVT-PUN-BOM-88"}</p>

                  <Form>
                    <Form.Group className="mb-4">
                      <Form.Label className="font-poppins fw-bold text-secondary text-085">PASSENGER FULL NAME</Form.Label>
                      <Form.Control
                        value={passengerName}
                        onChange={(e) => setPassengerName(e.target.value)}
                        placeholder="Enter Full Name"
                        className="py-2 bg-light border-0"
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="font-poppins fw-bold text-secondary text-085">MOBILE NUMBER</Form.Label>
                      <Form.Control
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="Enter Mobile Number"
                        className="py-2 bg-light border-0"
                      />
                    </Form.Group>

                    {/* Seat Layout (RedBus Style) */}
                    <Form.Group className="mb-5">
                      <Form.Label className="font-poppins fw-bold text-secondary text-085 d-block mb-3">SELECT YOUR SEAT</Form.Label>
                      <div className="bg-light p-4 rounded-4 border d-inline-block">
                        <div className="mb-4 text-end pe-3">
                          <img src={logo} alt="Driver" style={{ width: '30px', filter: 'brightness(0) opacity(0.5)' }} />
                        </div>
                        {seatLayout.map((row, rowIndex) => (
                          <div key={rowIndex} className="d-flex justify-content-center mb-3">
                            {row.map((seatId, colIndex) => {
                              if (seatId === "empty") {
                                return <div key={`empty-${colIndex}`} style={{ width: '40px' }} className="mx-2"></div>;
                              }
                              
                              const isSelected = selectedSeat === seatId;
                              return (
                                <div 
                                  key={seatId}
                                  onClick={() => setSelectedSeat(seatId)}
                                  className={`mx-2 rounded-2 d-flex align-items-center justify-content-center cur-pointer fw-bold font-poppins transition-all`}
                                  style={{ 
                                    width: '45px', 
                                    height: '45px', 
                                    border: isSelected ? '2px solid #dc3545' : '1px solid #ccc',
                                    backgroundColor: isSelected ? '#dc3545' : 'white',
                                    color: isSelected ? 'white' : '#555',
                                    boxShadow: isSelected ? '0 4px 8px rgba(220,53,69,0.3)' : 'none'
                                  }}
                                >
                                  {seatId}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </Form.Group>

                    {/* Safety Portal Settings */}
                    <Form.Group className="mb-4">
                      <Form.Label className="font-poppins fw-bold text-secondary text-085">SAFETY PORTAL SETTINGS</Form.Label>
                      <div className="bg-light p-3 rounded-3 border">
                        <div className="d-flex align-items-start">
                          <Form.Check type="checkbox" checked readOnly className="me-3 mt-1 text-danger" />
                          <div>
                            <div className="fw-bold font-poppins text-dark">Enable 1-Click WhatsApp Live Status</div>
                            <div className="font-inter text-secondary text-085">Automated telemetry location sync to family contacts during delays.</div>
                          </div>
                        </div>
                      </div>
                    </Form.Group>

                    {/* Traveller Declaration */}
                    <Form.Group className="mb-4">
                      <Form.Label className="font-poppins fw-bold text-secondary text-085">COMMUTER INTENT DECLARATION</Form.Label>
                      <Row className="g-3">
                        <Col md={6}>
                          <div className={`p-3 rounded-3 border cur-pointer d-flex align-items-center ${travelMode === "travelling" ? "border-danger bg-danger bg-opacity-10 text-danger fw-bold" : "bg-light text-secondary"}`} onClick={() => setTravelMode("travelling")}>
                            <Form.Check type="radio" checked={travelMode === "travelling"} readOnly className="me-2" />
                            <span>Travelling (Share GPS)</span>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className={`p-3 rounded-3 border cur-pointer d-flex align-items-center ${travelMode === "waiting" ? "border-danger bg-danger bg-opacity-10 text-danger fw-bold" : "bg-light text-secondary"}`} onClick={() => setTravelMode("waiting")}>
                            <Form.Check type="radio" checked={travelMode === "waiting"} readOnly className="me-2" />
                            <span>Waiting at Terminal</span>
                          </div>
                        </Col>
                      </Row>
                    </Form.Group>

                    {/* Reward Box */}
                    <div className="bg-warning bg-opacity-25 border border-warning rounded-3 p-3 text-dark font-inter">
                      <div className="fw-bold mb-1">
                        <img src={gift2} alt="share" style={{ width: '16px', height: '16px', objectFit: 'contain' }} className="me-2" />
                        Infinite Scalability Reward Activated
                      </div>
                      <div className="text-085">Declaring 'Travelling' and broadcasting GPS points replaces expensive infrastructure hardware. You will gain <strong>20 Points.</strong></div>
                    </div>
                  </Form>
            </Card>
          </Col>

          {/* RIGHT PANEL (Summary) */}
          <Col lg={4} className="d-print-none">
            <Card className="border-0 shadow-sm rounded-4 p-4 sticky-top bg-white" style={{ top: '100px' }}>
              <h5 className="font-poppins fw-bolder mb-4 text-dark">Reservation Summary</h5>
              
              <div className="bg-light p-3 rounded-3 mb-4 border">
                <small className="font-poppins fw-bold text-secondary text-075">ROUTE CHAIN</small>
                <h6 className="fw-bold font-inter mt-1 mb-2">{busData ? `${busData.from} ➜ ${busData.to}` : "Pune ➜ Mumbai"}</h6>
                <div className="font-inter text-secondary text-085 mb-2">Seat Selection: <span className="fw-bold text-dark">{selectedSeat || "None selected"}</span></div>
                <small className="font-inter text-danger fw-bold">{busData ? busData.departureTime || busData.departure : "07:00 AM"}</small>
              </div>

              <h6 className="font-poppins fw-bold text-dark mb-3">Transit Points Wallet</h6>
              <div className="d-flex justify-content-between font-inter text-085 mb-2">
                <span className="text-secondary">Current Balance</span>
                <strong className="text-dark">240 Pts</strong>
              </div>
              <div className="d-flex justify-content-between font-inter text-085 mb-2">
                <span className="text-secondary">Redemption Cost</span>
                <strong className="text-danger">-50 Pts</strong>
              </div>
              <div className="d-flex justify-content-between font-inter text-085 mb-3">
                <span className="text-secondary">Data Rebate (Incentivized)</span>
                <strong className="text-success">+20 Pts</strong>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between font-inter mb-4">
                <strong className="text-dark">Net Wallet Balance</strong>
                <strong className="text-warning-custom fs-5">210 Pts</strong>
              </div>

              <div className="bg-dark text-white p-3 rounded-3 mb-4 text-center font-inter text-080">
                <div className="mb-1">Prefer Standard Checkout?</div>
                <strong className="fs-5 text-success">Pay ₹{busData ? busData.price : "550"} Cash</strong>
              </div>

              <Button
                variant="danger"
                className="w-100 py-3 font-poppins fw-bold rounded-3 shadow-sm"
                onClick={savePassenger}
                disabled={!passengerName || !mobile || !selectedSeat}
              >
                Confirm & Generate Digital Pass
              </Button>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* FOOTER SECTION */}
      <footer className="footer-main mt-5">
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

export default PrivateBuses;