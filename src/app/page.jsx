'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Sidebar from '../components/nav/Sidebar';
import TopNavBar from '../components/nav/TopNavBar';
import PageHeader from '../components/dashboard/PageHeader';
import SectionHeader from '../components/dashboard/SectionHeader';
import KpiStrip from '../components/dashboard/KpiStrip';
import DonutChart from '../components/dashboard/DonutChart';
import LineAreaChart from '../components/dashboard/LineAreaChart';
import LotacaoLista from '../components/dashboard/LotacaoLista';
import MapPlaceholder from '../components/MapPlaceholder';
import AlertsTable from '../components/alerts/AlertsTable';
import { ESTADOS_POSICAO } from '../components/piquetes/estadosPosicao';
import { AnimalIcon, BarsIcon, GaugeIcon, OutOfAreaIcon, PiqueteIcon, SensorIcon } from '../components/icons';
import { listarAlertas } from '../lib/alertas';
import { listarAnimais } from '../lib/animais';
import { listarPiquetes } from '../lib/piquetes';
import { listarPosicoes, estadoDaPosicao } from '../lib/posicoes';
import { listarSensores } from '../lib/sensores';

const MapaRebanho = dynamic(() => import('../components/dashboard/MapaRebanho'), {
  ssr: false,
  loading: () => <MapPlaceholder className="h-full w-full" />,
});

// Sensor com bateria nesse nível ou abaixo é crítico; até BATERIA_ALERTA pede atenção.
const BATERIA_CRITICA = 20;
const BATERIA_ALERTA = 50;

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

// Paleta categórica (identidade de cada raça), validada no fundo escuro do app: lightness,
// croma, separação para daltonismo e visão normal. Ordem fixa, nunca reciclada: a partir da
// 6ª raça tudo cai em "Outras", em cinza neutro.
const CATEGORICAS = ['#199e70', '#d95926', '#3987e5', '#d55181', '#c98500'];
const NEUTRO = '#898781';

// Cores de status (bateria): reservadas, sempre acompanhadas do rótulo na legenda.
const STATUS = { good: '#0ca30c', warning: '#fab219', critical: '#d03b3b' };

function agruparPorRaca(animais) {
  const contagem = new Map();
  animais.forEach((animal) => {
    const raca = animal.raca || 'Sem raça informada';
    contagem.set(raca, (contagem.get(raca) ?? 0) + 1);
  });

  const ordenado = [...contagem.entries()].sort((a, b) => b[1] - a[1]);
  const principais = ordenado
    .slice(0, CATEGORICAS.length)
    .map(([label, value], i) => ({ label, value, color: CATEGORICAS[i] }));
  const resto = ordenado.slice(CATEGORICAS.length).reduce((soma, [, valor]) => soma + valor, 0);
  if (resto > 0) principais.push({ label: 'Outras', value: resto, color: NEUTRO });
  return principais;
}

function segmentosBateria(sensores) {
  const faixas = [
    { label: 'Boa (acima de 50%)', value: 0, color: STATUS.good },
    { label: 'Atenção (21 a 50%)', value: 0, color: STATUS.warning },
    { label: 'Crítica (até 20%)', value: 0, color: STATUS.critical },
    { label: 'Sem leitura', value: 0, color: NEUTRO },
  ];
  sensores.forEach(({ nivelBateria }) => {
    if (nivelBateria === null || nivelBateria === undefined) faixas[3].value += 1;
    else if (nivelBateria <= BATERIA_CRITICA) faixas[2].value += 1;
    else if (nivelBateria <= BATERIA_ALERTA) faixas[1].value += 1;
    else faixas[0].value += 1;
  });
  return faixas.filter((f) => f.value > 0);
}

function segmentosPosicao(posicoes) {
  const contagem = { dentro: 0, fora: 0, semPiquete: 0 };
  posicoes.forEach((p) => {
    contagem[estadoDaPosicao(p)] += 1;
  });
  return Object.entries(contagem)
    .filter(([, value]) => value > 0)
    .map(([estado, value]) => ({ label: ESTADOS_POSICAO[estado].rotulo, value, color: ESTADOS_POSICAO[estado].cor }));
}

// Nascimentos reais (campo dataNascimento) por mês nos últimos 12 meses; mês sem registro entra
// com 0, nenhum dado é inventado pra preencher a curva.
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
  const indice = new Map(baldes.map((balde, i) => [balde.key, i]));
  animais.forEach((animal) => {
    if (!animal.dataNascimento) return;
    const data = new Date(animal.dataNascimento);
    const chave = `${data.getFullYear()}-${data.getMonth()}`;
    if (indice.has(chave)) baldes[indice.get(chave)].value += 1;
  });
  return baldes;
}

const formatarNascimentos = (v) => `${v} ${v === 1 ? 'nascimento' : 'nascimentos'}`;

export default function HomePage() {
  const [alertas, setAlertas] = useState([]);
  const [alertasLoading, setAlertasLoading] = useState(true);
  const [alertasError, setAlertasError] = useState('');

  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    listarAlertas()
      .then(setAlertas)
      .catch((err) => setAlertasError(err.message))
      .finally(() => setAlertasLoading(false));
  }, []);

  useEffect(() => {
    Promise.all([
      listarAnimais({ situacao: 'ativo' }),
      listarPiquetes({ situacao: 'ativo' }),
      listarSensores({ situacao: 'ativo' }),
      listarPosicoes(),
    ])
      .then(([animais, piquetes, sensores, posicoes]) => setDados({ animais, piquetes, sensores, posicoes }))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavBar />
        <PageHeader title="Dashboard" subtitle="Visão geral do rebanho" alertCount={alertas.length} />

        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-12 px-6 py-8 md:px-10 md:py-10">
          {loading && <p className="text-[14px] text-white/40">Carregando painel...</p>}
          {error && <p className="text-[14px] text-red-400">Não foi possível carregar o painel: {error}</p>}
          {dados && <Painel dados={dados} />}

          <Bloco
            title="Alertas recentes"
            description="Últimos eventos do rebanho e dos equipamentos"
            action={alertas.length > 5 ? 'Ver tudo' : null}
            actionHref="/alerts"
          >
            {alertasLoading && <p className="text-[14px] text-white/40">Carregando...</p>}
            {alertasError && <p className="text-[14px] text-red-400">{alertasError}</p>}
            {!alertasLoading &&
              !alertasError &&
              (alertas.length === 0 ? (
                <EmptyState text="Nenhum alerta no momento." />
              ) : (
                <AlertsTable alertas={alertas.slice(0, 5)} />
              ))}
          </Bloco>
        </div>
      </div>
    </main>
  );
}

function Painel({ dados }) {
  const { animais, piquetes, sensores, posicoes } = dados;

  const comBateria = sensores.filter((s) => s.nivelBateria !== null && s.nivelBateria !== undefined);
  const bateriaCritica = comBateria.filter((s) => s.nivelBateria <= BATERIA_CRITICA).length;
  const bateriaMedia = comBateria.length
    ? Math.round(comBateria.reduce((soma, s) => soma + s.nivelBateria, 0) / comBateria.length)
    : null;

  const comCapacidade = piquetes.filter((p) => p.capacidadeAnimais);
  const ocupacaoMedia = comCapacidade.length
    ? Math.round(
        (comCapacidade.reduce((soma, p) => soma + (p.animaisAtivos ?? 0) / p.capacidadeAnimais, 0) /
          comCapacidade.length) *
          100
      )
    : null;

  const fora = posicoes.filter((p) => p.dentroDoPiquete === false).length;

  const kpis = [
    { label: 'Animais ativos', value: animais.length, icon: <AnimalIcon className="h-5 w-5" />, context: 'no rebanho' },
    { label: 'Piquetes ativos', value: piquetes.length, icon: <PiqueteIcon className="h-5 w-5" />, context: 'na propriedade' },
    {
      label: 'Sensores ativos',
      value: sensores.length,
      icon: <SensorIcon className="h-5 w-5" />,
      context: bateriaCritica > 0 ? `${bateriaCritica} com bateria crítica` : 'bateria ok',
      tone: bateriaCritica > 0 ? 'critical' : 'default',
    },
    {
      label: 'Ocupação média',
      value: ocupacaoMedia ?? '--',
      unit: ocupacaoMedia !== null ? '%' : null,
      icon: <GaugeIcon className="h-5 w-5" />,
      context: comCapacidade.length ? `em ${comCapacidade.length} com capacidade` : 'sem capacidade cadastrada',
    },
    {
      label: 'Fora do piquete',
      value: fora,
      icon: <OutOfAreaIcon className="h-5 w-5" />,
      context: `de ${posicoes.length} com coleira`,
      tone: fora > 0 ? 'critical' : 'default',
    },
  ];

  const racas = agruparPorRaca(animais);
  const bateria = segmentosBateria(sensores);
  const posicao = segmentosPosicao(posicoes);
  const nascimentos = nascimentosPorMes(animais);
  const totalNascimentos = nascimentos.reduce((soma, b) => soma + b.value, 0);

  return (
    <>
      <KpiStrip itens={kpis} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-0">
        <div className="flex min-w-0 flex-col gap-12 lg:pr-10">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-10">
            <Bloco title="Rebanho por raça" description="Animais ativos">
              {racas.length ? (
                <DonutChart segments={racas} centerValue={animais.length} centerLabel="animais" />
              ) : (
                <EmptyState text="Nenhum animal ativo." />
              )}
            </Bloco>

            <Bloco title="Bateria das coleiras" description="Sensores ativos por faixa">
              {bateria.length ? (
                <DonutChart
                  segments={bateria}
                  centerValue={bateriaMedia !== null ? `${bateriaMedia}%` : '--'}
                  centerLabel="média"
                />
              ) : (
                <EmptyState text="Nenhum sensor ativo." />
              )}
            </Bloco>
          </div>

          <Bloco
            title="Nascimentos"
            description="Últimos 12 meses"
            aside={
              <span className="shrink-0 text-right text-[12px] text-white/50">
                <span className="block text-[22px] font-bold leading-none tabular-nums text-white">
                  {totalNascimentos}
                </span>
                no período
              </span>
            }
          >
            {totalNascimentos > 0 ? (
              <LineAreaChart data={nascimentos} height={240} formatValue={formatarNascimentos} />
            ) : (
              <EmptyState text="Nenhum nascimento registrado nos últimos 12 meses." />
            )}
          </Bloco>
        </div>

        <div className="flex min-w-0 flex-col gap-12 lg:border-l lg:border-white/[0.06] lg:pl-10">
          <Bloco title="Posição do rebanho" description="Última leitura das coleiras">
            {posicao.length ? (
              <DonutChart segments={posicao} centerValue={posicoes.length} centerLabel="com coleira" />
            ) : (
              <EmptyState text="Nenhuma coleira com posição registrada." />
            )}
          </Bloco>

          <Bloco title="Piquetes" description="Mapa e lotação atual">
            {piquetes.length ? (
              <div className="flex flex-col gap-6">
                <div className="isolate h-[260px] w-full overflow-hidden rounded-[var(--radius-lg)]">
                  <MapaRebanho piquetes={piquetes} posicoes={posicoes} className="h-full w-full" />
                </div>
                <LotacaoLista piquetes={piquetes} />
              </div>
            ) : (
              <EmptyState text="Nenhum piquete ativo." />
            )}
          </Bloco>
        </div>
      </div>
    </>
  );
}

// Bloco do dashboard sem caixa: título, descrição e, opcionalmente, um destaque à direita.
function Bloco({ title, description, action, actionHref, aside, children }) {
  return (
    <section className="flex min-w-0 flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <SectionHeader title={title} description={description} action={action} actionHref={actionHref} />
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

function EmptyState({ text }) {
  return (
    <div className="flex min-h-[148px] flex-col items-center justify-center gap-3 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/40">
        <BarsIcon className="h-4 w-4" />
      </span>
      <p className="max-w-[260px] text-[13px] text-white/40">{text}</p>
    </div>
  );
}
