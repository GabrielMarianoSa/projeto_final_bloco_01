"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProdutoAlimento = void 0;
const Produto_1 = require("./Produto");
class ProdutoAlimento extends Produto_1.Produto {
    _validade;
    constructor(id, nome, preco, validade) {
        super(id, nome, preco);
        this._validade = validade;
    }
    get validade() {
        return this._validade;
    }
    set validade(validade) {
        this._validade = validade;
    }
    visualizar() {
        super.visualizar();
        console.log("Validade:", this._validade);
    }
}
exports.ProdutoAlimento = ProdutoAlimento;
//# sourceMappingURL=ProdutoAlimento.js.map