const { Produto } = require("../models")

// Erros de validação do Sequelize (ex.: campo obrigatório faltando, preço negativo)
// são culpa de quem enviou os dados → 400. Qualquer outro erro é nosso → 500.
function tratarErro(res, error) {
  if (error.name === "SequelizeValidationError") {
    return res.status(400).json({
      message: "Dados inválidos",
      erros: error.errors.map((e) => e.message),
    })
  }

  console.log(error)
  return res.status(500).json({ message: "Erro de servidor" })
}

// Lê a quantidade do body e garante que é um número inteiro maior que zero
function lerQuantidade(req) {
  const quantidade = Number(req.body.quantidade)
  return Number.isInteger(quantidade) && quantidade > 0 ? quantidade : null
}

// POST /produtos
exports.cadastrar = async (req, res) => {
  try {
    const { descricao, quantidade, preco } = req.body
    const produto = await Produto.create({ descricao, quantidade, preco })

    res.status(201).json(produto)
  } catch (error) {
    tratarErro(res, error)
  }
}

// GET /produtos
exports.listar = async (req, res) => {
  try {
    const produtos = await Produto.findAll({ order: [["id", "ASC"]] })

    res.status(200).json(produtos)
  } catch (error) {
    tratarErro(res, error)
  }
}

// GET /produtos/:id
exports.buscarPorId = async (req, res) => {
  try {
    const produto = await Produto.findByPk(req.params.id)

    if (!produto) {
      return res.status(404).json({ message: "Produto não encontrado" })
    }

    res.status(200).json(produto)
  } catch (error) {
    tratarErro(res, error)
  }
}

// PATCH /produtos/:id/entrada   body: { "quantidade": 10 }
exports.entrada = async (req, res) => {
  try {
    const quantidade = lerQuantidade(req)
    if (!quantidade) {
      return res.status(400).json({ message: "Informe uma quantidade inteira maior que zero" })
    }

    const produto = await Produto.findByPk(req.params.id)
    if (!produto) {
      return res.status(404).json({ message: "Produto não encontrado" })
    }

    produto.quantidade += quantidade
    await produto.save()

    res.status(200).json(produto)
  } catch (error) {
    tratarErro(res, error)
  }
}

// PATCH /produtos/:id/saida   body: { "quantidade": 3 }
exports.saida = async (req, res) => {
  try {
    const quantidade = lerQuantidade(req)
    if (!quantidade) {
      return res.status(400).json({ message: "Informe uma quantidade inteira maior que zero" })
    }

    const produto = await Produto.findByPk(req.params.id)
    if (!produto) {
      return res.status(404).json({ message: "Produto não encontrado" })
    }

    if (quantidade > produto.quantidade) {
      return res.status(400).json({
        message: "Estoque insuficiente",
        disponivel: produto.quantidade,
      })
    }

    produto.quantidade -= quantidade
    await produto.save()

    res.status(200).json(produto)
  } catch (error) {
    tratarErro(res, error)
  }
}
