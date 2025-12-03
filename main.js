const express = require ('express')
const app = express ()
const PORT = 3000
const lista = ["sofia", "rodrigo", "joaquin", "cuellar"]

app.get("/", (req,res) => {
    res.json(lista)
})

app.get("/:indice", (req,res) => {
    let indice = req.params.indice
    res.json (lista[indice])

})

app.listen(PORT, () => {
    console.log (`Servidor escuchando en el puerto ${PORT}`)
})