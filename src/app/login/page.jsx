'use client';

import { useState } from 'react';
import CowTagIcon from '../../components/CowTagIcon';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function EyeIcon({ passwordVisible }) {
  // Ícone "olho aberto" extraído do Figma (nó Eye/Icon, 2:428) — estado padrão (senha oculta).
  if (!passwordVisible) {
    return (
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M7.98938 3.5C5.55375 3.5 3.05531 4.90969 1.08844 7.72906C1.0323 7.81042 1.00153 7.9066 1.00003 8.00544C0.998526 8.10428 1.02636 8.20135 1.08 8.28438C2.59125 10.65 5.05625 12.5 7.98938 12.5C10.8906 12.5 13.4063 10.6444 14.9203 8.27344C14.9727 8.19203 15.0006 8.09727 15.0006 8.00047C15.0006 7.90366 14.9727 7.8089 14.9203 7.7275C13.4028 5.38375 10.8688 3.5 7.98938 3.5Z"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 10.5C9.38071 10.5 10.5 9.38071 10.5 8C10.5 6.61929 9.38071 5.5 8 5.5C6.61929 5.5 5.5 6.61929 5.5 8C5.5 9.38071 6.61929 10.5 8 10.5Z"
          stroke="white"
          strokeMiterlimit="10"
        />
      </svg>
    );
  }
  // Estado "senha visível" não existe no frame do Figma — olho riscado inferido para o toggle.
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="white" strokeWidth="1" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 2l12 12" strokeLinecap="round" />
      <path d="M7.98938 3.5C5.55375 3.5 3.05531 4.90969 1.08844 7.72906a.9.9 0 0 0 0 .55625C2.59125 10.65 5.05625 12.5 7.98938 12.5c1.05 0 2.05-.24 2.97-.68M12.5 10.9c1-.75 1.86-1.72 2.42-2.62a.9.9 0 0 0 0-.55c-1.52-2.35-4.05-4.23-6.93-4.23-.6 0-1.18.08-1.75.23" />
    </svg>
  );
}

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error('Usuário ou senha inválidos');
      }

      const data = await response.json();
      localStorage.setItem('nomio_token', data.token);
      window.location.href = '/';
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#F8F8F0]">
      <svg
        className="absolute inset-x-0 bottom-0 top-[18.9vh] h-[81.1vh] w-full"
        viewBox="0 0 393 691"
        preserveAspectRatio="none"
      >
        <path
          d="M226.5 168.143C112.982 183.177 19.5 112 0 0V691H393V203C347 208 340.018 153.109 226.5 168.143Z"
          fill="#000000"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center pt-[104px]">
        <p
          className="text-[32px] leading-[16px] font-normal text-[#0C1C2E]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          Nómio
        </p>
        <CowTagIcon className="mt-2 h-[144px] w-[165px]" />
      </div>

      <div className="relative z-10 mt-28 px-6">
        <h1
          className="text-[32px] leading-[24px] font-normal text-white"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          Bem-vindo de volta!
        </h1>
        <p
          className="mt-2 text-[16px] leading-[16px] font-normal text-[#D4F083]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          Acesse sua conta para continuar
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative z-10 mt-12 flex flex-1 flex-col px-6 pb-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="text-[16px] leading-[16px] font-normal text-white">
              Usuário
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
              className="h-12 rounded-[4px] border border-[#D4F083] bg-transparent px-4 text-white outline-none focus:ring-1 focus:ring-[#D4F083]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-[16px] leading-[16px] font-normal text-white">
              Senha
            </label>
            <div className="flex h-12 items-center rounded-[4px] border border-[#D4F083] px-4">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="flex-1 bg-transparent text-white outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                <EyeIcon passwordVisible={showPassword} />
              </button>
            </div>
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="relative mt-12 h-14 rounded-[4px] bg-[#CCED6B] text-[20px] font-normal leading-[16.427px] text-[#0C1C2E] shadow-[inset_0px_30px_81.3px_0px_rgba(255,255,255,0.25)] transition-opacity disabled:opacity-60"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </main>
  );
}
