const usuarioService = require("../services/usuarioService");

// Cadastrar um novo usuário
async function cadastrar(req, res, next) {
  try {
    const usuario = await usuarioService.cadastrarUsuario(req.body);

    return res.status(201).json({
      mensagem: "Usuário cadastrado com sucesso!",
      usuario
    });
  } catch (erro) {
    return next(erro);
  }
}

// Listar os usuários cadastrados
async function listar(req, res, next) {
  try {
    const usuarios = await usuarioService.listarUsuarios();

    return res.status(200).json(usuarios);
  } catch (erro) {
    return next(erro);
  }
}

// Buscar um usuário pelo ID
async function buscarPorId(req, res, next) {
  try {
    const usuario = await usuarioService.buscarUsuarioPorId(req.params.id);

    return res.status(200).json(usuario);
  } catch (erro) {
    return next(erro);
  }
}

module.exports = {
  cadastrar,
  listar,
  buscarPorId
};