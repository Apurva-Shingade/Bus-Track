import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button, InputGroup, Badge } from "react-bootstrap";
import axios from "axios";

// Local SVG image imports from assets/Images
import explore from "../assets/Images/explore.svg";
import clock from "../assets/Images/clock.svg";
import wallet from "../assets/Images/wallet.svg";
import BusLogo from "../assets/Images/BusLogo.svg";
import share from "../assets/Images/share.svg";
import points from "../assets/Images/points.svg";
import logo from '../assets/Images/Bus-track-logo.svg';
import "../index.css";

const PrivateBooking = () => {
  const navigate = useNavigate();

  const [buses, setBuses] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [journeyDate, setJourneyDate] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/private-booking")
      .then((res) => {
        console.log(res.data);   
        setBuses(res.data.data || []);
      })
      .catch((err) => console.log(err));
  }, []);

  const searchBuses = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/private-booking/search",
      {
        from,
        to,
        journeyDate,
      }
    );
    console.log("Search Response:", res.data);
    setBuses(res.data.data);
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="bg-light min-vh-100">
      <Container fluid className="py-4 px-4 px-lg-5">
        <Row className="g-4">
          
          {/* LEFT PANEL - Search & Wallet */}
          <Col lg={4}>
            <Card className="shadow-sm border-0 mb-4 p-4 rounded-4 bg-white">
              <h3 className="fw-bold font-poppins text-dark m-0">Private Bus Booking</h3>
              <p className="text-muted font-inter mb-4 mt-1 text-085">Multi-Modal Private Operator Network</p>

              <Form>
                {/* FROM INPUT */}
                <Form.Group className="mb-3 position-relative">
                  <Form.Label className="font-poppins fw-bold text-secondary text-075">From</Form.Label>
                  <InputGroup>
                    <InputGroup.Text className="bg-white border-end-0 pe-1">
                      <img src={explore} alt="From" style={{ width: '18px', height: '18px' }} />
                    </InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="Enter source city..."
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      className="border-start-0 py-2 font-inter fw-bold shadow-none"
                    />
                  </InputGroup>
                  
                  {/* SWAP ICON */}
                  <div className="swap-btn-circle shadow-sm border border-white border-2">
                    <span className="text-white" style={{ transform: 'rotate(90deg)', display: 'inline-block', fontSize: '0.8rem' }}>⇄</span>
                  </div>
                </Form.Group>

                {/* TO INPUT */}
                <Form.Group className="mb-3">
                  <Form.Label className="font-poppins fw-bold text-secondary text-075">To</Form.Label>
                  <InputGroup>
                    <InputGroup.Text className="bg-white border-end-0 pe-1">
                      <img src={explore} alt="To" style={{ width: '18px', height: '18px' }} />
                    </InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="Enter destination city..."
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      className="border-start-0 py-2 font-inter shadow-none"
                    />
                  </InputGroup>
                </Form.Group>

                {/* DATE INPUT */}
                <Form.Group className="mb-4">
                  <Form.Label className="font-poppins fw-bold text-secondary text-075">Journey Date</Form.Label>
                  <InputGroup>
                    <InputGroup.Text className="bg-white border-end-0 pe-1">
                      <img src={clock} alt="Date" style={{ width: '18px', height: '18px' }} />
                    </InputGroup.Text>
                    <Form.Control
                      type="date"
                      value={journeyDate}
                      onChange={(e) => setJourneyDate(e.target.value)}
                      className="border-start-0 py-2 font-inter shadow-none"
                    />
                  </InputGroup>
                </Form.Group>
              </Form>

              {/* WALLET CARD */}
              <Card className="bg-dark text-white rounded-3 mb-4 border-0 shadow-sm overflow-hidden">
                <Card.Body className="p-4 position-relative">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <small className="font-poppins text-white text-opacity-75 fw-bold text-075" style={{ letterSpacing: '0.5px' }}>YOUR WALLET BALANCE</small>
                  </div>
                  <h2 className="fw-bolder m-0 d-flex align-items-baseline gap-2 font-poppins">
                    240 <span className="fs-6 text-warning-custom">PTS</span>
                  </h2>
                  <div className="text-white mt-1 font-inter fw-bold text-090 mb-1">4 Travel Passes</div>
                  <small className="text-white text-opacity-75 font-inter text-075">50 pts = 1 Pass</small>
                </Card.Body>
              </Card>

              {/* SEARCH BUTTON */}
           <Button
  type="button"
  variant="danger"
  className="w-100 py-3 fw-bold font-poppins shadow-sm rounded-3 d-flex align-items-center justify-content-center gap-2"
  onClick={searchBuses}
>
  <img
    src={explore}
    alt="Search"
    style={{
      width: "18px",
      height: "18px",
      filter: "brightness(0) invert(1)",
    }}
  />
  Search Private Operators
</Button>
            </Card>
          </Col>

          {/* RIGHT PANEL - Available Fleets */}
          <Col lg={8}>


            <div className="d-flex justify-content-between align-items-center mb-3">
              
              <div>
                <h4 className="fw-bolder font-poppins text-dark m-0">Available Private Partner Fleets</h4>
                <p className="text-secondary m-0 font-inter mt-1 text-085">Verified multi-modal tracking with automated passenger crowd reporting.</p>
              </div>
            
                <Badge
  bg="success"
  className="rounded-pill px-3 py-2 font-poppins fw-normal text-085 bg-opacity-75"
>
  {buses.length} Available
</Badge>
</div>
            {/* FLEET CARD 1 - NEETA */}
            {buses.map((bus) => (
  <Card key={bus._id} className="border-0 shadow-sm rounded-4 mb-3 p-3 transition-hover">
    <Card.Body className="p-2">
      <Row className="align-items-center g-3">

        <Col lg={4}>
          <div className="d-flex align-items-center">
            <div
              className="bg-white p-2 rounded-circle d-flex align-items-center justify-content-center shadow-sm border"
              style={{ width: "52px", height: "52px" }}
            >
              <img
                src={BusLogo}
                alt="Bus Logo"
                style={{ width: "36px", height: "36px", objectFit: "contain" }}
              />
            </div>

            <div className="ms-3">
              <div className="font-poppins text-secondary text-075 fw-bold">
                {bus.busName}
              </div>

              <h6 className="fw-bold m-0">
                {bus.busNumber}
              </h6>
            </div>
          </div>
        </Col>

        <Col lg={2} className="text-center">
          <h5>{bus.departureTime}</h5>
          <small>{bus.from}</small>
        </Col>

        <Col lg={2} className="text-center">
          <small>{bus.duration}</small>
        </Col>

        <Col lg={2} className="text-center">
          <h5>{bus.arrivalTime}</h5>
          <small>{bus.to}</small>
        </Col>

        <Col lg={2} className="text-end">
          <h4>₹{bus.price}</h4>

          <Button
            variant="danger"
            onClick={() =>
              navigate("/private-buses", {
                state: { selectedBus: bus },
              })
            }
          >
            Book Private Seat
          </Button>
        </Col>

      </Row>
    </Card.Body>
  </Card>
))}
{/* PHASE INFO CARDS */}
<Card className="border-0 bg-dark text-white rounded-4 shadow mt-3">
  <Card.Body className="p-4">
    <h5 className="fw-bolder font-poppins mb-1">
      Phase 3 Multi-Modal Execution Layer
    </h5>

    <p className="text-light opacity-75 font-inter mb-4 text-085">
      Expanding live tracking architecture from public state infrastructure fleets to private regional operators seamlessly.
    </p>

    <Row className="g-3">
      <Col md={6}>
        <Card className="bg-secondary bg-opacity-25 text-white h-100 border-0 rounded-4">
          <Card.Body className="p-3">
            <h6 className="fw-bold mb-2">
              Why Private Ecosystem Integration Matters
            </h6>

            <p className="text-light opacity-75">
              Traditional hardware setups cost ₹15,000+ per bus. Private operators bypass physical trackers by using crowdsourced passenger tracking.
            </p>

            <Button variant="danger">
              View Phase Roadmap
            </Button>
          </Card.Body>
        </Card>
      </Col>

      <Col md={6}>
        <Card className="bg-success text-white h-100 border-0 rounded-4">
          <Card.Body className="p-3">
            <h6 className="fw-bold">
              1-Click WhatsApp Safety Broadcaster
            </h6>

            <p>
              Every ticket reservation prints a unique telemetry bridge link.
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </Card.Body>
</Card>
          </Col>
        </Row>
      </Container>

      {/* FOOTER SECTION */}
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
                <Link to="/staff-registration" className="link-no-decor text-secondary">Staff Registration</Link>
                <Link to="/admin-login" className="link-no-decor text-secondary">Admin Login</Link>
                <Link to="/staff-login" className="link-no-decor text-secondary">Staff Login</Link>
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

export default PrivateBooking;