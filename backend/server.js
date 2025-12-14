const express = require("express");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");

const authRouter = require("./controllers/auth-controller");
const consultaRouter = require("./controllers/consulta-controller");
const exameRouter = require("./controllers/exame-controller");
const funcionarioRouter = require("./controllers/funcionario-controller");
const medicoRouter = require("./controllers/medico-controller");
const pacienteRouter = require("./controllers/paciente-controller");
const permissaoRouter = require("./controllers/permissao-controller");
const usuarioPermissaoRouter = require("./controllers/usuario_permissao-controller");
const usuarioRouter = require("./controllers/usuario-controller");
const perfilRouter = require("./controllers/perfil-controller");

const authService = require("./services/auth-service");

const app = express();
app.use(cors());
app.use(express.json());

app.use(
    session({
        secret: "wolf spiders are quite nice",
        resave: false,
        saveUninitialized: false,
        cookie: { secure: false },
    }),
);

app.use(passport.initialize());
app.use(passport.session());

authService.configureLocalStrategy();
authService.configureJwtStrategy();
authService.configureSerialization();

const PORT = 3002;
app.listen(PORT, () => console.log(`Servidor está rodando na porta ${PORT}.`));

app.use("/auth", authRouter);
app.use("/consulta", consultaRouter);
app.use("/exame", exameRouter);
app.use("/funcionario", funcionarioRouter);
app.use("/medico", medicoRouter);
app.use("/paciente", pacienteRouter);
app.use("/permissao", permissaoRouter);
app.use("/usuario_permissao", usuarioPermissaoRouter);
app.use("/usuario", usuarioRouter);
app.use("/perfil", perfilRouter);