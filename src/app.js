const express = require("express")
const app = express()
const routes = require("./routes/produtoRoutes")

app.use(express.json())
app.use(routes)

// Qualquer requisição que não casou com nenhuma rota acima cai aqui
app.use((req, res) => {
  res.status(404).json({ message: "Rota não encontrada" })
})

module.exports = app