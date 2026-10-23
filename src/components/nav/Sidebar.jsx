'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BellIcon, SearchIcon } from '../icons';
import { NAV_ITEMS } from './navItems';

export default function Sidebar({ children, onSearchClick }) {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-[380px] shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-[#090909] md:flex">
      <div className="flex items-center justify-between px-6 py-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- output: 'export' não usa o otimizador do next/image */}
        <img src="/logo-nav.png" alt="Nómio" className="h-9 w-auto" />
        <div className="flex items-center gap-4 text-white">
          {onSearchClick ? (
            <button type="button" onClick={onSearchClick} aria-label="Buscar" className="-m-2 p-2">
              <SearchIcon className="h-4 w-4" />
            </button>
          ) : (
            <SearchIcon className="h-4 w-4" />
          )}
          <Link href="/alerts" className="-m-2 p-2">
            <BellIcon className="h-4 w-4 text-[#CCED6B]" />
          </Link>
        </div>
      </div>

      <nav className="flex flex-col gap-1 px-6">
        {NAV_ITEMS.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-[4px] px-2 py-1.5 text-[16px] ${active ? 'text-[#CCED6B]' : 'text-white/80 hover:text-white'}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-white/10" />

      {children}
    </aside>
  );
}
