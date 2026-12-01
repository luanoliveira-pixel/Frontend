'use client';

import { MapContainer, TileLayer, Polygon, CircleMarker, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import MapPlaceholder from '../MapPlaceholder';
import { ESTADOS_POSICAO } from '../piquetes/estadosPosicao';
import { estadoDaPosicao } from '../../lib/posicoes';

// GeoJSON vem como [lon, lat]; o Leaflet espera [lat, lon]
function anel(poligono) {
  return (poligono?.coordinates?.[0] ?? []).map(([lon, lat]) => [lat, lon]);
}

// Visão geral da propriedade: todos os piquetes ativos e a última posição de cada animal, nas
// mesmas cores do mapa do piquete (a legenda fica na rosca "Posição do rebanho" ao lado, pra
// não cobrir o mapa pequeno). Zoom pela roda do mouse desligado pra não sequestrar a rolagem da
// página. Renderizado via next/dynamic({ ssr: false }).
export default function MapaRebanho({ piquetes, posicoes, className = '' }) {
  const poligonos = piquetes.map((p) => ({ id: p.id, nome: p.nome, pontos: anel(p.poligono) })).filter((p) => p.pontos.length);
  const limites = [...poligonos.flatMap((p) => p.pontos), ...posicoes.map((p) => [p.latitude, p.longitude])];

  if (limites.length === 0) return <MapPlaceholder className={className} />;

  return (
    <MapContainer bounds={limites} boundsOptions={{ padding: [24, 24] }} scrollWheelZoom={false} className={className}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {poligonos.map((p) => (
        <Polygon
          key={p.id}
          positions={p.pontos}
          pathOptions={{ color: '#CCED6B', weight: 2, fillColor: '#8FA97A', fillOpacity: 0.45 }}
        >
          <Tooltip sticky>{p.nome}</Tooltip>
        </Polygon>
      ))}
      {posicoes.map((posicao) => {
        const estado = ESTADOS_POSICAO[estadoDaPosicao(posicao)];
        return (
          <CircleMarker
            key={posicao.animalId}
            center={[posicao.latitude, posicao.longitude]}
            radius={6}
            pathOptions={{ color: '#090909', weight: 2, fillColor: estado.cor, fillOpacity: 1 }}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              <strong>{posicao.nome || 'Sem nome'}</strong> · brinco {posicao.brinco}
              <br />
              {estado.rotulo}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
