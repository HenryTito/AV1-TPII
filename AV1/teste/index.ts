import Cliente from "../modelos/cliente";
import Endereco from "../modelos/endereco";
import Telefone from "../modelos/telefone";
let cliente = new Cliente()
cliente.nome = `James M. McGill`
cliente.nomeSocial = `Saul Goodman`
cliente.dataCadastro = new Date(1962, 6, 23)
cliente.dataNascimento = new Date(1960, 11, 12)





let endereco = new Endereco()
endereco.rua = `R. do Catete`
endereco.bairro = `Copacabana`
endereco.cidade = `Rio de Janeiro`
endereco.estado = `Rio de Janeiro`
endereco.pais = `Brasil`
endereco.codigoPostal = `22220-000`
cliente.endereco = endereco


let telefone1 = new Telefone()
telefone1.ddd = "12";
telefone1.numero = "991190146"



let telefone2 = new Telefone()
telefone2.ddd = "505"
telefone2.numero = "503-4455"


cliente.telefones.push(telefone1, telefone2)

let dependente = new Cliente()
dependente.nome = `Walter Hartwell White`
dependente.nomeSocial = `Heisenberg`
dependente.dataCadastro = new Date(1921, 10, 14)
dependente.dataNascimento = new Date(1950, 6, 29)


dependente.endereco = (cliente.endereco.clonar() as Endereco)
dependente.telefones = cliente.telefones.map(t => t.clonar() as Telefone)

dependente.titular = cliente
cliente.dependentes.push(dependente)

console.log(cliente);
console.log(dependente);


if (cliente.nomeSocial === "Saul Goodman") {
    console.log("Better call Saul!")
}


//caso queira testar para ver se realmente é clone, aparecera no final do console  -> iguais em valor |  Independentes em memória

//dependente.telefones[0].numero = "000000000"

console.log("Cliente:", cliente.telefones[0].numero)
console.log("Dependente:", dependente.telefones[0].numero)
