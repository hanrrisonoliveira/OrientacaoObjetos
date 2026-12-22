export abstract class Veiculo { //classe
  readonly marca: string; 
  readonly modelo: string;
  private _preco: number; ; //só a própria classe pode acessar essa propriedade
  private _vendido = false; //só a própria classe pode acessar essa propriedade

  constructor(marca: string, modelo: string, preco: number) { //toda vez que instanciamos a classe, o construtor é chamado
    this.marca = marca;
    this.modelo = modelo;
    this.validarPreco(preco);
    this._preco = preco;
  }

  abstract calcularRevisao(): number; //Abstract: não tem implementação na classe pai, mas obriga as classes filhas a implementarem esse método

  get preco(): number {
    return this._preco;
  }

  get vendido(): boolean {
    return this._vendido;
  }

  alterarPreco(novoPreco: number): void {
    this.validarPreco(novoPreco);
    this._preco = novoPreco;
  }

  vender(): void {
    if (this._vendido) {
      throw new Error('O veículo já foi vendido.');
    }
    this._vendido = true;
  }

  private validarPreco(preco: number): void { //só a própria classe pode acessar esse método
    if (preco <= 0){
      throw new Error('O preço deve ser maior que zero.');
    }
  }
}