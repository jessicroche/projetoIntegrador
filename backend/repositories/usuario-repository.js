const model = require("../models");

const obterTodosUsuarios = async () => {
	return await model.Usuario.findAll();
};

const obterUsuarioPorEmail = async (usuario) => {
	return await model.Usuario.findByPk(usuario.email);
};

const obterUsuarioComPermissoes = async (usuario) => {
	return await model.Usuario.findByPk(usuario.email, {
		include: [
			{
				model: model.Permissao,
				as: "Permissao",
				through: { attributes: [] },
			},
		],
	});
};

const criarUsuario = async (usuario) => {
	await model.Usuario.create(usuario);
	return usuario;
};

const atualizarUsuario = async (usuario) => {
	try {
		await model.Usuario.update(usuario, { where: { email: usuario.email } });

		return await model.Usuario.findByPk(usuario.email);
	} catch (error) {
		throw error;
	}
};

const deletarUsuario = async (usuario) => {
	try {
		await model.Usuario.destroy({ where: { email: usuario.email } });
		return usuario;
	} catch (error) {
		throw error;
	}
};

module.exports = {
	obterTodosUsuarios,
	obterUsuarioPorEmail,
	obterUsuarioComPermissoes,
	criarUsuario,
	atualizarUsuario,
	deletarUsuario,
};
