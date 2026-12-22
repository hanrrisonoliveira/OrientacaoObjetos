import { Veiculo } from './veiculo.ts';

export class Caminhao extends Veiculo { //Caminhao herda de Veiculo (herança)
    readonly eixos: number;

    constructor(marca: string, modelo: string, preco: number, eixos: number) {
        super(marca, modelo, preco); //chama o construtor da classe pai (Veiculo)
        this.eixos = eixos; //caminhão só cuida do que é dele
    }

    calcularRevisao(): number { //polimorfismo: o método calcularRevisao é diferente para cada classe filha
        if (this.eixos > 2) { 
            return 1200 + 300 * this.eixos; //exemplo de cálculo baseado no número de eixos
        }
        return 800;
    }
}