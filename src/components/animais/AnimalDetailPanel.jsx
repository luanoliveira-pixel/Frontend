'use client';

import { useEffect, useState } from 'react';
import MapPlaceholder from '../MapPlaceholder';
import DetailSheet from '../detail/DetailSheet';
import DetailMetricGrid from '../detail/DetailMetricGrid';
import { idadeEmAnos, buscarPiqueteIdDoAnimal, deletarAnimal } from '../../lib/animais';
import { buscarPiquete } from '../../lib/piquetes';
import { PiqueteIcon } from '../icons';

export default function AnimalDetailPanel({ animal, onArchived }) {
  const [piqueteNome, setPiqueteNome] = useState(undefined);
  const [arquivando, setArquivando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    setPiqueteNome(undefined);
    buscarPiqueteIdDoAnimal(animal.id)
      .then((piqueteId) => (piqueteId ? buscarPiquete(piqueteId) : null))
      .then((piquete) => setPiqueteNome(piquete?.nome ?? null))
      .catch(() => setPiqueteNome(null));
  }, [animal.id]);

  async function handleArquivar() {
    const confirmado = window.confirm(
      `Arquivar o animal "${animal.nome || animal.brinco}"?\n\nEle sai da lista de ativos e vai para Arquivados, de onde pode ser reativado a qualquer momento.`
    );
    if (!confirmado) return;
    setErro('');
    setArquivando(true);
    try {
      await deletarAnimal(animal.id);
      onArchived?.(animal);
    } catch (err) {
      setErro(`Não foi possível arquivar: ${err.message}`);
      setArquivando(false);
    }
  }

  const metrics = [
    { label: 'Idade', value: idadeEmAnos(animal.dataNascimento), unit: 'anos' },
    { label: 'Raça', value: animal.raca || '—' },
    {
      label: 'Piquete atual',
      value: piqueteNome === undefined ? '...' : piqueteNome ?? 'Sem vínculo',
      icon: <PiqueteIcon className="h-4 w-4" />,
    },
    {
      label: 'Situação',
      chip: { text: animal.situacao ?? '—', color: animal.situacao === 'ativo' ? '#6BAF65' : 'rgba(9,9,9,0.3)' },
    },
  ];

  return (
    <DetailSheet
      media={<MapPlaceholder variant={Number(animal.id)} className="h-full w-full" />}
      editHref={`/animais/editar?id=${animal.id}`}
      onArchive={handleArquivar}
      archiving={arquivando}
      title={animal.nome || animal.brinco}
      subtitle={animal.nome ? `Brinco ${animal.brinco}` : null}
      error={erro}
    >
      <DetailMetricGrid metrics={metrics} />
    </DetailSheet>
  );
}
