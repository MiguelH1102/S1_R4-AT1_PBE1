const express = require("express");
const app = express();
const PORT = 8081;

app.get("/IMC", (req, res) => {
    try 
{
        const { peso, altura } = req.query;

        if (peso == undefined || peso == "" || isNaN(peso) || altura == undefined || altura == "" || isNaN(altura)) {
            return res.status(400).send("Peso ou altura inválidos");
        }

        const pesoImc = parseFloat(peso);
        const alturaImc = parseFloat(altura);
        const imc = pesoImc / (alturaImc * alturaImc);

        if (imc < 18.5) {

            return res.status(200).send(`Seu IMC é ${imc.toFixed(2)}, você esta abaixo do peso`);
        } else 
        if (imc >= 18.5 && imc < 24.9) {

            return res.status(200).send(`Seu IMC é ${imc.toFixed(2)}, você esta com o peso normal`);
        } 
        if (imc >= 25 && imc < 29.9) {

            return res.status(200).send(`Seu IMC é ${imc.toFixed(2)}, você esta com sobrepeso`);
        } 
        if(imc > 30) {

            return res.status(200).send(`Seu IMC é ${imc.toFixed(2)}, você esta com obesidade`);
        }
    } catch (error) {

        console.error("Erro ao processar a requisição:", error);
        res.status(500).send("Erro interno do servidor");
        
    }
});

app.listen(PORT, () => {
    console.log("Servidor rodando em http://localhost:${PORT}");
});