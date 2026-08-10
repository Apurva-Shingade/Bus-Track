import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Form, Row, Col, Spinner, Alert, Modal, Toast, ToastContainer } from 'react-bootstrap';
import axios from 'axios';
import { io } from 'socket.io-client';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const SmartRouteLine = ({ waypoints, color }) => {
  const [routeCoords, setRouteCoords] = useState([]);
  
  useEffect(() => {
    if (!waypoints || waypoints.length < 2) return;
    const fetchRoute = async () => {
      try {
        const coordsStr = waypoints.map(w => `${w.lng},${w.lat}`).join(';');
        const res = await axios.get(`https://router.project-osrm.org/route/v1/driving/${coordsStr}?overview=full&geometries=geojson`);
        if (res.data.routes && res.data.routes[0]) {
           const latLngs = res.data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
           setRouteCoords(latLngs);
        }
      } catch (err) {
         setRouteCoords(waypoints.map(w => [w.lat, w.lng]));
      }
    };
    fetchRoute();
  }, [waypoints]);

  if (routeCoords.length === 0) return null;
  return <Polyline positions={routeCoords} color={color} weight={5} opacity={0.8} />;
};

import explore from '../assets/Images/explore.svg';
import clock from '../assets/Images/clock.svg';
import bell from '../assets/Images/bell.svg';
import house from '../assets/Images/house.svg';
import target from '../assets/Images/target.svg';
import points from '../assets/Images/points.svg';
import track from '../assets/Images/track.svg';

// Connect to Socket.IO backend
const socket = io('http://localhost:5000');

// Component to handle auto-zooming
const MapFlyTo = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 13, { animate: true, duration: 1.5 });
    }
  }, [center, map]);
  return null;
};

const LiveTrackerGovt = () => {
  const getInitialState = (key, defaultValue) => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return saved;
      }
    }
    return defaultValue;
  };

  const [activeMode, setActiveMode] = useState(() => getInitialState('govt_activeMode', 'travelling')); // 'travelling' or 'onboard'
  
  // Search State
  const [boarding, setBoarding] = useState('');
  const [destination, setDestination] = useState('');
  const [buses, setBuses] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);

  // Broadcast State
  const [busNumber, setBusNumber] = useState(() => getInitialState('govt_busNumber', ''));
  const [busType, setBusType] = useState(() => getInitialState('govt_busType', 'Ordinary'));
  const [crowdStatus, setCrowdStatus] = useState(() => getInitialState('govt_crowdStatus', 'Moderate'));
  const [broadcastFrom, setBroadcastFrom] = useState(() => getInitialState('govt_broadcastFrom', ''));
  const [broadcastTo, setBroadcastTo] = useState(() => getInitialState('govt_broadcastTo', ''));
  const [broadcastLoading, setBroadcastLoading] = useState(false);
  const [broadcastMsg, setBroadcastMsg] = useState({ type: '', text: '' });
  const [locationSuggestions, setLocationSuggestions] = useState([]);

  // Add Route & Board Bus State
  const [showAddRoute, setShowAddRoute] = useState(false);
  const [newRoute, setNewRoute] = useState({ busNumber: '', routeName: '', capacity: 52 });
  const [addRouteLoading, setAddRouteLoading] = useState(false);
  const [boardLoading, setBoardLoading] = useState(false);

  // Map Bounds Auto-Updater
  const MapUpdater = ({ bus }) => {
    const map = useMap();
    useEffect(() => {
      if (bus && bus.stops && bus.stops.length > 0) {
        const bounds = L.latLngBounds(bus.stops.map(s => [s.location.lat, s.location.lng]));
        if (bus.currentLocation) {
          bounds.extend([bus.currentLocation.lat, bus.currentLocation.lng]);
        }
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14, animate: true, duration: 1.5 });
        }
      }
    }, [bus, map]);
    return null;
  };

  // Search Modal State
  const [showSearchModal, setShowSearchModal] = useState(false);

  // Maharashtra Cities for Autocomplete
  const maharashtraCities = [
    'Mumbai (Mumbai)', 'Pune (Pune)', 'Nagpur (Nagpur)', 'Nashik (Nashik)', 'Chhatrapati Sambhajinagar (Aurangabad)', 
    'Solapur (Solapur)', 'Amravati (Amravati)', 'Nanded (Nanded)', 'Kolhapur (Kolhapur)', 'Akola (Akola)', 'Jalgaon (Jalgaon)', 
    'Latur (Latur)', 'Dhule (Dhule)', 'Ahmednagar (Ahmednagar)', 'Chandrapur (Chandrapur)', 'Parbhani (Parbhani)', 'Jalna (Jalna)',
    'Bhusawal (Jalgaon)', 'Navi Mumbai (Thane)', 'Panvel (Raigad)', 'Thane (Thane)', 'Kalyan (Thane)', 'Bhiwandi (Thane)',
    'Ulhasnagar (Thane)', 'Vasai (Palghar)', 'Virar (Palghar)', 'Mira-Bhayandar (Thane)', 'Malegaon (Nashik)', 'Buldhana (Buldhana)',
    'Khamgaon (Buldhana)', 'Shegaon (Buldhana)', 'Washim (Washim)', 'Wardha (Wardha)', 'Yavatmal (Yavatmal)', 'Hingoli (Hingoli)',
    'Osmanabad (Dharashiv)', 'Beed (Beed)', 'Nandurbar (Nandurbar)', 'Palghar (Palghar)', 'Raigad (Raigad)', 'Ratnagiri (Ratnagiri)',
    'Sindhudurg (Sindhudurg)', 'Satara (Satara)', 'Sangli (Sangli)', 'Gondia (Gondia)', 'Bhandara (Bhandara)', 'Gadchiroli (Gadchiroli)'
  ];

  // Journey Lifecycle
  const [activeJourney, setActiveJourney] = useState(() => getInitialState('govt_activeJourney', false));
  const [watchId, setWatchId] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [showShareToast, setShowShareToast] = useState(false);

  const getPassedStopsCount = (bus) => {
    if (!bus.currentLocation || !bus.stops || bus.stops.length === 0) return 0;
    let closestIdx = 0;
    let minDistance = Infinity;
    bus.stops.forEach((stop, idx) => {
      if (!stop.location) return;
      const dx = stop.location.lat - bus.currentLocation.lat;
      const dy = stop.location.lng - bus.currentLocation.lng;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    return closestIdx;
  };

  // Leaflet Bus Icon
  const busIcon = new L.DivIcon({
    className: 'bus-marker',
    html: `<div style="background-color: #ef4444; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.5);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  const fetchSuggestions = async (val) => {
    if (!val || val.length < 2) {
      setLocationSuggestions([]);
      return;
    }
    try {
      const res = await axios.get(`https://photon.komoot.io/api/?q=${val}&bbox=72.6,15.6,80.9,22.0&limit=6`);
      if (res.data && res.data.features) {
        // filter out duplicates and map to names
        const names = Array.from(new Set(res.data.features.map(f => f.properties.name)));
        setLocationSuggestions(names);
      }
    } catch (err) {
      console.log('Autocomplete failed');
    }
  };

  const handleLocationChange = (setter, val) => {
    setter(val);
    fetchSuggestions(val);
  };

  // Initial Data Fetch & Socket Listeners
  useEffect(() => {
    // Get user location for map
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.log('Location error', err)
      );
    }

    // Fetch all active Govt buses on load
    const fetchGovtBuses = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/routes/fleet-status');
        if (res.data.success) {
          const govtBuses = res.data.data.filter(b => b.operator === 'Govt');
          setBuses(govtBuses);
          
          // Check for shared bus in URL
          const params = new URLSearchParams(window.location.search);
          const sharedBusNo = params.get('bus');
          if (sharedBusNo) {
            const sharedBus = govtBuses.find(b => b.busNumber === sharedBusNo);
            if (sharedBus) {
              setSelectedBus(sharedBus);
              setBoarding(sharedBus.stops?.[0]?.stopName || '');
              setDestination(sharedBus.stops?.[sharedBus.stops.length-1]?.stopName || '');
              setActiveMode('travelling');
            }
          } else {
            const activeBuses = govtBuses.filter(b => b.status === 'Active');
            if (activeBuses.length > 0) {
              setSelectedBus(activeBuses[0]);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load fleet status", err);
      }
    };
    
    fetchGovtBuses();

    // Listen for live location/ETA updates
    socket.on('bus_location_updated', (updatedBus) => {
      if (updatedBus.operator === 'Govt') {
        setBuses(prevBuses => {
          const exists = prevBuses.find(b => b.busNumber === updatedBus.busNumber);
          if (exists) {
            return prevBuses.map(b => b.busNumber === updatedBus.busNumber ? updatedBus : b);
          }
          return [...prevBuses, updatedBus];
        });
        // Update selected bus if it's the one being tracked
        setSelectedBus(prev => (prev && prev.busNumber === updatedBus.busNumber) ? updatedBus : prev);
      }
    });

    return () => socket.off('bus_location_updated');
  }, []);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('govt_activeMode', JSON.stringify(activeMode));
    localStorage.setItem('govt_busNumber', JSON.stringify(busNumber));
    localStorage.setItem('govt_busType', JSON.stringify(busType));
    localStorage.setItem('govt_crowdStatus', JSON.stringify(crowdStatus));
    localStorage.setItem('govt_broadcastFrom', JSON.stringify(broadcastFrom));
    localStorage.setItem('govt_broadcastTo', JSON.stringify(broadcastTo));
    localStorage.setItem('govt_activeJourney', JSON.stringify(activeJourney));
  }, [activeMode, busNumber, busType, crowdStatus, broadcastFrom, broadcastTo, activeJourney]);

  // Resume journey on reload
  useEffect(() => {
    if (activeJourney && !watchId && busNumber) {
      if (navigator.geolocation) {
        const id = navigator.geolocation.watchPosition(
          async (pos) => {
            setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            await axios.post('http://localhost:5000/api/routes/update-location', {
              busNumber,
              lat: pos.coords.latitude,
              lng: pos.coords.longitude
            }).catch(() => {});
          },
          (err) => console.log('Geolocation error:', err),
          { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
        );
        setWatchId(id);
      }
    }
  }, [activeJourney, busNumber, watchId]);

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

    const sendRequest = async (lat, lng) => {
      try {
        const payload = {
          userId: 'demo-user-123',
          busNumber,
          busType,
          operator: 'Govt',
          crowdStatus,
          from: broadcastFrom,
          to: broadcastTo,
          locationUpdate: broadcastFrom && broadcastTo ? `Live GPS Stream (${broadcastFrom} to ${broadcastTo})` : "Live GPS Coordinate Stream requested",
          lat: lat || 19.0760, // Fallback to Mumbai if denied
          lng: lng || 72.8777
        };
        
        const res = await axios.post('http://localhost:5000/api/passenger-request/add', payload);
        if (res.data.success) {
          setBroadcastMsg({ type: 'success', text: 'Live Journey Started!' });
          setActiveJourney(true);
          
          if (res.data.data.route) {
            const newRoute = res.data.data.route;
            setBuses(prev => {
              const exists = prev.find(b => b.busNumber === newRoute.busNumber);
              if (exists) return prev.map(b => b.busNumber === newRoute.busNumber ? newRoute : b);
              return [...prev, newRoute];
            });
            setSelectedBus(newRoute);
          }

          // Start watching position and send updates to the route controller
          if (navigator.geolocation) {
            const id = navigator.geolocation.watchPosition(
              async (pos) => {
                setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                await axios.post('http://localhost:5000/api/routes/update-location', {
                  busNumber,
                  lat: pos.coords.latitude,
                  lng: pos.coords.longitude
                });
              },
              (err) => console.log('Geolocation error:', err),
              { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
            );
            setWatchId(id);
          }
        }
      } catch (err) {
        setBroadcastMsg({ type: 'danger', text: 'Failed to start journey.' });
      } finally {
        setBroadcastLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => sendRequest(pos.coords.latitude, pos.coords.longitude),
        (err) => sendRequest(null, null)
      );
    } else {
      sendRequest(null, null);
    }
  };

  const handleEndJourney = async () => {
    if (watchId) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    setActiveJourney(false);

    if (busNumber) {
      await axios.post('http://localhost:5000/api/routes/update-location', {
        busNumber,
        status: 'Offline'
      }).catch(() => {});
    }

    setBroadcastMsg({ type: 'success', text: 'Journey Ended. Bus marked as Offline.' });
    
    // Completely nuke tracking state
    localStorage.removeItem('activeJourney');

    // Clear form completely to avoid needing a refresh
    setBusNumber('');
    setBroadcastFrom('');
    setBroadcastTo('');
    setSelectedBus(null);
  };

  const handleShare = async (isTrackingMode = false) => {
    let busNumToShare = busNumber;
    let lat = userLocation?.lat || 19.0760;
    let lng = userLocation?.lng || 72.8777;
    let from = broadcastFrom;
    let to = broadcastTo;

    // If they are sharing from the floating panel (Tracking mode)
    if (isTrackingMode && selectedBus) {
      busNumToShare = selectedBus.busNumber;
      lat = selectedBus.currentLocation?.lat || lat;
      lng = selectedBus.currentLocation?.lng || lng;
      from = selectedBus.stops?.[0]?.stopName || 'Origin';
      to = selectedBus.stops?.[selectedBus.stops.length-1]?.stopName || 'Destination';
    }

    const shareUrl = `${window.location.origin}/tracker-govt?bus=${busNumToShare}`;
    const gmapsLink = `https://maps.google.com/?q=${lat},${lng}`;
    
    const shareText = `🚌 Track Bus ${busNumToShare} Live!\n\nRoute: ${from} ➔ ${to}\n📍 Live GPS: ${gmapsLink}\n\nTrack full journey in real-time here: ${shareUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Live Tracking: Bus ${busNumToShare}`,
          text: shareText
        });
      } catch (err) {
        navigator.clipboard.writeText(shareText);
        setShowShareToast(true);
      }
    } else {
      navigator.clipboard.writeText(shareText);
      setShowShareToast(true);
    }
  };

  const handleAddRoute = async () => {
    if (!newRoute.busNumber || !newRoute.routeName) return;
    setAddRouteLoading(true);
    try {
      const payload = {
        ...newRoute,
        operator: 'Govt',
        type: 'Ordinary',
        routeId: `RT-${Math.floor(Math.random() * 1000)}`,
        stops: []
      };
      await axios.post('http://localhost:5000/api/routes', payload);
      setShowAddRoute(false);
      setNewRoute({ busNumber: '', routeName: '', capacity: 52 });
      // Refresh list
      const res = await axios.get('http://localhost:5000/api/routes/fleet-status');
      if (res.data.success) {
        const govtBuses = res.data.data.filter(b => b.operator === 'Govt');
        setBuses(govtBuses);
      }
    } catch (err) {
      console.error("Add route failed", err);
    } finally {
      setAddRouteLoading(false);
    }
  };

  const handleBoardBus = async () => {
    setBoardLoading(true);
    try {
      await axios.post('http://localhost:5000/api/wallet/redeem', {
        userId: 'demo-user-123',
        points: 50,
        title: 'Board Bus',
        description: `Boarding ${selectedBus?.busNumber}`
      });
      alert('Boarded bus successfully! 50 points deducted.');
      
      // Switch to broadcasting mode automatically
      if (selectedBus) {
        setBusNumber(selectedBus.busNumber);
        setBroadcastFrom(selectedBus.boardingStation || selectedBus.stops?.[0]?.stopName || '');
        setBroadcastTo(selectedBus.destinationStation || selectedBus.stops?.[selectedBus.stops.length-1]?.stopName || '');
        setBusType(selectedBus.type || 'MSRTC Ordinary');
        setActiveMode('onboard');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to board bus');
    } finally {
      setBoardLoading(false);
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
          <Button variant="outline-danger" onClick={() => setShowAddRoute(true)} className="rounded-pill px-3 py-1 font-poppins text-080">+ Add Route</Button>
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
                  <img src={explore} alt="Search" className="feature-image" style={{ filter: 'brightness(0) invert(0.7)' }} /> TRACK GOVT BUSES
                </h6>
                <Button 
                  variant="danger" 
                  className="w-100 font-poppins fw-bold text-085 rounded-3 py-2 border-0 mb-3"
                  onClick={() => setShowSearchModal(true)}
                >
                  <img src={explore} alt="Search" className="me-2" style={{ width: '16px', filter: 'brightness(0) invert(1)' }}/>
                  Search Buses →
                </Button>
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
                    disabled={activeJourney}
                    className="search-input-dark font-inter text-085 rounded-3 mb-2" 
                  />
                  <Form.Control 
                    type="text" 
                    placeholder="From (Boarding)..." 
                    value={broadcastFrom}
                    onChange={(e) => setBroadcastFrom(e.target.value)}
                    disabled={activeJourney}
                    className="search-input-dark font-inter text-085 rounded-3 mb-2" 
                  />
                  <Form.Control 
                    type="text" 
                    placeholder="To (Destination)..." 
                    value={broadcastTo}
                    onChange={(e) => setBroadcastTo(e.target.value)}
                    disabled={activeJourney}
                    className="search-input-dark font-inter text-085 rounded-3 mb-2" 
                  />
                  <Form.Select 
                    value={busType}
                    onChange={(e) => setBusType(e.target.value)}
                    disabled={activeJourney}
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

                  {!activeJourney ? (
                    <Button 
                      variant="danger" 
                      onClick={handleBroadcast}
                      disabled={broadcastLoading}
                      className="w-100 font-poppins fw-bold text-085 rounded-3 py-2 border-0 d-flex align-items-center justify-content-center gap-2 mt-2"
                    >
                      {broadcastLoading ? <Spinner size="sm" /> : <><img src={points} alt="Points" style={{ width: '14px' }} /> Start Broadcasting (+20 pts)</>}
                    </Button>
                  ) : (
                    <div className="d-flex gap-2 mt-2">
                      <Button 
                        variant="secondary" 
                        onClick={() => handleShare(false)}
                        className="w-50 font-poppins fw-bold text-085 rounded-3 py-2 border-0 d-flex align-items-center justify-content-center gap-2"
                      >
                        Share Live Status
                      </Button>
                      <Button 
                        variant="warning" 
                        onClick={handleEndJourney}
                        className="w-50 font-poppins fw-bold text-dark text-085 rounded-3 py-2 border-0 d-flex align-items-center justify-content-center gap-2"
                      >
                        <img src={target} alt="Stop" style={{ width: '14px' }} /> End Journey
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Results List or Timeline */}
          {activeMode === 'travelling' && (
            <div className="flex-grow-1 overflow-auto p-3 custom-scrollbar border-top border-secondary border-opacity-25">
              <h6 className="font-poppins text-secondary mb-3 ls-05 text-070 d-flex align-items-center gap-2">
                <img src={track} alt="Tracker" style={{ width: '12px', height: '12px', filter: 'brightness(0) invert(0.7)' }} />
                LIVE JOURNEY TRACKER
              </h6>
              
              {!selectedBus ? (
                <div className="text-secondary font-inter text-085 text-center mt-4">
                  Please search and select a bus to view its live journey.
                </div>
              ) : (
                <div className="position-relative ms-3 mt-4 border-start border-2 border-secondary border-opacity-50 ps-4 pb-4">
                  {selectedBus.stops?.map((stop, idx) => {
                    const passedCount = getPassedStopsCount(selectedBus);
                    const isPassed = idx < passedCount;
                    const isCurrent = idx === passedCount;
                    
                    return (
                    <div key={idx} className="position-relative mb-4">
                      {/* Timeline Dot */}
                      <div className={`position-absolute bg-${isPassed ? 'success' : (isCurrent ? 'danger' : 'secondary')} rounded-circle border border-2 border-dark`} 
                           style={{ width: '12px', height: '12px', left: '-23px', top: '4px' }}></div>
                      
                      <div className={`font-poppins fw-bold ${isPassed ? 'text-secondary text-decoration-line-through' : 'text-white'} text-085`}>{stop.stopName}</div>
                      <div className="font-inter text-secondary text-075 d-flex align-items-center gap-2 mt-1">
                        {isCurrent && <Badge bg="danger" className="bg-opacity-25 text-danger border border-danger font-poppins fw-normal">Next Stop</Badge>}
                        {isPassed && <Badge bg="success" className="bg-opacity-25 text-success border border-success font-poppins fw-normal">Passed</Badge>}
                      </div>
                    </div>
                  )})}
                  
                  {/* Bus Live Marker in Timeline */}
                  {selectedBus.currentLocation && selectedBus.stops?.length > 0 && (
                    <div className="position-absolute bg-danger rounded p-1 shadow-sm d-flex align-items-center justify-content-center" 
                         style={{ 
                           width: '28px', height: '28px', left: '-15px', 
                           top: `calc(${Math.min(100, Math.max(0, (getPassedStopsCount(selectedBus) / Math.max(1, selectedBus.stops.length - 1)) * 100))}% - 14px)`,
                           transition: 'top 1s ease-in-out'
                         }}>
                      <img src={track} alt="bus" style={{ width: '14px', filter: 'brightness(0) invert(1)' }}/>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Center Map Section (Leaflet) */}
        <div className="flex-grow-1 position-relative map-bg">
          <MapContainer center={userLocation ? [userLocation.lat, userLocation.lng] : [19.7515, 75.7139]} zoom={7} style={{ height: '100%', width: '100%', zIndex: 0 }}>
            <MapFlyTo center={selectedBus?.currentLocation ? [selectedBus.currentLocation.lat, selectedBus.currentLocation.lng] : (userLocation ? [userLocation.lat, userLocation.lng] : null)} />
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              attribution="&copy; <a href='https://carto.com/'>carto.com</a>"
            />
            <MapUpdater bus={selectedBus} />
            {selectedBus && selectedBus.stops && selectedBus.stops.length > 1 && (
              <SmartRouteLine 
                waypoints={[
                  selectedBus.currentLocation || selectedBus.stops[0].location,
                  selectedBus.stops[selectedBus.stops.length - 1].location
                ]} 
                color="#dc3545" 
              />
            )}
            {userLocation && (
              <Marker 
                position={[userLocation.lat, userLocation.lng]} 
                icon={new L.DivIcon({
                  className: 'user-marker',
                  html: `<div style="background-color: #3b82f6; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.5);"></div>`,
                  iconSize: [16, 16],
                  iconAnchor: [8, 8]
                })}
              >
                <Popup>Your Current Location</Popup>
              </Marker>
            )}
            {selectedBus && selectedBus.stops?.length >= 2 && (
              <>
                {selectedBus.stops.map((stop, idx) => (
                  <Marker key={idx} position={[stop.location?.lat || 20, stop.location?.lng || 76]}>
                    <Tooltip permanent direction="top" offset={[0, -10]} opacity={0.9} className="font-poppins fw-bold text-center border-0 shadow-sm rounded-3">
                      {stop.stopName}
                    </Tooltip>
                  </Marker>
                ))}
                {selectedBus.currentLocation && (
                  <Marker 
                    position={[selectedBus.currentLocation.lat, selectedBus.currentLocation.lng]} 
                    icon={busIcon}
                  >
                    <Popup>Live: {selectedBus.busNumber} (ETA: {selectedBus.etaMinutes})</Popup>
                  </Marker>
                )}
              </>
            )}
          </MapContainer>

          <div className="position-absolute bottom-floating-panel p-4 shadow-lg d-flex justify-content-between align-items-center">
            {selectedBus ? (
              <>
                <div>
                  <div className="font-georgia text-secondary ls-1 text-070">SELECTED BUS</div>
                  <h3 className="font-poppins fw-bolder m-0 text-dark">{selectedBus.busNumber}</h3>
                  <div className="font-poppins text-dark fw-bold text-095 mt-1">{selectedBus.routeName}</div>
                  <div className="font-georgia text-secondary mt-1 text-090">{selectedBus.type} | {selectedBus.operator}</div>
                </div>
                <div className="d-flex align-items-center gap-4">
                  <div className="text-end">
                    <div className="font-georgia text-secondary ls-1 text-070 mb-1">ARRIVES AT YOUR STOP <Badge bg="info" className="ms-1">Live Sensors</Badge></div>
                    {(() => {
                      const parts = (selectedBus.etaMinutes || '').split('|');
                      const eta = parts[0] || '--';
                      const dist = parts[1];
                      const traffic = parts[2];
                      return (
                        <div className="d-flex flex-column align-items-end">
                          <div className="font-poppins fw-bolder text-danger fs-1 m-0 lh-1">
                            {eta.replace(' min', '')} <span className="fs-5">min</span>
                          </div>
                          {(dist || traffic) && (
                            <div className="font-inter text-secondary text-085 fw-bold mt-2">
                              {dist && <span><i className="bi bi-geo-alt-fill text-danger me-1"></i>{dist}</span>}
                              {traffic && (
                                <span className={`ms-3 ${traffic === 'Heavy' ? 'text-danger' : traffic === 'Moderate' ? 'text-warning' : 'text-success'}`}>
                                  <i className="bi bi-stoplights-fill me-1"></i>{traffic} Traffic
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <Button onClick={handleBoardBus} disabled={boardLoading} className="btn-custom-red px-4 py-2 font-poppins shadow-sm rounded-3 d-flex align-items-center justify-content-center gap-2 w-100">
                      {boardLoading ? <Spinner size="sm" /> : <><img src={points} alt="Points" style={{ width: '16px', filter: 'brightness(0) invert(1)' }} /> Board Bus (-50 pts)</>}
                    </Button>
                    <Button onClick={() => handleShare(true)} variant="outline-dark" className="px-4 py-2 font-poppins shadow-sm rounded-3 d-flex align-items-center justify-content-center gap-2 w-100">
                      Share Live Bus
                    </Button>
                  </div>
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
                  <Badge bg={selectedBus.status === 'Offline' ? "secondary" : "success"} className={`bg-opacity-25 ${selectedBus.status === 'Offline' ? "text-secondary border-secondary" : "text-success border-success"} border font-poppins rounded-pill px-2`}>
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
                          <div className="fw-bolder text-dark mb-1">{stop.stopName}</div>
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

      {/* Add Route Modal */}
      <Modal show={showAddRoute} onHide={() => setShowAddRoute(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="font-poppins fw-bold text-dark text-090">Add Live Route (Govt)</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="font-poppins text-080 text-secondary fw-bold">Bus Number</Form.Label>
              <Form.Control type="text" placeholder="e.g. MH-12-XX-1234" value={newRoute.busNumber} onChange={e => setNewRoute({...newRoute, busNumber: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="font-poppins text-080 text-secondary fw-bold">Route Name</Form.Label>
              <Form.Control type="text" placeholder="e.g. Pune -> Mumbai" value={newRoute.routeName} onChange={e => setNewRoute({...newRoute, routeName: e.target.value})} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={() => setShowAddRoute(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleAddRoute} disabled={addRouteLoading} className="fw-bold">
            {addRouteLoading ? <Spinner size="sm" /> : 'Create Route'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Search Buses Modal */}
      <Modal show={showSearchModal} onHide={() => setShowSearchModal(false)} size="lg" centered>
        <Modal.Header closeButton className="border-bottom-0 pb-0">
          <Modal.Title className="font-poppins fw-bold text-dark w-100">
            Search Government Buses
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="pt-2">
          <datalist id="mh-cities">
            {locationSuggestions.length > 0 
              ? locationSuggestions.map((city, i) => <option key={i} value={city} />)
              : maharashtraCities.map((city, i) => <option key={i} value={city} />)
            }
          </datalist>
          <Row className="g-2 mb-4">
            <Col md={5}>
              <Form.Control 
                type="text" 
                placeholder="From..." 
                value={boarding}
                onChange={(e) => handleLocationChange(setBoarding, e.target.value)}
                list="mh-cities"
                className="font-inter text-090 rounded-3 py-2" 
              />
            </Col>
            <Col md={5}>
              <Form.Control 
                type="text" 
                placeholder="To..." 
                value={destination}
                onChange={(e) => handleLocationChange(setDestination, e.target.value)}
                list="mh-cities"
                className="font-inter text-090 rounded-3 py-2" 
              />
            </Col>
            <Col md={2}>
              <Button variant="danger" className="w-100 py-2 font-poppins fw-bold" onClick={handleSearch} disabled={searchLoading}>
                {searchLoading ? <Spinner size="sm" /> : 'Search'}
              </Button>
            </Col>
          </Row>

          <h6 className="font-poppins text-secondary mb-3 text-080 border-bottom pb-2">AVAILABLE BUSES ({buses.length})</h6>
          
          <div className="d-flex flex-column gap-2" style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {buses.length === 0 && !searchLoading && (
              <div className="text-secondary font-inter text-center py-4">No buses found for this route.</div>
            )}
            {buses.map((bus) => (
              <div 
                key={bus._id || bus.busNumber} 
                className={`p-3 rounded-3 cursor-pointer border ${selectedBus?.busNumber === bus.busNumber ? 'bg-danger bg-opacity-10 border-danger' : 'bg-light border-secondary border-opacity-25'}`}
                onClick={() => {
                  setSelectedBus(bus);
                  setShowSearchModal(false);
                }}
              >
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <div className="font-poppins fw-bold text-dark text-095">{bus.busNumber}</div>
                  <Badge bg={bus.status === 'Active' ? 'success' : 'secondary'} className={`bg-opacity-25 ${bus.status === 'Active' ? 'text-success' : 'text-secondary'} border border-${bus.status === 'Active' ? 'success' : 'secondary'} font-poppins text-075 px-2`}>
                    {bus.status === 'Active' ? '● LIVE' : 'OFFLINE'}
                  </Badge>
                </div>
                <div className="font-inter text-secondary mb-2 text-085">{bus.routeName}</div>
                <div className="d-flex gap-3 font-inter text-080">
                  <span className="bg-white border rounded px-2 py-1 text-dark">ETA: <strong className="text-danger">{bus.etaMinutes}</strong></span>
                  <span className="bg-white border rounded px-2 py-1 text-dark">Crowd: <strong className={bus.crowdStatus === 'Moderate' ? 'text-warning' : bus.crowdStatus === 'Full' ? 'text-danger' : 'text-success'}>{bus.crowdStatus}</strong></span>
                  <span className="bg-white border rounded px-2 py-1 text-dark">Type: <strong>{bus.type}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </Modal.Body>
      </Modal>

      <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 1060 }}>
        <Toast show={showShareToast} onClose={() => setShowShareToast(false)} delay={3000} autohide bg="success">
          <Toast.Body className="text-white font-poppins fw-bold">Live Status Link Copied to Clipboard!</Toast.Body>
        </Toast>
      </ToastContainer>

    </div>
  );
};

export default LiveTrackerGovt;