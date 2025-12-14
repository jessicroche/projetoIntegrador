const passport = require("passport");
const LocalStrategy = require("passport-local");
const JwtStrategy = require("passport-jwt").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const model = require("../models");


const configureLocalStrategy = () => {
	passport.use(
		new LocalStrategy(
			{
				usernameField: "username",
				passwordField: "password",
			},
			async (username, password, done) => {
				try {
					const user = await model.Usuario.findOne({
						where: { email: username },
					});

					if (!user) {
						return done(null, false, { message: "Usuário incorreto." });
					}

					const senhaOk = await bcrypt.compare(password, user.senha);

					if (!senhaOk) {
						return done(null, false, { message: "Senha incorreta." });
					}

					return done(null, user);
				} catch (error) {
					return done(error);
				}
			}
		)
	);
};


const configureJwtStrategy = () => {
	passport.use(
		new JwtStrategy(
			{
				jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
				secretOrKey: "your-secret-key",
			},
			async (payload, done) => {
				try {
					const user = await model.Usuario.findByPk(payload.username);

					if (!user) {
						return done(null, false);
					}

					return done(null, user);
				} catch (error) {
					return done(error, false);
				}
			}
		)
	);
};


const configureSerialization = () => {
	passport.serializeUser((user, cb) => {
		process.nextTick(() => {
			cb(null, {
				email: user.email,
				username: user.email,
			});
		});
	});

	passport.deserializeUser((user, cb) => {
		process.nextTick(() => {
			cb(null, user);
		});
	});
};

const criarNovoUsuario = async ({ email, senha, nome, tipo_usuario }) => {
    
    console.log("DADOS RECEBIDOS NO AUTH-SERVICE:", {
        email,
        senha,
        nome,
        tipo_usuario
    });

    if (!email || !senha) {
        throw new Error("Username e senha são obrigatórios.");
    }

    const saltRounds = 10;
    const hashSenha = bcrypt.hashSync(senha, saltRounds);

    const novoUsuario = await model.Usuario.create({
        email: email,
        nome: nome,
        senha: hashSenha,
        tipo_usuario: tipo_usuario
    });

    const PERMISSOES_PADRAO_POR_TIPO = {
        'PACIENTE': ['VISUALIZAR_CONSULTAS_PROPRIAS', 'VISUALIZAR_EXAMES_PROPRIOS'],
        'MEDICO': ['VISUALIZAR_CONSULTAS_PROPRIAS', 'VISUALIZAR_EXAMES_PROPRIOS', 'GERENCIAR_EXAMES'],
        'FUNCIONARIO': ['VISUALIZAR_PACIENTES', 'VISUALIZAR_MEDICOS', 'VISUALIZAR_CONSULTAS', 'VISUALIZAR_EXAMES', 'GERENCIAR_CONSULTAS', 'VISUALIZAR_FUNCIONARIOS']
    };

    const listaPermissoes = PERMISSOES_PADRAO_POR_TIPO[tipo_usuario];

    if (listaPermissoes && listaPermissoes.length > 0) {
        const usuarioPermissaoService = require("./usuario_permissao-service");
        
        await usuarioPermissaoService.atribuirPermissoesPorDescricao({
            email: email,
            descricoesPermissao: listaPermissoes
        });
    }

    return novoUsuario;
};

const gerarToken = (username) => {
	return jwt.sign({ username }, "your-secret-key", {
		expiresIn: "1h",
	});
};

const requireJWTAuth = passport.authenticate("jwt", { session: false });

const verificarPermissaoPorDescricao = async (email, descricaoPermissao) => {
	const permissao = await model.Permissao.findOne({
		where: { descricao: descricaoPermissao },
	});

	if (!permissao) return false;

	const usuarioPermissao = await model.UsuarioPermissao.findOne({
		where: {
			email,
			id_permissao: permissao.id,
		},
	});

	return !!usuarioPermissao;
};

const obterPermissoesUsuario = async (email) => {
	const permissoes = await model.UsuarioPermissao.findAll({
		where: { email },
		include: [
			{
				model: model.Permissao,
				as: "Permissao",
			},
		],
	});

	return permissoes.map((p) => p.Permissao);
};

const verificarPermissaoMiddleware = (descricaoPermissao) => {
	return async (req, res, next) => {
		if (!req.user) {
			return res.status(401).json({ message: "Usuário não autenticado." });
		}

		const temPermissao = await verificarPermissaoPorDescricao(
			req.user.email,
			descricaoPermissao
		);

		if (!temPermissao) {
			return res.status(403).json({
				message: `Permissão necessária: ${descricaoPermissao}`,
			});
		}

		next();
	};
};

const requirePermissao = (descricaoPermissao) => [
	requireJWTAuth,
	verificarPermissaoMiddleware(descricaoPermissao),
];


module.exports = {
	configureLocalStrategy,
	configureJwtStrategy,
	configureSerialization,
	criarNovoUsuario,
	gerarToken,
	requireJWTAuth,
	verificarPermissaoPorDescricao,
	obterPermissoesUsuario,
	verificarPermissaoMiddleware,
	requirePermissao,
};
