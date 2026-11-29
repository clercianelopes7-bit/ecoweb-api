const express = require("express");
const cors = require("cors");

const usuarioRoutes = require("./src/routes/usuarioRoutes");
const conteudoRoutes = require("./src/routes/conteudoRoutes");
const acaoRoutes = require("./src/routes/acaoRoutes");
const authRoutes = require("./src/routes/authRoutes");

const {
  errorHandler,
  rotaNaoEncontrada
} = require("./src/middlewares/errorHandler");

const app = express();
const PORT = 3000;

// Configuração do CORS para integração com o frontend
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

// Permite receber dados em formato JSON
app.use(express.json());

// Rota inicial
app.get("/", (req, res) => {
  res.json({
    mensagem: "EcoWeb API funcionando com sucesso!"
  });
});

// Rota de autenticação
app.use("/api", authRoutes);

// Rotas de usuários
app.use("/api/usuarios", usuarioRoutes);

// Rotas de conteúdos educacionais
app.use("/api/conteudos", conteudoRoutes);

// Rotas de ações sustentáveis
app.use("/api/acoes", acaoRoutes);

// Tratamento de rotas inexistentes
app.use(rotaNaoEncontrada);

// Tratamento centralizado de erros
app.use(errorHandler);

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor EcoWeb rodando em http://localhost:${PORT}`);
});