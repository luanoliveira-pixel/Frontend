// Dado de teste em memória — sem persistência real, reseta a cada reload.
// Campos e valores espelham o seed do backend (V1__init.sql / SensorResponse),
// pra troca por fetch real em /sensores ser só isso: trocar essa função.
let sensores = [
  { id: '1', enderecoMac: '001A2B3C4D5E', tipo: 1, descricao: 'Coleira ESP32 com LoRa e GPS integrados', nivelBateria: 75 },
  { id: '2', enderecoMac: '002B3C4D5E6F', tipo: 1, descricao: 'Coleira ESP32 com LoRa e GPS integrados', nivelBateria: 75 },
];

const TIPOS = {
  1: 'Coleira GPS',
};

export function listarSensores() {
  return sensores;
}

export function tiposDisponiveis() {
  return Object.entries(TIPOS).map(([valor, label]) => ({ valor: Number(valor), label }));
}

// enderecoMac é o único campo obrigatório no backend (SensorRequest).
export function criarSensor({ enderecoMac, tipo, descricao, nivelBateria }) {
  const sensor = {
    id: String(Date.now()),
    enderecoMac,
    tipo: tipo ? Number(tipo) : null,
    descricao: descricao || null,
    nivelBateria: nivelBateria === '' || nivelBateria == null ? null : Number(nivelBateria),
  };
  sensores = [...sensores, sensor];
  return sensor;
}

export function tipoLabel(tipo) {
  return TIPOS[tipo] ?? 'Desconhecido';
}
