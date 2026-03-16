"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Produto = void 0;
class Produto {
    _id;
    _nome;
    _preco;
    constructor(id, nome, preco) {
        this._id = id;
        this._nome = nome;
        this._preco = preco;
    }
    get id() {
        return this._id;
    }
    get nome() {
        return this._nome;
    }
    get preco() {
        return this._preco;
    }
    set nome(nome) {
        this._nome = nome;
    }
    set preco(preco) {
        this._preco = preco;
    }
    visualizar() {
        console.log("ID:", this._id);
        console.log("Nome:", this._nome);
        console.log("Preço:", this._preco);
    }
}
exports.Produto = Produto;
//# sourceMappingURL=Produto.js.map