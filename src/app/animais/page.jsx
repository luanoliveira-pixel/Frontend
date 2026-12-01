'use client';

import { useState } from 'react';
import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import AnimaisListSection from '../../components/animais/AnimaisListSection';
import AnimalDetailPanel from '../../components/animais/AnimalDetailPanel';
import { listarAnimais, reativarAnimal } from '../../lib/animais';
import { useListaPorSituacao } from '../../hooks/useListaPorSituacao';

const listarPorSituacao = (situacao) => listarAnimais({ situacao });

export default function AnimaisPage() {
  const lista = useListaPorSituacao(listarPorSituacao, reativarAnimal);
  const animais = lista.itens;
  const [selectedId, setSelectedId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selected = animais.find((animal) => animal.id === selectedId) ?? null;
  const filtrados = animais.filter(
    (animal) =>
      (animal.nome ?? '').toLowerCase().includes(search.toLowerCase()) ||
      (animal.brinco ?? '').toLowerCase().includes(search.toLowerCase())
  );

  function toggleSearch() {
    setSearchOpen((open) => !open);
    setSearch('');
  }

  function handleArquivado(animal) {
    setSelectedId(null);
    lista.aoArquivar(`Animal "${animal.nome || animal.brinco}"`);
  }

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar onSearchClick={toggleSearch}>
        <AnimaisListSection
          animais={filtrados}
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
          <AnimalDetailPanel animal={selected} onArchived={handleArquivado} />
        ) : (
          <AnimaisListSection
            animais={filtrados}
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
          <AnimalDetailPanel animal={selected} onArchived={handleArquivado} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[14px] text-white/40">
            Selecione um animal para visualizar
          </div>
        )}
      </div>
    </main>
  );
}
