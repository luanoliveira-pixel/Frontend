import SegmentedTabs from '../dashboard/SegmentedTabs';
import ArquivadoItem from './ArquivadoItem';

const ABAS = [
  { id: 'ativo', label: 'Ativos' },
  { id: 'inativo', label: 'Arquivados' },
];

// Abas Ativos | Arquivados + estados (carregando, erro, vazio) + a lista da aba atual, comum às
// telas de animais, sensores e piquetes. `lista` é o retorno de useListaPorSituacao; `itens` é a
// lista já filtrada pela busca da tela. Na aba Ativos cada tela desenha o próprio card
// (`renderAtivo`); na de Arquivados todas usam a mesma linha com "Reativar", descrita por
// `descreverArquivado(item) -> { titulo, subtitulo }`. `entidade` (ex.: "Animal") só compõe o aviso.
export default function SituacaoLista({
  lista,
  itens,
  entidade,
  vazio,
  renderAtivo,
  descreverArquivado,
  className = 'gap-3',
}) {
  const { situacao, setSituacao, loading, error, aviso, reativar, reativandoId } = lista;

  return (
    <div className="flex flex-col gap-4">
      <SegmentedTabs tabs={ABAS} active={situacao} onChange={setSituacao} />

      {aviso && (
        <p
          role="status"
          className={`rounded-[var(--radius-sm)] px-4 py-3 text-[13px] ${
            aviso.tipo === 'erro'
              ? 'bg-[#d03b3b]/15 text-[#ff8a8a]'
              : 'bg-[#CCED6B]/10 text-[#CCED6B]'
          }`}
        >
          {aviso.texto}
        </p>
      )}

      {loading && <p className="text-[14px] text-white/40">Carregando...</p>}
      {!loading && error && <p className="text-[14px] text-red-400">{error}</p>}
      {!loading && !error && itens.length === 0 && (
        <p className="text-[14px] text-white/40">{vazio[situacao]}</p>
      )}

      {!loading && !error && itens.length > 0 && (
        <div className={`flex flex-col ${className}`}>
          {situacao === 'ativo'
            ? itens.map(renderAtivo)
            : itens.map((item) => {
                const { titulo, subtitulo } = descreverArquivado(item);
                return (
                  <ArquivadoItem
                    key={item.id}
                    titulo={titulo}
                    subtitulo={subtitulo}
                    reativando={reativandoId === item.id}
                    onReativar={() => reativar(item, `${entidade} "${titulo}"`)}
                  />
                );
              })}
        </div>
      )}
    </div>
  );
}
