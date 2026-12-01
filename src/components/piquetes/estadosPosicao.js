// Cor e rótulo de cada estado do marcador de animal no mapa (ver estadoDaPosicao em lib/posicoes).
// "semPiquete" tem cor neutra própria: o animal não tem piquete vinculado, não está "fora".
export const ESTADOS_POSICAO = {
  dentro: { cor: '#CCED6B', rotulo: 'Dentro do piquete' },
  fora: { cor: '#d03b3b', rotulo: 'Fora do piquete' },
  semPiquete: { cor: '#898781', rotulo: 'Sem piquete vinculado' },
};
