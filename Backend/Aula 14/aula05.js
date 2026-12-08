const fs = require("node:fs");
const path = require("node:path");
const arquivo = path.join(__dirname, "teste.txt");


const texto = fs.readFileSync(arquivo, "utf-8");
const recuperados = JSON.parse(texto);
console.log(recuperados);
console.log(Quantidade: ${recuperados[0].quantidade});


try {
    JSON.parse('[{"id":1}]');
}