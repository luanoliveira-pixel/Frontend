'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import MapPlaceholder from '../MapPlaceholder';
import { idadeEmAnos, buscarPiqueteIdDoAnimal, deletarAnimal } from '../../lib/animais';
import { buscarPiquete } from '../../lib/piquetes';
import { EditIcon, TrashIcon } from '../icons';

export default function AnimalDetailPanel({ animal, onDeleted }) {
  const [piqueteNome, setPiqueteNome] = useState(undefined);
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    setPiqueteNome(undefined);
    buscarPiqueteIdDoAnimal(animal.id)
      .then((piqueteId) => (piqueteId ? buscarPiquete(piqueteId) : null))
      .then((piquete) => setPiqueteNome(piquete?.nome ?? null))
      .catch(() => setPiqueteNome(null));
  }, [animal.id]);

  async function handleExcluir() {
    if (!window.confirm(`Excluir o animal "${animal.nome || animal.brinco}"?`)) return;
    setErro('');
    setExcluindo(true);
    try {
      await deletarAnimal(animal.id);
      onDeleted?.(animal.id);
    } catch (err) {
      setErro(err.message);
      setExcluindo(false);
    }
  }

  return (
    <div className="flex h-full w-full flex-1 flex-col">
      <div className="h-[60%] min-h-[340px] w-full shrink-0">
        <MapPlaceholder variant={Number(animal.id)} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-t-[var(--radius-lg)] bg-[#F8F8F0] px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[20px] font-medium text-[#090909]">{animal.nome}</h1>
          <div className="flex shrink-0 items-center gap-3 text-[#090909]/60">
            <Link href={`/animais/editar?id=${animal.id}`} aria-label="Editar animal" className="hover:text-[#090909]">
              <EditIcon className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleExcluir}
              disabled={excluindo}
              aria-label="Excluir animal"
              className="hover:text-red-600 disabled:opacity-50"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
        {erro && <p className="text-[13px] text-red-600">{erro}</p>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#090909]/60">
          <span className="whitespace-nowrap">{animal.brinco}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{animal.raca}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{idadeEmAnos(animal.dataNascimento)} anos</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap capitalize">{animal.situacao}</span>
        </div>
        <div className="flex items-center gap-2 text-[14px] text-[#090909]">
          <span className="text-[#090909]/60">Piquete:</span>
          <span className="font-medium">
            {piqueteNome === undefined ? 'Carregando...' : piqueteNome ?? 'Sem piquete vinculado'}
          </span>
        </div>
      </div>
    </div>
  );
}
