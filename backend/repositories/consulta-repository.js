const model = require("../models");
const { Op } = require("sequelize");

const obterTodasConsultas = async (filtros = {}) => {
    const options = { where: {}, order: [] };

    if (filtros.estado) {
        options.where.estado = filtros.estado;
    }

    if (filtros.crm_medico) {
        options.where.crm_medico = filtros.crm_medico;
    }

    if (filtros.cpf_paciente) {
        options.where.cpf_paciente = filtros.cpf_paciente;
    }
    
    if (filtros.data_hora) {
         options.where.data_hora = filtros.data_hora; 
    }

    if (filtros.ordenarPor) {
        const direcao = filtros.ordemDirecao === 'DESC' ? 'DESC' : 'ASC';
        options.order.push([filtros.ordenarPor, direcao]);
    } else {
        options.order.push(['data_hora', 'ASC']);
    }

    return await model.Consulta.findAll(options);
};

const obterConsultaPorId = async (id) => {
    return await model.Consulta.findByPk(id);
};

const criarConsulta = async (consulta) => {
    await model.Consulta.create(consulta);
    return consulta;
};

const atualizarConsulta = async (consulta) => {
    try {
        await model.Consulta.update(consulta, { where: { id: consulta.id } });

        return await model.Consulta.findByPk(consulta.id);
    } catch (error) {
        throw error;
    }
};

const deletarConsulta = async (id) => {
    try {
        await model.Consulta.destroy({ where: { id: id } });
        return id;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    obterTodasConsultas,
    obterConsultaPorId,
    criarConsulta,
    atualizarConsulta,
    deletarConsulta,
};