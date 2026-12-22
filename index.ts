import { Carro } from './carro.ts';
import { Moto } from './moto.ts';

// Criando instâncias de Carro e Moto
const meuCarro = new Carro('Fiat', 'Uno', 50000, 4);
const minhaMoto = new Moto('Honda', 'CG 160', 15000, 160);

// Exibindo informações sobre os veículos
console.log(meuCarro.marca, meuCarro.portas);
console.log(minhaMoto.marca, minhaMoto.cilindradas);

const estoque = [meuCarro, minhaMoto];

for (const veiculo of estoque) {
    console.log(veiculo.modelo, veiculo.calcularRevisao());
}


