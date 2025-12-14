const express = require("express");
const pacienteService = require("../services/paciente-service");
const authService = require("../services/auth-service");

const pacienteRouter = express.Router();

pacienteRouter.post("/", authService.requireJWTAuth, pacienteService.criaPaciente);

pacienteRouter.get(
	"/todos",
	...authService.requirePermissao("VISUALIZAR_PACIENTES"),
	pacienteService.retornaTodosPacientes,
);

pacienteRouter.get(
	"/:cpf",
	...authService.requirePermissao("VISUALIZAR_PACIENTES"),
	pacienteService.retornaPacientePorCPF,
);

pacienteRouter.put("/:cpf", authService.requireJWTAuth, pacienteService.atualizaPaciente);

pacienteRouter.delete(
	"/:cpf",
	authService.requireJWTAuth,
	pacienteService.deletaPaciente,
);

pacienteRouter.get(
	"/exemplo/:cpf",
	authService.requireJWTAuth,
	authService.verificarPermissaoMiddleware("VISUALIZAR_PACIENTES"),
	pacienteService.retornaPacientePorCPF,
);

module.exports = pacienteRouter;