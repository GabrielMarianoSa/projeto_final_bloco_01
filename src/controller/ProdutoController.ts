import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {
  private listaProdutos: Array<Produto> = new Array<Produto>();
  private id: number = 0;

  procurarPorId(id: number): void {
    let produto = this.buscarNoArray(id);

    if (produto != null) produto.visualizar();
    else console.log("Produto não encontrado!");
  }

  listarTodos(): void {
    if (this.listaProdutos.length === 0) {
      console.log("Nenhum produto cadastrado.");
      return;
    }

    for (let produto of this.listaProdutos) {
      produto.visualizar();
      console.log("-----------------------------");
    }
  }

  cadastrar(produto: Produto): void {
    this.listaProdutos.push(produto);
    console.log("Produto cadastrado com sucesso!");
    console.log("------------------------------");
  }

  atualizar(produto: Produto): void {
    let busca = this.buscarNoArray(produto.id);

    if (busca != null) {
      this.listaProdutos[this.listaProdutos.indexOf(busca)] = produto;
      console.log("Produto atualizado!");
    } else console.log("Produto não encontrado!");
  }

  deletar(id: number): void {
    let busca = this.buscarNoArray(id);

    if (busca != null) {
      this.listaProdutos.splice(this.listaProdutos.indexOf(busca), 1);
      console.log("Produto deletado!");
    } else console.log("Produto não encontrado!");
  }

  public gerarId(): number {
    return ++this.id;
  }

  private buscarNoArray(id: number): Produto | null {
    for (let produto of this.listaProdutos) {
      if (produto.id === id) return produto;
    }

    return null;
  }
}
