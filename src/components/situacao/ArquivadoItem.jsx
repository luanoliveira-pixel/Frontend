import { RestoreIcon } from '../icons';

// Linha de um registro arquivado: não abre detalhe (não há o que editar/arquivar num registro
// inativo), só identifica o registro e oferece a reativação.
export default function ArquivadoItem({ titulo, subtitulo, reativando, onReativar }) {
  return (
    <div className="flex items-center gap-3 rounded-[var(--radius-lg)] bg-[#161616] px-4 py-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-[15px] font-medium text-white/80">{titulo}</span>
        {subtitulo && <span className="truncate text-[13px] text-white/50">{subtitulo}</span>}
      </div>
      <button
        type="button"
        onClick={onReativar}
        disabled={reativando}
        className="flex shrink-0 items-center gap-1.5 rounded-[var(--radius-sm)] border border-[#CCED6B] px-3 py-1.5 text-[13px] font-medium text-[#CCED6B] hover:bg-[#CCED6B]/10 disabled:opacity-50"
      >
        <RestoreIcon className="h-4 w-4" />
        {reativando ? 'Reativando...' : 'Reativar'}
      </button>
    </div>
  );
}
