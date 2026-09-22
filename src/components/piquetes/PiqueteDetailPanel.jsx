import MapPlaceholder from '../MapPlaceholder';

// Sem botão "Voltar" aqui: no Figma a navegação de volta mora no NavBar
// (título contextual "< Santa Helena"), não sobreposta ao mapa.
export default function PiqueteDetailPanel({ piquete }) {
  return (
    <div className="flex h-full w-full flex-1 flex-col">
      <div className="h-[60%] min-h-[340px] w-full shrink-0">
        <MapPlaceholder variant={piquete.mapVariant} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-t-[4px] bg-[#F8F8F0] px-6 py-6">
        <h1 className="text-[20px] font-medium text-[#090909]">{piquete.nome}</h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#090909]/60">
          <span className="whitespace-nowrap">{piquete.animais} animais</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="whitespace-nowrap">{piquete.areaHa} ha</span>
          <span className="h-3 w-px bg-[#090909]/20" />
          <span className="flex items-center gap-1 whitespace-nowrap">
            <span className={`h-2 w-2 rounded-full ${piquete.ocupado ? 'bg-[#6BAF65]' : 'bg-[#090909]/30'}`} />
            {piquete.ocupado ? 'Ocupado' : 'Livre'}
          </span>
        </div>
      </div>
    </div>
  );
}
