import { Veiculo } from './veiculo.ts';

export class Moto extends Veiculo { //Moto herda de Veiculo (herança)
    readonly cilindradas: number;

    constructor(marca: string, modelo: string, preco: number, cilindradas: number) {
        super(marca, modelo, preco); //chama o construtor da classe pai (Veiculo)
        this.cilindradas = cilindradas; //moto só cuida do que é dela
    }

    calcularRevisao(): number { //polimorfismo: o método calcularRevisao é diferente para cada classe filha
        if (this.cilindradas > 150) { 
            return 500;
        }
        return 300;
    }
}