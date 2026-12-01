import Link from 'next/link';
import SituacaoLista from '../situacao/SituacaoLista';
import AnimalCard from './AnimalCard';

export default function AnimaisListSection({ lista, animais, selectedId, onSelect, searchOpen, search, onSearchChange }) {
  return (
    <div className="flex flex-col gap-4 px-6 py-6">
      {searchOpen ? (
        <input
          type="text"
          autoFocus
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar animal..."
          className="h-10 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-[14px] text-white outline-none placeholder:text-white/40 focus:ring-1 focus:ring-[#D4F083]"
        />
      ) : (
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-medium text-white">Animais</h2>
          <Link
            href="/animais/novo"
            className="rounded-[var(--radius-sm)] border border-[#CCED6B] px-4 py-1.5 text-[14px] text-[#CCED6B]"
          >
            Adicionar +
          </Link>
        </div>
      )}

      <SituacaoLista
        lista={lista}
        itens={animais}
        entidade="Animal"
        className="gap-3"
        vazio={{ ativo: 'Nenhum animal ativo.', inativo: 'Nenhum animal arquivado.' }}
        renderAtivo={(animal) => (
          <AnimalCard key={animal.id} animal={animal} active={animal.id === selectedId} onClick={() => onSelect(animal.id)} />
        )}
        descreverArquivado={(animal) => ({ titulo: animal.nome || animal.brinco, subtitulo: animal.nome ? `Brinco ${animal.brinco}` : null })}
      />
    </div>
  );
}
