import Link from 'next/link';
import { ArchiveIcon, EditIcon } from '../icons';

// Casco compartilhado dos 3 painéis de detalhe (piquete/animal/sensor): mídia (mapa real ou
// placeholder, passada via `media`) ocupando 60% da altura, com os botões de editar/arquivar
// flutuando por cima, e embaixo a folha clara com título e o conteúdo de cada tela.
//
// A mídia é `isolate`: os panes do Leaflet usam z-index 400+ e, sem um contexto de empilhamento
// próprio, passavam por cima dos botões e da folha.
//
// Em todos os tamanhos a folha sobe o raio do topo sobre a mídia, então os cantos arredondados
// mostram o mapa e não o fundo da página. A classe `detail-media` permite ao CSS global subir os
// controles inferiores do Leaflet acima dessa sobreposição.
// Mobile: a alça indica que a folha é móvel.
// Desktop (md): não existe recolher/expandir, então a alça some e o conteúdo rola dentro da
// folha, sem estourar a altura da tela.
export default function DetailSheet({ media, editHref, onArchive, archiving, title, subtitle, error, children }) {
  return (
    <div className="flex h-full w-full flex-1 flex-col md:min-h-0">
      <div className="detail-media relative isolate h-[60%] min-h-[340px] w-full shrink-0">
        {media}

        <div className="absolute right-4 top-4 z-[1000] flex items-center gap-2">
          <Link
            href={editHref}
            aria-label="Editar"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#090909]/60 text-white transition active:scale-95 hover:bg-[#090909]/80"
          >
            <EditIcon className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={onArchive}
            disabled={archiving}
            aria-label="Arquivar"
            title="Arquivar"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#090909]/60 text-white transition active:scale-95 hover:bg-[#d03b3b]/80 disabled:opacity-50"
          >
            <ArchiveIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col gap-5 rounded-t-[var(--radius-lg)] bg-[#F8F8F0] px-6 pb-6 pt-3 -mt-[var(--radius-lg)] md:min-h-0 md:overflow-y-auto md:pt-6">
        <div className="mx-auto h-1 w-10 shrink-0 rounded-full bg-[#090909]/15 md:hidden" />

        <div className="flex flex-col gap-1">
          <h1 className="text-[20px] font-semibold tracking-[-0.01em] text-[#090909]">{title}</h1>
          {subtitle && <p className="text-[13px] text-[#090909]/50">{subtitle}</p>}
        </div>
        {error && <p className="text-[13px] text-red-600">{error}</p>}

        {children}
      </div>
    </div>
  );
}
