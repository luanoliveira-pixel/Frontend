'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import MapPlaceholder from '../MapPlaceholder';
import { deletarPiquete } from '../../lib/piquetes';
import { EditIcon, TrashIcon } from '../icons';

const PiqueteMap = dynamic(() => import('./PiqueteMap'), {
  ssr: false,
  loading: () => <MapPlaceholder className="h-full w-full" />,
});

// Sem botão "Voltar" aqui: no Figma a navegação de volta mora no NavBar
// (título contextual "< Santa Helena"), não sobreposta ao mapa.
export default function PiqueteDetailPanel({ piquete, onDeleted }) {
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState('');

  async function handleExcluir() {
    if (!window.confirm(`Excluir o piquete "${piquete.nome}"?`)) return;
    setErro('');
    setExcluindo(true);
    try {
      await deletarPiquete(piquete.id);
      onDeleted?.(piquete.id);
    } catch (err) {
      setErro(err.message);
      setExcluindo(false);
    }
  }

  return (
    <div className="flex h-full w-full flex-1 flex-col">
      <div className="h-[60%] min-h-[340px] w-full shrink-0">
        <PiqueteMap poligono={piquete.poligono} mapVariant={piquete.mapVariant} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-t-[var(--radius-lg)] bg-[#F8F8F0] px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[20px] font-medium text-[#090909]">{piquete.nome}</h1>
          <div className="flex shrink-0 items-center gap-3 text-[#090909]/60">
            <Link href={`/piquetes/editar?id=${piquete.id}`} aria-label="Editar piquete" className="hover:text-[#090909]">
              <EditIcon className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleExcluir}
              disabled={excluindo}
              aria-label="Excluir piquete"
              className="hover:text-red-600 disabled:opacity-50"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
        {erro && <p className="text-[13px] text-red-600">{erro}</p>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#090909]/60">
          <span className="whitespace-nowrap">
            {piquete.animaisAtivos ?? 0}{piquete.capacidadeAnimais != null ? `/${piquete.capacidadeAnimais}` : ''} animais
          </span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{piquete.areaHectares ?? '—'} ha</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="flex items-center gap-1 whitespace-nowrap capitalize">
            <span className={`h-2 w-2 rounded-full ${piquete.situacao === 'ativo' ? 'bg-[#6BAF65]' : 'bg-[#090909]/30'}`} />
            {piquete.situacao ?? '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
