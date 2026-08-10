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
      fitSelectedRoutes: false, // Disabled so map doesn't violently snap on every live update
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

    let fallbackLine = null;
    routingControl.on('routingerror', function() {
      // If OSRM fails (often happens for very long routes on public demo server), draw a fallback polyline
      fallbackLine = L.polyline(validWaypoints.map(wp => [wp.lat, wp.lng]), { color: color, weight: 5, opacity: 0.8, dashArray: '10, 10' }).addTo(map);
      if (validWaypoints.length > 1) {
        map.fitBounds(fallbackLine.getBounds(), { padding: [50, 50] });
      }
    });

    return () => {
      try {
        if (fallbackLine) map.removeLayer(fallbackLine);
        map.removeControl(routingControl);
      } catch (err) {}
    };
  }, [map, waypoints, color]);

  return null;
};

export default RoutingMachine;
