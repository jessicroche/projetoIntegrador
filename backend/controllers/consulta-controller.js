const express = require("express");
const consultaService = require("../services/consulta-service");
const authService = require("../services/auth-service");

const consultaRouter = express.Router();

consultaRouter.post(
    "/", 
    authService.requireJWTAuth, 
    consultaService.criaConsulta
);

consultaRouter.get(
	"/todas",
);

consultaRouter.get(
	"/:id",
	authService.requireJWTAuth,
	consultaService.retornaConsultaPorId,
);

consultaRouter.put(
    "/:id", 
    authService.requireJWTAuth, 
    consultaService.atualizaConsulta
);

consultaRouter.delete(
	"/:id",
	authService.requireJWTAuth,
	consultaService.deletaConsulta,
);

module.exports = consultaRouter;