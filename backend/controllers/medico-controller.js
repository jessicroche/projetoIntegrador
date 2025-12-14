const express = require("express");
const medicoService = require("../services/medico-service");
const authService = require("../services/auth-service");

const medicoRouter = express.Router();

medicoRouter.post("/", authService.requireJWTAuth, medicoService.criaMedico);

medicoRouter.get(
    "/todos",
    ...authService.requirePermissao("VISUALIZAR_MEDICOS"),
    medicoService.retornaTodosMedicos,
);

medicoRouter.get(
    "/:crm",
    ...authService.requirePermissao("VISUALIZAR_MEDICOS"),
    medicoService.retornaMedicoPorCRM,
);

medicoRouter.put("/:crm", authService.requireJWTAuth, medicoService.atualizaMedico);

medicoRouter.delete(
    "/:crm",
    authService.requireJWTAuth,
    medicoService.deletaMedico,
);

medicoRouter.get(
    "/exemplo/:crm",
    authService.requireJWTAuth,
    authService.verificarPermissaoMiddleware("VISUALIZAR_MEDICOS"),
    medicoService.retornaMedicoPorCRM,
);

module.exports = medicoRouter;