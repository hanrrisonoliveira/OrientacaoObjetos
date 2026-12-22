# OrientacaoObjetos

Projeto de estudo em **TypeScript** que simula o estoque de uma concessionária de veículos. O objetivo é praticar os **4 pilares da Orientação a Objetos**: abstração, encapsulamento, herança e polimorfismo.

## Estrutura

```
api/
├── veiculo.ts    # Classe abstrata base (Veiculo)
├── carro.ts      # Carro extends Veiculo
├── moto.ts       # Moto extends Veiculo
├── caminhao.ts   # Caminhao extends Veiculo
└── index.ts      # Ponto de entrada: cria os veículos e calcula as revisões
```

## Como executar

Com Node.js 23.6 ou mais recente, que executa TypeScript direto:

```bash
node index.ts
```

Saída esperada:

```
Fiat 4
Honda 160
Volvo 4
Uno 600
CG 160 500
FH 2400
```

---

## Os 4 pilares da Orientação a Objetos

### 1. Abstração

**O que é:** representar só o que importa de um conceito do mundo real e deixar de fora os detalhes irrelevantes. Uma classe abstrata define *o que* algo faz, sem obrigatoriamente dizer *como*.

**No projeto:** `Veiculo` é uma classe `abstract`. Não existe um "veículo genérico" no estoque, só carros, motos e caminhões. Por isso ela não pode ser instanciada diretamente, e o método `calcularRevisao()` é declarado sem implementação:

```ts
export abstract class Veiculo {
  readonly marca: string;
  readonly modelo: string;

  abstract calcularRevisao(): number; // cada filha é obrigada a implementar
}

new Veiculo('Fiat', 'Uno', 50000); // ❌ Erro: não é possível instanciar uma classe abstrata
```

> Toda classe que herda de `Veiculo` **precisa** implementar `calcularRevisao()`, senão o TypeScript não compila.

---

### 2. Encapsulamento

**O que é:** esconder o estado interno de um objeto e permitir alterações só por métodos controlados. Assim, o objeto não fica em um estado inválido.

**No projeto:** o preço e o status de venda são `private`. Quem está fora da classe consegue **ler** esses valores pelos *getters*, mas só consegue **alterá-los** pelos métodos que aplicam as regras de negócio:

```ts
private _preco: number;
private _vendido = false;

get preco(): number { return this._preco; }   // leitura liberada

alterarPreco(novoPreco: number): void {
  this.validarPreco(novoPreco);                // regra: preço > 0
  this._preco = novoPreco;
}

vender(): void {
  if (this._vendido) throw new Error('O veículo já foi vendido.'); // regra: não vende duas vezes
  this._vendido = true;
}

private validarPreco(preco: number): void { ... } // método interno, invisível de fora
```

```ts
meuCarro.preco;              // ✅ 50000
meuCarro._preco = -10;       // ❌ Erro: '_preco' é private
meuCarro.alterarPreco(-10);  // ❌ Lança erro: 'O preço deve ser maior que zero.'
```

Modificadores de acesso usados:

| Modificador | Quem acessa |
|---|---|
| `public` (padrão) | Qualquer código |
| `private` | Só a própria classe |
| `protected` | A classe e as classes filhas |
| `readonly` | Pode ser lido, mas não alterado depois do construtor |

---

### 3. Herança

**O que é:** uma classe filha reaproveita atributos e comportamentos de uma classe pai e acrescenta o que é específico dela. É uma relação do tipo **"é um"**: um carro *é um* veículo.

**No projeto:** `Carro`, `Moto` e `Caminhao` usam `extends Veiculo`. Eles herdam `marca`, `modelo`, `preco`, `vender()` e `alterarPreco()` e só declaram o que é exclusivo de cada um:

```ts
export class Carro extends Veiculo {
  readonly portas: number;

  constructor(marca: string, modelo: string, preco: number, portas: number) {
    super(marca, modelo, preco); // chama o construtor de Veiculo
    this.portas = portas;        // o Carro só cuida do que é dele
  }
}
```

| Classe | Atributo próprio |
|---|---|
| `Carro` | `portas` |
| `Moto` | `cilindradas` |
| `Caminhao` | `eixos` |

> `super(...)` precisa ser chamado antes de usar `this` no construtor da classe filha.

---

### 4. Polimorfismo

**O que é:** "muitas formas". Objetos de tipos diferentes respondem à **mesma chamada** cada um do seu jeito. Quem chama não precisa saber qual é o tipo concreto.

**No projeto:** cada veículo implementa `calcularRevisao()` com sua própria regra:

| Classe | Regra da revisão |
|---|---|
| `Carro` | R$ 600 fixo |
| `Moto` | R$ 500 se tiver mais de 150 cc, senão R$ 300 |
| `Caminhao` | R$ 1200 + R$ 300 por eixo se tiver mais de 2 eixos, senão R$ 800 |

No `index.ts`, o estoque é percorrido sem nenhum `if` para descobrir o tipo de cada veículo:

```ts
const estoque = [meuCarro, minhaMoto, meuCaminhao];

for (const veiculo of estoque) {
  console.log(veiculo.modelo, veiculo.calcularRevisao());
}
// Uno 600
// CG 160 500
// FH 2400
```

> Para adicionar um novo tipo (por exemplo, `Van`), basta criar a classe que estende `Veiculo` e implementar `calcularRevisao()`. O laço acima continua funcionando sem nenhuma alteração.

---

## Resumo

| Pilar | Ideia central | Onde aparece |
|---|---|---|
| **Abstração** | Modelar o essencial e definir contratos | `abstract class Veiculo`, `abstract calcularRevisao()` |
| **Encapsulamento** | Proteger o estado e expor só operações seguras | `private _preco`, `get preco`, `alterarPreco()`, `vender()` |
| **Herança** | Reaproveitar código da classe pai | `Carro/Moto/Caminhao extends Veiculo`, `super(...)` |
| **Polimorfismo** | Mesma chamada, comportamentos diferentes | `calcularRevisao()` em cada classe filha |
