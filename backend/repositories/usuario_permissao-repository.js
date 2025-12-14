const model = require("../models");

const obterTodosUsuarioPermissoes = async () => {
	return await model.UsuarioPermissao.findAll({
		include: [
			{
				model: model.Usuario,
			},
			{
				model: model.Permissao,
				as: "Permissao",
			},
		],
	});
};

const obterPermissoesPorUsuario = async (email) => {
	return await model.UsuarioPermissao.findAll({
		where: {
			email: email,
		},
		include: [
			{
				model: model.Permissao,
				as: "Permissao",
			},
		],
	});
};

const obterUsuariosPorPermissao = async (id_permissao) => {
	return await model.UsuarioPermissao.findAll({
		where: {
			id_permissao: id_permissao,
		},
		include: [
			{
				model: model.Usuario,
			},
		],
	});
};

const criarUsuarioPermissao = async (usuarioPermissao) => {
	await model.UsuarioPermissao.create(usuarioPermissao);
	return usuarioPermissao;
};

const deletarUsuarioPermissao = async (usuarioPermissao) => {
	try {
		await model.UsuarioPermissao.destroy({
			where: {
				email: usuarioPermissao.email,
				id_permissao: usuarioPermissao.id_permissao,
			},
		});

		return usuarioPermissao;
	} catch (error) {
		throw error;
	}
};

const verificarPermissaoUsuario = async (email, id_permissao) => {
	const associacao = await model.UsuarioPermissao.findOne({
		where: {
			email: email,
			id_permissao: id_permissao,
		},
	});

	return associacao !== null;
};

module.exports = {
	obterTodosUsuarioPermissoes,
	obterPermissoesPorUsuario,
	obterUsuariosPorPermissao,
	criarUsuarioPermissao,
	deletarUsuarioPermissao,
	verificarPermissaoUsuario,
};
