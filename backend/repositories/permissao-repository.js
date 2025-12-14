const model = require("../models");

const obterTodasPermissoes = async () => {
	return await model.Permissao.findAll();
};

const obterPermissaoPorId = async (permissao) => {
	return await model.Permissoes.findByPk(permissao.id);
};

const criarPermissao = async (permissao) => {
	await model.Permissoes.create(permissao);
	return permissao;
};

const atualizarPermissao = async (permissao) => {
	try {
		await model.Permissoes.update(permissao, { where: { id: permissao.id } });

		return await model.Permissoes.findByPk(permissao.id);
	} catch (error) {
		throw error;
	}
};

const deletarPermissao = async (permissao) => {
	try {
		await model.Permissoes.destroy({ where: { id: permissao.id } });
		return permissao;
	} catch (error) {
		throw error;
	}
};

module.exports = {
	obterTodasPermissoes,
	obterPermissaoPorId,
	criarPermissao,
	atualizarPermissao,
	deletarPermissao,
};
