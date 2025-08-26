const express = require("express");
const app = express();
const PORT = 8081;

app.get("saudacao/:nome", (req, res)=>{
    try {
        const {nome} = req.params;
        const {hora} = req.query;

        if (hora == undefined || hora == "" || isNaN(hora)) {
            return res.status(400).send("Hora inválida");
        }
        const horaInt = parseInt(hora);
        let saudacao;
        if (horaInt >= 0 && horaInt < 12) {
            saudacao = "Bom dia";
        } else if (horaInt >= 12 && horaInt < 18) {
            saudacao = "Boa tarde";
        } else if (horaInt >= 18 && horaInt < 24) {
            saudacao = "Boa noite";
        } else {
            return res.status(400).send("Hora inválida");
        }
        res.status(200).send(<h1>${saudacao}, ${nome}!</h1>);
        
        
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
})
app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);   
});