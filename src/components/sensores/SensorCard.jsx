import { SensorIcon } from '../icons';
import { tipoLabel } from '../../lib/sensores';

export default function SensorCard({ sensor, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex w-full items-center gap-3 rounded-[var(--radius-lg)] bg-[#161616] px-4 py-3 text-left transition-colors ${
        active ? 'bg-white/[0.04]' : 'hover:bg-white/[0.03]'
      }`}
    >
      {active && <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-[#CCED6B]" />}
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#090909] text-[#CCED6B]">
        <SensorIcon className="h-4 w-4" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="truncate text-[16px] font-medium text-white">{sensor.enderecoMac}</span>
        <span className="truncate text-[13px] text-white/60">{sensor.descricao}</span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-white/60">
          <span className="whitespace-nowrap">{tipoLabel(sensor.tipo)}</span>
          <span className="h-3 w-px bg-white/20" />
          <span className="whitespace-nowrap">{sensor.nivelBateria}% bateria</span>
        </div>
      </div>
    </button>
  );
}
