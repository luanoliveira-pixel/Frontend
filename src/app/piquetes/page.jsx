'use client';

import { useEffect, useState } from 'react';
import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import PiquetesListSection from '../../components/piquetes/PiquetesListSection';
import PiqueteDetailPanel from '../../components/piquetes/PiqueteDetailPanel';
import { listarPiquetes } from '../../lib/piquetes';

export default function PiquetesPage() {
  const [piquetes, setPiquetes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    listarPiquetes()
      .then(setPiquetes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selected = piquetes.find((piquete) => piquete.id === selectedId) ?? null;
  const filtrados = piquetes.filter((piquete) => piquete.nome.toLowerCase().includes(search.toLowerCase()));

  function toggleSearch() {
    setSearchOpen((open) => !open);
    setSearch('');
  }

  function handleDeleted(id) {
    setPiquetes((atual) => atual.filter((piquete) => piquete.id !== id));
    setSelectedId(null);
  }

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar onSearchClick={toggleSearch}>
        {loading && <p className="px-6 py-6 text-[14px] text-white/40">Carregando...</p>}
        {error && <p className="px-6 py-6 text-[14px] text-red-400">{error}</p>}
        {!loading && !error && (
          <PiquetesListSection
            piquetes={filtrados}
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
          <PiqueteDetailPanel piquete={selected} onDeleted={handleDeleted} />
        ) : (
          <PiquetesListSection
            piquetes={filtrados}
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
          <PiqueteDetailPanel piquete={selected} onDeleted={handleDeleted} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[14px] text-white/40">
            Selecione um piquete para visualizar
          </div>
        )}
      </div>
    </main>
  );
}
