'use client';

import { useEffect, useState } from 'react';
import Sidebar from '../components/nav/Sidebar';
import TopNavBar from '../components/nav/TopNavBar';
import AlertCard from '../components/alerts/AlertCard';
import BarChart from '../components/dashboard/BarChart';
import MeterList from '../components/dashboard/MeterList';
import { listarAlertas } from '../lib/alertas';
import { listarAnimais } from '../lib/animais';
import { listarPiquetes } from '../lib/piquetes';
import { listarSensores } from '../lib/sensores';

// Sensor com bateria nesse nível ou abaixo entra na contagem "bateria baixa" / fica crítico no medidor.
const BATERIA_CRITICA = 20;
const BATERIA_ALERTA = 50;

// Ordem categórica fixa (paleta validada p/ CVD) — ver skill de dataviz, references/palette.md.
const CORES_RACA = ['#3987e5', '#d95926', '#199e70', '#c98500', '#d55181', '#9085e9'];
const MAX_RACAS = CORES_RACA.length - 1; // último slot absorve "Outras"

function agruparPorRaca(animais) {
  const contagem = new Map();
  animais.forEach((animal) => {
    const raca = animal.raca || 'Sem raça informada';
    contagem.set(raca, (contagem.get(raca) ?? 0) + 1);
  });

  const ordenado = [...contagem.entries()].sort((a, b) => b[1] - a[1]);
  const principais = ordenado.slice(0, MAX_RACAS);
  const resto = ordenado.slice(MAX_RACAS).reduce((soma, [, valor]) => soma + valor, 0);
  if (resto > 0) principais.push(['Outras', resto]);

  return principais.map(([label, value], index) => ({ label, value, color: CORES_RACA[index] }));
}

function severidadeOcupacao(ratio) {
  if (ratio == null) return null;
  if (ratio > 1) return 'critical';
  if (ratio >= 0.85) return 'warning';
  return 'good';
}

function severidadeBateria(nivel) {
  if (nivel <= BATERIA_CRITICA) return 'critical';
  if (nivel <= BATERIA_ALERTA) return 'warning';
  return 'good';
}

export default function HomePage() {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [dados, setDados] = useState(null);
  const [dadosLoading, setDadosLoading] = useState(true);
  const [dadosError, setDadosError] = useState('');

  useEffect(() => {
    listarAlertas()
      .then(setAlertas)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    Promise.all([listarAnimais(), listarPiquetes(), listarSensores()])
      .then(([animais, piquetes, sensores]) => setDados({ animais, piquetes, sensores }))
      .catch((err) => setDadosError(err.message))
      .finally(() => setDadosLoading(false));
  }, []);

  const bateriaBaixa = dados ? dados.sensores.filter((s) => s.nivelBateria != null && s.nivelBateria <= BATERIA_CRITICA).length : 0;

  const statTiles = dados
    ? [
        { label: 'Animais ativos', value: dados.animais.length },
        { label: 'Piquetes ativos', value: dados.piquetes.length },
        { label: 'Sensores ativos', value: dados.sensores.length },
        { label: 'Alertas ativos', value: alertas.length },
      ]
    : [];

  const animaisPorRaca = dados ? agruparPorRaca(dados.animais) : [];

  const ocupacaoPiquetes = dados
    ? dados.piquetes.map((piquete) => {
        const atual = piquete.animaisAtivos ?? 0;
        const ratio = piquete.capacidadeAnimais ? atual / piquete.capacidadeAnimais : null;
        return {
          label: piquete.nome,
          ratio,
          severity: severidadeOcupacao(ratio),
          displayValue: piquete.capacidadeAnimais != null ? `${atual}/${piquete.capacidadeAnimais}` : `${atual}`,
        };
      })
    : [];

  const bateriaSensores = dados
    ? [...dados.sensores]
        .filter((s) => s.nivelBateria != null)
        .sort((a, b) => a.nivelBateria - b.nivelBateria)
        .slice(0, 6)
        .map((sensor) => ({
          label: sensor.descricao || sensor.enderecoMac,
          ratio: sensor.nivelBateria / 100,
          severity: severidadeBateria(sensor.nivelBateria),
          displayValue: `${sensor.nivelBateria}%`,
        }))
    : [];

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavBar />

        <div className="flex flex-1 flex-col gap-8 px-6 py-8 md:mx-auto md:w-full md:max-w-[600px]">
          {dadosLoading && <p className="text-[14px] text-white/40">Carregando painel...</p>}
          {dadosError && <p className="text-[14px] text-red-400">{dadosError}</p>}

          {!dadosLoading && !dadosError && (
            <>
              <section className="grid grid-cols-2 gap-3">
                {statTiles.map((tile) => (
                  <div
                    key={tile.label}
                    className="flex flex-col gap-1 rounded-[4px] border border-white/10 bg-[#161616] px-4 py-3"
                  >
                    <span className="text-[12px] text-white/60">{tile.label}</span>
                    <span className="text-[22px] font-semibold tabular-nums text-white">{tile.value}</span>
                  </div>
                ))}
                {bateriaBaixa > 0 && (
                  <div className="col-span-2 flex items-center justify-between rounded-[4px] border border-[#d03b3b]/40 bg-[#d03b3b]/10 px-4 py-3">
                    <span className="text-[13px] text-white/80">Sensores com bateria crítica (≤{BATERIA_CRITICA}%)</span>
                    <span className="text-[16px] font-semibold tabular-nums text-[#d03b3b]">{bateriaBaixa}</span>
                  </div>
                )}
              </section>

              {animaisPorRaca.length > 0 && (
                <section className="flex flex-col gap-4">
                  <h2 className="text-[18px] font-medium text-white">Animais por raça</h2>
                  <BarChart data={animaisPorRaca} />
                </section>
              )}

              {ocupacaoPiquetes.length > 0 && (
                <section className="flex flex-col gap-4">
                  <h2 className="text-[18px] font-medium text-white">Ocupação dos piquetes</h2>
                  <MeterList data={ocupacaoPiquetes} />
                </section>
              )}

              {bateriaSensores.length > 0 && (
                <section className="flex flex-col gap-4">
                  <h2 className="text-[18px] font-medium text-white">Bateria dos sensores</h2>
                  <MeterList data={bateriaSensores} />
                </section>
              )}
            </>
          )}

          <section className="flex flex-col gap-4">
            <h2 className="text-[18px] font-medium text-white">Alertas</h2>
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
          </section>
        </div>
      </div>
    </main>
  );
}
