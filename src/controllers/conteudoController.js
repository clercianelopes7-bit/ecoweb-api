const conteudoService = require("../services/conteudoService");

// Cadastrar conteúdo educacional
async function cadastrar(req, res, next) {
  try {
    const conteudo = await conteudoService.cadastrarConteudo(req.body);

    return res.status(201).json({
      mensagem: "Conteúdo cadastrado com sucesso!",
      conteudo
    });
  } catch (erro) {
    return next(erro);
  }
}

// Listar conteúdos educacionais
async function listar(req, res, next) {
  try {
    const conteudos = await conteudoService.listarConteudos();

    return res.status(200).json(conteudos);
  } catch (erro) {
    return next(erro);
  }
}

// Buscar conteúdo pelo ID
async function buscarPorId(req, res, next) {
  try {
    const conteudo = await conteudoService.buscarConteudoPorId(req.params.id);

    return res.status(200).json(conteudo);
  } catch (erro) {
    return next(erro);
  }
}

module.exports = {
  cadastrar,
  listar,
  buscarPorId
};