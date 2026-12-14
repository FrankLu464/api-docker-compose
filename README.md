# Sistema de Estoque: API Node.js + MySQL com Docker Compose

API REST para cadastro e controle de estoque de produtos, feita com **Node.js (Express)**, **Sequelize** e **MySQL**, executada com **Docker Compose**.

## Tecnologias

- Node.js 24 + Express 5
- Sequelize (ORM) + Sequelize CLI (migrations)
- MySQL 8.0
- Docker e Docker Compose

## Estrutura

```
├── Dockerfile               # imagem da API
├── docker-compose.yml       # serviços api + db, rede e volume
├── .sequelizerc             # caminhos usados pelo Sequelize CLI
└── src/
    ├── app.js               # configuração do Express
    ├── server.js            # inicialização do servidor
    ├── config/database.js   # configuração de conexão (lida das variáveis de ambiente)
    ├── database/migrations/ # criação da tabela Produtos
    ├── models/              # model Produto
    ├── controllers/         # regras de negócio
    └── routes/              # definição das rotas
```

## Como executar com Docker

Pré-requisito: Docker Desktop instalado e **em execução**.

```bash
docker compose up --build
```

O que acontece:

1. O serviço **db** sobe o MySQL e cria o banco `sistema_estoque`.
2. O serviço **api** espera o banco ficar saudável (healthcheck), roda as **migrations** (criando a tabela `Produtos`) e inicia a API.

A API fica disponível em **http://localhost:3000**.

Para parar:

```bash
docker compose down      # para os containers e mantém os dados
docker compose down -v   # para os containers e APAGA os dados do banco
```

## Docker Compose

| Recurso | Nome | Função |
|---|---|---|
| Serviço | `api` | Aplicação Node.js, construída a partir do `Dockerfile` |
| Serviço | `db` | Banco de dados MySQL 8.0 |
| Rede | `rede_estoque` | Comunicação entre os containers. A API acessa o banco pelo host `db`. |
| Volume | `dados_mysql` | Persistência dos dados do MySQL em `/var/lib/mysql` |

O MySQL também fica acessível pelo computador na porta **3307** (ex.: MySQL Workbench em `127.0.0.1:3307`, usuário `root`, senha `root`).

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/produtos` | Cadastra um produto |
| GET | `/produtos` | Lista todos os produtos |
| GET | `/produtos/:id` | Consulta um produto pelo id |
| PATCH | `/produtos/:id/entrada` | Adiciona quantidade ao estoque |
| PATCH | `/produtos/:id/saida` | Retira quantidade do estoque (não permite estoque negativo) |

### Exemplos

**Cadastrar**: `POST /produtos`

```json
{ "descricao": "Teclado", "quantidade": 10, "preco": 149.90 }
```

Resposta `201 Created`:

```json
{ "id": 1, "descricao": "Teclado", "quantidade": 10, "preco": 149.9, "createdAt": "...", "updatedAt": "..." }
```

**Entrada / saída de estoque**: `PATCH /produtos/1/entrada` ou `PATCH /produtos/1/saida`

```json
{ "quantidade": 3 }
```

### Respostas de erro

| Status | Quando |
|---|---|
| 400 | Dados inválidos (campo obrigatório ausente, valor negativo) ou estoque insuficiente |
| 404 | Produto ou rota não encontrados |
| 500 | Erro interno do servidor |

## Executar sem Docker (desenvolvimento)

Com o banco rodando (`docker compose up -d db`):

```bash
cp .env.example .env
npm install
npm run migrate
npm run dev
```
