import { apiFetch } from './api';

// Lista paginada (GET /animais traz no máximo 100 por página); 100 cobre a UI atual,
// que ainda não tem paginação. brinco é filtro opcional (match parcial no backend).
// situacao ('ativo' | 'inativo') filtra no backend; sem ela vêm os dois.
export async function listarAnimais({ situacao, brinco } = {}) {
  const pagina = await apiFetch('/animais', { params: { page: 0, size: 100, situacao, brinco } });
  return pagina.content;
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

// PUT substitui o animal inteiro (mesma validação do cadastro: brinco continua obrigatório),
// inclusive paiId/maeId: quem chama precisa reenviar os atuais pra não apagá-los.
export async function atualizarAnimal(id, { brinco, nome, raca, dataNascimento, situacao, paiId, maeId }) {
  return apiFetch(`/animais/${id}`, {
    method: 'PUT',
    body: {
      brinco,
      nome: nome || null,
      raca: raca || null,
      dataNascimento: dataNascimento || null,
      situacao: situacao || null,
      paiId: paiId ?? null,
      maeId: maeId ?? null,
    },
  });
}

// Arquivar = soft delete no backend (situacao -> inativo); o animal continua existindo pro
// histórico e volta com reativarAnimal.
export async function deletarAnimal(id) {
  return apiFetch(`/animais/${id}`, { method: 'DELETE' });
}

// Reativação é o PUT com o registro completo e situacao 'ativo' (não há rota própria).
export async function reativarAnimal(animal) {
  return atualizarAnimal(animal.id, { ...animal, situacao: 'ativo' });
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
