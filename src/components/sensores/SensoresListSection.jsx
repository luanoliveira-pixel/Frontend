import Link from 'next/link';
import SensorCard from './SensorCard';

export default function SensoresListSection({ sensores, selectedId, onSelect, searchOpen, search, onSearchChange }) {
  return (
    <div className="flex flex-col gap-4 px-6 py-6">
      {searchOpen ? (
        <input
          type="text"
          autoFocus
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar sensor..."
          className="h-10 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-[14px] text-white outline-none placeholder:text-white/40 focus:ring-1 focus:ring-[#D4F083]"
        />
      ) : (
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-medium text-white">Sensores</h2>
          <Link
            href="/sensores/novo"
            className="rounded-[var(--radius-sm)] border border-[#CCED6B] px-4 py-1.5 text-[14px] text-[#CCED6B]"
          >
            Adicionar +
          </Link>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {sensores.length === 0 && <p className="text-[14px] text-white/40">Nenhum sensor encontrado.</p>}
        {sensores.map((sensor) => (
          <SensorCard
            key={sensor.id}
            sensor={sensor}
            active={sensor.id === selectedId}
            onClick={() => onSelect(sensor.id)}
          />
        ))}
      </div>
    </div>
  );
}
