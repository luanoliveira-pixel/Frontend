import { apiFetch } from './api';

// Lista paginada (GET /piquetes traz no máximo 100 por página); 100 cobre a UI atual,
// que ainda não tem paginação. situacao ('ativo' | 'inativo') filtra no backend; sem ela
// vêm os dois.
//
// mapVariant é só decorativo (índice do contorno do MapPlaceholder, ver esse componente) —
// não existe no backend, atribuído aqui pela posição na lista.
export async function listarPiquetes({ situacao } = {}) {
  const pagina = await apiFetch('/piquetes', { params: { page: 0, size: 100, situacao } });
  return pagina.content.map((piquete, index) => ({ ...piquete, mapVariant: index }));
}

export async function buscarPiquete(id) {
  const piquete = await apiFetch(`/piquetes/${id}`);
  return { ...piquete, mapVariant: 0 };
}

// nome e poligono são obrigatórios no backend (PiqueteRequest). poligono é o perímetro
// real em GeoJSON (RFC 7946, lon/lat); não há desenho de mapa na UI ainda, então é colado
// como texto cru — ver GeoJsonPolygon no backend pro formato esperado.
export async function criarPiquete({ nome, descricao, areaHectares, capacidadeAnimais, poligono, situacao }) {
  return apiFetch('/piquetes', {
    method: 'POST',
    body: {
      nome,
      descricao: descricao || null,
      areaHectares: areaHectares ? Number(areaHectares) : null,
      capacidadeAnimais: capacidadeAnimais ? Number(capacidadeAnimais) : null,
      poligono,
      situacao: situacao || null,
    },
  });
}

// PUT substitui o piquete inteiro (mesma validação do cadastro: nome e poligono continuam
// obrigatórios — reenviar o poligono atual se ele não mudou).
export async function atualizarPiquete(id, { nome, descricao, areaHectares, capacidadeAnimais, poligono, situacao }) {
  return apiFetch(`/piquetes/${id}`, {
    method: 'PUT',
    body: {
      nome,
      descricao: descricao || null,
      areaHectares: areaHectares ? Number(areaHectares) : null,
      capacidadeAnimais: capacidadeAnimais ? Number(capacidadeAnimais) : null,
      poligono,
      situacao: situacao || null,
    },
  });
}

// Arquivar = soft delete no backend (situacao -> inativo); o piquete continua existindo pro
// histórico e volta com reativarPiquete.
export async function deletarPiquete(id) {
  return apiFetch(`/piquetes/${id}`, { method: 'DELETE' });
}

// Reativação é o PUT com o registro completo (poligono incluso) e situacao 'ativo'.
export async function reativarPiquete(piquete) {
  return atualizarPiquete(piquete.id, { ...piquete, situacao: 'ativo' });
}
