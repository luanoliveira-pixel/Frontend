'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '../../../components/nav/Sidebar';
import TopNavBar from '../../../components/nav/TopNavBar';
import { BackIcon } from '../../../components/icons';
import { criarPiquete } from '../../../lib/piquetes';

const POLIGONO_PLACEHOLDER = `{
  "type": "Polygon",
  "coordinates": [[
    [-54.2650, -28.3390],
    [-54.2620, -28.3390],
    [-54.2620, -28.3365],
    [-54.2650, -28.3365],
    [-54.2650, -28.3390]
  ]]
}`;

export default function NovoPiquetePage() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [areaHectares, setAreaHectares] = useState('');
  const [capacidadeAnimais, setCapacidadeAnimais] = useState('');
  const [poligono, setPoligono] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    let poligonoJson;
    try {
      poligonoJson = JSON.parse(poligono);
    } catch {
      setError('Polígono inválido: cole um GeoJSON válido (veja o exemplo no placeholder).');
      return;
    }

    setLoading(true);
    try {
      await criarPiquete({ nome, descricao, areaHectares, capacidadeAnimais, poligono: poligonoJson });
      router.push('/piquetes');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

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

            <h1 className="mb-6 text-[24px] font-medium text-white">Adicionar piquete</h1>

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
                {/* Backend exige o perímetro real em GeoJSON (ver GeoJsonPolygon); ainda não há
                    desenho de mapa na UI, então por enquanto é colar o JSON aqui. */}
                <textarea
                  id="poligono"
                  value={poligono}
                  onChange={(event) => setPoligono(event.target.value)}
                  placeholder={POLIGONO_PLACEHOLDER}
                  required
                  rows={6}
                  className="rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 py-3 font-mono text-[12px] text-white outline-none placeholder:text-white/30 focus:ring-1 focus:ring-[#D4F083]"
                />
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
          </div>
        </div>
      </div>
    </main>
  );
}
