'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '../../../components/nav/Sidebar';
import TopNavBar from '../../../components/nav/TopNavBar';
import { BackIcon } from '../../../components/icons';
import { buscarPiquete, atualizarPiquete } from '../../../lib/piquetes';

function EditarPiqueteForm() {
  const router = useRouter();
  const id = useSearchParams().get('id');

  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [areaHectares, setAreaHectares] = useState('');
  const [capacidadeAnimais, setCapacidadeAnimais] = useState('');
  const [poligono, setPoligono] = useState('');
  const [situacao, setSituacao] = useState('ativo');
  const [carregando, setCarregando] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) {
      setError('Piquete não informado.');
      setCarregando(false);
      return;
    }
    buscarPiquete(id)
      .then((piquete) => {
        setNome(piquete.nome ?? '');
        setDescricao(piquete.descricao ?? '');
        setAreaHectares(piquete.areaHectares ?? '');
        setCapacidadeAnimais(piquete.capacidadeAnimais ?? '');
        setPoligono(JSON.stringify(piquete.poligono, null, 2));
        setSituacao(piquete.situacao ?? 'ativo');
      })
      .catch((err) => setError(err.message))
      .finally(() => setCarregando(false));
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    let poligonoJson;
    try {
      poligonoJson = JSON.parse(poligono);
    } catch {
      setError('Polígono inválido: cole um GeoJSON válido.');
      return;
    }

    setLoading(true);
    try {
      await atualizarPiquete(id, { nome, descricao, areaHectares, capacidadeAnimais, poligono: poligonoJson, situacao });
      router.push('/piquetes');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  if (carregando) return <p className="text-[14px] text-white/40">Carregando...</p>;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="nome" className="text-[16px] text-white">
          Nome
        </label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          required
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="descricao" className="text-[16px] text-white">
          Descrição
        </label>
        <input
          id="descricao"
          type="text"
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
          maxLength={255}
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="areaHectares" className="text-[16px] text-white">
          Área (hectares)
        </label>
        <input
          id="areaHectares"
          type="number"
          step="0.01"
          min="0.01"
          value={areaHectares}
          onChange={(event) => setAreaHectares(event.target.value)}
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="capacidadeAnimais" className="text-[16px] text-white">
          Capacidade de animais
        </label>
        <input
          id="capacidadeAnimais"
          type="number"
          min="1"
          value={capacidadeAnimais}
          onChange={(event) => setCapacidadeAnimais(event.target.value)}
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="poligono" className="text-[16px] text-white">
          Polígono (GeoJSON)
        </label>
        <textarea
          id="poligono"
          value={poligono}
          onChange={(event) => setPoligono(event.target.value)}
          required
          rows={6}
          className="rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 py-3 font-mono text-[12px] text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="situacao" className="text-[16px] text-white">
          Situação
        </label>
        <select
          id="situacao"
          value={situacao}
          onChange={(event) => setSituacao(event.target.value)}
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-[#090909] px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        >
          <option value="ativo">Ativo</option>
          <option value="inativo">Inativo</option>
        </select>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="h-14 rounded-[var(--radius-sm)] bg-[#CCED6B] text-[18px] font-normal text-[#0C1C2E] disabled:opacity-60"
      >
        {loading ? 'Salvando...' : 'Salvar'}
      </button>
    </form>
  );
}

export default function EditarPiquetePage() {
  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavBar />

        <div className="flex flex-1 flex-col px-6 py-8 md:items-center md:justify-center">
          <div className="w-full md:max-w-[400px]">
            <Link href="/piquetes" className="mb-6 flex items-center gap-1 text-[14px] text-white/60">
              <BackIcon className="h-3.5 w-3.5" />
              Voltar
            </Link>

            <h1 className="mb-6 text-[24px] font-medium text-white">Editar piquete</h1>

            <Suspense fallback={<p className="text-[14px] text-white/40">Carregando...</p>}>
              <EditarPiqueteForm />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
