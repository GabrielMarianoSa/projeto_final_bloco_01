"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readlineSync = require("readline-sync");
let opcao;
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
    switch (opcao) {
        case 1:
            console.log("Cadastrar Produto");
            break;
        case 2:
            console.log("Listar Produtos");
            break;
        case 3:
            console.log("Atualizar Produto");
            break;
        case 4:
            console.log("Deletar Produto");
            break;
        case 5:
            console.log("Programa Finalizado!");
            break;
        default:
            console.log("Opcao invalida!");
    }
} while (opcao !== 5);
//# sourceMappingURL=menu.js.map