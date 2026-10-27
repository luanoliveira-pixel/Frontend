'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import MapPlaceholder from '../MapPlaceholder';
import DetailSheet from '../detail/DetailSheet';
import DetailMetricGrid from '../detail/DetailMetricGrid';
import { deletarPiquete } from '../../lib/piquetes';
import { AnimalIcon } from '../icons';

const PiqueteMap = dynamic(() => import('./PiqueteMap'), {
  ssr: false,
  loading: () => <MapPlaceholder className="h-full w-full" />,
});

// Sem botão "Voltar" aqui: no Figma a navegação de volta mora no NavBar
// (título contextual "< Santa Helena"), não sobreposta ao mapa.
export default function PiqueteDetailPanel({ piquete, onDeleted }) {
  const [excluindo, setExcluindo] = useState(false);
  const [erro, setErro] = useState('');

  async function handleExcluir() {
    if (!window.confirm(`Excluir o piquete "${piquete.nome}"?`)) return;
    setErro('');
    setExcluindo(true);
    try {
      await deletarPiquete(piquete.id);
      onDeleted?.(piquete.id);
    } catch (err) {
      setErro(err.message);
      setExcluindo(false);
    }
  }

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
      media={<PiqueteMap poligono={piquete.poligono} mapVariant={piquete.mapVariant} className="h-full w-full" />}
      editHref={`/piquetes/editar?id=${piquete.id}`}
      onDelete={handleExcluir}
      deleting={excluindo}
      title={piquete.nome}
      error={erro}
    >
      <DetailMetricGrid metrics={metrics} />
    </DetailSheet>
  );
}
