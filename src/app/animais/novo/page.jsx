'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '../../../components/nav/Sidebar';
import TopNavBar from '../../../components/nav/TopNavBar';
import { BackIcon } from '../../../components/icons';
import { criarAnimal, vincularPiquete } from '../../../lib/animais';
import { listarPiquetes } from '../../../lib/piquetes';

export default function NovoAnimalPage() {
  const router = useRouter();
  const [brinco, setBrinco] = useState('');
  const [nome, setNome] = useState('');
  const [raca, setRaca] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [piqueteId, setPiqueteId] = useState('');
  const [piquetes, setPiquetes] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    listarPiquetes({ situacao: 'ativo' })
      .then(setPiquetes)
      .catch(() => setPiquetes([]));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const animal = await criarAnimal({ brinco, nome, raca, dataNascimento });
      if (piqueteId) {
        await vincularPiquete(animal.id, piqueteId);
      }
      router.push('/animais');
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
            <Link href="/animais" className="mb-6 flex items-center gap-1 text-[14px] text-white/60">
              <BackIcon className="h-3.5 w-3.5" />
              Voltar
            </Link>

            <h1 className="mb-6 text-[24px] font-medium text-white">Adicionar animal</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="brinco" className="text-[16px] text-white">
                  Brinco
                </label>
                <input
                  id="brinco"
                  type="text"
                  value={brinco}
                  onChange={(event) => setBrinco(event.target.value)}
                  maxLength={15}
                  required
                  className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="nome" className="text-[16px] text-white">
                  Nome
                </label>
                <input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  maxLength={55}
                  className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="raca" className="text-[16px] text-white">
                  Raça
                </label>
                <input
                  id="raca"
                  type="text"
                  value={raca}
                  onChange={(event) => setRaca(event.target.value)}
                  maxLength={50}
                  placeholder="Holandesa"
                  className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none placeholder:text-white/30 focus:ring-1 focus:ring-[#D4F083]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="dataNascimento" className="text-[16px] text-white">
                  Data de nascimento
                </label>
                <input
                  id="dataNascimento"
                  type="date"
                  value={dataNascimento}
                  onChange={(event) => setDataNascimento(event.target.value)}
                  required
                  className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083] [color-scheme:dark]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="piquete" className="text-[16px] text-white">
                  Piquete
                </label>
                <select
                  id="piquete"
                  value={piqueteId}
                  onChange={(event) => setPiqueteId(event.target.value)}
                  className="h-12 rounded-[var(--radius-md)] border border-[#D4F083] bg-[#090909] px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
                >
                  <option value="">Sem piquete</option>
                  {piquetes.map((piquete) => (
                    <option key={piquete.id} value={piquete.id}>
                      {piquete.nome}
                    </option>
                  ))}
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
          </div>
        </div>
      </div>
    </main>
  );
}
