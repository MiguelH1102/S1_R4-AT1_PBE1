const express = require("express");
const app = express();
const PORT = 8081;



app.get("/calculadora/:conta", (req, res)=>{

    try { 
        const {conta} = req.params;
        const {num1} = req.query;
        const {num2} = req.query;
        if (num1 == undefined || num2 == undefined|| num1 == "" || num2 == "") {
            return res.status(400).send(`Campos obrigatorios não preenchidos!`)
    
        }
        let resultado;
        switch (conta) {
            case `soma`:
                resultado = parseFloat(num1) + parseFloat(num2);
                break;
            case `subtracao`:
                resultado = parseFloat(num1) - parseFloat(num2);
                break;    
            case `mutiplicacao`:
                resultado = parseFloat(num1) * parseFloat(num2);
                break;
            case `divisao`:
                resultado = parseFloat(num1) / parseFloat(num2);
                break;
            
                
        }
        res.status(200).send(`O resultado é ${resultado}`)
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);   
});

