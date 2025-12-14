const exameRepository = require("../repositories/exame-repository");
const model = require("../models");

const retornaTodosExame = async (req, res) => {
    try {
        const usuarioLogado = req.user;
        let filtros = req.query || {};

        if (usuarioLogado.tipo_usuario === 'PACIENTE') {
            const paciente = await model.Paciente.findOne({
                where: { email_usuario: usuarioLogado.email }
            });
            if (paciente) filtros.cpf_paciente = paciente.cpf;
            else return res.status(200).json({ exames: [] });
        }

        else if (usuarioLogado.tipo_usuario === 'MEDICO') {
            const medico = await model.Medico.findOne({
                where: { email_usuario: usuarioLogado.email }
            });
            if (medico) filtros.crm_medico = medico.crm;
            else return res.status(200).json({ exames: [] });
        }


        const exames = await exameRepository.obterTodosExame(filtros);
        res.status(200).json({ exames });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const retornaExamePorId = async (req, res) => {
    try {
        const id = req.params.id;
        const exame = await exameRepository.obterExamePorId(id);

        if (exame) {
            res.status(200).json(exame);
        } else {
            res.status(404).json({ message: "Exame não encontrado." });
        }
    } catch (error) {
        console.log("Erro ao buscar Exame:", error);
        res.sendStatus(500);
    }
};


const criaExame = async (req, res) => {
    try {
        const usuarioLogado = req.user;

        if (usuarioLogado.tipo_usuario !== 'MEDICO') {
            return res.status(403).json({ 
                message: "Acesso negado. Apenas médicos podem solicitar exames." 
            });
        }

        const { crm_medico, cpf_paciente, cpf_funcionario, tipo_exame, data_solicitacao } = req.body;
    
        if (!crm_medico || !cpf_paciente || !tipo_exame) {
            return res
                .status(400)
                .json({ message: "CRM do médico, CPF do paciente e Tipo de Exame são obrigatórios." });
        }

        const exame = await exameRepository.criarExame({
            crm_medico,
            cpf_paciente,
            cpf_funcionario,
            tipo_exame,
            data_solicitacao: data_solicitacao || new Date()
        });

        res.status(201).json(exame);
    } catch (error) {
        console.log("Erro ao criar Exame:", error);
        if (error.name === 'SequelizeForeignKeyConstraintError') {
             return res.status(400).json({ message: "Erro: Médico, Paciente ou Funcionário não encontrado." });
        }
        res.sendStatus(500);
    }
};

const atualizaExame = async (req, res) => {
    try {
        const usuarioLogado = req.user;

        if (usuarioLogado.tipo_usuario !== 'MEDICO') {
            return res.status(403).json({ 
                message: "Acesso negado. Apenas médicos podem alterar exames." 
            });
        }

        const { tipo_exame, data_solicitacao, crm_medico, cpf_paciente, cpf_funcionario } = req.body;
        const id = req.params.id;

        const exameAtualizado = await exameRepository.atualizarExame({
            id,
            tipo_exame,
            data_solicitacao,
            crm_medico,
            cpf_paciente,
            cpf_funcionario
        });

        if (exameAtualizado) {
            res.status(200).json(exameAtualizado);
        } else {
            res.status(404).json({ message: "Exame não encontrado" });
        }
    } catch (error) {
        console.log("Erro ao atualizar Exame:", error);
        res.sendStatus(500);
    }
};

const deletaExame = async (req, res) => {
    try {
        const usuarioLogado = req.user;

        if (usuarioLogado.tipo_usuario !== 'MEDICO') {
            return res.status(403).json({ 
                message: "Acesso negado. Apenas médicos podem cancelar/deletar exames." 
            });
        }

        const id = req.params.id;
        const resultado = await exameRepository.deletarExame(id);

        if (resultado) {
            res.status(200).json({
                message: "Exame removido com sucesso.",
                id: id,
            });
        } else {
            res.status(404).json({ message: "Exame não encontrado" });
        }
    } catch (error) {
        console.error("Erro ao deletar Exame:", error);
        res.status(500).json({ message: "Erro ao deletar Exame" });
    }
};

module.exports = {
    retornaTodosExame,
    criaExame,
    retornaExamePorId,
    atualizaExame,
    deletaExame,
};