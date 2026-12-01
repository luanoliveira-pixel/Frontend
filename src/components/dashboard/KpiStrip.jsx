// Faixa de indicadores solta na página, sem cards: ícone na cor de destaque, valor em
// evidência, rótulo e uma linha de contexto. `tone: 'critical'` tinge só o contexto.
export default function KpiStrip({ itens }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 xl:grid-cols-5">
      {itens.map(({ label, value, unit, context, icon, tone }) => (
        <li key={label} className="flex items-start gap-3">
          <span className="mt-0.5 shrink-0 text-[#CCED6B]">{icon}</span>
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="flex items-baseline gap-1 text-[28px] font-bold leading-none tracking-[-0.02em] tabular-nums text-white">
              {value}
              {unit && <span className="text-[14px] font-medium tracking-normal text-white/50">{unit}</span>}
            </span>
            <span className="text-[13px] text-white/60">{label}</span>
            {context && (
              <span className={`text-[12px] ${tone === 'critical' ? 'text-[#ff8a8a]' : 'text-white/40'}`}>
                {context}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
