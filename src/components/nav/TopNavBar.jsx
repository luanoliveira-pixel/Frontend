'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimalIcon, BackIcon, BellIcon, HomeIcon, MenuIcon, PiqueteIcon, SearchIcon, SensorIcon } from '../icons';
import { NAV_ITEMS } from './navItems';

const ICONS = {
  inicio: HomeIcon,
  piquetes: PiqueteIcon,
  animais: AnimalIcon,
  sensores: SensorIcon,
};

// Sem seleção: mostra a marca "NÓMIO" (telas de listagem/topo).
// Com `title`: mostra "< título" (telas de detalhe), igual ao NavBar do Figma
// quando o node mostra "< Santa Helena" no lugar de "NÓMIO".
export default function TopNavBar({ title, onBack, onSearchClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="relative flex h-14 w-full items-center justify-between border-b border-white/10 bg-[#090909] px-6 md:hidden">
      {title ? (
        <button type="button" onClick={onBack} className="flex min-w-0 items-center gap-2 text-white">
          <BackIcon className="h-4 w-4 shrink-0" />
          <span className="truncate text-[18px]">{title}</span>
        </button>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- output: 'export' não usa o otimizador do next/image
        <img src="/logo-nav.png" alt="Nómio" className="h-7 w-auto" />
      )}

      <div className="flex shrink-0 items-center gap-4 text-white">
        {onSearchClick ? (
          <button type="button" onClick={onSearchClick} aria-label="Buscar" className="-m-2 p-2">
            <SearchIcon className="h-4 w-4" />
          </button>
        ) : (
          <SearchIcon className="h-4 w-4" />
        )}
        <button type="button" onClick={() => setMenuOpen(true)} aria-label="Menu" className="-m-2 p-2">
          <MenuIcon className="h-4 w-4" />
        </button>
        <Link href="/alerts" className="-m-2 p-2">
          <BellIcon className="h-4 w-4 text-[#CCED6B]" />
        </Link>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/60"
          />
          <nav className="absolute right-0 top-0 flex h-full w-[240px] flex-col gap-1 bg-[#0C0C0C] px-6 py-6 shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- output: 'export' não usa o otimizador do next/image */}
            <img src="/logo-nav.png" alt="Nómio" className="mb-4 h-7 w-auto" />
            {NAV_ITEMS.map((item) => {
              const Icon = ICONS[item.icon];
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-[var(--radius-xs)] px-2 py-2 text-[16px] ${
                    active ? 'text-[#CCED6B]' : 'text-white/80'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
