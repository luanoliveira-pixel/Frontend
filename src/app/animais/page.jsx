'use client';

import { useEffect, useState } from 'react';
import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import AnimaisListSection from '../../components/animais/AnimaisListSection';
import AnimalDetailPanel from '../../components/animais/AnimalDetailPanel';
import { listarAnimais } from '../../lib/animais';

export default function AnimaisPage() {
  const [animais, setAnimais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    listarAnimais()
      .then(setAnimais)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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

  function handleDeleted(id) {
    setAnimais((atual) => atual.filter((animal) => animal.id !== id));
    setSelectedId(null);
  }

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar onSearchClick={toggleSearch}>
        {loading && <p className="px-6 py-6 text-[14px] text-white/40">Carregando...</p>}
        {error && <p className="px-6 py-6 text-[14px] text-red-400">{error}</p>}
        {!loading && !error && (
          <AnimaisListSection
            animais={filtrados}
            selectedId={selectedId}
            onSelect={setSelectedId}
            searchOpen={searchOpen}
            search={search}
            onSearchChange={setSearch}
          />
        )}
      </Sidebar>

      <div className="flex flex-1 flex-col md:hidden">
        <TopNavBar title={selected?.nome} onBack={() => setSelectedId(null)} onSearchClick={toggleSearch} />
        {selected ? (
          <AnimalDetailPanel animal={selected} onDeleted={handleDeleted} />
        ) : (
          <AnimaisListSection
            animais={filtrados}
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
          <AnimalDetailPanel animal={selected} onDeleted={handleDeleted} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[14px] text-white/40">
            Selecione um animal para visualizar
          </div>
        )}
      </div>
    </main>
  );
}
