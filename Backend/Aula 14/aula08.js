const input = require("prompt-sync")({ sigint: true });
const fs = require("node:fs");
const arquivo = __dirname + "/produtos.json";


if (!fs.existsSync(arquivo)) {
    fs.writeFileSync(arquivo, "[]", "utf8");
}


let produtos;
try {
    const texto = fs.readFileSync(arquivo, "utf8");
    produtos = JSON.parse(texto);
    if (!Array.isArray(produtos)) {
        throw new Error("O conteúdo do arquivo não é um array válido.");
    }
} catch (erro) {
    console.erro("Não foi possível ler produtos.json. Confira o arquivo:", erro);
    process.exit(1);
}


function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}