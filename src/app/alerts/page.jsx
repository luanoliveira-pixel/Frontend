'use client';

import { useEffect, useState } from 'react';
import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import PageHeader from '../../components/dashboard/PageHeader';
import AlertCard from '../../components/alerts/AlertCard';
import { listarAlertas } from '../../lib/alertas';

export default function AlertsPage() {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    listarAlertas()
      .then(setAlertas)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavBar />
        <PageHeader title="Alertas" subtitle="Eventos recentes do rebanho e dos equipamentos" alertCount={alertas.length} />

        <div className="flex flex-1 flex-col gap-4 px-6 py-8 md:mx-auto md:w-full md:max-w-[640px] md:px-8">
          <h1 className="text-[18px] font-medium text-white md:hidden">Alertas</h1>
          {loading && <p className="text-[14px] text-white/40">Carregando...</p>}
          {error && <p className="text-[14px] text-red-400">{error}</p>}
          {!loading && !error && (
            <div className="flex flex-col gap-3">
              {alertas.length === 0 && <p className="text-[14px] text-white/40">Nenhum alerta no momento.</p>}
              {alertas.map((alerta) => (
                <AlertCard key={alerta.id} alerta={alerta} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
