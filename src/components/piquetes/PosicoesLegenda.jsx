import { ESTADOS_POSICAO } from './estadosPosicao';

// Legenda compacta dos estados do marcador, no canto inferior esquerdo do mapa. Usa as
// classes de canto/controle do próprio Leaflet, então empilha e se posiciona como os
// controles nativos (zoom, atribuição).
export default function PosicoesLegenda() {
  return (
    <div className="leaflet-bottom leaflet-left">
      <ul className="leaflet-control flex flex-col gap-1.5 rounded-[var(--radius-xs)] bg-[#090909]/75 px-3 py-2 text-[11px] font-medium text-white backdrop-blur-sm">
        {Object.entries(ESTADOS_POSICAO).map(([estado, { cor, rotulo }]) => (
          <li key={estado} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#090909]"
              style={{ backgroundColor: cor }}
            />
            {rotulo}
          </li>
        ))}
      </ul>
    </div>
  );
}
