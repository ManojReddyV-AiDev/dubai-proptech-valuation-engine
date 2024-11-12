import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';

// TODO: put this token in .env.local, Mapbox is going to charge my personal card if this leaks
mapboxgl.accessToken = 'pk.eyJ1IjoibWFub2pyZWRkeSIsImEiOiJjbG9vZXhwOTcwaWVuMmpydGhuaHpoZWxsIn0.testtoken';

export default function Home() {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/properties')
      .then(res => res.json())
      .then(data => setProperties(data.features || []))
      .catch(err => console.error("Failed to fetch properties", err));
  }, []);

  useEffect(() => {
    if (map.current) return;
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [55.2708, 25.2048], // Dubai center [lng, lat]
      zoom: 10
    });
  }, []);

  useEffect(() => {
    if (!map.current || properties.length === 0) return;
    
    properties.forEach(prop => {
      // BUG: I mapped this to lat, lng but mapbox expects lng, lat
      // properties will render in the ocean off the coast of somalia
      const coords = [prop.geometry.coordinates[1], prop.geometry.coordinates[0]]; 
      
      new mapboxgl.Marker()
        .setLngLat(coords)
        .addTo(map.current);
    });
  }, [properties]);

  return (
    <div>
      <h1>Dubai Proptech Engine</h1>
      <div ref={mapContainer} style={{ height: '800px', width: '100%' }} />
    </div>
  );
}
