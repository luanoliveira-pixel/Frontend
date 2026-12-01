'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Polygon, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import MapPlaceholder from '../MapPlaceholder';
import PosicoesLegenda from './PosicoesLegenda';
import { ESTADOS_POSICAO } from './estadosPosicao';
import { estadoDaPosicao } from '../../lib/posicoes';

// O poligono vem do backend em GeoJSON ([lon, lat]) e o Leaflet espera [lat, lon]
function toLatLngs(poligono) {
  const ring = poligono?.coordinates?.[0];
  if (!ring?.length) return null;
  return ring.map(([lon, lat]) => [lat, lon]);
}

// Reenquadra o mapa quando algum animal está fora do piquete, pra ele continuar visível
// Depende só da contagem de animais fora, então o mapa não pula a cada atualização de posição
// A margem de baixo é maior pra nenhum marcador ficar sob a legenda
function EnquadrarForaDoPiquete({ latLngs, fora }) {
  const map = useMap();
  useEffect(() => {
    if (fora.length === 0) return;
    map.fitBounds([...latLngs, ...fora.map((p) => [p.latitude, p.longitude])], {
      paddingTopLeft: [40, 40],
      paddingBottomRight: [40, 120],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fora.length]);
  return null;
}

// Renderizado via next/dynamic({ ssr: false }) pelos componentes que o usam
// O Leaflet acessa `window` no import, então não pode rodar no servidor
export default function PiqueteMap({ poligono, mapVariant, interactive = true, className = '', posicoes = [] }) {
  const latLngs = toLatLngs(poligono);
  const fora = posicoes.filter((p) => estadoDaPosicao(p) === 'fora');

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
      <EnquadrarForaDoPiquete latLngs={latLngs} fora={fora} />
      {posicoes.map((posicao) => {
        const estado = ESTADOS_POSICAO[estadoDaPosicao(posicao)];
        return (
          <CircleMarker
            key={posicao.animalId}
            center={[posicao.latitude, posicao.longitude]}
            radius={7}
            pathOptions={{ color: '#090909', weight: 2, fillColor: estado.cor, fillOpacity: 1 }}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              <strong>{posicao.nome || 'Sem nome'}</strong>
              <br />
              Brinco {posicao.brinco}
              <br />
              {estado.rotulo} · {new Date(posicao.registradoEm).toLocaleString('pt-BR')}
            </Tooltip>
          </CircleMarker>
        );
      })}
      {interactive && <PosicoesLegenda />}
    </MapContainer>
  );
}
