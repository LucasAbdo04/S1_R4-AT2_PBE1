const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/produtos/:pagina", (req, res) => {
    try {
        const pagina = req.params.pagina;

        if(
            isNaN(pagina) || pagina < 1 || pagina > 3){
                return res.status(404).json({mensagem: "Página não encontrada"});
            }

        const dados = fs.readFileSync("./produtos.json", "utf-8");
        let produtos = JSON.parse(dados);

        if (pagina == 1) {
            produtos = produtos.slice(0, 10)
        }
        if (pagina == 2) {
            produtos = produtos.slice(10, 20)
        }
        if (pagina == 3) {
            produtos = produtos.slice(20, 30)
        }
        res.status(200).json(produtos);

    } catch (error) {
        console.error("erro capiturado", error);
        res.status(500).send("erro interno no servidor");
    }
})

app.listen(PORT, () => {
    console.log(`Servidor está rodando em HTTP://localhost:${PORT}`);
})