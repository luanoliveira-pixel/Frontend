import Sidebar from '../../components/nav/Sidebar';
import TopNavBar from '../../components/nav/TopNavBar';
import AlertCard from '../../components/alerts/AlertCard';
import { alertas } from '../../mocks/alerts';

export default function AlertsPage() {
  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavBar />

        <div className="flex flex-1 flex-col gap-4 px-6 py-8 md:mx-auto md:w-full md:max-w-[600px]">
          <h1 className="text-[18px] font-medium text-white">Alertas</h1>
          <div className="flex flex-col gap-3">
            {alertas.map((alerta) => (
              <AlertCard key={alerta.id} alerta={alerta} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
