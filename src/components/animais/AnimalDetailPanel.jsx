import MapPlaceholder from '../MapPlaceholder';
import { idadeEmAnos } from '../../mocks/animais';

export default function AnimalDetailPanel({ animal }) {
  return (
    <div className="flex h-full w-full flex-1 flex-col">
      <div className="h-[60%] min-h-[340px] w-full shrink-0">
        <MapPlaceholder variant={Number(animal.id)} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-t-[4px] bg-[#F8F8F0] px-6 py-6">
        <h1 className="text-[20px] font-medium text-[#090909]">{animal.nome}</h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#090909]/60">
          <span className="whitespace-nowrap">{animal.brinco}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{animal.raca}</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{idadeEmAnos(animal.dataNascimento)} anos</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap capitalize">{animal.situacao}</span>
        </div>
      </div>
    </div>
  );
}
