import { Produto } from "./Produto";

export class ProdutoAlimento extends Produto {
  private _validade: string;

  constructor(id: number, nome: string, preco: number, validade: string) {
    super(id, nome, preco);
    this._validade = validade;
  }

  public get validade(): string {
    return this._validade;
  }

  public set validade(validade: string) {
    this._validade = validade;
  }

  public visualizar(): void {
    super.visualizar();
    console.log("Validade:", this._validade);
  }
}
