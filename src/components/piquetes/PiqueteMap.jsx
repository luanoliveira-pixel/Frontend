'use client';

import { MapContainer, TileLayer, Polygon } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import MapPlaceholder from '../MapPlaceholder';

// poligono vem do backend em GeoJSON (RFC 7946: [lon, lat]); Leaflet espera [lat, lon].
function toLatLngs(poligono) {
  const ring = poligono?.coordinates?.[0];
  if (!ring?.length) return null;
  return ring.map(([lon, lat]) => [lat, lon]);
}

// Renderizado via next/dynamic({ ssr: false }) pelos componentes que o usam (Leaflet
// acessa `window` no import, então não pode rodar no servidor).
export default function PiqueteMap({ poligono, mapVariant, interactive = true, className = '' }) {
  const latLngs = toLatLngs(poligono);

  if (!latLngs) {
    return <MapPlaceholder variant={mapVariant} className={className} />;
  }

  return (
    <MapContainer
      bounds={latLngs}
      boundsOptions={{ padding: [24, 24] }}
      className={className}
      zoomControl={interactive}
      dragging={interactive}
      scrollWheelZoom={interactive}
      doubleClickZoom={interactive}
      touchZoom={interactive}
      attributionControl
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <Polygon
        positions={latLngs}
        pathOptions={{ color: '#CCED6B', weight: 2, fillColor: '#8FA97A', fillOpacity: 0.45 }}
      />
    </MapContainer>
  );
}
