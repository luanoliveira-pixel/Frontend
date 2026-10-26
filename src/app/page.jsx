'use client';

import { useEffect, useState } from 'react';
import Sidebar from '../components/nav/Sidebar';
import TopNavBar from '../components/nav/TopNavBar';
import PageHeader from '../components/dashboard/PageHeader';
import Panel from '../components/dashboard/Panel';
import StatCard from '../components/dashboard/StatCard';
import LineAreaChart from '../components/dashboard/LineAreaChart';
import BarChart from '../components/dashboard/BarChart';
import DonutChart from '../components/dashboard/DonutChart';
import ScatterChart from '../components/dashboard/ScatterChart';
import SegmentedTabs from '../components/dashboard/SegmentedTabs';
import RadialStat from '../components/dashboard/RadialStat';
import AlertsTable from '../components/alerts/AlertsTable';
import { AnimalIcon, BarsIcon, BatteryIcon, BellIcon, DotsIcon, PiqueteIcon, SensorIcon, TrendIcon } from '../components/icons';
import { listarAlertas } from '../lib/alertas';
import { listarAnimais, idadeEmAnos } from '../lib/animais';
import { listarPiquetes } from '../lib/piquetes';
import { listarSensores } from '../lib/sensores';

// Sensor com bateria nesse nível ou abaixo entra na contagem "bateria baixa" / fica crítico no medidor.
const BATERIA_CRITICA = 20;
const BATERIA_ALERTA = 50;

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

// Paleta monocromática: tons de verde já usados em outras partes do app (CowTagIcon,
// MapPlaceholder) + o neutro padrão — nenhuma cor nova entra nos gráficos do
// dashboard, só variações do próprio verde da marca.
const VERDES = ['#CCED6B', '#6BAF65', '#456C47', '#2E4A2F', '#8FA97A', '#898781'];
const MAX_CATEGORIAS = VERDES.length - 1; // último slot absorve "Outras"

// Status palette fixa (nunca varia por tema) — ver skill de dataviz, references/palette.md.
const SEVERITY_COLOR = { good: '#0ca30c', warning: '#fab219', critical: '#d03b3b' };

const TABS = [
  { id: 'raca', label: 'Por raça' },
  { id: 'lotacao', label: 'Lotação' },
  { id: 'area', label: 'Área x animais' },
  { id: 'perfil', label: 'Perfil etário' },
];

function agruparPorRaca(animais) {
  const contagem = new Map();
  animais.forEach((animal) => {
    const raca = animal.raca || 'Sem raça informada';
    contagem.set(raca, (contagem.get(raca) ?? 0) + 1);
  });

  const ordenado = [...contagem.entries()].sort((a, b) => b[1] - a[1]);
  const principais = ordenado.slice(0, MAX_CATEGORIAS);
  const resto = ordenado.slice(MAX_CATEGORIAS).reduce((soma, [, valor]) => soma + valor, 0);
  if (resto > 0) principais.push(['Outras', resto]);

  return principais.map(([label, value], index) => ({ label, value, color: VERDES[index] }));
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

// Nascimentos reais (campo dataNascimento) agrupados por mês nos últimos 12 meses.
// Mês sem registro entra com valor 0 — nenhum dado é inventado pra preencher a curva.
function nascimentosPorMes(animais) {
  const agora = new Date();
  const baldes = [];
  for (let i = 11; i >= 0; i -= 1) {
    const data = new Date(agora.getFullYear(), agora.getMonth() - i, 1);
    baldes.push({
      key: `${data.getFullYear()}-${data.getMonth()}`,
      label: `${MESES[data.getMonth()]}/${String(data.getFullYear()).slice(2)}`,
      value: 0,
    });
  }
  const indicePorChave = new Map(baldes.map((balde, i) => [balde.key, i]));
  animais.forEach((animal) => {
    if (!animal.dataNascimento) return;
    const data = new Date(animal.dataNascimento);
    const chave = `${data.getFullYear()}-${data.getMonth()}`;
    if (indicePorChave.has(chave)) baldes[indicePorChave.get(chave)].value += 1;
  });
  return baldes;
}

function perfilEtario(animais) {
  const faixas = [
    { label: '0-1', min: 0, max: 1, value: 0 },
    { label: '1-2', min: 1, max: 2, value: 0 },
    { label: '2-3', min: 2, max: 3, value: 0 },
    { label: '3-5', min: 3, max: 5, value: 0 },
    { label: '5+', min: 5, max: Infinity, value: 0 },
  ];
  animais.forEach((animal) => {
    if (!animal.dataNascimento) return;
    const idade = idadeEmAnos(animal.dataNascimento);
    const faixa = faixas.find((f) => idade >= f.min && idade < f.max);
    if (faixa) faixa.value += 1;
  });
  return faixas;
}

export default function HomePage() {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [dados, setDados] = useState(null);
  const [dadosLoading, setDadosLoading] = useState(true);
  const [dadosError, setDadosError] = useState('');

  const [abaAtiva, setAbaAtiva] = useState('raca');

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
        { label: 'Animais ativos', value: dados.animais.length, icon: <AnimalIcon className="h-4 w-4" /> },
        { label: 'Piquetes ativos', value: dados.piquetes.length, icon: <PiqueteIcon className="h-4 w-4" /> },
        {
          label: 'Sensores ativos',
          value: dados.sensores.length,
          icon: <SensorIcon className="h-4 w-4" />,
          badge: bateriaBaixa > 0 ? `${bateriaBaixa} com bateria crítica` : null,
        },
        {
          label: 'Alertas ativos',
          value: alertas.length,
          icon: <BellIcon className="h-4 w-4" />,
          tone: alertas.length > 0 ? 'critical' : 'default',
        },
      ]
    : [];

  const animaisPorRaca = dados ? agruparPorRaca(dados.animais) : [];

  const temNascimento = dados ? dados.animais.some((a) => a.dataNascimento) : false;
  const nascimentos = dados ? nascimentosPorMes(dados.animais) : [];
  const totalNascimentosPeriodo = nascimentos.reduce((soma, b) => soma + b.value, 0);
  const nascimentosBarras = nascimentos.map((b) => ({ ...b, color: '#CCED6B' }));

  const piquetesComCapacidade = dados ? dados.piquetes.filter((p) => p.capacidadeAnimais) : [];
  const lotacaoRanking = piquetesComCapacidade
    .map((p) => {
      const atual = p.animaisAtivos ?? 0;
      const ratio = atual / p.capacidadeAnimais;
      return {
        label: p.nome,
        value: Math.round(ratio * 100),
        atual,
        capacidade: p.capacidadeAnimais,
        severity: severidadeOcupacao(ratio),
      };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
    .map((item) => ({ ...item, color: SEVERITY_COLOR[item.severity] }));
  const lotacaoMedia = piquetesComCapacidade.length
    ? Math.round(
        (piquetesComCapacidade.reduce((soma, p) => soma + (p.animaisAtivos ?? 0) / p.capacidadeAnimais, 0) / piquetesComCapacidade.length) * 100
      )
    : null;
  const pctPiquetesComCapacidade = dados && dados.piquetes.length ? Math.round((piquetesComCapacidade.length / dados.piquetes.length) * 100) : null;

  const piquetesComArea = dados ? dados.piquetes.filter((p) => p.areaHectares != null) : [];
  const dispersaoLotacao = piquetesComArea.map((p) => ({ x: p.areaHectares, y: p.animaisAtivos ?? 0, label: p.nome }));

  const sensoresComBateria = dados ? dados.sensores.filter((s) => s.nivelBateria != null) : [];
  const boaBateria = sensoresComBateria.filter((s) => severidadeBateria(s.nivelBateria) === 'good').length;
  const atencaoBateria = sensoresComBateria.filter((s) => severidadeBateria(s.nivelBateria) === 'warning').length;
  const criticaBateria = sensoresComBateria.filter((s) => severidadeBateria(s.nivelBateria) === 'critical').length;
  const segmentosBateria = [
    { label: 'Boa (>50%)', value: boaBateria, color: SEVERITY_COLOR.good },
    { label: 'Atenção (21-50%)', value: atencaoBateria, color: SEVERITY_COLOR.warning },
    { label: 'Crítica (≤20%)', value: criticaBateria, color: SEVERITY_COLOR.critical },
  ].filter((s) => s.value > 0);
  const pctBoaBateria = sensoresComBateria.length ? Math.round((boaBateria / sensoresComBateria.length) * 100) : null;
  const bateriaMedia = sensoresComBateria.length
    ? Math.round(sensoresComBateria.reduce((soma, s) => soma + s.nivelBateria, 0) / sensoresComBateria.length)
    : null;

  const metricasSensores = dados
    ? [
        { label: 'Sensores ativos', value: dados.sensores.length, color: '#CCED6B' },
        { label: 'Bateria média', value: bateriaMedia != null ? `${bateriaMedia}%` : '--', color: '#CCED6B' },
        { label: 'Bateria crítica', value: criticaBateria, color: SEVERITY_COLOR.critical },
      ]
    : [];

  const animaisComIdade = dados ? dados.animais.filter((a) => a.dataNascimento) : [];
  const perfilIdade = dados ? perfilEtario(dados.animais) : [];

  const alertasRecentes = alertas.slice(0, 5);

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavBar />
        <PageHeader title="Dashboard" subtitle="Visão geral do rebanho" alertCount={alertas.length} />

        <div className="flex flex-1 flex-col gap-5 px-6 py-6 md:px-8 md:py-8">
          {dadosLoading && <p className="text-[14px] text-white/40">Carregando painel...</p>}
          {dadosError && <p className="text-[14px] text-red-400">{dadosError}</p>}

          {!dadosLoading && !dadosError && (
            <>
              <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {statTiles.map((tile) => (
                  <StatCard key={tile.label} icon={tile.icon} label={tile.label} value={tile.value} badge={tile.badge} tone={tile.tone} />
                ))}
              </section>

              <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <Panel
                  icon={<TrendIcon className="h-4 w-4" />}
                  title="Nascimentos de animais"
                  value={totalNascimentosPeriodo > 0 ? totalNascimentosPeriodo : null}
                  description="Novos registros nos últimos 12 meses"
                  className="lg:col-span-2"
                >
                  {totalNascimentosPeriodo > 0 ? (
                    <BarChart data={nascimentosBarras} height={260} />
                  ) : (
                    <EmptyState
                      text={
                        temNascimento
                          ? 'Nenhum nascimento registrado nos últimos 12 meses.'
                          : 'Nenhum animal com data de nascimento cadastrada ainda.'
                      }
                    />
                  )}
                </Panel>

                <Panel icon={<BatteryIcon className="h-4 w-4" />} title="Saúde dos sensores" description="Bateria do rebanho de sensores">
                  {dados.sensores.length > 0 ? (
                    <div className="flex flex-1 items-center gap-4">
                      <ul className="flex flex-1 flex-col gap-3">
                        {metricasSensores.map((item) => (
                          <li key={item.label} className="flex items-center gap-2">
                            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-[15px] font-semibold tabular-nums text-white">{item.value}</span>
                            <span className="text-[12px] text-white/50">{item.label}</span>
                          </li>
                        ))}
                      </ul>
                      {segmentosBateria.length > 0 ? (
                        <DonutChart segments={segmentosBateria} centerValue={`${pctBoaBateria}%`} centerLabel="bateria OK" size={96} hideLegend />
                      ) : (
                        <span className="w-24 shrink-0 text-center text-[12px] text-white/40">Sem leitura de bateria</span>
                      )}
                    </div>
                  ) : (
                    <EmptyState text="Nenhum sensor cadastrado ainda." />
                  )}
                </Panel>
              </section>

              <section className="flex flex-col gap-4">
                <SegmentedTabs tabs={TABS} active={abaAtiva} onChange={setAbaAtiva} />

                {abaAtiva === 'raca' && (
                  <Panel icon={<BarsIcon className="h-4 w-4" />} title="Animais por raça" description="Distribuição do rebanho por raça">
                    {animaisPorRaca.length > 0 ? (
                      <BarChart data={animaisPorRaca} height={200} />
                    ) : (
                      <EmptyState text="Nenhum animal cadastrado ainda." />
                    )}
                  </Panel>
                )}

                {abaAtiva === 'lotacao' && (
                  <Panel icon={<PiqueteIcon className="h-4 w-4" />} title="Lotação por piquete" description="Top piquetes por ocupação">
                    {lotacaoRanking.length > 0 ? (
                      <BarChart
                        data={lotacaoRanking}
                        height={200}
                        horizontal
                        formatTooltip={(item) => `${item.atual}/${item.capacidade} animais (${item.value}%)`}
                      />
                    ) : (
                      <EmptyState text="Nenhum piquete com capacidade definida." />
                    )}
                  </Panel>
                )}

                {abaAtiva === 'area' && (
                  <Panel icon={<DotsIcon className="h-4 w-4" />} title="Área x animais" description="Área (ha) comparada à ocupação de cada piquete">
                    {dispersaoLotacao.length >= 2 ? (
                      <ScatterChart data={dispersaoLotacao} xLabel="área (ha)" yLabel="animais" height={220} />
                    ) : (
                      <EmptyState text="Cadastre a área de pelo menos 2 piquetes pra comparar." />
                    )}
                  </Panel>
                )}

                {abaAtiva === 'perfil' && (
                  <Panel icon={<AnimalIcon className="h-4 w-4" />} title="Perfil etário" description="Faixa etária do rebanho">
                    {animaisComIdade.length > 0 ? (
                      <LineAreaChart data={perfilIdade} height={200} />
                    ) : (
                      <EmptyState text="Nenhum animal com idade cadastrada." />
                    )}
                  </Panel>
                )}
              </section>

              <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <Panel
                  icon={<BellIcon className="h-4 w-4" />}
                  title="Alertas recentes"
                  description="Últimos eventos do rebanho e dos equipamentos"
                  className="lg:col-span-2"
                >
                  {loading && <p className="text-[14px] text-white/40">Carregando...</p>}
                  {error && <p className="text-[14px] text-red-400">{error}</p>}
                  {!loading && !error && (
                    alertasRecentes.length === 0 ? (
                      <EmptyState text="Nenhum alerta no momento." />
                    ) : (
                      <AlertsTable alertas={alertasRecentes} total={alertas.length} />
                    )
                  )}
                </Panel>

                <Panel icon={<PiqueteIcon className="h-4 w-4" />} title="Visão dos piquetes" description="Ocupação, bateria e capacidade cadastrada">
                  {dados.piquetes.length > 0 ? (
                    <div className="flex flex-1 items-center justify-between gap-2">
                      <RadialStat value={lotacaoMedia} label="Ocupação média" color="#CCED6B" />
                      <RadialStat value={pctBoaBateria} label="Bateria OK" color={SEVERITY_COLOR.good} />
                      <RadialStat value={pctPiquetesComCapacidade} label="Capacidade cadastrada" color="#6BAF65" />
                    </div>
                  ) : (
                    <EmptyState text="Nenhum piquete cadastrado ainda." />
                  )}
                </Panel>
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

function EmptyState({ text }) {
  return (
    <div className="flex flex-1 items-center justify-center py-8 text-center text-[13px] text-white/40">{text}</div>
  );
}
