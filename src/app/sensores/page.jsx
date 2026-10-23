'use client';

import { useEffect, useState } from 'react';
import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import SensoresListSection from '../../components/sensores/SensoresListSection';
import SensorDetailPanel from '../../components/sensores/SensorDetailPanel';
import { listarSensores } from '../../lib/sensores';

export default function SensoresPage() {
  const [sensores, setSensores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    listarSensores()
      .then(setSensores)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selected = sensores.find((sensor) => sensor.id === selectedId) ?? null;
  const filtrados = sensores.filter(
    (sensor) =>
      (sensor.descricao ?? '').toLowerCase().includes(search.toLowerCase()) ||
      (sensor.enderecoMac ?? '').toLowerCase().includes(search.toLowerCase())
  );

  function toggleSearch() {
    setSearchOpen((open) => !open);
    setSearch('');
  }

  function handleDeleted(id) {
    setSensores((atual) => atual.filter((sensor) => sensor.id !== id));
    setSelectedId(null);
  }

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar onSearchClick={toggleSearch}>
        {loading && <p className="px-6 py-6 text-[14px] text-white/40">Carregando...</p>}
        {error && <p className="px-6 py-6 text-[14px] text-red-400">{error}</p>}
        {!loading && !error && (
          <SensoresListSection
            sensores={filtrados}
            selectedId={selectedId}
            onSelect={setSelectedId}
            searchOpen={searchOpen}
            search={search}
            onSearchChange={setSearch}
          />
        )}
      </Sidebar>

      <div className="flex flex-1 flex-col md:hidden">
        <TopNavBar title={selected?.descricao} onBack={() => setSelectedId(null)} onSearchClick={toggleSearch} />
        {selected ? (
          <SensorDetailPanel sensor={selected} onDeleted={handleDeleted} />
        ) : (
          <SensoresListSection
            sensores={filtrados}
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
          <SensorDetailPanel sensor={selected} onDeleted={handleDeleted} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[14px] text-white/40">
            Selecione um sensor para visualizar
          </div>
        )}
      </div>
    </main>
  );
}
