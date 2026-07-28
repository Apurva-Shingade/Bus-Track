import React from 'react';
import { Container, Row, Col, Card, Badge, Table, Button } from 'react-bootstrap';
import tick from "../assets/Images/tick.svg";
import cross from "../assets/Images/cross.svg";
import BusLogo from "../assets/Images/BusLogo.svg";
import staff from "../assets/Images/staff.svg";
import clock from "../assets/Images/clock.svg";
import crowd from "../assets/Images/crowd.svg";

import '../index.css';

const AdminDashboard = () => {
  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 bg-admin-dashboard" style={{ backgroundColor: '#e5e6e5' }}>
      <div className="mb-4">
        <h3 className="font-poppins fw-bolder text-dark mb-0">Admin Dashboard</h3>
        <p className="font-inter text-secondary text-085 mt-1">Fleet oversight and system control</p>
      </div>

      <Row className="g-3 mb-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-red">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">142</h2>
                <div className="font-poppins text-secondary text-075 fw-bold mt-1 ls-05">GOVT GPS ACTIVE</div>
                <div className="font-inter text-success mt-2 text-080 fw-bold">&uarr; Tier 1 broadcasting now</div>
              </div>
              <div className="bg-light p-2 rounded-circle">
                <img src={BusLogo} alt="Bus" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-blue">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">89</h2>
                <div className="font-poppins text-secondary text-075 fw-bold mt-1 ls-05">Active Drivers</div>
                <div className="font-inter text-success mt-2 text-080 fw-bold">&uarr; Tier 1 broadcasting now</div>
              </div>
              <div className="bg-light p-2 rounded-circle">
                <img src={staff} alt="Drivers" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-green">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">1,204</h2>
                <div className="font-poppins text-secondary text-075 fw-bold mt-1 ls-05">PASSENGERS TRAVELLING</div>
                <div className="font-inter text-success mt-2 text-080 fw-bold">&uarr; Live tracking now</div>
              </div>
              <div className="bg-light p-2 rounded-circle">
                <img src={clock} alt="Clock" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-orange">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">76</h2>
                <div className="font-poppins text-secondary text-075 fw-bold mt-1 ls-05">BOARDING NOW</div>
                <div className="font-inter text-danger mt-2 text-080 fw-bold">&darr; Across all active stops</div>
              </div>
              <div className="bg-light p-2 rounded-circle">
                <img src={crowd} alt="Crowd" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-red">
            <Card.Body className="p-4 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="font-poppins fw-bolder text-dark m-0">Live Fleet Map</h5>
                <div className="d-flex gap-3 font-inter text-080 text-secondary">
                  <span className="d-flex align-items-center gap-1"><span className="text-danger fs-5 line-height-1">●</span> Staff GPS</span>
                  <span className="d-flex align-items-center gap-1"><span className="text-primary fs-5 line-height-1">●</span> Crowd GPS</span>
                  <span className="d-flex align-items-center gap-1"><span className="text-secondary fs-5 line-height-1">●</span> Hardware</span>
                </div>
              </div>
              <div className="bg-light rounded-3 border d-flex flex-grow-1 align-items-center justify-content-center min-h-350">
                <span className="font-poppins text-secondary fw-bold fs-5">Google Map / Leaflet Map</span>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-red">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center gap-2 mb-4">
                <h5 className="font-poppins fw-bolder text-dark m-0">Pending Approvals</h5>
                <Badge bg="danger" pill>4</Badge>
              </div>

              <div className="d-flex flex-column gap-0">
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <div className="font-poppins fw-bold text-dark text-090 mb-1">Bus 142 - Location Update</div>
                    <div className="font-inter text-secondary text-075">Submitted by passenger • 2m ago</div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button variant="success" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={tick} alt="Approve" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                    <Button variant="danger" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={cross} alt="Reject" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <div className="font-poppins fw-bold text-dark text-090 mb-1">Bus 78 - Issue Report</div>
                    <div className="font-inter text-secondary text-075">Crowding reported • 6m ago</div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button variant="success" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={tick} alt="Approve" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                    <Button variant="danger" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={cross} alt="Reject" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <div className="font-poppins fw-bold text-dark text-090 mb-1">Bus 63 - Location Update</div>
                    <div className="font-inter text-secondary text-075">Submitted by passenger • 11m ago</div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button variant="success" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={tick} alt="Approve" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                    <Button variant="danger" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={cross} alt="Reject" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center py-3">
                  <div>
                    <div className="font-poppins fw-bold text-dark text-090 mb-1">Bus 90 - Service Rating</div>
                    <div className="font-inter text-secondary text-075">3-star review • 18m ago</div>
                  </div>
                  <div className="d-flex gap-2">
                    <Button variant="success" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={tick} alt="Approve" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                    <Button variant="danger" className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                      <img src={cross} alt="Reject" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                    </Button>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm rounded-4 card-border-red">
        <Card.Body className="p-4">
          <h5 className="font-poppins fw-bolder text-dark mb-1">Fleet Status</h5>
          <p className="font-inter text-secondary text-085 mb-4">Current status of all buses</p>

          <Table responsive hover className="align-middle font-inter mb-0 border-top">
            <thead>
              <tr className="font-poppins text-secondary text-075">
                <th className="border-bottom-0 pb-3">BUS NO.</th>
                <th className="border-bottom-0 pb-3">ROUTE</th>
                <th className="border-bottom-0 pb-3">OPERATOR</th>
                <th className="border-bottom-0 pb-3 text-center">TIER</th>
                <th className="border-bottom-0 pb-3 text-center">CROWD</th>
                <th className="border-bottom-0 pb-3">ETA</th>
                <th className="border-bottom-0 pb-3">STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-bold text-dark font-poppins">MH-12-AB-4521</td>
                <td className="text-secondary text-090">Khamgaon &rarr; Buldhana</td>
                <td className="text-dark fw-bold text-085">Govt</td>
                <td className="text-center"><Badge bg="danger" className="bg-opacity-10 text-danger border-0 font-poppins text-070 px-2 py-1">STAFF</Badge></td>
                <td className="text-center"><Badge bg="warning" className="bg-opacity-25 text-warning-custom border-0 font-poppins text-070 px-2 py-1">MODERATE</Badge></td>
                <td className="fw-bold text-dark font-poppins">6 min</td>
                <td className="text-success font-poppins text-085 fw-bold">● Active</td>
              </tr>
              <tr>
                <td className="fw-bold text-dark font-poppins">MH-12-CD-7788</td>
                <td className="text-secondary text-090">Akola &rarr; Washim</td>
                <td className="text-dark fw-bold text-085">Private</td>
                <td className="text-center"><Badge bg="primary" className="bg-opacity-10 text-primary border-0 font-poppins text-070 px-2 py-1">CROWD</Badge></td>
                <td className="text-center"><Badge bg="danger" className="bg-opacity-10 text-danger border-0 font-poppins text-070 px-2 py-1">FULL</Badge></td>
                <td className="fw-bold text-dark font-poppins">12 min</td>
                <td className="text-success font-poppins text-085 fw-bold">● Active</td>
              </tr>
              <tr>
                <td className="fw-bold text-dark font-poppins">MH-12-EF-3342</td>
                <td className="text-secondary text-090">Buldhana &rarr; Chikhli</td>
                <td className="text-dark fw-bold text-085">Govt</td>
                <td className="text-center"><Badge bg="danger" className="bg-opacity-10 text-danger border-0 font-poppins text-070 px-2 py-1">STAFF</Badge></td>
                <td className="text-center"><Badge bg="success" className="bg-opacity-10 text-success border-0 font-poppins text-070 px-2 py-1">EMPTY</Badge></td>
                <td className="fw-bold text-dark font-poppins">3 min</td>
                <td className="text-success font-poppins text-085 fw-bold">● Active</td>
              </tr>
              <tr>
                <td className="fw-bold text-dark font-poppins border-bottom-0">MH-12-GH-9090</td>
                <td className="text-secondary text-090 border-bottom-0">Malkapur &rarr; Jalgaon</td>
                <td className="text-dark fw-bold text-085 border-bottom-0">Private</td>
                <td className="text-center border-bottom-0"><Badge bg="secondary" className="bg-opacity-25 text-secondary border-0 font-poppins text-070 px-2 py-1">HARDWARE</Badge></td>
                <td className="text-center border-bottom-0"><Badge bg="warning" className="bg-opacity-25 text-warning-custom border-0 font-poppins text-070 px-2 py-1">MODERATE</Badge></td>
                <td className="text-secondary border-bottom-0">--</td>
                <td className="text-secondary font-poppins text-085 fw-bold border-bottom-0">● Offline</td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminDashboard;