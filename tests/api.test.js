const { test } = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");

const BASE_URL = "http://localhost:3000/api";

// Função auxiliar para realizar requisições
async function requisicao(rota, metodo = "GET", dados) {
  const resposta = await fetch(`${BASE_URL}${rota}`, {
    method: metodo,
    headers: {
      "Content-Type": "application/json"
    },
    body: dados === undefined
      ? undefined
      : JSON.stringify(dados)
  });

  const corpo = await resposta.json();

  return {
    status: resposta.status,
    corpo
  };
}

// Verificar se a senha não foi exposta
function verificarDadosUsuario(usuario) {
  assert.ok(usuario);
  assert.equal("senha" in usuario, false);
}

// Testes de integração da API EcoWeb
test("Testes de integração da API EcoWeb", async (t) => {
  const email = `teste-${randomUUID()}@ecoweb.com`;
  const senha = "EcoWeb123";

  let usuarioId;
  let conteudoId;
  let acaoId;

  await t.test("01 - Cadastrar usuário (201)", async () => {
    const resposta = await requisicao("/usuarios", "POST", {
      nome: "Teste Automatizado EcoWeb",
      email,
      senha
    });

    assert.equal(resposta.status, 201);
    verificarDadosUsuario(resposta.corpo.usuario);

    usuarioId = resposta.corpo.usuario.id;

    assert.ok(Number.isInteger(usuarioId));
  });

  await t.test("02 - Listar usuários (200)", async () => {
    const resposta = await requisicao("/usuarios");

    assert.equal(resposta.status, 200);
    assert.ok(Array.isArray(resposta.corpo));

    assert.ok(
      resposta.corpo.some(usuario => usuario.id === usuarioId)
    );

    resposta.corpo.forEach(verificarDadosUsuario);
  });

  await t.test("03 - Buscar usuário por ID (200)", async () => {
    const resposta = await requisicao(`/usuarios/${usuarioId}`);

    assert.equal(resposta.status, 200);
    assert.equal(resposta.corpo.id, usuarioId);
    verificarDadosUsuario(resposta.corpo);
  });

  await t.test("04 - Realizar login (200)", async () => {
    const resposta = await requisicao("/login", "POST", {
      email,
      senha
    });

    assert.equal(resposta.status, 200);
    assert.equal(resposta.corpo.usuario.id, usuarioId);
    verificarDadosUsuario(resposta.corpo.usuario);
  });

  await t.test("05 - Cadastrar conteúdo (201)", async () => {
    const resposta = await requisicao("/conteudos", "POST", {
      titulo: "Educação ambiental - Teste",
      descricao: "Conteúdo criado pelo teste automatizado.",
      usuarioId
    });

    assert.equal(resposta.status, 201);

    conteudoId = resposta.corpo.conteudo.id;

    assert.ok(Number.isInteger(conteudoId));
  });

  await t.test("06 - Listar conteúdos (200)", async () => {
    const resposta = await requisicao("/conteudos");

    assert.equal(resposta.status, 200);
    assert.ok(Array.isArray(resposta.corpo));

    assert.ok(
      resposta.corpo.some(conteudo => conteudo.id === conteudoId)
    );
  });

  await t.test("07 - Buscar conteúdo por ID (200)", async () => {
    const resposta = await requisicao(`/conteudos/${conteudoId}`);

    assert.equal(resposta.status, 200);
    assert.equal(resposta.corpo.id, conteudoId);
  });

  await t.test("08 - Registrar ação sustentável (201)", async () => {
    const resposta = await requisicao("/acoes", "POST", {
      descricao: "Plantio de árvores - Teste automatizado",
      impactoAmbiental: "Alto",
      usuarioId
    });

    assert.equal(resposta.status, 201);

    acaoId = resposta.corpo.acao.id;

    assert.ok(Number.isInteger(acaoId));
  });

  await t.test("09 - Listar ações sustentáveis (200)", async () => {
    const resposta = await requisicao("/acoes");

    assert.equal(resposta.status, 200);
    assert.ok(Array.isArray(resposta.corpo));

    assert.ok(
      resposta.corpo.some(acao => acao.id === acaoId)
    );
  });

  await t.test("10 - Cadastro sem dados obrigatórios (400)", async () => {
    const resposta = await requisicao("/usuarios", "POST", {});

    assert.equal(resposta.status, 400);
    assert.equal(typeof resposta.corpo.mensagem, "string");
  });

  await t.test("11 - Email duplicado (409)", async () => {
    const resposta = await requisicao("/usuarios", "POST", {
      nome: "Usuário duplicado",
      email,
      senha
    });

    assert.equal(resposta.status, 409);
    assert.equal(
      resposta.corpo.mensagem,
      "Este email já está cadastrado."
    );
  });

  await t.test("12 - Login com senha incorreta (401)", async () => {
    const resposta = await requisicao("/login", "POST", {
      email,
      senha: "SenhaIncorreta123"
    });

    assert.equal(resposta.status, 401);
    assert.equal(
      resposta.corpo.mensagem,
      "Email ou senha inválidos."
    );
  });

  await t.test("13 - Login sem senha (400)", async () => {
    const resposta = await requisicao("/login", "POST", {
      email
    });

    assert.equal(resposta.status, 400);
    assert.equal(typeof resposta.corpo.mensagem, "string");
  });

  await t.test("14 - Conteúdo sem dados obrigatórios (400)", async () => {
    const resposta = await requisicao("/conteudos", "POST", {});

    assert.equal(resposta.status, 400);
    assert.equal(typeof resposta.corpo.mensagem, "string");
  });

  await t.test("15 - Ação sem dados obrigatórios (400)", async () => {
    const resposta = await requisicao("/acoes", "POST", {});

    assert.equal(resposta.status, 400);
    assert.equal(typeof resposta.corpo.mensagem, "string");
  });

  await t.test("16 - ID de usuário inválido (400)", async () => {
    const resposta = await requisicao("/usuarios/0");

    assert.equal(resposta.status, 400);
    assert.equal(typeof resposta.corpo.mensagem, "string");
  });

  await t.test("17 - ID de conteúdo inválido (400)", async () => {
    const resposta = await requisicao("/conteudos/0");

    assert.equal(resposta.status, 400);
    assert.equal(typeof resposta.corpo.mensagem, "string");
  });

  await t.test("18 - Rota inexistente (404)", async () => {
    const resposta = await requisicao("/rota-inexistente");

    assert.equal(resposta.status, 404);
    assert.equal(
      resposta.corpo.mensagem,
      "Rota não encontrada."
    );
  });

  await t.test("19 - JSON inválido (400)", async () => {
    const resposta = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: '{"email":'
    });

    const corpo = await resposta.json();

    assert.equal(resposta.status, 400);
    assert.equal(
      corpo.mensagem,
      "JSON inválido. Verifique os dados enviados."
    );
  });
});