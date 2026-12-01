// Lotação de cada piquete (animais atuais / capacidade), em barras finas de HTML. Acima de
// 85% a barra fica em atenção e acima de 100% em crítico, sempre com o percentual escrito ao
// lado (a cor nunca é a única pista). Piquete sem capacidade cadastrada mostra só a contagem.
const COR = { good: '#CCED6B', warning: '#fab219', critical: '#d03b3b' };

function severidade(ratio) {
  if (ratio > 1) return 'critical';
  if (ratio >= 0.85) return 'warning';
  return 'good';
}

export default function LotacaoLista({ piquetes }) {
  const linhas = piquetes
    .map((p) => {
      const atual = p.animaisAtivos ?? 0;
      const ratio = p.capacidadeAnimais ? atual / p.capacidadeAnimais : null;
      return { id: p.id, nome: p.nome, atual, capacidade: p.capacidadeAnimais, ratio };
    })
    .sort((a, b) => (b.ratio ?? -1) - (a.ratio ?? -1));

  return (
    <ul className="flex flex-col gap-3.5">
      {linhas.map((l) => (
        <li key={l.id} className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-3 text-[13px]">
            <span className="truncate text-white/80">{l.nome}</span>
            <span className="shrink-0 tabular-nums text-white/50">
              {l.capacidade ? (
                <>
                  <span className="font-semibold text-white">{Math.round(l.ratio * 100)}%</span> · {l.atual}/{l.capacidade}
                </>
              ) : (
                `${l.atual} animais`
              )}
            </span>
          </div>
          {l.capacidade && (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full"
                style={{ width: `${Math.min(100, l.ratio * 100)}%`, backgroundColor: COR[severidade(l.ratio)] }}
              />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
