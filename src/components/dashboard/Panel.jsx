// Casco padrão dos painéis do dashboard: ícone + título no topo, indicador numérico
// grande (opcional) e descrição auxiliar, com o conteúdo (gráfico/lista) ocupando o resto.
// Sem borda — a separação do fundo da página vem só do contraste com o --surface (#161616),
// raio no token de card (--radius-lg).
export default function Panel({ icon, title, value, description, action, className = '', children }) {
  return (
    <section className={`flex flex-col rounded-[var(--radius-lg)] bg-[#161616] p-5 ${className}`}>
      <header className="mb-4 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-white/50">
            {icon}
            <h3 className="text-[12px] font-medium uppercase tracking-wide">{title}</h3>
          </div>
          {value != null && <p className="text-[26px] font-semibold tabular-nums text-white">{value}</p>}
          {description && <p className="text-[13px] text-white/50">{description}</p>}
        </div>
        {action}
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
    </section>
  );
}
