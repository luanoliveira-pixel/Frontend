// Card de KPI independente: ícone em selo, rótulo, valor em destaque e uma linha de contexto.
// Mesmo DOM em todos os tamanhos, só a grade muda: no celular é uma linha compacta
// (ícone | rótulo + contexto | valor), pra três KPIs não empurrarem os gráficos pra baixo; a
// partir de sm vira o card vertical (ícone + rótulo, valor grande, contexto).
// `tone="critical"` tinge só a linha de contexto (ex.: sensores com bateria crítica).
export default function KpiCard({ icon, label, value, context, tone = 'default' }) {
  return (
    <article className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-0.5 rounded-[var(--radius-lg)] bg-[#161616] p-4 [grid-template-areas:'icon_label_value''icon_context_value'] sm:grid-cols-[auto_1fr] sm:p-5 sm:[grid-template-areas:'icon_label''value_value''context_context'] md:p-6">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[#CCED6B]/10 text-[#CCED6B] [grid-area:icon]">
        {icon}
      </span>
      <h3 className="text-[13px] font-medium text-white/60 [grid-area:label]">{label}</h3>
      <span className="text-[28px] font-bold leading-none tracking-[-0.02em] tabular-nums text-white [grid-area:value] sm:mt-4 sm:text-[32px]">
        {value}
      </span>
      {context && (
        <span
          className={`text-[12px] [grid-area:context] sm:mt-1 ${tone === 'critical' ? 'text-[#ff8a8a]' : 'text-white/40'}`}
        >
          {context}
        </span>
      )}
    </article>
  );
}
