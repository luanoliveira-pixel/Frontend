// Grade de métricas: substitui o tile "um número gigante por card" por métricas lado a lado
// (3 colunas), cada uma com rótulo, ícone + valor + unidade e uma linha de contexto —
// mesmo padrão de leitura da grade de métricas de piquete (rótulo / valor / contexto).
export function MetricGrid({ metrics }) {
  return (
    <div className="grid grid-cols-3 gap-x-4 gap-y-6">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col gap-1.5">
          <span className="text-[12px] font-medium text-white/50">{metric.label}</span>
          <span className="flex items-baseline gap-1.5">
            {metric.icon && <span className="text-white/50">{metric.icon}</span>}
            <span className="text-[22px] font-bold leading-none tracking-[-0.01em] tabular-nums text-white">{metric.value}</span>
            {metric.unit && <span className="text-[13px] font-medium text-white/50">{metric.unit}</span>}
          </span>
          {metric.context && <span className="text-[11px] text-white/40">{metric.context}</span>}
        </div>
      ))}
    </div>
  );
}

// Card estreito de status (ex.: alertas ativos): chip discreto em vez de fundo colorido
// preenchendo o card inteiro — o tom crítico fica só no ícone e no chip.
export function StatusCard({ icon, label, value, badge, tone = 'default' }) {
  const isCritical = tone === 'critical';

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex items-center gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] ${
            isCritical ? 'bg-[#d03b3b]/15 text-[#d03b3b]' : 'bg-white/5 text-white/60'
          }`}
        >
          {icon}
        </span>
        <div className="flex flex-col">
          <span className="text-[12px] font-medium text-white/50">{label}</span>
          <span className="text-[22px] font-bold leading-none tracking-[-0.01em] tabular-nums text-white">{value}</span>
        </div>
      </div>
      {badge && (
        <span
          className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${
            isCritical ? 'bg-[#d03b3b]/15 text-[#d03b3b]' : 'bg-white/5 text-white/60'
          }`}
        >
          {badge}
        </span>
      )}
    </div>
  );
}
