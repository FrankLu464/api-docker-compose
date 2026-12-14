const { Router } = require("express")
const produtoController = require("../controllers/produtoController")

const router = Router()

// Cadastro e consulta
router.post("/produtos", produtoController.cadastrar)
router.get("/produtos", produtoController.listar)
router.get("/produtos/:id", produtoController.buscarPorId)

// Movimentação de estoque
router.patch("/produtos/:id/entrada", produtoController.entrada)
router.patch("/produtos/:id/saida", produtoController.saida)

module.exports = router
