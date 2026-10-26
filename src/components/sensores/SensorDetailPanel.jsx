'use client';

import { useState } from 'react';
import Link from 'next/link';
import MapPlaceholder from '../MapPlaceholder';
import { tipoLabel, deletarSensor } from '../../lib/sensores';
import { EditIcon, TrashIcon } from '../icons';

export default function SensorDetailPanel({ sensor, onDeleted }) {
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState('');

  async function handleExcluir() {
    if (!window.confirm(`Excluir o sensor "${sensor.enderecoMac}"?`)) return;
    setErro('');
    setExcluindo(true);
    try {
      await deletarSensor(sensor.id);
      onDeleted?.(sensor.id);
    } catch (err) {
      setErro(err.message);
      setExcluindo(false);
    }
  }

  return (
    <div className="flex h-full w-full flex-1 flex-col">
      <div className="h-[60%] min-h-[340px] w-full shrink-0">
        <MapPlaceholder variant={Number(sensor.id)} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-t-[var(--radius-lg)] bg-[#F8F8F0] px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[20px] font-medium text-[#090909]">{sensor.descricao}</h1>
          <div className="flex shrink-0 items-center gap-3 text-[#090909]/60">
            <Link href={`/sensores/editar?id=${sensor.id}`} aria-label="Editar sensor" className="hover:text-[#090909]">
              <EditIcon className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleExcluir}
              disabled={excluindo}
              aria-label="Excluir sensor"
              className="hover:text-red-600 disabled:opacity-50"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
        {erro && <p className="text-[13px] text-red-600">{erro}</p>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#090909]/60">
          <span className="whitespace-nowrap">{sensor.enderecoMac}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{tipoLabel(sensor.tipo)}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{sensor.nivelBateria}% bateria</span>
        </div>
      </div>
    </div>
  );
}
