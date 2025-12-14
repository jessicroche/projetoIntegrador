const express = require("express");
const passport = require("passport");
const authService = require("../services/auth-service");

const authRouter = express.Router();

authRouter.post(
	"/login",
	passport.authenticate("local", { session: false }),
	(req, res) => {
		const token = authService.gerarToken(req.body.username); // cria o token JWT

		res.json({ message: "Login successful", token: token });
	},
);

authRouter.post("/logout", function (req, res, next) {
	req.logout(function (err) {
		if (err) {
			return next(err);
		}
		res.redirect("/");
	});
});

authRouter.post("/novoUsuario", async (req, res) => {
    try {
        await authService.criarNovoUsuario({
            email: req.body.email,  // add porque tava com problema pra puxar os dados nao sei porque
            senha: req.body.senha, 
            nome: req.body.nome,
            tipo_usuario: req.body.tipo_usuario
        });
        console.log("Usuário inserido com sucesso");
        res.sendStatus(200);
    } catch (error) {
        console.error("Erro no controller:", error);
        res.status(400).json({ message: error.message });
    }
});

module.exports = authRouter;

