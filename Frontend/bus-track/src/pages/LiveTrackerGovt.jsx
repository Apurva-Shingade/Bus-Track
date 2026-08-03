import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Form, Row, Col, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';
import { io } from 'socket.io-client';

import explore from '../assets/Images/explore.svg';
import clock from '../assets/Images/clock.svg';
import bell from '../assets/Images/bell.svg';
import house from '../assets/Images/house.svg';
import target from '../assets/Images/target.svg';
import points from '../assets/Images/points.svg';
import track from '../assets/Images/track.svg';

// Connect to Socket.IO backend
const socket = io('http://localhost:5000');

const LiveTrackerGovt = () => {
  const [activeMode, setActiveMode] = useState('travelling'); // 'travelling' or 'onboard'
  
  // Search State
  const [boarding, setBoarding] = useState('');
  const [destination, setDestination] = useState('');
  const [buses, setBuses] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);

  // Broadcast State
  const [busNumber, setBusNumber] = useState('');
  const [busType, setBusType] = useState('MSRTC Ordinary');
  const [crowdStatus, setCrowdStatus] = useState('Moderate');
  const [broadcastLoading, setBroadcastLoading] = useState(false);
  const [broadcastMsg, setBroadcastMsg] = useState({ type: '', text: '' });

  // Initial Data Fetch & Socket Listeners
  useEffect(() => {
    // Fetch all active Govt buses on load
    const fetchGovtBuses = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/routes/fleet-status');
        if (res.data.success) {
          const govtBuses = res.data.data.filter(b => b.operator === 'Govt');
          setBuses(govtBuses);
          if (govtBuses.length > 0) setSelectedBus(govtBuses[0]);
        }
      } catch (err) {
        console.error("Failed to load fleet status", err);
      }
    };
    
    fetchGovtBuses();

    // Listen for live location/ETA updates
    socket.on('bus_location_updated', (updatedBus) => {
      if (updatedBus.operator === 'Govt') {
        setBuses(prevBuses => 
          prevBuses.map(b => b.busNumber === updatedBus.busNumber ? updatedBus : b)
        );
        // Update selected bus if it's the one being tracked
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
        const govtBuses = res.data.data.filter(b => b.operator === 'Govt');
        setBuses(govtBuses);
        if (govtBuses.length > 0) setSelectedBus(govtBuses[0]);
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
        operator: 'Govt',
        crowdStatus,
        locationUpdate: "Live GPS Coordinate Stream requested"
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
          <span className="text-danger fw-bold ms-2 font-poppins">Live Bus Tracker</span>
        </div>
        
        <div className="d-flex bg-light rounded-pill p-1">
          <Button variant="dark" className="rounded-pill px-4 py-1 text-085 font-poppins border-0">
            Government Buses
          </Button>
          <Button as={Link} to="/tracker-private" variant="light" className="rounded-pill px-4 py-1 text-085 font-poppins border-0 text-secondary link-no-decor ">
            Private Buses
          </Button>
        </div>

        <div className="d-flex align-items-center font-inter text-085">
          <span className="text-secondary me-3 font-georgia">Govt Fleet: <strong className="text-dark font-poppins">{buses.length}</strong></span>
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
                  <img src={explore} alt="Search" className="feature-image" /> FIND BUSES
                </h6>
                <div className="mb-2">
                  <Form.Control 
                    type="text" 
                    placeholder="Boarding Station..." 
                    value={boarding}
                    onChange={(e) => setBoarding(e.target.value)}
                    className="search-input-dark font-inter text-085 rounded-3 mb-2" 
                  />
                  <Form.Control 
                    type="text" 
                    placeholder="Destination Station..." 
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
                    {searchLoading ? <Spinner size="sm" /> : 'Search Routes \u2192'}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h6 className="font-poppins text-secondary mb-3 ls-05 text-075 d-flex align-items-center gap-2">
                  <img src={track} alt="Broadcast" className="feature-image" /> BROADCAST GPS
                </h6>
                
                {broadcastMsg.text && (
                  <Alert variant={broadcastMsg.type} className="py-2 text-075 font-inter">
                    {broadcastMsg.text}
                  </Alert>
                )}

                <div className="mb-2">
                  <Form.Control 
                    type="text" 
                    placeholder="Bus Number (e.g. MH-12...)" 
                    value={busNumber}
                    onChange={(e) => setBusNumber(e.target.value)}
                    className="search-input-dark font-inter text-085 rounded-3 mb-2" 
                  />
                  <Form.Select 
                    value={busType}
                    onChange={(e) => setBusType(e.target.value)}
                    className="search-input-dark font-inter text-085 rounded-3 mb-3 cursor-pointer"
                  >
                    <option value="MSRTC Ordinary">MSRTC Ordinary</option>
                    <option value="MSRTC Shivneri AC">MSRTC Shivneri AC</option>
                    <option value="PMT City Bus">PMT City Bus</option>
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
                <img src={explore} alt="Routes" className="feature-image" /> NEARBY ROUTES · {buses.length} FOUND
              </h6>
              
              {buses.length === 0 ? (
                <div className="text-secondary font-inter text-085 text-center mt-4">No govt buses found for this route.</div>
              ) : (
                buses.map((bus) => (
                  <div 
                    key={bus._id || bus.busNumber} 
                    className={`p-3 mb-3 rounded-3 cursor-pointer ${selectedBus?.busNumber === bus.busNumber ? 'bg-danger bg-opacity-25 border border-danger' : 'bg-secondary bg-opacity-10 border border-secondary border-opacity-25'}`}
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
                        <span className={bus.crowdStatus === 'Moderate' ? 'text-warning-custom' : bus.crowdStatus === 'Full' ? 'text-danger-custom' : 'text-success-custom'}>●</span>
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
        <div className="flex-grow-1 position-relative map-bg">
          <svg className="map-svg-layer z-0">
            <path d="M 50,700 Q 300,300 450,400 T 900,100" fill="none" stroke="#ef4444" strokeWidth="4" strokeDasharray="8,8" />
            <path d="M 100,200 L 800,600" fill="none" stroke="#9ca3af" strokeWidth="4" strokeDasharray="8,8" />
            <circle cx="200" cy="215" r="8" fill="white" stroke="#9ca3af" strokeWidth="3" />
            <circle cx="450" cy="650" r="8" fill="white" stroke="#9ca3af" strokeWidth="3" />
            <circle cx="450" cy="400" r="10" fill="#ef4444" />
            <circle cx="550" cy="450" r="8" fill="white" stroke="#ef4444" strokeWidth="4" />
          </svg>

          {/* Dynamic Map Marker Based on selectedBus */}
          {selectedBus && (
            <div className="position-absolute text-white d-flex align-items-center justify-content-center rounded map-marker-1">
              <div className="bg-dark rounded p-2 shadow position-relative">
                <div className="font-poppins text-danger-custom text-065 fw-bold">LIVE · {selectedBus.busNumber}</div>
                <div className="font-inter text-white text-065">ETA {selectedBus.etaMinutes}</div>
                <div className="position-absolute top-0 start-0 translate-middle p-1 bg-danger rounded-circle border border-2 border-white w-12 h-12 mt-15"></div>
              </div>
            </div>
          )}

          <div className="position-absolute bottom-floating-panel p-4 shadow-lg d-flex justify-content-between align-items-center">
            {selectedBus ? (
              <>
                <div>
                  <div className="font-georgia text-secondary ls-1 text-070">SELECTED BUS</div>
                  <h3 className="font-poppins fw-bolder m-0 text-dark">{selectedBus.busNumber} — {selectedBus.routeName}</h3>
                  <div className="font-georgia text-secondary mt-1 text-090">{selectedBus.type} | {selectedBus.operator}</div>
                </div>
                <div className="d-flex align-items-center gap-4">
                  <div className="text-end">
                    <div className="font-georgia text-secondary ls-1 text-070">ARRIVES AT YOUR STOP</div>
                    <div className="font-poppins fw-bolder text-danger text-huge line-height-1">{selectedBus.etaMinutes.replace(' min', '')} <span className="fs-5">min</span></div>
                  </div>
                  <Button className="btn-custom-red px-4 py-3 font-poppins fs-5 shadow-sm rounded-3 d-flex align-items-center gap-2">
                    <img src={bell} alt="Bell" className="icon-lg-white icon-sm" /> Set Alert
                  </Button>
                </div>
              </>
            ) : (
              <div>
                <h3 className="font-poppins fw-bolder m-0 text-dark">Select a bus to track</h3>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Details of Selected Bus */}
        <div className="sidebar-right bg-white border-start d-flex flex-column overflow-auto custom-scrollbar">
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
                  <span className="fw-bold text-dark font-poppins">{selectedBus.capacity} seats</span>
                </div>
                <div className="d-flex justify-content-between font-inter text-085 mb-2">
                  <span className="text-secondary font-georgia">GPS Tier</span>
                  <span className="fw-bold text-success-custom font-poppins">{selectedBus.gpsTier}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center font-inter text-085">
                  <span className="text-secondary font-georgia">Crowd</span>
                  <Badge bg={selectedBus.crowdStatus === 'Full' ? 'danger' : selectedBus.crowdStatus === 'Moderate' ? 'warning' : 'success'} className="bg-opacity-25 text-dark border border-secondary border-opacity-25 fw-normal px-2 py-1 font-poppins">
                    {selectedBus.crowdStatus}
                  </Badge>
                </div>
              </div>

              <div className="p-4 border-bottom">
                <h6 className="font-georgia text-secondary mb-4 ls-05 text-075">UPCOMING STOPS</h6>
                <div className="timeline-container font-inter">
                  {/* Dynamic stops rendering if available, else fallback */}
                  {(selectedBus.stops && selectedBus.stops.length > 0) ? (
                    selectedBus.stops.map((stop, i) => (
                      <div className="timeline-item d-flex mb-4" key={i}>
                        <div className="timeline-dot-gray mt-1 me-3"></div>
                        <div>
                          <div className="fw-bold text-secondary text-090 font-poppins">{stop.stopName}</div>
                          <div className="text-secondary font-georgia text-080">{stop.scheduledArrivalTime || '--:--'}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-secondary font-inter text-085">Live stops loading...</div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="p-4 text-center text-secondary font-inter mt-5">
              Select a bus from the left panel to view detailed information and upcoming stops.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default LiveTrackerGovt;