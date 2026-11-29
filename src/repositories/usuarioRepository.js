const prisma = require("../prisma");

// Cadastrar um usuário
async function criarUsuario(dados) {
  return await prisma.usuario.create({
    data: dados,
    select: {
      id: true,
      nome: true,
      email: true,
      tipo: true
    }
  });
}

// Listar todos os usuários
async function listarUsuarios() {
  return await prisma.usuario.findMany({
    select: {
      id: true,
      nome: true,
      email: true,
      tipo: true
    }
  });
}

// Buscar um usuário pelo ID
async function buscarUsuarioPorId(id) {
  return await prisma.usuario.findUnique({
    where: { id },
    select: {
      id: true,
      nome: true,
      email: true,
      tipo: true
    }
  });
}

// Buscar um usuário para autenticação
async function buscarUsuarioParaAutenticacao(email) {
  return await prisma.usuario.findUnique({
    where: { email },
    select: {
      id: true,
      nome: true,
      email: true,
      tipo: true,
      senha: true
    }
  });
}

module.exports = {
  criarUsuario,
  listarUsuarios,
  buscarUsuarioPorId,
  buscarUsuarioParaAutenticacao
};