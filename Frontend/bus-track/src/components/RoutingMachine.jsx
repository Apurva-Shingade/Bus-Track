import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import 'leaflet-routing-machine';
import { useMap } from 'react-leaflet';

const RoutingMachine = ({ waypoints, color = '#0d6efd' }) => {
  const map = useMap();

  useEffect(() => {
    if (!waypoints || waypoints.length < 2) return;

    // Filter out invalid waypoints
    const validWaypoints = waypoints.filter(wp => wp && typeof wp.lat === 'number' && typeof wp.lng === 'number');
    
    if (validWaypoints.length < 2) return;

    const routingControl = L.Routing.control({
      waypoints: validWaypoints.map(wp => L.latLng(wp.lat, wp.lng)),
      routeWhileDragging: false,
      addWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: false,
      lineOptions: {
        styles: [{ color: color, weight: 5, opacity: 0.8 }]
      },
      createMarker: () => null, // Don't create default markers, we have custom ones
      show: false // Hide the turn-by-turn text box
    }).addTo(map);

    // Hide the routing container div that appears automatically
    const container = routingControl.getContainer();
    if (container) {
      container.style.display = 'none';
    }

    return () => {
      try {
        map.removeControl(routingControl);
      } catch (err) {}
    };
  }, [map, waypoints, color]);

  return null;
};

export default RoutingMachine;
