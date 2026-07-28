import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

import tick from "../assets/Images/tick.svg";
import cross from "../assets/Images/cross.svg";
import BusLogo from "../assets/Images/BusLogo.svg";
import staff from "../assets/Images/staff.svg";
import clock from "../assets/Images/clock.svg";
import crowd from "../assets/Images/crowd.svg";

import '../index.css';

const AdminDashboard = () => {
  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 admin-dashboard-bg">
      
      {/* Header */}
      <div className="mb-4">
        <h3 className="font-poppins fw-bolder text-dark mb-0">System Overview</h3>
        <p className="font-inter text-secondary text-085 mt-1">Real-time fleet oversight and control center</p>
      </div>

      {/* Top Metrics Row */}
      <Row className="g-4 mb-4">
        <Col md={3}>
          <Card className="admin-card h-100">
            <Card.Body className="d-flex justify-content-between align-items-center p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">142</h2>
                <div className="font-poppins text-secondary text-070 fw-bold mt-1 ls-05">GOVT GPS ACTIVE</div>
                <div className="font-inter trend-up mt-3">↑ Tier 1 broadcasting now</div>
              </div>
              <div className="metric-icon-wrapper metric-bg-red">
                <img src={BusLogo} alt="Bus" className="metric-img-icon" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="admin-card h-100">
            <Card.Body className="d-flex justify-content-between align-items-center p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">89</h2>
                <div className="font-poppins text-secondary text-070 fw-bold mt-1 ls-05">ACTIVE DRIVERS</div>
                <div className="font-inter trend-up mt-3">↑ Tier 1 broadcasting now</div>
              </div>
              <div className="metric-icon-wrapper metric-bg-blue">
                <img src={staff} alt="Drivers" className="metric-img-icon" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="admin-card h-100">
            <Card.Body className="d-flex justify-content-between align-items-center p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">1,204</h2>
                <div className="font-poppins text-secondary text-070 fw-bold mt-1 ls-05">PASSENGERS</div>
                <div className="font-inter trend-up mt-3">↑ Live tracking now</div>
              </div>
              <div className="metric-icon-wrapper metric-bg-green">
                <img src={clock} alt="Clock" className="metric-img-icon" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="admin-card h-100">
            <Card.Body className="d-flex justify-content-between align-items-center p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">76</h2>
                <div className="font-poppins text-secondary text-070 fw-bold mt-1 ls-05">BOARDING NOW</div>
                <div className="font-inter trend-down mt-3">↓ Across all active stops</div>
              </div>
              <div className="metric-icon-wrapper metric-bg-orange">
                <img src={crowd} alt="Crowd" className="metric-img-icon" />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Middle Layout: Map & Approvals */}
      <Row className="g-4 mb-4">
        {/* Map Panel */}
        <Col lg={8}>
          <Card className="admin-card h-100">
            <Card.Body className="p-4 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="font-poppins fw-bolder text-dark m-0">Live Fleet Map</h5>
                <div className="d-flex gap-3 font-inter text-080 text-secondary fw-bold">
                  <span className="d-flex align-items-center gap-half"><span className="legend-dot color-staff">●</span> Staff GPS</span>
                  <span className="d-flex align-items-center gap-half"><span className="legend-dot color-crowd">●</span> Crowd GPS</span>
                  <span className="d-flex align-items-center gap-half"><span className="legend-dot color-hardware">●</span> Hardware</span>
                </div>
              </div>
              <div className="admin-map-area rounded-3 d-flex flex-grow-1 align-items-center justify-content-center">
                <span className="font-poppins text-secondary fw-bold fs-5">Google Map / Leaflet Map Area</span>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Approvals Panel */}
        <Col lg={4}>
          <Card className="admin-card h-100">
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="font-poppins fw-bolder text-dark m-0">Pending Approvals</h5>
                <Badge bg="danger" className="fs-6" pill>4</Badge>
              </div>

              <div className="d-flex flex-column gap-0">
                {[
                  { title: "Bus 142 - Location Update", desc: "Submitted by passenger", time: "2m ago" },
                  { title: "Bus 78 - Issue Report", desc: "Crowding reported", time: "6m ago" },
                  { title: "Bus 63 - Location Update", desc: "Submitted by passenger", time: "11m ago" },
                  { title: "Bus 90 - Service Rating", desc: "3-star review", time: "18m ago" }
                ].map((item, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center py-3 border-bottom">
                    <div>
                      <div className="font-poppins fw-bold text-dark text-090 mb-1">{item.title}</div>
                      <div className="font-inter text-secondary text-075">{item.desc} • {item.time}</div>
                    </div>
                    <div className="d-flex gap-2">
                      <Button variant="success" className="btn-approval-circle shadow-sm">
                        <img src={tick} alt="Approve" className="icon-approval-img" />
                      </Button>
                      <Button variant="danger" className="btn-approval-circle shadow-sm">
                        <img src={cross} alt="Reject" className="icon-approval-img" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
};

export default AdminDashboard;