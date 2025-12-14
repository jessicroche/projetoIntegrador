const model = require("../models");

const obterTodasFuncionario = async () => {
    return await model.Funcionario.findAll();
};

const obterFuncionarioPorCPF = async (cpf) => {
    return await model.Funcionario.findByPk(cpf);
};

const criarFuncionario = async (funcionario) => {
    await model.Funcionario.create(funcionario);
    return funcionario;
};

const atualizarFuncionario = async (funcionario) => {
    try {
        await model.Funcionario.update(funcionario, { where: { cpf: funcionario.cpf } });

        return await model.Funcionario.findByPk(funcionario.cpf);
    } catch (error) {
        throw error;
    }
};

const deletarFuncionario = async (cpf) => {
    try {
        await model.Funcionario.destroy({ where: { cpf: cpf } });
        return cpf;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    obterTodasFuncionario,
    obterFuncionarioPorCPF,
    criarFuncionario,
    atualizarFuncionario,
    deletarFuncionario,
};