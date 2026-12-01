'use client';

import { useState } from 'react';
import MapPlaceholder from '../MapPlaceholder';
import DetailSheet from '../detail/DetailSheet';
import DetailMetricGrid from '../detail/DetailMetricGrid';
import { tipoLabel, deletarSensor } from '../../lib/sensores';
import { BatteryIcon } from '../icons';

export default function SensorDetailPanel({ sensor, onArchived }) {
  const [arquivando, setArquivando] = useState(false);
  const [erro, setErro] = useState('');

  async function handleArquivar() {
    const confirmado = window.confirm(
      `Arquivar o sensor "${sensor.descricao || sensor.enderecoMac}"?\n\nEle sai da lista de ativos e vai para Arquivados, de onde pode ser reativado a qualquer momento.`
    );
    if (!confirmado) return;
    setErro('');
    setArquivando(true);
    try {
      await deletarSensor(sensor.id);
      onArchived?.(sensor);
    } catch (err) {
      setErro(`Não foi possível arquivar: ${err.message}`);
      setArquivando(false);
    }
  }

  const metrics = [
    {
      label: 'Bateria',
      icon: <BatteryIcon className="h-4 w-4" />,
      value: sensor.nivelBateria ?? '—',
      unit: sensor.nivelBateria != null ? '%' : null,
    },
    { label: 'Tipo', value: tipoLabel(sensor.tipo) },
    {
      label: 'Situação',
      chip: { text: sensor.situacao ?? '—', color: sensor.situacao === 'ativo' ? '#6BAF65' : 'rgba(9,9,9,0.3)' },
    },
  ];

  return (
    <DetailSheet
      media={<MapPlaceholder variant={Number(sensor.id)} className="h-full w-full" />}
      editHref={`/sensores/editar?id=${sensor.id}`}
      onArchive={handleArquivar}
      archiving={arquivando}
      title={sensor.descricao || sensor.enderecoMac}
      subtitle={sensor.descricao ? sensor.enderecoMac : null}
      error={erro}
    >
      <DetailMetricGrid metrics={metrics} />
    </DetailSheet>
  );
}
