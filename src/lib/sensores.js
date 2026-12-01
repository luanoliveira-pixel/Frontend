import { apiFetch } from './api';

// Catálogo de tipos de sensor: o backend guarda só o código numérico (campo "tipo",
// short), sem endpoint de catálogo. Mantido aqui até existir um.
const TIPOS = {
  1: 'Coleira GPS',
};

export function tiposDisponiveis() {
  return Object.entries(TIPOS).map(([valor, label]) => ({ valor: Number(valor), label }));
}

export function tipoLabel(tipo) {
  return TIPOS[tipo] ?? 'Desconhecido';
}

// Lista paginada (GET /sensores traz no máximo 100 por página); 100 cobre a UI atual,
// que ainda não tem paginação. situacao ('ativo' | 'inativo') filtra no backend; sem ela
// vêm os dois.
export async function listarSensores({ situacao } = {}) {
  const pagina = await apiFetch('/sensores', { params: { page: 0, size: 100, situacao } });
  return pagina.content;
}

export async function buscarSensor(id) {
  return apiFetch(`/sensores/${id}`);
}

// Campo numérico opcional do formulário: vazio/ausente vira null, o resto vira número.
function numeroOuNull(valor) {
  return valor === '' || valor === null || valor === undefined ? null : Number(valor);
}

// enderecoMac é o único campo obrigatório no backend (SensorRequest).
export async function criarSensor({ enderecoMac, tipo, descricao, nivelBateria }) {
  return apiFetch('/sensores', {
    method: 'POST',
    body: {
      enderecoMac,
      tipo: numeroOuNull(tipo),
      descricao: descricao || null,
      nivelBateria: numeroOuNull(nivelBateria),
    },
  });
}

// PUT substitui o sensor inteiro (mesma validação do cadastro: enderecoMac continua obrigatório).
export async function atualizarSensor(id, { enderecoMac, tipo, descricao, nivelBateria, situacao }) {
  return apiFetch(`/sensores/${id}`, {
    method: 'PUT',
    body: {
      enderecoMac,
      tipo: numeroOuNull(tipo),
      descricao: descricao || null,
      nivelBateria: numeroOuNull(nivelBateria),
      situacao: situacao || null,
    },
  });
}

// Arquivar = soft delete no backend (situacao -> inativo); o sensor continua existindo pro
// histórico e volta com reativarSensor.
export async function deletarSensor(id) {
  return apiFetch(`/sensores/${id}`, { method: 'DELETE' });
}

// Reativação é o PUT com o registro completo e situacao 'ativo' (não há rota própria).
export async function reativarSensor(sensor) {
  return atualizarSensor(sensor.id, { ...sensor, situacao: 'ativo' });
}
