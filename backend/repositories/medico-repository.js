const model = require("../models");
const { Op } = require("sequelize");

const obterTodasMedico = async (filtros = {}) => {
    const options = { where: {}, order: [] };

    if (filtros.nome) {
        options.where.nome = { [Op.iLike]: `%${filtros.nome}%` };
    }

    if (filtros.especialidade) {
        options.where.especialidade = { [Op.iLike]: `%${filtros.especialidade}%` };
    }

    if (filtros.ordenarPor) {
        const direcao = filtros.ordemDirecao === 'DESC' ? 'DESC' : 'ASC';
        options.order.push([filtros.ordenarPor, direcao]);
    } else {
        options.order.push(['nome', 'ASC']);
    }

    return await model.Medico.findAll(options);
};


const obterMedicoPorCRM = async (crm) => {
    return await model.Medico.findByPk(crm);
};

const criarMedico = async (medico) => {
    await model.Medico.create(medico);
    return medico;
};

const atualizarMedico = async (medico) => {
    try {
        await model.Medico.update(medico, { where: { crm: medico.crm } });

        return await model.Medico.findByPk(medico.crm);
    } catch (error) {
        throw error;
    }
};

const deletarMedico = async (crm) => {
    try {
        await model.Medico.destroy({ where: { crm: crm } });
        return crm;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    obterTodasMedico,
    obterMedicoPorCRM,
    criarMedico,
    atualizarMedico,
    deletarMedico,
};