"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cliente_1 = __importDefault(require("../modelos/cliente"));
const endereco_1 = __importDefault(require("../modelos/endereco"));
const telefone_1 = __importDefault(require("../modelos/telefone"));
let cliente = new cliente_1.default();
cliente.nome = `James M. McGill`;
cliente.nomeSocial = `Saul Goodman`;
cliente.dataCadastro = new Date(1962, 6, 23);
cliente.dataNascimento = new Date(1960, 11, 12);
let endereco = new endereco_1.default();
endereco.rua = `R. do Catete`;
endereco.bairro = `Copacabana`;
endereco.cidade = `Rio de Janeiro`;
endereco.estado = `Rio de Janeiro`;
endereco.pais = `Brasil`;
endereco.codigoPostal = `22220-000`;
cliente.endereco = endereco;
let telefone1 = new telefone_1.default();
telefone1.ddd = "12";
telefone1.numero = "991190146";
let telefone2 = new telefone_1.default();
telefone2.ddd = "505";
telefone2.numero = "503-4455";
cliente.telefones.push(telefone1, telefone2);
let dependente = new cliente_1.default();
dependente.nome = `Walter Hartwell White`;
dependente.nomeSocial = `Heisenberg`;
dependente.dataCadastro = new Date(1921, 10, 14);
dependente.dataNascimento = new Date(1950, 6, 29);
dependente.endereco = cliente.endereco.clonar();
dependente.telefones = cliente.telefones.map(t => t.clonar());
dependente.titular = cliente;
cliente.dependentes.push(dependente);
console.log(cliente);
console.log(dependente);
if (cliente.nomeSocial === "Saul Goodman") {
    console.log("Better call Saul!");
}
//caso queira testar para ver se realmente é clone, aparecera no final do console
dependente.telefones[0].numero = "000000000";
console.log("Cliente:", cliente.telefones[0].numero);
console.log("Dependente:", dependente.telefones[0].numero);
