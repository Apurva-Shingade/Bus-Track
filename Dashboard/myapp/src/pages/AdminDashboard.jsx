import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge, Table, Button, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';
import { io } from 'socket.io-client';

import tick from "../assets/Images/tick.svg";
import cross from "../assets/Images/cross.svg";
import BusLogo from "../assets/Images/BusLogo.svg";
import staff from "../assets/Images/staff.svg";
import clock from "../assets/Images/clock.svg";
import crowd from "../assets/Images/crowd.svg";

import '../index.css';

// Connect to your backend's Socket.IO server
const socket = io('http://localhost:5000');

const AdminDashboard = () => {
  const [buses, setBuses] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [metrics, setMetrics] = useState({
    activeGovtGps: 0,
    activeDrivers: 0,
    passengersTravelling: 0,
    boardingNow: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch initial fleet and pending approvals data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [fleetRes, pendingRes, metricsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/routes/fleet-status'),
          axios.get('http://localhost:5000/api/passenger-request/pending'),
          axios.get('http://localhost:5000/api/admin/metrics')
        ]);

        if (fleetRes.data.success) {
          setBuses(fleetRes.data.data);
        }
        if (pendingRes.data.success) {
          setApprovals(pendingRes.data.data);
        }
        if (metricsRes.data.success) {
          setMetrics(metricsRes.data.data);
        }
      } catch (err) {
        setError('Failed to fetch live admin dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

    // Socket.IO Real-time listener for incoming broadcast requests
    socket.on('new_pending_approval', (newReq) => {
      setApprovals((prev) => [newReq, ...prev]);
    });

    // Socket.IO Real-time listener for location updates
    socket.on('bus_location_updated', (updatedBus) => {
      setBuses((prevBuses) => 
        prevBuses.map((b) => b.busNumber === updatedBus.busNumber ? updatedBus : b)
      );
    });

    return () => {
      socket.off('new_pending_approval');
      socket.off('bus_location_updated');
    };
  }, []);

  // Handle Approve Request
  const handleApprove = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/passenger-request/approve/${id}`);
      if (res.data.success) {
        // Remove from pending list
        setApprovals((prev) => prev.filter((item) => item._id !== id));
        // Refresh fleet status to show the new crowd status / active state
        const fleetRes = await axios.get('http://localhost:5000/api/routes/fleet-status');
        if (fleetRes.data.success) setBuses(fleetRes.data.data);
      }
    } catch (err) {
      alert('Error approving request. Check console for details.');
      console.error(err);
    }
  };

  // Handle Reject Request
  const handleReject = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/passenger-request/reject/${id}`);
      if (res.data.success) {
        // Remove from pending list
        setApprovals((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (err) {
      alert('Error rejecting request.');
      console.error(err);
    }
  };

  // Dynamic KPI Counts based on live data
  const activeGovtCount = metrics.activeGovtGps;
  const totalTravelling = metrics.passengersTravelling;
  const boardingNowCount = metrics.boardingNow;
  const activeDriversCount = metrics.activeDrivers;

  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 bg-admin-dashboard" style={{ backgroundColor: '#e5e6e5' }}>
      
      {/* Header */}
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <div>
          <h3 className="font-poppins fw-bolder text-dark mb-0">Admin Dashboard</h3>
          <p className="font-inter text-secondary text-085 mt-1 m-0">Fleet oversight and system control</p>
        </div>
        <Badge bg="danger" className="font-poppins px-3 py-2 text-080 rounded-pill shadow-sm">
          <span className="me-2">●</span> LIVE SYSTEM ONLINE
        </Badge>
      </div>

      {error && (
        <Alert variant="danger" className="font-poppins text-085 rounded-3 mb-4">{error}</Alert>
      )}

      {/* KPI Stat Cards */}
      <Row className="g-3 mb-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-red bg-white">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">{activeGovtCount}</h2>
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
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-blue bg-white">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">{activeDriversCount}</h2>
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
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-green bg-white">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">{totalTravelling}</h2>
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
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-orange bg-white">
            <Card.Body className="d-flex justify-content-between align-items-start p-4">
              <div>
                <h2 className="fw-bolder font-poppins text-dark m-0">{boardingNowCount}</h2>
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

      {/* Map and Pending Approvals Queue */}
      <Row className="g-4 mb-4">
        
        {/* Map Placeholder */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-red bg-white">
            <Card.Body className="p-4 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="font-poppins fw-bolder text-dark m-0">Live Fleet Map</h5>
                <div className="d-flex gap-3 font-inter text-080 text-secondary">
                  <span className="d-flex align-items-center gap-1"><span className="text-success fs-5 line-height-1">&bull;</span> Staff GPS</span>
                  <span className="d-flex align-items-center gap-1"><span className="text-primary fs-5 line-height-1">&bull;</span> Crowd GPS</span>
                  <span className="d-flex align-items-center gap-1"><span className="text-danger fs-5 line-height-1">&bull;</span> Hardware</span>
                </div>
              </div>
              <div className="bg-light rounded-3 border d-flex flex-grow-1 align-items-center justify-content-center" style={{ minHeight: '350px' }}>
                <span className="font-poppins text-secondary fw-bold fs-5">Google Map / Leaflet Map Live View</span>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Pending Approvals Column */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-4 h-100 card-border-red bg-white">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center gap-2 mb-4">
                <h5 className="font-poppins fw-bolder text-dark m-0">Pending Approvals</h5>
                <Badge bg="danger" pill>{approvals.length}</Badge>
              </div>

              <div className="d-flex flex-column gap-0 overflow-auto custom-scrollbar" style={{ maxHeight: '350px' }}>
                {loading ? (
                  <div className="text-center py-4"><Spinner animation="border" variant="danger" size="sm" /></div>
                ) : approvals.length === 0 ? (
                  <div className="text-center font-inter text-secondary py-4">No pending approvals.</div>
                ) : (
                  approvals.map((item) => (
                    <div key={item._id} className="d-flex justify-content-between align-items-center py-3 border-bottom">
                      <div>
                        <div className="font-poppins fw-bold text-dark text-090 mb-1">
                          {item.busNumber} - {item.operator} Fleet
                        </div>
                        <div className="font-inter text-secondary text-075">
                          {item.locationUpdate || 'GPS Stream Requested'} &bull; {item.crowdStatus} Crowd
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <Button 
                          onClick={() => handleApprove(item._id)} 
                          variant="success" 
                          className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" 
                          style={{ width: '32px', height: '32px', minWidth: '32px' }}
                        >
                          <img src={tick} alt="Approve" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                        </Button>
                        <Button 
                          onClick={() => handleReject(item._id)} 
                          variant="danger" 
                          className="rounded-circle border-0 shadow-sm approval-btn p-0 d-flex align-items-center justify-content-center" 
                          style={{ width: '32px', height: '32px', minWidth: '32px' }}
                        >
                          <img src={cross} alt="Reject" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(1)' }} />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Fleet Status Table */}
      <Card className="border-0 shadow-sm rounded-4 card-border-red bg-white">
        <Card.Body className="p-4">
          <h5 className="font-poppins fw-bolder text-dark mb-1">Fleet Status</h5>
          <p className="font-inter text-secondary text-085 mb-4">Current status of all monitored buses</p>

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
              {buses.length > 0 ? (
                buses.map((bus) => (
                  <tr key={bus._id || bus.busNumber}>
                    <td className="fw-bold text-dark font-poppins">{bus.busNumber}</td>
                    <td className="text-secondary text-090">{bus.routeName}</td>
                    <td className="text-dark fw-bold text-085">{bus.operator}</td>
                    <td className="text-center">
                      <Badge 
                        bg={bus.gpsTier.includes('Staff') ? 'success' : bus.gpsTier.includes('Crowd') ? 'primary' : 'danger'} 
                        className="bg-opacity-10 border-0 font-poppins text-070 px-2 py-1"
                        style={{ color: bus.gpsTier.includes('Staff') ? '#198754' : bus.gpsTier.includes('Crowd') ? '#0d6efd' : '#dc3545' }}
                      >
                        {bus.gpsTier.toUpperCase().replace('TIER 1 (STAFF)', 'STAFF').replace('TIER 2 (CROWD)', 'CROWD')}
                      </Badge>
                    </td>
                    <td className="text-center">
                      <Badge 
                        bg={bus.crowdStatus === 'Full' ? 'danger' : bus.crowdStatus === 'Moderate' ? 'warning' : 'success'} 
                        className="bg-opacity-10 border-0 font-poppins text-070 px-2 py-1"
                        style={{ color: bus.crowdStatus === 'Full' ? '#dc3545' : bus.crowdStatus === 'Moderate' ? '#ffc107' : '#198754' }}
                      >
                        {bus.crowdStatus.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="fw-bold text-dark font-poppins">{bus.etaMinutes}</td>
                    <td className={bus.status === 'Active' ? 'text-success font-poppins text-085 fw-bold' : 'text-secondary font-poppins text-085 fw-bold'}>
                      &bull; {bus.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-secondary">
                    {loading ? <Spinner animation="border" size="sm" /> : 'No buses currently tracked in the database.'}
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminDashboard;