console.log('Iniciando aplicação...');
const express = require("express");
const app = express();
const perfilRoutes = require("./src/routes/perfilRoutes");
const sequelize = require("./src/config/database");

console.log('Carregando middlewares...');
// Middleware
app.use(express.json());

// Log de todas as requisições
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

console.log('Configurando rotas...');
// Routes com prefixo /api
app.use("/api", perfilRoutes);

// Rota de teste
app.get("/", (req, res) => {
  console.log('Rota raiz acessada');
  res.send("API está funcionando! Acesse /api/perfil para ver os perfis.");
});

// Middleware de erro
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({ 
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV !== 'production' ? err.message : undefined
  });
});

console.log('Testando conexão com o banco...');
// Test DB Connection
sequelize
  .authenticate()
  .then(() => {
    console.log(" Conexão com o banco estabelecida com sucesso!");
    
    // Sincronizar modelos com o banco de dados
    return sequelize.sync({ force: false });
  })
  .then(() => {
    console.log(' Modelos sincronizados com o banco de dados');
    
    const PORT = process.env.PORT || 3001;
    app.listen(PORT, () => {
      console.log(` Servidor rodando em http://localhost:${PORT}`);
      console.log(` Acesse: http://localhost:${PORT}/api/perfil`);
    });
  })
  .catch((err) => {
    console.error(" Erro ao conectar com o banco:", err);
    process.exit(1);
  });

console.log('Configuração do servidor concluída');