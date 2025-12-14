const express = require("express");
const funcionarioService = require("../services/funcionario-service");
const authService = require("../services/auth-service");

const funcionarioRouter = express.Router();

funcionarioRouter.post("/", authService.requireJWTAuth, funcionarioService.criaFuncionario);

funcionarioRouter.get(
    "/todos",
    ...authService.requirePermissao("VISUALIZAR_FUNCIONARIOS"),
    funcionarioService.retornaTodosFuncionarios,
);

funcionarioRouter.get(
    "/:cpf",
    ...authService.requirePermissao("VISUALIZAR_FUNCIONARIOS"),
    funcionarioService.retornaFuncionarioPorCPF,
);

funcionarioRouter.put("/:cpf", authService.requireJWTAuth, funcionarioService.atualizaFuncionario);

funcionarioRouter.delete(
    "/:cpf",
    authService.requireJWTAuth,
    funcionarioService.deletaFuncionario,
);

funcionarioRouter.get(
    "/exemplo/:cpf",
    authService.requireJWTAuth,
    authService.verificarPermissaoMiddleware("VISUALIZAR_FUNCIONARIOS"),
    funcionarioService.retornaFuncionarioPorCPF,
);

module.exports = funcionarioRouter;