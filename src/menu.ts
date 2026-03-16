import * as readlineSync from "readline-sync";
import { ProdutoController } from "./controller/ProdutoController";
import { ProdutoAlimento } from "./model/ProdutoAlimento";

let opcao: number;
const produtos = new ProdutoController();

do {
  console.log("\n*****************************************************");
  console.log("                                                     ");
  console.log("                E-COMMERCE MARIANO                   ");
  console.log("                                                     ");
  console.log("*****************************************************");
  console.log("                                                     ");
  console.log("            1 - Cadastrar Produto                    ");
  console.log("            2 - Listar Produtos                      ");
  console.log("            3 - Atualizar Produto                    ");
  console.log("            4 - Deletar Produto                      ");
  console.log("            5 - Sair                                 ");
  console.log("                                                     ");
  console.log("*****************************************************");

  opcao = readlineSync.questionInt("Entre com a opcao desejada: ");

  try {
    switch (opcao) {
      case 1:
        let nome = readlineSync.question("Nome do produto: ");
        let preco = readlineSync.questionFloat("Preco: ");
        let validade = readlineSync.question("Validade: ");

        produtos.cadastrar(
          new ProdutoAlimento(produtos.gerarId(), nome, preco, validade),
        );
        break;

      case 2:
        produtos.listarTodos();
        break;

      case 3:
        let idUpdate = readlineSync.questionInt("ID do produto: ");

        let nomeUpdate = readlineSync.question("Novo nome: ");
        let precoUpdate = readlineSync.questionFloat("Novo preco: ");
        let validadeUpdate = readlineSync.question("Nova validade: ");

        produtos.atualizar(
          new ProdutoAlimento(
            idUpdate,
            nomeUpdate,
            precoUpdate,
            validadeUpdate,
          ),
        );
        break;

      case 4:
        let idDelete = readlineSync.questionInt("ID do produto: ");
        produtos.deletar(idDelete);
        break;

      case 5:
        console.log("Programa Finalizado!");
        break;

      default:
        console.log("Opcao invalida!");
    }
  } catch (error) {
    console.log("Erro ao executar a operação!");
  }
} while (opcao !== 5);
