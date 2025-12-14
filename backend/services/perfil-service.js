const usuarioRepository = require("../repositories/usuario-repository");
const medicoRepository = require("../repositories/medico-repository");
const pacienteRepository = require("../repositories/paciente-repository");
const funcionarioRepository = require("../repositories/funcionario-repository");

const { Medico, Paciente, Funcionario } = require('../models');

const obterPerfilLogado = async (req, res) => {
    try {
        const { email } = req.user; 
        
        const usuario = await usuarioRepository.obterUsuarioPorEmail({ email });
        if (!usuario) return res.status(404).json({ message: "Usuário não encontrado" });

        const dadosBase = usuario.toJSON ? usuario.toJSON() : usuario;
        const tipo = dadosBase.tipo_usuario;
        
        let dadosEspecificos = {};

        if (tipo === 'MEDICO') {
            const medico = await Medico.findOne({ where: { email_usuario: email } });
            if (medico) dadosEspecificos = medico.toJSON();
        } else if (tipo === 'PACIENTE') {
            const paciente = await Paciente.findOne({ where: { email_usuario: email } });
            if (paciente) dadosEspecificos = paciente.toJSON();
        } else if (tipo === 'FUNCIONARIO') {
            const func = await Funcionario.findOne({ where: { email_usuario: email } });
            if (func) dadosEspecificos = func.toJSON();
        }

        res.status(200).json({ ...dadosBase, ...dadosEspecificos });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao buscar perfil" });
    }
};

const atualizarPerfilLogado = async (req, res) => {
    try {
        const { email, tipo_usuario } = req.user; 
        const dadosNovos = req.body; 

        await usuarioRepository.atualizarUsuario({
            email: email,
            nome: dadosNovos.nome
        });

        if (tipo_usuario === 'MEDICO') {
            const medico = await Medico.findOne({ where: { email_usuario: email } });
            if (medico) {
                await medicoRepository.atualizarMedico({
                    crm: medico.crm, 
                    nome: dadosNovos.nome,
                    especialidade: dadosNovos.especialidade,
                    foto_url: dadosNovos.foto_url
                });
            }
        } else if (tipo_usuario === 'PACIENTE') {
            const paciente = await Paciente.findOne({ where: { email_usuario: email } });
            if (paciente) {
                await pacienteRepository.atualizarPaciente({
                    cpf: paciente.cpf,
                    nome: dadosNovos.nome,
                    data_nascimento: dadosNovos.data_nascimento,
                    foto_url: dadosNovos.foto_url
                });
            }
        } else if (tipo_usuario === 'FUNCIONARIO') {
             const func = await Funcionario.findOne({ where: { email_usuario: email } });
             if (func) {
                await funcionarioRepository.atualizarFuncionario({
                    cpf: func.cpf,
                    nome: dadosNovos.nome,
                    foto_url: dadosNovos.foto_url
                });
             }
        }

        res.status(200).json({ message: "Perfil atualizado com sucesso!" });

    } catch (error) {
        console.error("Erro no update perfil:", error);
        res.status(500).json({ message: "Erro ao atualizar perfil" });
    }
};

module.exports = {
    obterPerfilLogado,
    atualizarPerfilLogado
};