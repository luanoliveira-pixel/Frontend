const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('nomio_token');
}

// Todo endpoint exceto /auth/login exige "Authorization: Bearer <token>" (ver SecurityConfig
// do backend). Token ausente/expirado: a API devolve 401 e aqui deslogamos e voltamos pro login.
export async function apiFetch(path, { method = 'GET', body, params } = {}) {
  const url = new URL(path, API_URL);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, value);
      }
    });
  }

  const token = getToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(url, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
    localStorage.removeItem('nomio_token');
    window.location.href = '/login';
    throw new Error('Sessão expirada, faça login novamente.');
  }

  if (response.status === 204) return null;

  // ApiError do backend: { timestamp, status, error, message, path }. status fica no erro
  // pra quem chama poder tratar um 404 esperado (ex: animal sem piquete vinculado) sem
  // precisar reconhecer a mensagem.
  if (!response.ok) {
    const problema = await response.json().catch(() => null);
    const erro = new Error(problema?.message || 'Falha ao comunicar com o servidor.');
    erro.status = response.status;
    throw erro;
  }

  return response.json();
}
