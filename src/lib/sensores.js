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
// que ainda não tem paginação.
//
// GET /sensores não filtra por situacao (devolve inativos também — o DELETE do backend é soft,
// só muda a situacao pra preservar histórico de leituras/vínculos). Sem esse filtro aqui, um
// sensor "excluído" reaparecia na lista a cada F5.
export async function listarSensores() {
  const pagina = await apiFetch('/sensores', { params: { page: 0, size: 100 } });
  return pagina.content.filter((sensor) => sensor.situacao !== 'inativo');
}

export async function buscarSensor(id) {
  return apiFetch(`/sensores/${id}`);
}

// enderecoMac é o único campo obrigatório no backend (SensorRequest).
export async function criarSensor({ enderecoMac, tipo, descricao, nivelBateria }) {
  return apiFetch('/sensores', {
    method: 'POST',
    body: {
      enderecoMac,
      tipo: tipo === '' || tipo == null ? null : Number(tipo),
      descricao: descricao || null,
      nivelBateria: nivelBateria === '' || nivelBateria == null ? null : Number(nivelBateria),
    },
  });
}

// PUT substitui o sensor inteiro (mesma validação do cadastro: enderecoMac continua obrigatório).
export async function atualizarSensor(id, { enderecoMac, tipo, descricao, nivelBateria, situacao }) {
  return apiFetch(`/sensores/${id}`, {
    method: 'PUT',
    body: {
      enderecoMac,
      tipo: tipo === '' || tipo == null ? null : Number(tipo),
      descricao: descricao || null,
      nivelBateria: nivelBateria === '' || nivelBateria == null ? null : Number(nivelBateria),
      situacao: situacao || null,
    },
  });
}

// soft delete no backend (situacao -> inativo); o sensor continua existindo pro histórico.
export async function deletarSensor(id) {
  return apiFetch(`/sensores/${id}`, { method: 'DELETE' });
}
