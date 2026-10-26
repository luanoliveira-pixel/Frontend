import CowTagIcon from '../CowTagIcon';
import { idadeEmAnos } from '../../lib/animais';

export default function AnimalCard({ animal, active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-[var(--radius-lg)] border px-4 py-3 text-left transition-colors ${
        active ? 'border-[#CCED6B]' : 'border-white/10 hover:border-white/30'
      } bg-[#161616]`}
    >
      <CowTagIcon className="h-8 w-9 shrink-0" />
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
