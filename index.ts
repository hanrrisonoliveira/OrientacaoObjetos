import { Carro } from './carro.ts';
import { Moto } from './moto.ts';
import { Caminhao } from './caminhao.ts';

// Criando instâncias de Carro, Moto e Caminhao
const meuCarro = new Carro('Fiat', 'Uno', 50000, 4);
const minhaMoto = new Moto('Honda', 'CG 160', 15000, 160);
const meuCaminhao = new Caminhao('Volvo', 'FH', 300000, 4);

// Exibindo informações sobre os veículos
console.log(meuCarro.marca, meuCarro.portas);
console.log(minhaMoto.marca, minhaMoto.cilindradas);
console.log(meuCaminhao.marca, meuCaminhao.eixos);

const estoque = [meuCarro, minhaMoto, meuCaminhao];

for (const veiculo of estoque) {
    console.log(veiculo.modelo, veiculo.calcularRevisao());
}


