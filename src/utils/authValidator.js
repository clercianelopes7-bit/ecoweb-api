function validarDadosLogin(dados) {
  const { email, senha } = dados || {};

  // Validar campos obrigatórios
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

  // Normalizar o email
  const emailNormalizado = email.trim().toLowerCase();

  // Validar o formato do email
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formatoEmail.test(emailNormalizado)) {
    const erro = new Error("Informe um email válido.");
    erro.status = 400;
    throw erro;
  }

  // Validar tamanho mínimo da senha
  if (senha.length < 8) {
    const erro = new Error("A senha deve ter pelo menos 8 caracteres.");
    erro.status = 400;
    throw erro;
  }

  // Validar limite máximo de bytes da senha
  if (Buffer.byteLength(senha, "utf8") > 72) {
    const erro = new Error("A senha deve ter no máximo 72 bytes.");
    erro.status = 400;
    throw erro;
  }

  return {
    email: emailNormalizado,
    senha
  };
}

module.exports = { validarDadosLogin };