import Link from 'next/link';
import SituacaoLista from '../situacao/SituacaoLista';
import PiqueteCard from './PiqueteCard';

export default function PiquetesListSection({ lista, piquetes, selectedId, onSelect, searchOpen, search, onSearchChange }) {
  return (
    <div className="flex flex-col gap-4 px-6 py-6">
      {searchOpen ? (
        <input
          type="text"
          autoFocus
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar piquete..."
          className="h-10 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-[14px] text-white outline-none placeholder:text-white/40 focus:ring-1 focus:ring-[#D4F083]"
        />
      ) : (
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-medium text-white">Piquetes</h2>
          <Link
            href="/piquetes/novo"
            className="rounded-[var(--radius-sm)] border border-[#CCED6B] px-4 py-1.5 text-[14px] text-[#CCED6B]"
          >
            Adicionar +
          </Link>
        </div>
      )}

      <SituacaoLista
        lista={lista}
        itens={piquetes}
        entidade="Piquete"
        className="gap-4"
        vazio={{ ativo: 'Nenhum piquete ativo.', inativo: 'Nenhum piquete arquivado.' }}
        renderAtivo={(piquete) => (
          <PiqueteCard key={piquete.id} piquete={piquete} active={piquete.id === selectedId} onClick={() => onSelect(piquete.id)} />
        )}
        descreverArquivado={(piquete) => ({ titulo: piquete.nome, subtitulo: piquete.areaHectares != null ? `${piquete.areaHectares} ha` : null })}
      />
    </div>
  );
}
