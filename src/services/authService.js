const prisma = require("../prisma");
const { compararSenha } = require("../utils/senhaUtils");

async function autenticarUsuario(dados) {
  const { email, senha } = dados || {};

  // Validar os dados recebidos
  if (
    typeof email !== "string" ||
    typeof senha !== "string" ||
    !email.trim() ||
    !senha
  ) {
    const erro = new Error("Email e senha são obrigatórios.");
    erro.status = 400;
    throw erro;
  }

  if (Buffer.byteLength(senha, "utf8") > 72) {
    const erro = new Error("A senha deve ter no máximo 72 bytes.");
    erro.status = 400;
    throw erro;
  }

  const emailNormalizado = email.trim().toLowerCase();

  // Buscar o usuário pelo email
  const usuario = await prisma.usuario.findUnique({
    where: { email: emailNormalizado }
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