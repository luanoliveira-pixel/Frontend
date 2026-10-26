// Tile de indicador compacto (linha de KPIs no topo do dashboard). `tone="critical"` é só
// pro card de alertas quando há alerta ativo: preenche o card com a cor de alerta (em vez do
// cinza padrão) pra chamar atenção, mesma lógica do banner de bateria crítica que existia antes.
// `badge` é opcional — só passar quando houver um dado real pra complementar o número.
// Sem borda — o destaque do tom crítico fica só no fundo/ícone, a separação do fundo da
// página vem do contraste com o --surface (#161616) ou com o vermelho translúcido.
export default function StatCard({ icon, label, value, badge, tone = 'default' }) {
  const isCritical = tone === 'critical';

  return (
    <div
      className={`flex flex-col gap-3 rounded-[var(--radius-lg)] px-4 py-4 ${
        isCritical ? 'bg-[#d03b3b]/10' : 'bg-[#161616]'
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] ${
            isCritical ? 'bg-[#d03b3b]/15 text-[#d03b3b]' : 'bg-[#CCED6B]/15 text-[#CCED6B]'
          }`}
        >
          {icon}
        </span>
        <div className="flex flex-col">
          <span className="text-[12px] text-white/50">{label}</span>
          <span className="text-[24px] font-semibold tabular-nums text-white">{value}</span>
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
