'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '../../../components/nav/Sidebar';
import TopNavBar from '../../../components/nav/TopNavBar';
import { BackIcon } from '../../../components/icons';
import { buscarSensor, atualizarSensor, tiposDisponiveis } from '../../../lib/sensores';

const tipos = tiposDisponiveis();

function EditarSensorForm() {
  const router = useRouter();
  const id = useSearchParams().get('id');

  const [enderecoMac, setEnderecoMac] = useState('');
  const [tipo, setTipo] = useState(tipos[0]?.valor ?? '');
  const [descricao, setDescricao] = useState('');
  const [nivelBateria, setNivelBateria] = useState('');
  const [situacao, setSituacao] = useState('ativo');
  const [carregando, setCarregando] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) {
      setError('Sensor não informado.');
      setCarregando(false);
      return;
    }
    buscarSensor(id)
      .then((sensor) => {
        setEnderecoMac(sensor.enderecoMac ?? '');
        setTipo(sensor.tipo ?? tipos[0]?.valor ?? '');
        setDescricao(sensor.descricao ?? '');
        setNivelBateria(sensor.nivelBateria ?? '');
        setSituacao(sensor.situacao ?? 'ativo');
      })
      .catch((err) => setError(err.message))
      .finally(() => setCarregando(false));
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await atualizarSensor(id, { enderecoMac, tipo, descricao, nivelBateria, situacao });
      router.push('/sensores');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  if (carregando) return <p className="text-[14px] text-white/40">Carregando...</p>;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="enderecoMac" className="text-[16px] text-white">
          Endereço MAC
        </label>
        <input
          id="enderecoMac"
          type="text"
          value={enderecoMac}
          onChange={(event) => setEnderecoMac(event.target.value)}
          maxLength={12}
          required
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="tipo" className="text-[16px] text-white">
          Tipo
        </label>
        <select
          id="tipo"
          value={tipo}
          onChange={(event) => setTipo(event.target.value)}
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-[#090909] px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        >
          {tipos.map((opcao) => (
            <option key={opcao.valor} value={opcao.valor}>
              {opcao.label}
            </option>
          ))}
        </select>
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
          maxLength={100}
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="nivelBateria" className="text-[16px] text-white">
          Nível de bateria (%)
        </label>
        <input
          id="nivelBateria"
          type="number"
          min={0}
          max={100}
          value={nivelBateria}
          onChange={(event) => setNivelBateria(event.target.value)}
          className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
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

export default function EditarSensorPage() {
  return (
    <main className="flex min-h-screen w-full bg-[#090909]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavBar />

        <div className="flex flex-1 flex-col px-6 py-8 md:items-center md:justify-center">
          <div className="w-full md:max-w-[400px]">
            <Link href="/sensores" className="mb-6 flex items-center gap-1 text-[14px] text-white/60">
              <BackIcon className="h-3.5 w-3.5" />
              Voltar
            </Link>

            <h1 className="mb-6 text-[24px] font-medium text-white">Editar sensor</h1>

            <Suspense fallback={<p className="text-[14px] text-white/40">Carregando...</p>}>
              <EditarSensorForm />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
