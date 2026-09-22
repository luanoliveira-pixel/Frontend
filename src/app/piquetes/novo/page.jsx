'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '../../../components/nav/Sidebar';
import TopNavBar from '../../../components/nav/TopNavBar';
import { BackIcon } from '../../../components/icons';
import { criarPiquete } from '../../../mocks/piquetes';

export default function NovoPiquetePage() {
  const router = useRouter();
  const [nome, setNome] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    criarPiquete({ nome });
    router.push('/piquetes');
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
                  className="h-12 rounded-[4px] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
                />
              </div>

              <button type="submit" className="h-14 rounded-[4px] bg-[#CCED6B] text-[18px] font-normal text-[#0C1C2E]">
                Salvar
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
