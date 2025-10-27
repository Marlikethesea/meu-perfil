console.log('Iniciando perfilRoutes...');
const express = require("express");
const router = express.Router();
const perfilController = require("../controllers/perfilControllers");

// Adicionando um middleware para logar as requisições
router.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

router.get("/perfil", (req, res, next) => {
  console.log('Rota /perfil acessada');
  perfilController.getAll(req, res).catch(next);
});

console.log('Rotas configuradas para /perfil');
module.exports = router;