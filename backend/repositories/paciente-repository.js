const { Op } = require("sequelize");
const model = require("../models");

const obterTodasPaciente = async (filtros = {}) => {
    const options = {
        where: {},
        order: []
    };

    if (filtros.nome) {
        options.where.nome = { [Op.iLike]: `%${filtros.nome}%` };
    }
    
    if (filtros.cpf) {
        options.where.cpf = filtros.cpf;
    }

    if (filtros.ordenarPor) {
        const direcao = filtros.ordemDirecao === 'DESC' ? 'DESC' : 'ASC';
        options.order.push([filtros.ordenarPor, direcao]);
    } else {
        options.order.push(['nome', 'ASC']);
    }

    return await model.Paciente.findAll(options);
};

const obterPacientePorCPF = async (cpf) => {
    return await model.Paciente.findByPk(cpf);
};

const criarPaciente = async (paciente) => {
    await model.Paciente.create(paciente);
    return paciente;
};

const atualizarPaciente = async (paciente) => {
    try {
        await model.Paciente.update(paciente, { where: { cpf: paciente.cpf } });

        return await model.Paciente.findByPk(paciente.cpf);
    } catch (error) {
        throw error;
    }
};

const deletarPaciente = async (cpf) => {
    try {
        await model.Paciente.destroy({ where: { cpf: cpf } });
        return cpf;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    obterTodasPaciente,
    obterPacientePorCPF,
    criarPaciente,
    atualizarPaciente,
    deletarPaciente,
};