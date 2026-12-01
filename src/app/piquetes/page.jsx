'use client';

import { useState } from 'react';
import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import PiquetesListSection from '../../components/piquetes/PiquetesListSection';
import PiqueteDetailPanel from '../../components/piquetes/PiqueteDetailPanel';
import { listarPiquetes, reativarPiquete } from '../../lib/piquetes';
import { useListaPorSituacao } from '../../hooks/useListaPorSituacao';

const listarPorSituacao = (situacao) => listarPiquetes({ situacao });

export default function PiquetesPage() {
  const lista = useListaPorSituacao(listarPorSituacao, reativarPiquete);
  const piquetes = lista.itens;
  const [selectedId, setSelectedId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selected = piquetes.find((piquete) => piquete.id === selectedId) ?? null;
  const filtrados = piquetes.filter((piquete) => piquete.nome.toLowerCase().includes(search.toLowerCase()));

  function toggleSearch() {
    setSearchOpen((open) => !open);
    setSearch('');
  }

  function handleArquivado(piquete) {
    setSelectedId(null);
    lista.aoArquivar(`Piquete "${piquete.nome}"`);
  }

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar onSearchClick={toggleSearch}>
        <PiquetesListSection
          piquetes={filtrados}
          lista={lista}
          selectedId={selectedId}
          onSelect={setSelectedId}
          searchOpen={searchOpen}
          search={search}
          onSearchChange={setSearch}
        />
      </Sidebar>

      <div className="flex flex-1 flex-col md:hidden">
        <TopNavBar title={selected?.nome} onBack={() => setSelectedId(null)} onSearchClick={toggleSearch} />
        {selected ? (
          <PiqueteDetailPanel piquete={selected} onArchived={handleArquivado} />
        ) : (
          <PiquetesListSection
            piquetes={filtrados}
            lista={lista}
            selectedId={selectedId}
            onSelect={setSelectedId}
            searchOpen={searchOpen}
            search={search}
            onSearchChange={setSearch}
          />
        )}
      </div>

      <div className="hidden flex-1 md:flex md:h-screen">
        {selected ? (
          <PiqueteDetailPanel piquete={selected} onArchived={handleArquivado} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[14px] text-white/40">
            Selecione um piquete para visualizar
          </div>
        )}
      </div>
    </main>
  );
}
