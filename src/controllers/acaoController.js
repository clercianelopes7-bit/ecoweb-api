const acaoService = require("../services/acaoService");

// Registrar uma ação sustentável
async function cadastrar(req, res, next) {
  try {
    const acao = await acaoService.cadastrarAcao(req.body);

    return res.status(201).json({
      mensagem: "Ação sustentável registrada com sucesso!",
      acao
    });
  } catch (erro) {
    return next(erro);
  }
}

// Listar as ações sustentáveis
async function listar(req, res, next) {
  try {
    const acoes = await acaoService.listarAcoes();

    return res.status(200).json(acoes);
  } catch (erro) {
    return next(erro);
  }
}

module.exports = {
  cadastrar,
  listar
};