'use client';

// Segmented control: container arredondado com uma pílula preenchida na cor de destaque
// marcando a aba ativa — mesmo padrão visual do item ativo da sidebar. Sem borda, só o
// contraste do --surface (#161616) contra o fundo da página separa o container.
export default function SegmentedTabs({ tabs, active, onChange }) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-[var(--radius-sm)] bg-[#161616] p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
            active === tab.id ? 'bg-[#CCED6B] text-[#0c1c2e]' : 'text-white/60 hover:text-white'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
