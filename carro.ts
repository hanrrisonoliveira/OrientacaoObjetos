import { Veiculo } from './veiculo.ts';

export class Carro extends Veiculo { //Carro herda de Veiculo (herança)
    readonly portas: number;

    constructor(marca: string, modelo: string, preco: number, portas: number) {
        super(marca, modelo, preco); //chama o construtor da classe pai (Veiculo)
        this.portas = portas; //carro só cuida do que é dele
    }

    calcularRevisao(): number { //polimorfismo: o método calcularRevisao é diferente para cada classe filha
        return 600;
    }
}