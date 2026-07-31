import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
// FIXED: Using index.css instead of missing PrivateBuses.css
import "../index.css";
import axios from "axios";
import gift2 from '../assets/Images/gift2.svg'; 

const PrivateBuses = () => {


 const [passengerName, setPassengerName] = useState("");
const [mobile, setMobile] = useState("");

  const location = useLocation();
  const busData = location.state?.selectedBus;

  const [selectedSeat, setSelectedSeat] = useState("2A");
  const [travelMode, setTravelMode] = useState("travelling");

  const seats = [
    { id: "DRV", type: "driver" },
    { id: "1A", status: "available" }, { id: "2A", status: "selected" }, { id: "3A", status: "available" }, { id: "4A", status: "available" },
    { id: "1B", status: "available" }, { id: "2B", status: "available" }, { id: "3B", status: "occupied" }, { id: "4B", status: "available" }
  ];

  const savePassenger = async () => {
  try {
    const data = {
      passengerName,
      mobile,
      busName: busData?.busName,
      busNumber: busData?.busNumber,
      from: busData?.from,
      to: busData?.to,
      departureTime: busData?.departure,
      seat: selectedSeat,
      travelMode,
      price: busData?.price,
    };

    const res = await axios.post(
      "http://localhost:5000/api/passenger/add",
      data
    );

    alert(res.data.message);
    console.log(res.data);
  } catch (error) {
    console.log(error);
    alert("Failed to save passenger details");
  }
};

  return (
    <Container fluid className="bg-light py-4 px-4 px-lg-5 min-vh-100">
      <Row className="g-4">
        {/* LEFT PANEL */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5">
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
                <div className="fw-bold mb-1">  <img src={gift2} alt="share" style={{ width: '16px', height: '16px', objectFit: 'contain' }}/>  Infinite Scalability Reward Activated</div>
                <div className="text-085">Declaring 'Travelling' and broadcasting GPS points replaces expensive infrastructure hardware. You will gain <strong>20 Points.</strong></div>
              </div>
            </Form>
          </Card>
        </Col>

        {/* RIGHT PANEL (Summary) */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '100px' }}>
            <h5 className="font-poppins fw-bolder mb-4 text-dark">Reservation Summary</h5>
            
            <div className="bg-light p-3 rounded-3 mb-4 border">
              <small className="font-poppins fw-bold text-secondary text-075">ROUTE CHAIN</small>
              <h6 className="fw-bold font-inter mt-1 mb-2">{busData ? `${busData.from} ➜ ${busData.to}` : "Pune ➜ Mumbai"}</h6>
              <div className="font-inter text-secondary text-085 mb-2">Seat Selection: <span className="fw-bold text-dark">2A</span></div>
              <small className="font-inter text-danger fw-bold">{busData ? busData.departure : "07:00 AM"}</small>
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
>
  Confirm & Generate Digital Pass
</Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PrivateBuses;