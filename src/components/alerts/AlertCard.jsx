export default function AlertCard({ alerta }) {
  return (
    <div className="flex flex-col gap-1 rounded-[var(--radius-lg)] border border-white/10 bg-[#161616] px-4 py-3">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[15px] font-medium text-white">{alerta.titulo}</span>
        <span className="shrink-0 text-[12px] text-white/40">{alerta.data}</span>
      </div>
      <p className="text-[13px] text-white/60">{alerta.descricao}</p>
    </div>
  );
}
