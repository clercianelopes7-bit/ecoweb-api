const bcrypt = require("bcryptjs");

const SALT_ROUNDS = 10;

// Gerar o hash da senha
async function gerarHashSenha(senha) {
  return await bcrypt.hash(senha, SALT_ROUNDS);
}

// Comparar a senha informada com o hash armazenado
async function compararSenha(senha, hash) {
  return await bcrypt.compare(senha, hash);
}

module.exports = {
  gerarHashSenha,
  compararSenha
};