import Link from 'next/link';
import { EditIcon, TrashIcon } from '../icons';

// Casco compartilhado dos 3 painéis de detalhe (piquete/animal/sensor): mídia (mapa real ou
// placeholder, passada via `media`) ocupando 60% da altura, com os botões de editar/excluir
// flutuando por cima — e, embaixo, a folha clara com alça de arraste, título e o conteúdo
// (grade de métricas) de cada tela.
export default function DetailSheet({ media, editHref, onDelete, deleting, title, subtitle, error, children }) {
  return (
    <div className="flex h-full w-full flex-1 flex-col">
      <div className="relative h-[60%] min-h-[340px] w-full shrink-0">
        {media}

        <div className="absolute right-4 top-4 flex items-center gap-2">
          <Link
            href={editHref}
            aria-label="Editar"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#090909]/60 text-white hover:bg-[#090909]/80"
          >
            <EditIcon className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={onDelete}
            disabled={deleting}
            aria-label="Excluir"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#090909]/60 text-white hover:bg-[#d03b3b]/80 disabled:opacity-50"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 rounded-t-[var(--radius-lg)] bg-[#F8F8F0] px-6 pb-6 pt-3">
        <div className="mx-auto h-1 w-10 shrink-0 rounded-full bg-[#090909]/15" />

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
