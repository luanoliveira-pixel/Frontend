import { apiFetch } from './api';

// GET /alertas não é paginado: são alertas computados em cima do estado atual
// (sensores/piquetes/vínculos), não uma tabela — o volume fica preso ao tamanho do cadastro.
export async function listarAlertas() {
  const alertas = await apiFetch('/alertas');
  return alertas.map((alerta) => ({
    id: alerta.id,
    titulo: alerta.titulo,
    descricao: alerta.mensagem,
    data: formatarData(alerta.ocorridoEm),
  }));
}

function formatarData(iso) {
  const data = new Date(iso);
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const hora = String(data.getHours()).padStart(2, '0');
  const minuto = String(data.getMinutes()).padStart(2, '0');
  return `${dia}/${mes} ${hora}:${minuto}`;
}
