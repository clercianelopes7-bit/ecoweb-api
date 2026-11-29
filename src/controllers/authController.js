const authService = require("../services/authService");

async function login(req, res, next) {
  try {
    const usuario = await authService.autenticarUsuario(req.body);

    return res.status(200).json({
      mensagem: "Login realizado com sucesso!",
      usuario
    });
  } catch (erro) {
    return next(erro);
  }
}

module.exports = { login };