const express = require("express");
const perfilService = require("../services/perfil-service");
const authService = require("../services/auth-service");

const perfilRouter = express.Router();

perfilRouter.get(
    "/", 
    authService.requireJWTAuth, 
    perfilService.obterPerfilLogado
);

perfilRouter.put(
    "/", 
    authService.requireJWTAuth, 
    perfilService.atualizarPerfilLogado
);

module.exports = perfilRouter;