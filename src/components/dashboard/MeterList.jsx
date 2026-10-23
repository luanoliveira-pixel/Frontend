// Status palette fixa (nunca varia por tema) — ver skill de dataviz, references/palette.md.
const SEVERITY_COLOR = {
  good: '#0ca30c',
  warning: '#fab219',
  critical: '#d03b3b',
};

// Lista de medidores: cada linha é uma razão contra um limite (ex: animais/capacidade de um
// piquete, % de bateria de um sensor). O preenchimento carrega a severidade; a trilha fica
// num cinza neutro — já é o token de "recessivo" usado no resto da UI (bordas em white/10).
export default function MeterList({ data }) {
  return (
    <div className="flex flex-col gap-3">
      {data.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-28 shrink-0 truncate text-[13px] text-white/70">{item.label}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
            {item.ratio != null && (
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(item.ratio, 1) * 100}%`,
                  backgroundColor: SEVERITY_COLOR[item.severity] ?? '#898781',
                }}
              />
            )}
          </div>
          <span className="w-16 shrink-0 text-right text-[13px] font-semibold tabular-nums text-white">
            {item.displayValue}
          </span>
        </div>
      ))}
    </div>
  );
}
