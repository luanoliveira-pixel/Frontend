import { idadeEmAnos } from '../../lib/animais';

export default function AnimalCard({ animal, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex w-full items-center gap-3 rounded-[var(--radius-lg)] bg-[#161616] px-4 py-3 text-left transition-colors ${
        active ? 'bg-white/[0.04]' : 'hover:bg-white/[0.03]'
      }`}
    >
      {active && <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-[#CCED6B]" />}
      {/* eslint-disable-next-line @next/next/no-img-element -- output: 'export' não usa o otimizador do next/image */}
      <img src="/logo-nav.png" alt="" className="h-8 w-9 shrink-0 object-contain" />
      <div className="flex flex-col gap-1">
        <span className="text-[16px] font-medium text-white">{animal.nome}</span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-white/60">
          <span className="whitespace-nowrap">{animal.brinco}</span>
          <span className="h-3 w-px bg-white/20" />
          <span className="whitespace-nowrap">{animal.raca}</span>
          <span className="h-3 w-px bg-white/20" />
          <span className="whitespace-nowrap">{idadeEmAnos(animal.dataNascimento)} anos</span>
        </div>
      </div>
    </button>
  );
}
