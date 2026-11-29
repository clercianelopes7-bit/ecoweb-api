// Middleware para tratamento centralizado de erros
function errorHandler(erro, req, res, next) {
  if (res.headersSent) {
    return next(erro);
  }

  // Tratar requisições com JSON inválido
  if (erro.type === "entity.parse.failed") {
    return res.status(400).json({
      mensagem: "JSON inválido. Verifique os dados enviados."
    });
  }

  // Identificar o código HTTP do erro
  const codigo = erro.status || erro.statusCode;

  const status =
    Number.isInteger(codigo) && codigo >= 400 && codigo <= 599
      ? codigo
      : 500;

  // Registrar erros internos no servidor
  if (status >= 500) {
    console.error("Erro interno:", erro.message);
  }

  // Padronizar a resposta de erro
  return res.status(status).json({
    mensagem:
      status >= 500
        ? "Erro interno do servidor."
        : erro.message || "Não foi possível processar a solicitação."
  });
}

// Middleware para rotas inexistentes
function rotaNaoEncontrada(req, res) {
  return res.status(404).json({
    mensagem: "Rota não encontrada."
  });
}

module.exports = {
  errorHandler,
  rotaNaoEncontrada
};