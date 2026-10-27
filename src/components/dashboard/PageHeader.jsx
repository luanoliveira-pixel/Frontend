import Link from 'next/link';
import { BellIcon, SearchIcon } from '../icons';

// Cabeçalho compacto do conteúdo principal no desktop (a sidebar já cobre a navegação
// mobile via TopNavBar). Só aparece a partir de md — no mobile o título já vem no
// TopNavBar/ListSection de cada tela.
export default function PageHeader({ title, subtitle, alertCount = 0 }) {
  return (
    <header className="hidden items-center justify-between border-b border-white/10 px-8 py-6 md:flex">
      <div className="flex flex-col gap-1">
        <h1 className="text-[24px] font-semibold tracking-[-0.01em] text-white">{title}</h1>
        {subtitle && <p className="text-[13px] text-white/50">{subtitle}</p>}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          aria-label="Buscar"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161616] text-white/70 hover:text-white"
        >
          <SearchIcon className="h-4 w-4" />
        </button>

        <Link
          href="/alerts"
          aria-label="Alertas"
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#161616] text-white/70 hover:text-white"
        >
          <BellIcon className="h-4 w-4" />
          {alertCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d03b3b] px-1 text-[10px] font-semibold text-white">
              {alertCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
