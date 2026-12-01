import { apiFetch } from './api';

/**
 * Última posição conhecida de um animal ativo com coleira (GET /animais/posicoes).
 * piqueteId e dentroDoPiquete vêm nulos quando o animal não tem piquete vinculado.
 *
 * @typedef {Object} AnimalPosicao
 * @property {string} animalId
 * @property {string} brinco
 * @property {string | null} nome
 * @property {string} sensorId
 * @property {number} latitude
 * @property {number} longitude
 * @property {string} registradoEm ISO-8601
 * @property {string | null} piqueteId
 * @property {boolean | null} dentroDoPiquete
 */

/** @returns {Promise<AnimalPosicao[]>} */
export async function listarPosicoes() {
  return apiFetch('/animais/posicoes');
}

/**
 * Estado do marcador no mapa. null (sem piquete) é um estado próprio, nunca "fora".
 *
 * @param {AnimalPosicao} posicao
 * @returns {'dentro' | 'fora' | 'semPiquete'}
 */
export function estadoDaPosicao(posicao) {
  if (posicao.dentroDoPiquete === null) return 'semPiquete';
  return posicao.dentroDoPiquete ? 'dentro' : 'fora';
}
