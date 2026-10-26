import Link from 'next/link';
import { BellIcon } from '../icons';

// Cabeçalho compacto do conteúdo principal no desktop (a sidebar já cobre a navegação
// mobile via TopNavBar). Só aparece a partir de md — no mobile o título já vem no
// TopNavBar/ListSection de cada tela.
export default function PageHeader({ title, subtitle, alertCount = 0 }) {
  return (
    <header className="hidden items-center justify-between border-b border-white/10 px-8 py-6 md:flex">
      <div className="flex flex-col gap-1">
        <h1 className="text-[22px] font-medium text-white">{title}</h1>
        {subtitle && <p className="text-[13px] text-white/50">{subtitle}</p>}
      </div>
      <Link href="/alerts" className="relative -m-2 p-2 text-white" aria-label="Alertas">
        <BellIcon className="h-5 w-5 text-[#CCED6B]" />
        {alertCount > 0 && (
          <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d03b3b] px-1 text-[10px] font-semibold text-white">
            {alertCount}
          </span>
        )}
      </Link>
    </header>
  );
}
