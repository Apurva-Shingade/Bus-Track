import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Form, Row, Col, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';
import { io } from 'socket.io-client';

import bell from '../assets/Images/bell.svg';
import target from '../assets/Images/target.svg';
import points from '../assets/Images/points.svg';
import track from '../assets/Images/track.svg';
import explore from '../assets/Images/explore.svg';

const socket = io('http://localhost:5000');

const LiveTrackerPrivate = () => {
  const [activeMode, setActiveMode] = useState('travelling');
  
  // Search State
  const [boarding, setBoarding] = useState('');
  const [destination, setDestination] = useState('');
  const [buses, setBuses] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);

  // Broadcast State
  const [busNumber, setBusNumber] = useState('');
  const [busType, setBusType] = useState('Neeta Travels');
  const [crowdStatus, setCrowdStatus] = useState('Moderate');
  const [broadcastLoading, setBroadcastLoading] = useState(false);
  const [broadcastMsg, setBroadcastMsg] = useState({ type: '', text: '' });

  // Initial Data Fetch & Socket
  useEffect(() => {
    const fetchPrivateBuses = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/routes/fleet-status');
        if (res.data.success) {
          const pvtBuses = res.data.data.filter(b => b.operator === 'Private');
          setBuses(pvtBuses);
          if (pvtBuses.length > 0) setSelectedBus(pvtBuses[0]);
        }
      } catch (err) {
        console.error("Failed to load fleet status", err);
      }
    };
    
    fetchPrivateBuses();

    socket.on('bus_location_updated', (updatedBus) => {
      if (updatedBus.operator === 'Private') {
        setBuses(prevBuses => 
          prevBuses.map(b => b.busNumber === updatedBus.busNumber ? updatedBus : b)
        );
        setSelectedBus(prev => (prev && prev.busNumber === updatedBus.busNumber) ? updatedBus : prev);
      }
    });

    return () => socket.off('bus_location_updated');
  }, []);

  // Handle Route Search
  const handleSearch = async () => {
    if (!boarding || !destination) return;
    setSearchLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/routes?boarding=${boarding}&destination=${destination}`);
      if (res.data.success) {
        const pvtBuses = res.data.data.filter(b => b.operator === 'Private');
        setBuses(pvtBuses);
        if (pvtBuses.length > 0) setSelectedBus(pvtBuses[0]);
      }
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setSearchLoading(false);
    }
  };

  // Handle GPS Broadcast Request
  const handleBroadcast = async () => {
    if (!busNumber) return;
    setBroadcastLoading(true);
    setBroadcastMsg({ type: '', text: '' });

    try {
      const payload = {
        busNumber,
        busType,
        operator: 'Private',
        crowdStatus,
        locationUpdate: "Private fleet GPS Stream requested"
      };
      
      const res = await axios.post('http://localhost:5000/api/passenger-request/add', payload);
      if (res.data.success) {
        setBroadcastMsg({ type: 'success', text: 'Broadcast request sent to Admin!' });
        setBusNumber('');
      }
    } catch (err) {
      setBroadcastMsg({ type: 'danger', text: 'Failed to send request.' });
    } finally {
      setBroadcastLoading(false);
    }
  };

  return (
    <div className="live-tracker-layout vh-100 d-flex flex-column overflow-hidden bg-white">
      
      {/* Sub-Header Navbar */}
      <div className="tracker-subheader d-flex align-items-center justify-content-between px-4 py-2 border-bottom">
        <div className="d-flex align-items-center font-inter text-085 text-secondary">
          <Link to="/track" className="text-secondary link-no-decor me-2">Dashboard</Link> &rsaquo; 
          <span className="text-danger fw-bold ms-2 font-poppins">Live Private Bus Tracker</span>
        </div>
        
        {/* Toggle between Govt and Private */}
        <div className="d-flex bg-light rounded-pill p-1">
          <Button as={Link} to="/tracker-govt" variant="light" className="rounded-pill px-4 py-1 text-085 font-poppins border-0 text-secondary link-no-decor">
            Government Buses
          </Button>
          <Button variant="dark" className="rounded-pill px-4 py-1 text-085 font-poppins border-0">
            Private Buses
          </Button>
        </div>

        <div className="d-flex align-items-center font-inter text-085">
          <span className="text-secondary me-3 font-georgia">Private Fleet: <strong className="text-dark font-poppins">{buses.length}</strong></span>
          <span className="text-secondary me-4 border-start ps-3 font-georgia">Live Tracking: <strong className="text-danger font-poppins">{buses.filter(b => b.status === 'Active').length}</strong></span>
          <Button variant="outline-danger" className="rounded-pill px-3 py-1 font-poppins text-080">+ Add Route</Button>
        </div>
      </div>

      {/* Main Container */}
      <div className="d-flex flex-grow-1 overflow-hidden">
        
        {/* Left Sidebar */}
        <div className="sidebar-left d-flex flex-column bg-dark text-white" style={{ width: '340px', minWidth: '340px' }}>
          <div className="p-3 border-bottom border-secondary border-opacity-25">
            
            {/* Mode Toggle Switch */}
            <div className="d-flex bg-black bg-opacity-25 border border-secondary border-opacity-50 p-1 rounded-3 mb-4">
              <Button
                variant={activeMode === 'travelling' ? 'danger' : 'transparent'}
                className={`w-50 rounded-3 text-075 font-poppins fw-bold border-0 ${activeMode !== 'travelling' ? 'text-secondary' : ''}`}
                onClick={() => setActiveMode('travelling')}
              >
                I'm Travelling
              </Button>
              <Button
                variant={activeMode === 'onboard' ? 'danger' : 'transparent'}
                className={`w-50 rounded-3 text-075 font-poppins fw-bold border-0 ${activeMode !== 'onboard' ? 'text-secondary' : ''}`}
                onClick={() => setActiveMode('onboard')}
              >
                I'm On The Bus
              </Button>
            </div>

            {/* Dynamic Panel Content */}
            {activeMode === 'travelling' ? (
              <>
                <h6 className="font-poppins text-secondary mb-3 ls-05 text-075 d-flex align-items-center gap-2">
                  <img src={explore} alt="Search" className="feature-image" style={{ filter: 'brightness(0) invert(0.7)' }} /> FIND PRIVATE BUSES
                </h6>
                <div className="mb-2">
                  <Form.Control 
                    type="text" 
                    placeholder="Boarding City / Stop..." 
                    value={boarding}
                    onChange={(e) => setBoarding(e.target.value)}
                    className="search-input-dark font-inter text-085 rounded-3 mb-2" 
                  />
                  <Form.Control 
                    type="text" 
                    placeholder="Destination City..." 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="search-input-dark font-inter text-085 rounded-3 mb-3" 
                  />
                  <Button 
                    variant="danger" 
                    className="w-100 font-poppins fw-bold text-085 rounded-3 py-2 border-0"
                    onClick={handleSearch}
                    disabled={searchLoading}
                  >
                    {searchLoading ? <Spinner size="sm" /> : 'Search Fleet \u2192'}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h6 className="font-poppins text-secondary mb-3 ls-05 text-075 d-flex align-items-center gap-2">
                  <img src={track} alt="Broadcast" className="feature-image" style={{ filter: 'brightness(0) invert(0.7)' }} /> BROADCAST GPS
                </h6>

                {broadcastMsg.text && (
                  <Alert variant={broadcastMsg.type} className="py-2 text-075 font-inter">
                    {broadcastMsg.text}
                  </Alert>
                )}

                <div className="mb-2">
                  <Form.Control 
                    type="text" 
                    placeholder="Private Bus Reg. No." 
                    value={busNumber}
                    onChange={(e) => setBusNumber(e.target.value)}
                    className="search-input-dark font-inter text-085 rounded-3 mb-2" 
                  />
                  <Form.Select 
                    value={busType}
                    onChange={(e) => setBusType(e.target.value)}
                    className="search-input-dark font-inter text-085 rounded-3 mb-3 cursor-pointer"
                  >
                    <option value="Neeta Travels">Neeta Travels</option>
                    <option value="VRL Travels">VRL Travels</option>
                    <option value="Prasanna Purple">Prasanna Purple</option>
                  </Form.Select>
                  
                  <div className="font-poppins text-secondary text-070 mb-2">CROWD STATUS</div>
                  <Row className="g-2 mb-4">
                    {['Empty', 'Moderate', 'Full'].map(status => (
                      <Col key={status} xs={4}>
                        <div 
                          className={`text-center font-poppins text-070 py-1 rounded-2 cursor-pointer border ${crowdStatus === status ? 'bg-danger text-white border-danger fw-bold' : 'bg-transparent text-secondary border-secondary border-opacity-50'}`}
                          onClick={() => setCrowdStatus(status)}
                        >
                          {status}
                        </div>
                      </Col>
                    ))}
                  </Row>

                  <Button 
                    variant="danger" 
                    onClick={handleBroadcast}
                    disabled={broadcastLoading}
                    className="w-100 font-poppins fw-bold text-085 rounded-3 py-2 border-0 d-flex align-items-center justify-content-center gap-2"
                  >
                    {broadcastLoading ? <Spinner size="sm" /> : <><img src={points} alt="Points" style={{ width: '14px' }} /> Start Broadcasting (+20 pts)</>}
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* Results List */}
          {activeMode === 'travelling' && (
            <div className="flex-grow-1 overflow-auto p-3 custom-scrollbar">
              <h6 className="font-poppins text-secondary mb-3 ls-05 text-070 d-flex align-items-center gap-2">
                <img src={explore} alt="Routes" style={{ width: '12px', height: '12px', filter: 'brightness(0) invert(0.7)' }} />
                NEARBY PRIVATE ROUTES · {buses.length} FOUND
              </h6>
              
              {buses.length === 0 ? (
                <div className="text-secondary font-inter text-085 text-center mt-4">No private buses found for this route.</div>
              ) : (
                buses.map((bus) => (
                  <div 
                    key={bus._id || bus.busNumber} 
                    className={`p-3 mb-3 rounded-3 cursor-pointer border ${selectedBus?.busNumber === bus.busNumber ? 'bg-danger bg-opacity-10 border-danger' : 'bg-secondary bg-opacity-10 border-secondary border-opacity-25'}`}
                    onClick={() => setSelectedBus(bus)}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <div className="font-poppins fw-bold text-090 text-white">{bus.busNumber}</div>
                      <Badge bg={bus.status === 'Active' ? 'success' : 'secondary'} className={`bg-opacity-25 ${bus.status === 'Active' ? 'text-success' : 'text-white'} border border-${bus.status === 'Active' ? 'success' : 'secondary'} font-poppins text-065`}>
                        {bus.status === 'Active' ? '● LIVE' : 'OFFLINE'}
                      </Badge>
                    </div>
                    <div className="font-inter text-light text-opacity-75 mb-1 text-080">{bus.routeName}</div>
                    
                    <div className="d-flex justify-content-between align-items-center font-inter text-075 mt-2">
                      <Badge bg={bus.status === 'Active' ? 'danger' : 'secondary'} className="bg-opacity-25 text-white border border-secondary border-opacity-25 px-2 py-1 font-poppins">
                        ETA {bus.etaMinutes}
                      </Badge>
                      <div className="d-flex align-items-center gap-1">
                        <span className={bus.crowdStatus === 'Moderate' ? 'text-warning' : bus.crowdStatus === 'Full' ? 'text-danger' : 'text-success'}>●</span>
                        <span className="text-secondary font-georgia">{bus.crowdStatus}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Center Map Section */}
        <div className="flex-grow-1 position-relative bg-light" style={{ backgroundColor: '#f0f2f5' }}>
          <svg className="w-100 h-100 position-absolute top-0 start-0 z-0">
            <path d="M 50,700 Q 300,300 450,400 T 900,100" fill="none" stroke="#2563eb" strokeWidth="4" strokeDasharray="8,8" />
            <path d="M 100,200 L 800,600" fill="none" stroke="#9ca3af" strokeWidth="4" strokeDasharray="8,8" />
            <circle cx="200" cy="215" r="8" fill="white" stroke="#9ca3af" strokeWidth="3" />
            <circle cx="450" cy="650" r="8" fill="white" stroke="#9ca3af" strokeWidth="3" />
            <circle cx="450" cy="400" r="10" fill="#2563eb" />
            <circle cx="550" cy="450" r="8" fill="white" stroke="#2563eb" strokeWidth="4" />
          </svg>

          {/* Dynamic Map Marker Based on selectedBus */}
          {selectedBus && (
            <div className="position-absolute text-white d-flex align-items-center justify-content-center rounded" style={{ top: '370px', left: '410px' }}>
              <div className="bg-dark rounded p-2 shadow position-relative">
                <div className="font-poppins text-primary text-065 fw-bold">LIVE · {selectedBus.busNumber}</div>
                <div className="font-inter text-white text-065">ETA {selectedBus.etaMinutes}</div>
              </div>
            </div>
          )}

          <div className="position-absolute bottom-0 start-0 end-0 m-4 p-4 bg-white rounded-4 shadow-lg d-flex justify-content-between align-items-center" style={{ borderTop: '4px solid #2563eb' }}>
            {selectedBus ? (
              <>
                <div>
                  <div className="font-georgia text-secondary ls-1 text-070">SELECTED PRIVATE BUS</div>
                  <h3 className="font-poppins fw-bolder m-0 text-dark">{selectedBus.busNumber} — {selectedBus.type}</h3>
                  <div className="font-georgia text-secondary mt-1 text-090">{selectedBus.routeName}</div>
                </div>
                <div className="d-flex align-items-center gap-4">
                  <div className="text-end">
                    <div className="font-georgia text-secondary ls-1 text-070">ARRIVES AT YOUR STOP</div>
                    <div className="font-poppins fw-bolder text-primary fs-1 m-0">{selectedBus.etaMinutes.replace(' min', '')} <span className="fs-5">min</span></div>
                  </div>
                  <Button className="btn-custom-red px-4 py-3 font-poppins fs-5 shadow-sm rounded-3 d-flex align-items-center gap-2">
                    <img src={bell} alt="Set Alert" style={{ width: '20px', height: '20px', filter: 'brightness(0) invert(1)' }} /> Set Alert
                  </Button>
                </div>
              </>
            ) : (
              <div>
                <h3 className="font-poppins fw-bolder m-0 text-dark">Select a private bus to track</h3>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="sidebar-right bg-white border-start d-flex flex-column overflow-auto custom-scrollbar" style={{ width: '320px', minWidth: '320px' }}>
          {selectedBus ? (
            <>
              <div className="p-4 border-bottom">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="font-poppins fw-bolder m-0">{selectedBus.busNumber}</h5>
                  <Badge bg="success" className="bg-opacity-25 text-success border border-success font-poppins rounded-pill px-2">
                    ● {selectedBus.status.toUpperCase()}
                  </Badge>
                </div>
                <div className="d-flex justify-content-between font-inter text-085 mb-2">
                  <span className="text-secondary font-georgia">Operator</span>
                  <span className="fw-bold text-dark font-poppins">{selectedBus.operator}</span>
                </div>
                <div className="d-flex justify-content-between font-inter text-085 mb-2">
                  <span className="text-secondary font-georgia">Type</span>
                  <span className="fw-bold text-dark font-poppins">{selectedBus.type}</span>
                </div>
                <div className="d-flex justify-content-between font-inter text-085 mb-2">
                  <span className="text-secondary font-georgia">Capacity</span>
                  <span className="fw-bold text-dark font-poppins">{selectedBus.capacity} berths</span>
                </div>
                <div className="d-flex justify-content-between font-inter text-085 mb-2">
                  <span className="text-secondary font-georgia">GPS Tier</span>
                  <span className="fw-bold text-primary font-poppins">{selectedBus.gpsTier}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center font-inter text-085">
                  <span className="text-secondary font-georgia">Crowd</span>
                  <Badge bg={selectedBus.crowdStatus === 'Full' ? 'danger' : selectedBus.crowdStatus === 'Moderate' ? 'warning' : 'success'} className="bg-opacity-25 text-dark border border-secondary border-opacity-25 fw-normal px-2 py-1 font-poppins">
                    {selectedBus.crowdStatus}
                  </Badge>
                </div>
              </div>
            </>
          ) : (
            <div className="p-4 text-center text-secondary font-inter mt-5">
              Select a private bus to view details.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default LiveTrackerPrivate;