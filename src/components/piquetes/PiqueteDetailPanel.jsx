'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import MapPlaceholder from '../MapPlaceholder';
import DetailSheet from '../detail/DetailSheet';
import DetailMetricGrid from '../detail/DetailMetricGrid';
import { deletarPiquete } from '../../lib/piquetes';
import { listarPosicoes } from '../../lib/posicoes';
import { AnimalIcon } from '../icons';

// Intervalo pra buscar as posições de novo enquanto o piquete está aberto
const INTERVALO_POSICOES_MS = 5000;

const PiqueteMap = dynamic(() => import('./PiqueteMap'), {
  ssr: false,
  loading: () => <MapPlaceholder className="h-full w-full" />,
});

// Sem botão "Voltar" aqui: no Figma a navegação de volta mora no NavBar
// (título contextual "< Santa Helena"), não sobreposta ao mapa.
export default function PiqueteDetailPanel({ piquete, onArchived }) {
  const [arquivando, setArquivando] = useState(false);
  const [erro, setErro] = useState('');
  const [posicoes, setPosicoes] = useState([]);

  useEffect(() => {
    let ativo = true;
    setPosicoes([]);

    const atualizar = () =>
      listarPosicoes()
        // Só os animais deste piquete e os sem piquete vinculado; os de outros piquetes
        // aparecem no mapa do piquete deles
        .then((lista) => ativo && setPosicoes(lista.filter((p) => p.piqueteId === piquete.id || p.piqueteId === null)))
        .catch(() => {});

    atualizar();
    const timer = setInterval(atualizar, INTERVALO_POSICOES_MS);

    return () => {
      ativo = false;
      clearInterval(timer);
    };
  }, [piquete.id]);

  async function handleArquivar() {
    const confirmado = window.confirm(
      `Arquivar o piquete "${piquete.nome}"?\n\nEle sai da lista de ativos e vai para Arquivados, de onde pode ser reativado a qualquer momento.`
    );
    if (!confirmado) return;
    setErro('');
    setArquivando(true);
    try {
      await deletarPiquete(piquete.id);
      onArchived?.(piquete);
    } catch (err) {
      setErro(`Não foi possível arquivar: ${err.message}`);
      setArquivando(false);
    }
  }

  const foraDoPiquete = posicoes.filter((p) => p.dentroDoPiquete === false);

  const metrics = [
    {
      label: 'Animais',
      icon: <AnimalIcon className="h-4 w-4" />,
      value: piquete.animaisAtivos ?? 0,
      unit: piquete.capacidadeAnimais != null ? `/${piquete.capacidadeAnimais}` : null,
      context: piquete.capacidadeAnimais != null ? 'de capacidade' : null,
    },
    { label: 'Área', value: piquete.areaHectares ?? '—', unit: 'ha' },
    {
      label: 'Situação',
      chip: { text: piquete.situacao ?? '—', color: piquete.situacao === 'ativo' ? '#6BAF65' : 'rgba(9,9,9,0.3)' },
    },
  ];

  return (
    <DetailSheet
      media={<PiqueteMap poligono={piquete.poligono} mapVariant={piquete.mapVariant} className="h-full w-full" posicoes={posicoes} />}
      editHref={`/piquetes/editar?id=${piquete.id}`}
      onArchive={handleArquivar}
      archiving={arquivando}
      title={piquete.nome}
      error={erro}
    >
      <DetailMetricGrid metrics={metrics} />
      {foraDoPiquete.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {foraDoPiquete.map(({ animalId, nome, brinco, registradoEm }) => (
            <li key={animalId} className="rounded-[var(--radius-sm)] bg-[#d03b3b]/15 px-4 py-3 text-[14px] text-[#d03b3b]">
              <strong>{nome || brinco}</strong> saiu do piquete ·{' '}
              <span className="opacity-80">{new Date(registradoEm).toLocaleTimeString('pt-BR')}</span>
            </li>
          ))}
        </ul>
      )}
    </DetailSheet>
  );
}
