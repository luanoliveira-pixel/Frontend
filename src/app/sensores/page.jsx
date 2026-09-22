'use client';

import { useState } from 'react';
import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import SensoresListSection from '../../components/sensores/SensoresListSection';
import SensorDetailPanel from '../../components/sensores/SensorDetailPanel';
import { listarSensores } from '../../mocks/sensores';

export default function SensoresPage() {
  const [sensores] = useState(() => listarSensores());
  const [selectedId, setSelectedId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const selected = sensores.find((sensor) => sensor.id === selectedId) ?? null;
  const filtrados = sensores.filter(
    (sensor) =>
      sensor.descricao.toLowerCase().includes(search.toLowerCase()) ||
      sensor.enderecoMac.toLowerCase().includes(search.toLowerCase())
  );

  function toggleSearch() {
    setSearchOpen((open) => !open);
    setSearch('');
  }

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar onSearchClick={toggleSearch}>
        <SensoresListSection
          sensores={filtrados}
          selectedId={selectedId}
          onSelect={setSelectedId}
          searchOpen={searchOpen}
          search={search}
          onSearchChange={setSearch}
        />
      </Sidebar>

      <div className="flex flex-1 flex-col md:hidden">
        <TopNavBar title={selected?.descricao} onBack={() => setSelectedId(null)} onSearchClick={toggleSearch} />
        {selected ? (
          <SensorDetailPanel sensor={selected} />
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
          <SensorDetailPanel sensor={selected} />
        ) : (
          <div className="flex flex-1 items-center justify-center text-[14px] text-white/40">
            Selecione um sensor para visualizar
          </div>
        )}
      </div>
    </main>
  );
}
