const pacienteRepository = require("../repositories/paciente-repository");

const retornaTodosPacientes = async (req, res) => {
    try {
        const filtros = {
            nome: req.query.nome,
            cpf: req.query.cpf,
            ordenarPor: req.query.ordenarPor,
            ordemDirecao: req.query.ordemDirecao
        };

        const pacientes = await pacienteRepository.obterTodasPaciente(filtros); 
        res.status(200).json({ pacientes: pacientes });
    } catch (error) {
        console.log("Erro ao buscar pacientes:", error);
        res.sendStatus(500);
    }
};

const criaPaciente = async (req, res) => {
    const { cpf, nome, email_usuario, data_nascimento, foto_url } = req.body;
    console.log({ cpf, nome, email_usuario });

    try {
        if (!cpf || !nome || !email_usuario || !data_nascimento) {
            return res
                .status(400)
                .json({ message: "CPF, nome, email_usuario e data de nascimento são obrigatórios." });
        }

        const existe = await pacienteRepository.obterPacientePorCPF(cpf);
        if (existe) {
             return res.status(409).json({ message: "Paciente já cadastrado com este CPF." });
        }

        const paciente = await pacienteRepository.criarPaciente({
            cpf,
            nome,
            email_usuario,
            data_nascimento,
            foto_url
        });
        res.status(201).json(paciente);
    } catch (error) {
        console.log("Erro ao criar paciente:", error);
        res.sendStatus(500);
    }
};

const atualizaPaciente = async (req, res) => {
    const { nome, data_nascimento, foto_url, email_usuario } = req.body;
    const cpf = req.params.cpf;

    try {
        const pacienteAtualizado = await pacienteRepository.atualizarPaciente({
            cpf,
            nome,
            email_usuario, 
            data_nascimento,
            foto_url
        });

        if (pacienteAtualizado) {
            res.status(200).json(pacienteAtualizado);
        } else {
            res.status(404).json({ message: "Paciente não encontrado" });
        }
    } catch (error) {
        console.log("Erro ao atualizar paciente:", error);
        res.sendStatus(500);
    }
};

const deletaPaciente = async (req, res) => {
    try {
        const cpf = req.params.cpf;

        const pacienteRemovido = await pacienteRepository.deletarPaciente(cpf);

        if (pacienteRemovido) {
            res.status(200).json({
                message: "Paciente removido com sucesso.",
                cpf: pacienteRemovido,
            });
        } else {
            res.status(404).json({ message: "Paciente não encontrado" });
        }
    } catch (error) {
        console.error("Erro ao deletar paciente:", error);
        res.status(500).json({ message: "Erro ao deletar paciente" });
    }
};

const retornaPacientePorCPF = async (req, res) => {
    try {
        const cpf = req.params.cpf;
        const paciente = await pacienteRepository.obterPacientePorCPF(cpf);

        if (paciente) {
            res.status(200).json(paciente);
        } else {
            res.status(404).json({ message: "Paciente não encontrado." });
        }
    } catch (error) {
        console.log("Erro ao buscar paciente:", error);
        res.sendStatus(500);
    }
};

module.exports = {
    retornaTodosPacientes,
    criaPaciente,
    atualizaPaciente,
    deletaPaciente,
    retornaPacientePorCPF,
};