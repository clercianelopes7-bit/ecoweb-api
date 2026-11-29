const usuarioRepository = require("../repositories/usuarioRepository");
const { compararSenha } = require("../utils/senhaUtils");
const { validarDadosLogin } = require("../utils/authValidator");

// Hash auxiliar para reduzir diferenças no tempo de resposta
const HASH_AUXILIAR = "$2b$10$/b.bsE7P8hqwKx0sPJcfo.4c/dKds8noOyXOdLwhIU5UeITaZw/6S";

async function autenticarUsuario(dados) {
  // Validar e normalizar os dados de login
  const { email, senha } = validarDadosLogin(dados);

  // Buscar o usuário pela camada Repository
  const usuario = await usuarioRepository.buscarUsuarioParaAutenticacao(email);

  // Utilizar o hash auxiliar quando o usuário não existir
  const hash = usuario ? usuario.senha : HASH_AUXILIAR;

  // Executar a comparação em ambos os casos
  const senhaValida = await compararSenha(senha, hash);

  // Verificar as credenciais
  if (!usuario || !senhaValida) {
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