'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimalIcon, BellIcon, HomeIcon, PiqueteIcon, SearchIcon, SensorIcon } from '../icons';
import { NAV_ITEMS } from './navItems';

const ICONS = {
  inicio: HomeIcon,
  piquetes: PiqueteIcon,
  animais: AnimalIcon,
  sensores: SensorIcon,
};

// Sem `children` (dashboard, alertas): a sidebar é só o trilho de navegação, mais estreito.
// Com `children` (telas de lista): o trilho hospeda também o painel de lista mestre-detalhe,
// por isso fica mais largo — mesmo contrato de sempre, só a largura responde ao conteúdo.
export default function Sidebar({ children, onSearchClick }) {
  const pathname = usePathname();
  const hasPanel = Boolean(children);

  return (
    <aside
      className={`hidden h-screen shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-[#090909] md:flex ${
        hasPanel ? 'w-[380px]' : 'w-[260px]'
      }`}
    >
      <div className="flex items-center justify-between px-6 py-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- output: 'export' não usa o otimizador do next/image */}
        <img src="/logo-nav.png" alt="Nómio" className="h-9 w-auto" />
        <div className="flex items-center gap-4 text-white">
          {onSearchClick ? (
            <button type="button" onClick={onSearchClick} aria-label="Buscar" className="-m-2 p-2">
              <SearchIcon className="h-4 w-4" />
            </button>
          ) : (
            <SearchIcon className="h-4 w-4 text-white/30" />
          )}
          <Link href="/alerts" className="-m-2 p-2">
            <BellIcon className="h-4 w-4 text-[#CCED6B]" />
          </Link>
        </div>
      </div>

      <nav className="flex flex-col gap-1 px-4 py-2">
        <p className="px-3 pb-1 pt-1 text-[11px] font-medium uppercase tracking-wider text-white/30">Menu</p>
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-3 rounded-[var(--radius-xs)] px-3 py-2.5 text-[15px] transition-colors ${
                active ? 'text-[#CCED6B]' : 'text-white/70 hover:text-white'
              }`}
            >
              {active && <span className="absolute -left-4 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-[#CCED6B]" />}
              <Icon className="h-4 w-4 shrink-0" strokeWidth={active ? 2 : 1.6} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mx-6 mt-4 border-t border-white/10" />

      {children}
    </aside>
  );
}
