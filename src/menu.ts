import * as readlineSync from "readline-sync";
import { ProdutoController } from "./controller/ProdutoController";
import { ProdutoAlimento } from "./model/ProdutoAlimento";
import chalk from "chalk";

let opcao: number;
const produtos = new ProdutoController();

do {
  console.log(
    chalk.blue("\n*****************************************************"),
  );
  console.log(
    chalk.blue("                                                     "),
  );
  console.log(
    chalk.green.bold("                E-COMMERCE MARIANO                   "),
  );
  console.log(
    chalk.blue("                                                     "),
  );
  console.log(
    chalk.blue("*****************************************************"),
  );
  console.log(
    chalk.yellow("                                                     "),
  );
  console.log(
    chalk.yellow("            1 - Cadastrar Produto                    "),
  );
  console.log(
    chalk.yellow("            2 - Listar Produtos                      "),
  );
  console.log(
    chalk.yellow("            3 - Atualizar Produto                    "),
  );
  console.log(
    chalk.yellow("            4 - Deletar Produto                      "),
  );
  console.log(
    chalk.red("            5 - Sair                                 "),
  );
  console.log(
    chalk.yellow("                                                     "),
  );
  console.log(
    chalk.blue("*****************************************************"),
  );

  opcao = readlineSync.questionInt(chalk.cyan("Entre com a opcao desejada: "));

  try {
    switch (opcao) {
      case 1:
        let nome = readlineSync.question("Nome do produto: ");
        let preco = readlineSync.questionFloat("Preco: ");

        // ✅ VALIDAÇÃO
        if (preco <= 0) {
          console.log(chalk.red("Preco inválido! Deve ser maior que zero."));
          break;
        }

        let validade = readlineSync.question("Validade: ");

        produtos.cadastrar(
          new ProdutoAlimento(produtos.gerarId(), nome, preco, validade),
        );
        console.log(chalk.green("Produto cadastrado com sucesso!"));
        break;

      case 2:
        console.log(chalk.cyan("\nLista de Produtos:"));
        produtos.listarTodos();
        break;

      case 3:
        let idUpdate = readlineSync.questionInt("ID do produto: ");

        let nomeUpdate = readlineSync.question("Novo nome: ");
        let precoUpdate = readlineSync.questionFloat("Novo preco: ");

        if (precoUpdate <= 0) {
          console.log(chalk.red("Preco inválido!"));
          break;
        }

        let validadeUpdate = readlineSync.question("Nova validade: ");

        produtos.atualizar(
          new ProdutoAlimento(
            idUpdate,
            nomeUpdate,
            precoUpdate,
            validadeUpdate,
          ),
        );
        console.log(chalk.green("Produto atualizado com sucesso!"));
        break;

      case 4:
        let idDelete = readlineSync.questionInt("ID do produto: ");
        produtos.deletar(idDelete);
        console.log(chalk.red("Produto deletado!"));
        break;

      case 5:
        console.log(chalk.magenta("Programa Finalizado!"));
        break;

      default:
        console.log(chalk.red("Opcao invalida!"));
    }
  } catch (error) {
    console.log(chalk.red("Erro ao executar a operação!"));
  }
} while (opcao !== 5);
