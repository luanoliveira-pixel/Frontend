// Lista de barras horizontais pra comparar magnitude entre categorias (ex: animais por raça).
// `color` é fixo por item (ordem categórica), a barra cresce a partir de uma baseline única
// (largura relativa ao maior valor do conjunto).
export default function BarChart({ data }) {
  const max = Math.max(1, ...data.map((item) => item.value));

  return (
    <div className="flex flex-col gap-3">
      {data.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-28 shrink-0 truncate text-[13px] text-white/70">{item.label}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full"
              style={{ width: `${(item.value / max) * 100}%`, backgroundColor: item.color }}
            />
          </div>
          <span className="w-6 shrink-0 text-right text-[13px] font-semibold tabular-nums text-white">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}
