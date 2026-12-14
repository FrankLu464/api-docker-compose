require("dotenv").config()

module.exports = {
  development: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    logging: false,
    dialectOptions: {
      // O MySQL 8 usa caching_sha2_password: sem TLS, o cliente precisa da
      // chave pública RSA do servidor. Aceitamos buscá-la porque a conexão
      // só passa pela máquina local / rede interna do Docker.
      // Em produção, o correto seria usar TLS (opção `ssl`).
      allowPublicKeyRetrieval: true,
    },
  },
}