// Dado de teste em memória — sem persistência real, reseta a cada reload.
// Formato dos campos já espelha o que o backend deve expor quando o
// endpoint /piquetes existir, pra troca ser só trocar essas funções por fetch.
let piquetes = [
  { id: '1', nome: 'Piquete Santa Helena', animais: 14, areaHa: 6.3, ocupado: true, mapVariant: 0 },
  { id: '2', nome: 'Piquete Imperatriz', animais: 27, areaHa: 8.9, ocupado: true, mapVariant: 1 },
];

export function listarPiquetes() {
  return piquetes;
}

export function buscarPiquete(id) {
  return piquetes.find((piquete) => piquete.id === id) ?? null;
}

export function criarPiquete({ nome }) {
  const piquete = {
    id: String(Date.now()),
    nome,
    animais: 0,
    areaHa: 0,
    ocupado: false,
    mapVariant: piquetes.length % 3,
  };
  piquetes = [...piquetes, piquete];
  return piquete;
}
