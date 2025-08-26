const express = require("express");
const app = express();
const PORT = 8081;

app.get("/ano/:ano/", (req, res)=>{
    try {
        const {ano} = req.params;
      
      if (ano == undefined || ano == "") {
        return res.status(400).send(`Campos obrigatorios não preenchidos!`)

    }
    let resultado = ano % 4;
    if(resultado == 0){
        res.status(200).send(`Esse ano é bissexto`)
    }else{
        res.status(200).send(`Esse ano não é bissexto`)
    }
    } catch (error) {
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
      
    }
});


app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);   
});