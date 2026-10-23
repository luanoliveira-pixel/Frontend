import { apiFetch } from './api';

// Lista paginada (GET /animais traz no máximo 100 por página); 100 cobre a UI atual,
// que ainda não tem paginação. brinco é filtro opcional (match parcial no backend).
//
// GET /animais não filtra por situacao (devolve inativos também — o DELETE do backend é soft,
// só muda a situacao pra preservar histórico de vínculos). Sem esse filtro aqui, um animal
// "excluído" reaparecia na lista a cada F5.
export async function listarAnimais({ brinco } = {}) {
  const pagina = await apiFetch('/animais', { params: { page: 0, size: 100, brinco } });
  return pagina.content.filter((animal) => animal.situacao !== 'inativo');
}

export async function buscarAnimal(id) {
  return apiFetch(`/animais/${id}`);
}

// id do piquete onde o animal está agora, ou null se não tiver vínculo ativo
// (GET /animais/{id}/piquete devolve 404 nesse caso, que não é erro de verdade aqui).
export async function buscarPiqueteIdDoAnimal(animalId) {
  try {
    const vinculo = await apiFetch(`/animais/${animalId}/piquete`);
    return vinculo.piqueteId;
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

// brinco é o único campo obrigatório no backend (AnimalRequest); raca e situacao
// caem pros defaults do banco ("Holandesa" / "ativo") quando vêm vazios.
export async function criarAnimal({ brinco, nome, raca, dataNascimento }) {
  return apiFetch('/animais', {
    method: 'POST',
    body: {
      brinco,
      nome: nome || null,
      raca: raca || null,
      dataNascimento: dataNascimento || null,
    },
  });
}

// PUT substitui o animal inteiro (mesma validação do cadastro: brinco continua obrigatório).
export async function atualizarAnimal(id, { brinco, nome, raca, dataNascimento, situacao }) {
  return apiFetch(`/animais/${id}`, {
    method: 'PUT',
    body: {
      brinco,
      nome: nome || null,
      raca: raca || null,
      dataNascimento: dataNascimento || null,
      situacao: situacao || null,
    },
  });
}

// soft delete no backend (situacao -> inativo); o animal continua existindo pro histórico.
export async function deletarAnimal(id) {
  return apiFetch(`/animais/${id}`, { method: 'DELETE' });
}

// vincula o animal a um piquete, encerrando o vínculo anterior se houver (regra do backend:
// só um piquete ativo por animal por vez).
export async function vincularPiquete(animalId, piqueteId) {
  return apiFetch(`/animais/${animalId}/piquete`, {
    method: 'POST',
    body: { piqueteId },
  });
}

// encerra o vínculo ativo do animal com qualquer piquete (sem trocar por outro).
export async function desvincularPiquete(animalId) {
  return apiFetch(`/animais/${animalId}/piquete`, { method: 'DELETE' });
}

export function idadeEmAnos(dataNascimento) {
  if (!dataNascimento) return 0;
  const nascimento = new Date(dataNascimento);
  const diffMs = Date.now() - nascimento.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365));
}
