import Sidebar from '../components/nav/Sidebar';
import TopNavBar from '../components/nav/TopNavBar';
import AlertCard from '../components/alerts/AlertCard';
import { alertas } from '../mocks/alerts';

// O frame "Home/HighFidelity" do Figma não tem visual final, só o wireframe
// (um bloco de resumo com 7 linhas de placeholder "Dash" + prévia de alertas).
// Replico essa estrutura literalmente até existir um design definitivo.
const RESUMO_ROWS = ['Dash', 'Dash', 'Dash', 'Dash', 'Dash', 'Dash', 'Dash'];

export default function HomePage() {
  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavBar />

        <div className="flex flex-1 flex-col gap-8 px-6 py-8 md:mx-auto md:w-full md:max-w-[600px]">
          <section className="flex flex-col overflow-hidden rounded-[4px] border border-white/10 bg-[#161616]">
            {RESUMO_ROWS.map((label, index) => (
              <div
                key={index}
                className={`px-4 py-3 text-[14px] text-white/70 ${index > 0 ? 'border-t border-white/10' : ''}`}
              >
                {label}
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-[18px] font-medium text-white">Alertas</h2>
            <div className="flex flex-col gap-3">
              {alertas.map((alerta) => (
                <AlertCard key={alerta.id} alerta={alerta} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
