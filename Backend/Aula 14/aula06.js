const input = require ("prompt-sync")({sigint: true});
const produtos = [
    {id: 10, nome: "Agua", quantidade: 10},
    {id: 20, nome: "suco", quantidade: 5}
]


function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}


function cadastrarProduto(id, nome, quantiddade) {
    if (!Number.isInteger(id) || id <= 0) {
        console.log("ID inválido. Deve ser um número inteiro positivo.");
        return;
    }


    const produto = {
        id: id,
        nome: nome,
        quantidade: quantiddade
    };


    produtos.push(produto);
    
}


function listarProdutos() {
    for (let i = 0; i < produtos.length; i++) {
        console.log("ID:", produtos[i].id + " - " + produtos[i].nome + " - Quantidade: " + produtos[i].quantidade);
    }
}


const id = number(input("ID do produto:"));
const nome = input ("nome do produto:");
const quantidade = number(input("quantidade:"));
cadastrarProduto(id, nome, quantidade);
listarProdutos();