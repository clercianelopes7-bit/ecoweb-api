const prisma = require("../prisma");
const { compararSenha } = require("../utils/senhaUtils");
const { validarDadosLogin } = require("../utils/authValidator");

async function autenticarUsuario(dados) {
  // Validar e normalizar os dados de login
  const { email, senha } = validarDadosLogin(dados);

  // Buscar o usuário pelo email
  const usuario = await prisma.usuario.findUnique({
    where: { email }
  });

  // Verificar as credenciais
  if (!usuario || !(await compararSenha(senha, usuario.senha))) {
    const erro = new Error("Email ou senha inválidos.");
    erro.status = 401;
    throw erro;
  }

  // Retornar somente os dados permitidos
  return {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    tipo: usuario.tipo
  };
}

module.exports = { autenticarUsuario };