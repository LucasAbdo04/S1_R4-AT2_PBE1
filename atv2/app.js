const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => {
    try {

        const { nomeUsuario } = req.query;

        const dados = fs.readFileSync("./usuarios.json", "utf-8");

        let usuarios = JSON.parse(dados);

        if (nomeUsuario) {

            usuarios = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nomeUsuario.toLowerCase()));

        }

        res.status(200).json(usuarios);

    } catch (error) {
        console.error("Erro capiturado", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP: localhost: ${ PORT }`);
});