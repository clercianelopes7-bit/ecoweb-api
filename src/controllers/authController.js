const authService = require("../services/authService");

async function login(req, res) {
  try {
    const usuario = await authService.autenticarUsuario(req.body);

    return res.status(200).json({
      mensagem: "Login realizado com sucesso!",
      usuario
    });
  } catch (erro) {
    console.error("Erro no login:", erro.message);

    return res.status(erro.status || 500).json({
      mensagem: erro.status
        ? erro.message
        : "Erro interno ao realizar login."
    });
  }
}

module.exports = { login };