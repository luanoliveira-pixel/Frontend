import Link from 'next/link';

// Título de seção fora do card, com descrição opcional embaixo e um link discreto opcional
// à direita ("Ver tudo"). Sem uppercase colorido — 18-20px/600 na cor de texto padrão,
// link e descrição em tom secundário.
export default function SectionHeader({ title, description, action, actionHref }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-white">{title}</h2>
        {description && <p className="text-[13px] text-white/50">{description}</p>}
      </div>
      {action && actionHref && (
        <Link href={actionHref} className="shrink-0 pt-0.5 text-[13px] font-medium text-white/50 hover:text-white/80">
          {action}
        </Link>
      )}
    </div>
  );
}
