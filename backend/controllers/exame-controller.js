const express = require("express");
const exameService = require("../services/exame-service");
const authService = require("../services/auth-service");

const exameRouter = express.Router();

exameRouter.post(
    "/", 
    authService.requireJWTAuth, 
    exameService.criaExame 
);

exameRouter.get(
	"/todos",
	authService.requireJWTAuth, 
	exameService.retornaTodosExame,
);

exameRouter.get(
	"/:id",
	authService.requireJWTAuth,
	exameService.retornaExamePorId,
);

exameRouter.put(
    "/:id", 
    authService.requireJWTAuth, 
    exameService.atualizaExame
);

exameRouter.delete(
	"/:id",
	authService.requireJWTAuth,
	exameService.deletaExame,
);

module.exports = exameRouter;