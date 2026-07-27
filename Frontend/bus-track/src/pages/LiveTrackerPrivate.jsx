import React from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Form } from 'react-bootstrap';

// SVG Asset Imports
import bell from '../assets/Images/bell.svg';
import house from '../assets/Images/house.svg';
import target from '../assets/Images/target.svg';
import points from '../assets/Images/points.svg';
import track from '../assets/Images/track.svg';
import explore from '../assets/Images/explore.svg';

import '../index.css';

const LiveTrackerPrivate = () => {

  const privateBuses = [
    { id: 'PVT-88 · Neeta Volvo', route: 'Pune (Wakad) → Mumbai', via: 'Via: Expressway, Navi Mumbai', eta: '6 min', status: 'LIVE', crowd: 'Full', tier: 'Tier 2' },
    { id: 'PVT-21 · VRL Travels', route: 'Pune → Nashik', via: 'Via: Sangamner, Narayangaon', eta: '14 min', status: 'LIVE', crowd: 'Moderate', tier: 'Tier 2' },
    { id: 'PVT-09 · Prasanna Purple', route: 'Pune → Kolhapur', via: 'Via: Satara, Karad', eta: '22 min', status: 'LIVE', crowd: 'Empty', tier: 'Tier 2' },
    { id: 'PVT-45 · Hans Travels', route: 'Mumbai → Indore', via: 'Via: Nashik, Dhule', eta: 'Dep 18:00', status: 'SCHED', crowd: 'Empty', tier: '' },
  ];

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
          <span className="text-secondary me-3 font-georgia">Active Fleets: <strong className="text-dark font-poppins">54</strong></span>
          <span className="text-secondary me-4 border-start ps-3 font-georgia">Live Tracking: <strong className="text-danger font-poppins">38</strong></span>
          <Button variant="outline-danger" className="rounded-pill px-3 py-1 font-poppins text-080">+ Add Route</Button>
        </div>
      </div>

      {/* Main Container */}
      <div className="d-flex flex-grow-1 overflow-hidden">
        
        {/* Left Sidebar */}
        <div className="sidebar-left d-flex flex-column bg-dark text-white" style={{ width: '320px', minWidth: '320px' }}>
          <div className="p-3 border-bottom border-secondary border-opacity-25">
            <h6 className="font-poppins text-secondary mb-2 ls-05 text-075 d-flex align-items-center gap-2">
              <img src={explore} alt="Search" style={{ width: '14px', height: '14px', filter: 'brightness(0) invert(0.7)' }} />
              SEARCH PRIVATE BUSES
            </h6>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ms-3">
                <img src={explore} alt="Search" style={{ width: '14px', height: '14px', opacity: 0.6 }} />
              </span>
              <Form.Control type="text" placeholder="Operator, bus no., city..." className="search-input-dark ps-5 font-inter text-085 rounded-3 bg-secondary bg-opacity-25 text-white border-0" />
            </div>
            
            <h6 className="font-poppins text-secondary mt-3 mb-2 ls-05 text-075">FILTER BY</h6>
            <div className="d-flex flex-wrap gap-2 font-inter text-080 mb-1">
              <Badge pill bg="danger" className="px-3 py-2 fw-normal cur-pointer font-poppins">All</Badge>
              <Badge pill bg="secondary" className="px-3 py-2 bg-opacity-25 text-white fw-normal cur-pointer border border-secondary border-opacity-50">Neeta</Badge>
              <Badge pill bg="secondary" className="px-3 py-2 bg-opacity-25 text-white fw-normal cur-pointer border border-secondary border-opacity-50">VRL</Badge>
              <Badge pill bg="secondary" className="px-3 py-2 bg-opacity-25 text-white fw-normal cur-pointer border border-secondary border-opacity-50">Purple</Badge>
            </div>
          </div>

          <div className="flex-grow-1 overflow-auto p-3 custom-scrollbar">
            <h6 className="font-poppins text-secondary mb-3 ls-05 text-070 d-flex align-items-center gap-2">
              <img src={explore} alt="Routes" style={{ width: '12px', height: '12px', filter: 'brightness(0) invert(0.7)' }} />
              NEARBY PRIVATE ROUTES · {privateBuses.length} FOUND
            </h6>
            
            {privateBuses.map((bus, index) => (
              <div key={index} className={`p-3 mb-3 rounded-3 border ${index === 0 ? 'bg-danger bg-opacity-10 border-danger' : 'bg-secondary bg-opacity-10 border-secondary border-opacity-25'}`}>
                <div className="d-flex justify-content-between align-items-start mb-1">
                  <div className="font-poppins fw-bold text-090 text-white">{bus.id}</div>
                  <Badge bg={bus.status === 'LIVE' ? 'success' : 'secondary'} className={`bg-opacity-25 ${bus.status === 'LIVE' ? 'text-success' : 'text-white'} border border-${bus.status === 'LIVE' ? 'success' : 'secondary'} font-poppins text-065`}>
                    {bus.status === 'LIVE' ? '● LIVE' : bus.status}
                  </Badge>
                </div>
                <div className="font-inter text-light text-opacity-75 mb-1 text-080">{bus.route}</div>
                <div className="font-georgia text-secondary mb-3 text-070">{bus.via}</div>
                
                <div className="d-flex justify-content-between align-items-center font-inter text-075 mt-2">
                  <Badge bg={bus.status === 'LIVE' ? 'danger' : 'secondary'} className="bg-opacity-25 text-white border border-secondary border-opacity-25 px-2 py-1 font-poppins">
                    {bus.status === 'LIVE' ? `ETA ${bus.eta}` : bus.eta}
                  </Badge>
                  <div className="d-flex align-items-center gap-1">
                    <span className={bus.crowd === 'Moderate' ? 'text-warning' : bus.crowd === 'Full' ? 'text-danger' : 'text-success'}>●</span>
                    <span className="text-secondary font-georgia">{bus.crowd}</span>
                  </div>
                  {bus.tier && <div className="text-secondary font-georgia">{bus.tier}</div>}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-top border-secondary border-opacity-25">
            <Button variant="outline-danger" className="w-100 py-2 font-poppins d-flex flex-column align-items-center justify-content-center rounded-3">
              <span className="d-flex align-items-center gap-2">
                <img src={track} alt="Track Location" style={{ width: '16px', height: '16px' }} />
                Share My Location
              </span>
              <span className="font-georgia text-secondary text-opacity-75 text-070 text-capitalize">Earn +2 pts/min</span>
            </Button>
          </div>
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

          <div className="position-absolute font-georgia text-secondary fw-bold" style={{ top: '150px', left: '200px' }}>PUNE WAKAD</div>
          <div className="position-absolute font-georgia text-secondary fw-bold" style={{ top: '350px', left: '500px' }}>LONAVALA EXIT</div>
          <div className="position-absolute font-georgia text-secondary fw-bold" style={{ top: '550px', left: '350px' }}>NAVI MUMBAI</div>

          {/* Map Top Bar */}
          <div className="position-absolute top-0 start-0 m-3 w-100 pe-5 d-flex gap-2 z-10" style={{ maxWidth: '600px' }}>
            <div className="position-relative flex-grow-1">
              <span className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary">
                <img src={explore} alt="Explore" style={{ width: '16px', height: '16px', opacity: 0.6 }} />
              </span>
              <Form.Control type="text" placeholder="Search a private bus stop..." className="bg-white border-0 shadow-sm py-3 ps-5 font-inter text-095 rounded-3" />
            </div>
            <Button variant="white" className="shadow-sm border-0 bg-white text-dark font-poppins px-4 rounded-3 d-flex align-items-center gap-2">
              <img src={explore} alt="Filters" style={{ width: '16px', height: '16px' }} />
              Filters
            </Button>
          </div>

          {/* Zoom Controls */}
          <div className="position-absolute top-0 end-0 m-3 d-flex flex-column gap-2 z-10">
            <div className="bg-white rounded shadow-sm d-flex flex-column overflow-hidden">
              <Button variant="white" className="border-0 border-bottom rounded-0 py-2 fw-bold">+</Button>
              <Button variant="white" className="border-0 rounded-0 py-2 fw-bold">−</Button>
            </div>
            <Button variant="white" className="rounded shadow-sm border-0 py-2">
              <img src={target} alt="Target Location" style={{ width: '18px', height: '18px' }} />
            </Button>
          </div>

          {/* Map Marker Pin */}
          <div className="position-absolute text-white d-flex align-items-center justify-content-center rounded" style={{ top: '370px', left: '410px' }}>
            <div className="bg-dark rounded p-2 shadow position-relative">
              <div className="font-poppins text-primary text-065 fw-bold">LIVE · PVT-88</div>
              <div className="font-inter text-white text-065">→ Mumbai · ETA 6m</div>
            </div>
          </div>

          {/* Bottom Floating Panel */}
          <div className="position-absolute bottom-0 start-0 end-0 m-4 p-4 bg-white rounded-4 shadow-lg d-flex justify-content-between align-items-center" style={{ borderTop: '4px solid #2563eb' }}>
            <div>
              <div className="font-georgia text-secondary ls-1 text-070">SELECTED PRIVATE BUS</div>
              <h3 className="font-poppins fw-bolder m-0 text-dark">PVT-88 — Neeta Volvo Sleeper</h3>
              <div className="font-georgia text-secondary mt-1 text-090">Pune (Wakad) &rarr; Mumbai (Borivali)</div>
            </div>
            <div className="d-flex align-items-center gap-4">
              <div className="text-end">
                <div className="font-georgia text-secondary ls-1 text-070">ARRIVES AT YOUR STOP</div>
                <div className="font-poppins fw-bolder text-primary fs-1 m-0">6 <span className="fs-5">min</span></div>
              </div>
              <Button className="btn-custom-red px-4 py-3 font-poppins fs-5 shadow-sm rounded-3 d-flex align-items-center gap-2">
                <img src={bell} alt="Set Alert" style={{ width: '20px', height: '20px', filter: 'brightness(0) invert(1)' }} />
                Set Alert
              </Button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="sidebar-right bg-white border-start d-flex flex-column overflow-auto custom-scrollbar" style={{ width: '320px', minWidth: '320px' }}>
          <div className="p-4 border-bottom">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="font-poppins fw-bolder m-0">PVT-88</h5>
              <Badge bg="success" className="bg-opacity-25 text-success border border-success font-poppins rounded-pill px-2">● LIVE</Badge>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">Operator</span>
              <span className="fw-bold text-dark font-poppins">Neeta Travels</span>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">Type</span>
              <span className="fw-bold text-dark font-poppins">AC Multi-Axle Sleeper</span>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">Capacity</span>
              <span className="fw-bold text-dark font-poppins">36 berths</span>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">GPS Tier</span>
              <span className="fw-bold text-primary font-poppins">Tier 2 (Crowd)</span>
            </div>
            <div className="d-flex justify-content-between align-items-center font-inter text-085">
              <span className="text-secondary font-georgia">Crowd</span>
              <Badge bg="danger" className="bg-opacity-25 text-danger border border-danger fw-normal px-2 py-1 font-poppins">Full</Badge>
            </div>
          </div>

          <div className="p-4 border-bottom">
            <h6 className="font-georgia text-secondary mb-3 ls-05 text-075">YOUR TRANSIT POINTS</h6>
            <div className="bg-dark rounded-3 p-3 text-center text-white position-relative overflow-hidden">
              <div className="font-poppins fw-bolder text-warning fs-1">240</div>
              <div className="font-inter text-secondary mb-3 text-080">Transit Points</div>
              <div className="d-flex flex-column text-start gap-2 font-inter text-075">
                <div className="text-light text-opacity-75 d-flex align-items-center gap-2">
                  <img src={points} alt="Points" style={{ width: '16px', height: '16px' }} />
                  Redeem 50 pts &rarr; Free Pass
                </div>
                <div className="text-light text-opacity-75 d-flex align-items-center gap-2">
                  <img src={track} alt="Location" style={{ width: '16px', height: '16px' }} />
                  Share location &rarr; earn pts
                </div>
              </div>
            </div>
          </div>

          <div className="p-4">
            <h6 className="font-georgia text-secondary mb-3 ls-05 text-075">SAVED ROUTES</h6>
            <div className="mb-3">
              <div className="fw-bold font-inter text-dark text-095 font-poppins d-flex align-items-center gap-2">
                <img src={house} alt="Home" style={{ width: '16px', height: '16px' }} />
                Wakad &rarr; Borivali
              </div>
              <div className="text-secondary font-georgia text-080">PVT-88 · Daily 7:00 AM</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LiveTrackerPrivate;