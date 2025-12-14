const { Op } = require("sequelize");
const model = require("../models");

const obterTodosExame = async (filtros = {}) => {
    const options = { where: {}, order: [] };

    if (filtros.tipo_exame) {
        options.where.tipo_exame = { [Op.iLike]: `%${filtros.tipo_exame}%` };
    }
    
    if (filtros.cpf_paciente) {
        options.where.cpf_paciente = filtros.cpf_paciente;
    }

    if (filtros.crm_medico) {
        options.where.crm_medico = filtros.crm_medico;
    }

    if (filtros.ordenarPor) {
        const direcao = filtros.ordemDirecao === 'DESC' ? 'DESC' : 'ASC';
        options.order.push([filtros.ordenarPor, direcao]);
    } else {
        options.order.push(['data_solicitacao', 'DESC']); 
    }

    return await model.Exame.findAll(options);
};

const obterExamePorId = async (id) => {
    return await model.Exame.findByPk(id);
};

const criarExame = async (exame) => {
    await model.Exame.create(exame);
    return exame;
};

const atualizarExame = async (exame) => {
    try {
        await model.Exame.update(exame, { where: { id: exame.id } });

        return await model.Exame.findByPk(exame.id);
    } catch (error) {
        throw error;
    }
};

const deletarExame = async (id) => {
    try {
        await model.Exame.destroy({ where: { id: id } });
        return id;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    obterTodosExame,
    obterExamePorId,
    criarExame,
    atualizarExame,
    deletarExame,
};