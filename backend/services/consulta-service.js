const consultaRepository = require("../repositories/consulta-repository");
const model = require("../models"); 

const criaConsulta = async (req, res) => {
    try {
        const { crm_medico, cpf_paciente, cpf_funcionario, data_hora } = req.body;

        if (!cpf_funcionario || !crm_medico || !cpf_paciente || !data_hora) {
            return res.status(400).json({ 
                message: "Campos obrigatórios: CRM Médico, CPF Paciente, CPF Funcionário e Data." 
            });
        }

        const consulta = await consultaRepository.criarConsulta({
            crm_medico,
            cpf_paciente,
            cpf_funcionario,
            data_hora,
            estado: "Agendada"
        });

        res.status(201).json(consulta);
    } catch (error) {
        console.error("Erro ao criar consulta:", error);
        res.status(500).json({ message: error.message });
    }
};

const retornaTodasConsultas = async (req, res) => {
    try {
        const usuarioLogado = req.user;
        let filtros = req.query || {};

        if (usuarioLogado.tipo_usuario === 'PACIENTE') {

            const paciente = await model.Paciente.findOne({
                where: { email_usuario: usuarioLogado.email }
            });

            if (paciente) {
                filtros.cpf_paciente = paciente.cpf;
            } else {
                return res.status(200).json({ consultas: [] });
            }
        }

        if (usuarioLogado.tipo_usuario === 'MEDICO') {
             const medico = await model.Medico.findOne({
                where: { email_usuario: usuarioLogado.email }
            });
            if (medico) filtros.crm_medico = medico.crm;
        }

        const consultas = await consultaRepository.obterTodasConsultas(filtros);
        res.status(200).json({ consultas });
    } catch (error) { 
        console.error(error);
        res.sendStatus(500); 
    }
};

const retornaConsultaPorId = async (req, res) => {
    try {
        const consulta = await consultaRepository.obterConsultaPorId(req.params.id);
        if (consulta) res.status(200).json(consulta);
        else res.status(404).json({ message: "Não encontrada" });
    } catch (error) { res.sendStatus(500); }
};

const atualizaConsulta = async (req, res) => {
    try {
        const consulta = await consultaRepository.atualizarConsulta({ ...req.body, id: req.params.id });
        res.status(200).json(consulta);
    } catch (error) { res.sendStatus(500); }
};

const deletaConsulta = async (req, res) => {
    try {
        await consultaRepository.deletarConsulta(req.params.id);
        res.status(200).json({ message: "Deletado" });
    } catch (error) { res.sendStatus(500); }
};

module.exports = {
    criaConsulta,
    retornaTodasConsultas,
    retornaConsultaPorId,
    atualizaConsulta,
    deletaConsulta,
};