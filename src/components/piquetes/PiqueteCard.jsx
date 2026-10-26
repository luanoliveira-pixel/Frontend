'use client';

import dynamic from 'next/dynamic';
import MapPlaceholder from '../MapPlaceholder';

const PiqueteMap = dynamic(() => import('./PiqueteMap'), {
  ssr: false,
  loading: () => <MapPlaceholder className="absolute inset-0 h-full w-full" />,
});

export default function PiqueteCard({ piquete, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex h-[200px] w-full shrink-0 flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] text-left ${
        active ? 'ring-2 ring-[#CCED6B]' : ''
      }`}
    >
      <PiqueteMap
        poligono={piquete.poligono}
        mapVariant={piquete.mapVariant}
        interactive={false}
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#090909]" />

      <div className="relative flex flex-col gap-2 px-4 py-3">
        <span className="text-[20px] font-medium text-white">{piquete.nome}</span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-white">
          <span className="whitespace-nowrap">
            {piquete.animaisAtivos ?? 0}{piquete.capacidadeAnimais != null ? `/${piquete.capacidadeAnimais}` : ''} animais
          </span>
          <span className="h-3 w-px bg-white/40" />
          <span className="whitespace-nowrap">{piquete.areaHectares ?? '—'} ha</span>
          <span className="h-3 w-px bg-white/40" />
          <span className="flex items-center gap-1 whitespace-nowrap capitalize">
            <span className={`h-2 w-2 rounded-full ${piquete.situacao === 'ativo' ? 'bg-[#6BAF65]' : 'bg-white/30'}`} />
            {piquete.situacao ?? '—'}
          </span>
        </div>
      </div>
    </button>
  );
}
