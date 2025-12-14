const medicoRepository = require("../repositories/medico-repository");

const retornaTodosMedicos = async (req, res) => {
    try {
        const filtros = {
            nome: req.query.nome,
            especialidade: req.query.especialidade,
            ordenarPor: req.query.ordenarPor,
            ordemDirecao: req.query.ordemDirecao
        };

        const medicos = await medicoRepository.obterTodasMedico(filtros);
        res.status(200).json({ medicos: medicos });
    } catch (error) {
        console.log("Erro ao buscar médicos:", error);
        res.sendStatus(500);
    }
};

const criaMedico = async (req, res) => {
    const { crm, nome, email_usuario, especialidade, foto_url } = req.body;
    console.log({ crm, nome, email_usuario });

    try {
        if (!crm || !nome || !email_usuario || !especialidade) {
            return res
                .status(400)
                .json({ message: "CRM, nome, email_usuario e especialidade são obrigatórios." });
        }

        const existe = await medicoRepository.obterMedicoPorCRM(crm);
        if (existe) {
             return res.status(409).json({ message: "Médico já cadastrado com este CRM." });
        }

        const medico = await medicoRepository.criarMedico({
            crm,
            nome,
            email_usuario,
            especialidade,
            foto_url
        });
        res.status(201).json(medico);
    } catch (error) {
        console.log("Erro ao criar Médico:", error);
        res.sendStatus(500);
    }
};

const retornaMedicoPorCRM = async (req, res) => {
    try {
        const crm = req.params.crm;
        const medico = await medicoRepository.obterMedicoPorCRM(crm);

        if (medico) {
            res.status(200).json(medico);
        } else {
            res.status(404).json({ message: "Médico não encontrado." });
        }
    } catch (error) {
        console.log("Erro ao buscar Médico:", error);
        res.sendStatus(500);
    }
};

const atualizaMedico = async (req, res) => {
    const { nome, especialidade, foto_url } = req.body;
    const crm = req.params.crm;

    try {
        const medicoAtualizado = await medicoRepository.atualizarMedico({
            crm,
            nome,
            especialidade,
            foto_url
        });

        if (medicoAtualizado) {
            res.status(200).json(medicoAtualizado);
        } else {
            res.status(404).json({ message: "Médico não encontrado" });
        }
    } catch (error) {
        console.log("Erro ao atualizar Médico:", error);
        res.sendStatus(500);
    }
};

const deletaMedico = async (req, res) => {
    try {
        const crm = req.params.crm;
        const medicoRemovido = await medicoRepository.deletarMedico(crm);

        if (medicoRemovido) {
            res.status(200).json({
                message: "Médico removido com sucesso.",
                crm: medicoRemovido,
            });
        } else {
            res.status(404).json({ message: "Médico não encontrado" });
        }
    } catch (error) {
        console.error("Erro ao deletar Médico:", error);
        res.status(500).json({ message: "Erro ao deletar Médico" });
    }
};

module.exports = {
    retornaTodosMedicos,
    criaMedico,
    retornaMedicoPorCRM,
    atualizaMedico,
    deletaMedico,
};