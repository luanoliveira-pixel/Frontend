// Dado de teste em memória, mesmo esquema do mocks/piquetes.js.
export const alertas = [
  {
    id: '1',
    titulo: 'Sensor com bateria baixa',
    descricao: 'Sensor 001A2B3C4D5E no Piquete Santa Helena está com 15% de bateria.',
    data: '17/09 08:42',
  },
  {
    id: '2',
    titulo: 'Animal fora do piquete',
    descricao: 'Vaca 02 saiu da área do Piquete Imperatriz.',
    data: '16/09 22:10',
  },
  {
    id: '3',
    titulo: 'Sensor sem sinal',
    descricao: 'Sensor 002B3C4D5E6F parou de enviar leituras há 2 horas.',
    data: '16/09 19:03',
  },
  {
    id: '4',
    titulo: 'Piquete próximo da lotação',
    descricao: 'Piquete Santa Helena está com ocupação acima do recomendado.',
    data: '15/09 07:55',
  },
];
