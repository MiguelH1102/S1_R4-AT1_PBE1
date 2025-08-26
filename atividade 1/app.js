const express = require("express");
const app = express();
const PORT = 8081;

app.get("/soma/:num1/:num2/", (req,res)=>{
    try {
        const {num1} = req.params
        const {num2} = req.params
        if (num1, num2 == undefined ||num1, num2 == "" || isNaN(num1 || num2)){
            return res.status(400).send(`Campos obrigatorios não escritos`)
        }
        const resultado = parseFloat (num1) + parseFloat(num2)
        res.send(`O resultado é de ${resultado}`)
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
});
app.get("/subtracao/:num1/:num2/", (req,res)=>{
    try {
        const {num1} = req.params
        const {num2} = req.params
        if (num1, num2 == undefined ||num1, num2 == "" || isNaN(num1 || num2)){
            return res.status(400).send(`Campos obrigatorios não escritos`)
        }
        const resultado = parseFloat (num1) - parseFloat(num2)
        res.send(`O resultado é de ${resultado}`)
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
});
app.get("/mutiplicacao/:num1/:num2/", (req,res)=>{
    try {
        const {num1} = req.params
        const {num2} = req.params
        if (num1, num2 == undefined ||num1, num2 == "" || isNaN(num1 || num2)){
            return res.status(400).send(`Campos obrigatorios não escritos`)
        }
        const resultado = parseFloat (num1) * parseFloat(num2)
        res.send(`O resultado é de ${resultado}`)
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
});
app.get("/divisao/:num1/:num2/", (req,res)=>{
    try {
        const {num1} = req.params
        const {num2} = req.params
        if (num1, num2 == undefined ||num1, num2 == "" || isNaN(num1 || num2)){
            return res.status(400).send(`Campos obrigatorios não escritos`)
        }
        const resultado = parseFloat (num1) / parseFloat(num2)
        res.send(`O resultado é de ${resultado}`)
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);   
});