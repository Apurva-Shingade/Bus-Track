import React from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Form } from 'react-bootstrap';

import logo from '../assets/Images/Bus-track-logo.svg';
import clock from '../assets/Images/clock.svg';
import bell from '../assets/Images/bell.svg';
import house from '../assets/Images/house.svg';
import target from '../assets/Images/target.svg';
import points from '../assets/Images/points.svg';
import track from '../assets/Images/track.svg';
import explore from '../assets/Images/explore.svg';

const LiveTrackerGovt = () => {

  const buses = [
    { id: 'MH-12 · ST-447', route: 'Aurangabad → Pune', via: 'Via: Ahmednagar, Daund', eta: '4 min', status: 'LIVE', crowd: 'Moderate', tier: 'Tier 1' },
    { id: 'MSRTC-22 · AC Express', route: 'Nashik → Mumbai', via: 'Kasara, Thane, Dadar', eta: '12 min', status: 'LIVE', crowd: 'Full', tier: '' },
    { id: 'PMT-B9 · Ordinary', route: 'Kothrud → Hadapsar', via: 'Deccan, Swargate, Bibwewadi', eta: 'Dep 14:30', status: 'SCHED', crowd: 'Empty', tier: '' },
    { id: 'ST-331 · Semi-Luxury', route: 'Solapur → Latur', via: 'Osmanabad', eta: '28 min', status: 'LIVE', crowd: 'Empty', tier: '' },
    { id: 'MSRTC-08 · Shivneri', route: 'Pune → Mumbai (AC)', via: 'Expressway Direct', eta: '6 min', status: 'LIVE', crowd: 'Full', tier: '' },
  ];

  return (
    <div className="live-tracker-layout vh-100 d-flex flex-column overflow-hidden bg-white">
      
      {/* Sub-Header Navbar */}
      <div className="tracker-subheader d-flex align-items-center justify-content-between px-4 py-2 border-bottom">
        <div className="d-flex align-items-center font-inter text-085 text-secondary">
          <Link to="/track" className="text-secondary link-no-decor me-2">Dashboard</Link> &rsaquo; 
          <span className="text-danger fw-bold ms-2 font-poppins">Live Bus Tracker</span>
        </div>
        
        {/* Government vs Private Switch */}
        <div className="d-flex bg-light rounded-pill p-1">
          <Button variant="dark" className="rounded-pill px-4 py-1 text-085 font-poppins border-0">
            Government Buses
          </Button>
          <Button as={Link} to="/tracker-private" variant="light" className="rounded-pill px-4 py-1 text-085 font-poppins border-0 text-secondary link-no-decor ">
            Private Buses
          </Button>
        </div>

        <div className="d-flex align-items-center font-inter text-085">
          <span className="text-secondary me-3 font-georgia">Active Buses: <strong className="text-dark font-poppins">142</strong></span>
          <span className="text-secondary me-4 border-start ps-3 font-georgia">Live Tracking: <strong className="text-danger font-poppins">97</strong></span>
          <Button variant="outline-danger" className="rounded-pill px-3 py-1 font-poppins text-080">+ Add Route</Button>
        </div>
      </div>

      {/* Main Container */}
      <div className="d-flex flex-grow-1 overflow-hidden">
        
        {/* Left Sidebar */}
        <div className="sidebar-left d-flex flex-column bg-dark text-white">
          <div className="p-3 border-bottom border-secondary border-opacity-25">
            <h6 className="font-poppins text-secondary mb-2 ls-05 text-075 d-flex align-items-center gap-2">
              <img src={explore} alt="Search" className="feature-image" />
              SEARCH BUSES
            </h6>
            <div className="position-relative">
              <span className="position-absolute top-50 start-0 translate-middle-y ms-3">
                <img src={explore} alt="Search" className="feature-image opacity-75" />
              </span>
              <Form.Control type="text" placeholder="Bus no., route, stop..." className="search-input-dark ps-5 font-inter text-085 rounded-3" />
            </div>
            
            <h6 className="font-poppins text-secondary mt-3 mb-2 ls-05 text-075">FILTER BY</h6>
            <div className="d-flex flex-wrap gap-2 font-inter text-080 mb-1">
              <Badge pill bg="danger" className="px-3 py-2 fw-normal cur-pointer font-poppins">All</Badge>
              <Badge pill bg="secondary" className="px-3 py-2 bg-opacity-25 text-white fw-normal cur-pointer border border-secondary border-opacity-50">MSRTC</Badge>
              <Badge pill bg="secondary" className="px-3 py-2 bg-opacity-25 text-white fw-normal cur-pointer border border-secondary border-opacity-50">ST Bus</Badge>
              <Badge pill bg="secondary" className="px-3 py-2 bg-opacity-25 text-white fw-normal cur-pointer border border-secondary border-opacity-50">PMT</Badge>
            </div>
          </div>

          <div className="flex-grow-1 overflow-auto p-3 custom-scrollbar">
            <h6 className="font-poppins text-secondary mb-3 ls-05 text-070 d-flex align-items-center gap-2">
              <img src={explore} alt="Routes" className="feature-image" />
              NEARBY ROUTES · 6 FOUND
            </h6>
            
            {buses.map((bus, index) => (
              <div key={index} className={`p-3 mb-3 rounded-3 ${index === 0 ? 'bus-item-active' : 'bus-item-inactive'}`}>
                <div className="d-flex justify-content-between align-items-start mb-1">
                  <div className="font-poppins fw-bold text-090">{bus.id}</div>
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
                    <span className={bus.crowd === 'Moderate' ? 'text-warning-custom' : bus.crowd === 'Full' ? 'text-danger-custom' : 'text-success-custom'}>●</span>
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
                <img src={track} alt="Track Location" className="feature-image" />
                Share My Location
              </span>
              <span className="font-georgia text-secondary text-opacity-75 text-070 text-capitalize">Earn +2 pts/min</span>
            </Button>
          </div>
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

          <div className="position-absolute map-text-1 font-georgia">MUMBAI DADAR</div>
          <div className="position-absolute map-text-2 font-georgia">PUNE BYPASS</div>
          <div className="position-absolute map-text-3 font-georgia">AHMEDNAGAR</div>
          <div className="position-absolute map-text-4 font-georgia">DAUND</div>

          <div className="position-absolute top-0 start-0 m-3 w-100 pe-5 d-flex gap-2 z-10 mw-600">
            <div className="position-relative flex-grow-1">
              <span className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary">
                <img src={explore} alt="Explore" className="feature-image opacity-75" />
              </span>
              <Form.Control type="text" placeholder="Search a bus stop or area..." className="search-input-light py-3 ps-5 font-inter text-095 rounded-3" />
            </div>
            <Button variant="white" className="shadow-sm border-0 bg-white text-dark font-poppins px-4 rounded-3 d-flex align-items-center gap-2">
              <img src={explore} alt="Explore" className="feature-image" />
              Filters
            </Button>
          </div>

          <div className="position-absolute top-0 end-0 m-3 d-flex flex-column gap-2 z-10">
            <div className="bg-white rounded shadow-sm d-flex flex-column overflow-hidden">
              <Button variant="white" className="border-0 border-bottom rounded-0 py-2 fw-bold">+</Button>
              <Button variant="white" className="border-0 rounded-0 py-2 fw-bold">−</Button>
            </div>
            <Button variant="white" className="rounded shadow-sm border-0 py-2">
              <img src={target} alt="Target Location" className="feature-image" />
            </Button>
          </div>

          <div className="position-absolute text-white d-flex align-items-center justify-content-center rounded map-marker-1">
            <div className="bg-dark rounded p-2 shadow position-relative">
              <div className="font-poppins text-danger-custom text-065">LIVE · ST-447</div>
              <div className="font-inter text-white text-065">→ Pune · ETA 4m</div>
              <div className="position-absolute top-0 start-0 translate-middle p-1 bg-danger rounded-circle border border-2 border-white w-12 h-12 mt-15"></div>
            </div>
          </div>

          <div className="position-absolute bottom-floating-panel p-4 shadow-lg d-flex justify-content-between align-items-center">
            <div>
              <div className="font-georgia text-secondary ls-1 text-070">SELECTED BUS</div>
              <h3 className="font-poppins fw-bolder m-0 text-dark">MH-12 ST-447 — Aurangabad &rarr; Pune</h3>
              <div className="font-georgia text-secondary mt-1 text-090">Via: Ahmednagar · Daund · Swargate</div>
            </div>
            <div className="d-flex align-items-center gap-4">
              <div className="text-end">
                <div className="font-georgia text-secondary ls-1 text-070">ARRIVES AT YOUR STOP</div>
                <div className="font-poppins fw-bolder text-danger text-huge line-height-1">4 <span className="fs-5">min</span></div>
              </div>
              <Button className="btn-custom-red px-4 py-3 font-poppins fs-5 shadow-sm rounded-3 d-flex align-items-center gap-2">
                <img src={bell} alt="Bell" className="icon-lg-white icon-sm" />
                Set Alert
              </Button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="sidebar-right bg-white border-start d-flex flex-column overflow-auto custom-scrollbar">
          <div className="p-4 border-bottom">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="font-poppins fw-bolder m-0">ST-447</h5>
              <Badge bg="success" className="bg-opacity-25 text-success border border-success font-poppins rounded-pill px-2">● LIVE</Badge>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">Operator</span>
              <span className="fw-bold text-dark font-poppins">MSRTC</span>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">Type</span>
              <span className="fw-bold text-dark font-poppins">Ordinary</span>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">Capacity</span>
              <span className="fw-bold text-dark font-poppins">52 seats</span>
            </div>
            <div className="d-flex justify-content-between font-inter text-085 mb-2">
              <span className="text-secondary font-georgia">GPS Tier</span>
              <span className="fw-bold text-success-custom font-poppins">Tier 1 (Staff)</span>
            </div>
            <div className="d-flex justify-content-between align-items-center font-inter text-085">
              <span className="text-secondary font-georgia">Crowd</span>
              <Badge bg="warning" className="bg-opacity-25 text-warning-custom border border-warning fw-normal px-2 py-1 font-poppins">Moderate</Badge>
            </div>
          </div>

          <div className="p-4 border-bottom">
            <h6 className="font-georgia text-secondary mb-4 ls-05 text-075">UPCOMING STOPS</h6>
            <div className="timeline-container font-inter">
              <div className="timeline-item d-flex mb-4">
                <div className="timeline-dot-red mt-1 me-3"></div>
                <div>
                  <div className="fw-bold text-dark text-090 font-poppins">Ahmednagar ST</div>
                  <div className="text-secondary font-georgia text-080">Passed · 13:40</div>
                </div>
              </div>
              <div className="timeline-item d-flex mb-4">
                <div className="timeline-dot-red mt-1 me-3 position-relative">
                  <span className="position-absolute top-50 start-50 translate-middle timeline-pulse"></span>
                </div>
                <div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-bold text-dark text-090 font-poppins">Daund</span>
                    <Badge bg="danger" className="bg-opacity-10 text-danger border-0 font-poppins text-060">NEXT</Badge>
                  </div>
                  <div className="text-danger-custom font-georgia text-080">Arriving in 4 min &larr;</div>
                </div>
              </div>
              <div className="timeline-item d-flex mb-4">
                <div className="timeline-dot-gray mt-1 me-3"></div>
                <div>
                  <div className="fw-bold text-secondary text-090 font-poppins">Swargate</div>
                  <div className="text-secondary font-georgia text-080">~14:22</div>
                </div>
              </div>
              <div className="timeline-item d-flex mb-4">
                <div className="timeline-dot-gray mt-1 me-3"></div>
                <div>
                  <div className="fw-bold text-secondary text-090 font-poppins">Pune Station</div>
                  <div className="text-secondary font-georgia text-080">~14:45</div>
                </div>
              </div>
              <div className="timeline-item d-flex">
                <div className="timeline-dot-gray mt-1 me-3"></div>
                <div>
                  <div className="fw-bold text-secondary text-090 font-poppins">Shivajinagar</div>
                  <div className="text-secondary font-georgia text-080">~14:58</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-bottom">
            <h6 className="font-georgia text-secondary mb-3 ls-05 text-075">YOUR TRANSIT POINTS</h6>
            <div className="bg-dark rounded-3 p-3 text-center text-white position-relative overflow-hidden">
              <div className="font-poppins fw-bolder text-danger-custom text-huge line-height-1">47</div>
              <div className="font-inter text-secondary mb-3 text-080">Transit Points</div>
              <div className="d-flex flex-column text-start gap-2 font-inter text-075">
                <div className="text-light text-opacity-75 d-flex align-items-center gap-2">
                  <img src={points} alt="Points" className="feature-image" />
                  Redeem 50 pts &rarr; Free Pass
                </div>
                <div className="text-light text-opacity-75 d-flex align-items-center gap-2">
                  <img src={track} alt="Location" className="feature-image" />
                  Share location &rarr; earn pts
                </div>
              </div>
            </div>
          </div>

          <div className="p-4">
            <h6 className="font-georgia text-secondary mb-3 ls-05 text-075">SAVED ROUTES</h6>
            <div className="mb-3">
              <div className="fw-bold font-inter text-dark text-095 font-poppins d-flex align-items-center gap-2">
                <img src={house} alt="Home" className="feature-image" />
                Home &rarr; Office
              </div>
              <div className="text-secondary font-georgia text-080">ST-447 · Daily 8:30 AM</div>
            </div>
            <div>
              <div className="fw-bold font-inter text-dark text-095 font-poppins d-flex align-items-center gap-2">
                <img src={explore} alt="Explore Route" className="feature-image" />
                College &rarr; City
              </div>
              <div className="text-secondary font-georgia text-080">PMT-B9 · Mon-Fri</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LiveTrackerGovt;