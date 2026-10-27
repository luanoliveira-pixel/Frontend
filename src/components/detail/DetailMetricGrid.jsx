// Grade de métricas em 3 colunas pros painéis de detalhe (piquete/animal/sensor), sobre a
// folha clara (#F8F8F0): rótulo pequeno / ícone + valor em negrito + unidade / contexto —
// mesmo padrão em todas as telas que usam DetailSheet. Uma métrica com `chip` (ex.: situação)
// vira um chip discreto (bolinha + texto) em vez de valor/unidade.
export default function DetailMetricGrid({ metrics }) {
  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-5">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col gap-1.5">
          <span className="text-[12px] font-medium text-[#090909]/50">{metric.label}</span>

          {metric.chip ? (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#090909]/5 px-2.5 py-1 text-[13px] font-medium capitalize text-[#090909]">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: metric.chip.color }} />
              {metric.chip.text}
            </span>
          ) : (
            <>
              <span className="flex items-baseline gap-1.5 text-[#090909]">
                {metric.icon && <span className="text-[#090909]/50">{metric.icon}</span>}
                <span className="text-[20px] font-bold leading-none tracking-[-0.01em] tabular-nums">{metric.value}</span>
                {metric.unit && <span className="text-[13px] font-medium text-[#090909]/50">{metric.unit}</span>}
              </span>
              {metric.context && <span className="text-[11px] text-[#090909]/40">{metric.context}</span>}
            </>
          )}
        </div>
      ))}
    </div>
  );
}
