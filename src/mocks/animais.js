// Dado de teste em memória — sem persistência real, reseta a cada reload.
// Campos e valores espelham o seed do backend (V1__init.sql / AnimalResponse),
// pra troca por fetch real em /animais ser só isso: trocar essa função.
let animais = [
  { id: '1', brinco: 'Muu_Br1nk0v4k41', nome: 'Vaca 01', raca: 'Holandesa', dataNascimento: '2020-01-01', situacao: 'ativo' },
  { id: '2', brinco: 'Muu_Br1nk0v4k42', nome: 'Vaca 02', raca: 'Jersey', dataNascimento: '2020-01-01', situacao: 'ativo' },
  { id: '3', brinco: 'Muu_Br1nk0v4k43', nome: 'Vaca 03', raca: 'Jersey', dataNascimento: '2020-01-01', situacao: 'ativo' },
  { id: '4', brinco: 'Muu_Br1nk0v4k44', nome: 'Vaca 04', raca: 'Holandesa', dataNascimento: '2020-01-01', situacao: 'ativo' },
  { id: '5', brinco: 'Muu_Br1nk0v4k45', nome: 'Vaca 05', raca: 'Holandesa', dataNascimento: '2020-01-01', situacao: 'ativo' },
];

export function listarAnimais() {
  return animais;
}

// brinco é o único campo obrigatório no backend (AnimalRequest); raca e situacao
// caem pros defaults do banco ("Holandesa" / "ativo") quando vêm vazios.
export function criarAnimal({ brinco, nome, raca, dataNascimento }) {
  const animal = {
    id: String(Date.now()),
    brinco,
    nome: nome || null,
    raca: raca || 'Holandesa',
    dataNascimento: dataNascimento || null,
    situacao: 'ativo',
  };
  animais = [...animais, animal];
  return animal;
}

export function idadeEmAnos(dataNascimento) {
  const nascimento = new Date(dataNascimento);
  const diffMs = Date.now() - nascimento.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365));
}
