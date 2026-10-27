'use client';

// Abas em texto com sublinhado de 2px na cor de destaque para a ativa — sem pílula
// preenchida, só o traço embaixo marca o estado.
export default function SegmentedTabs({ tabs, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-6 border-b border-white/10">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`relative pb-3 text-[14px] font-medium transition-colors ${
            active === tab.id ? 'text-[#CCED6B]' : 'text-white/50 hover:text-white/80'
          }`}
        >
          {tab.label}
          {active === tab.id && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#CCED6B]" />}
        </button>
      ))}
    </div>
  );
}
