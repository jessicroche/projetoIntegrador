const funcionarioRepository = require("../repositories/funcionario-repository");

const retornaTodosFuncionarios = async (req, res) => {
    try {
        const funcionarios = await funcionarioRepository.obterTodasFuncionario(); 
        res.status(200).json({ funcionarios: funcionarios });
    } catch (error) {
        console.log("Erro ao buscar funcionario:", error);
        res.sendStatus(500);
    }
};

const criaFuncionario = async (req, res) => {
    const { cpf, nome, email_usuario, foto_url } = req.body;
    console.log({ cpf, nome, email_usuario });

    try {
        if (!cpf || !nome || !email_usuario) {
            return res
                .status(400)
                .json({ message: "CPF, nome e email_usuario são obrigatórios." });
        }

        const existe = await funcionarioRepository.obterFuncionarioPorCPF(cpf);
        if (existe) {
             return res.status(409).json({ message: "Funcionario já cadastrado com este CPF." });
        }

        const funcionario = await funcionarioRepository.criarFuncionario({
            cpf,
            nome,
            email_usuario,
            foto_url
        });
        res.status(201).json(funcionario);
    } catch (error) {
        console.log("Erro ao criar Funcionario:", error);
        res.sendStatus(500);
    }
};

const atualizaFuncionario = async (req, res) => {
    const { nome, foto_url } = req.body;
    const cpf = req.params.cpf;

    try {
        const funcionarioAtualizado = await funcionarioRepository.atualizarFuncionario({
            cpf,
            nome,
            foto_url
        });

        if (funcionarioAtualizado) {
            res.status(200).json(funcionarioAtualizado);
        } else {
            res.status(404).json({ message: "Funcionario não encontrado" });
        }
    } catch (error) {
        console.log("Erro ao atualizar Funcionario:", error);
        res.sendStatus(500);
    }
};

const deletaFuncionario = async (req, res) => {
    try {
        const cpf = req.params.cpf;

        const funcionarioRemovido = await funcionarioRepository.deletarFuncionario(cpf);

        if (funcionarioRemovido) {
            res.status(200).json({
                message: "Funcionario removido com sucesso.",
                cpf: funcionarioRemovido,
            });
        } else {
            res.status(404).json({ message: "Funcionario não encontrado" });
        }
    } catch (error) {
        console.error("Erro ao deletar Funcionario:", error);
        res.status(500).json({ message: "Erro ao deletar Funcionario" });
    }
};

const retornaFuncionarioPorCPF = async (req, res) => {
    try {
        const cpf = req.params.cpf;
        const funcionario = await funcionarioRepository.obterFuncionarioPorCPF(cpf);

        if (funcionario) {
            res.status(200).json(funcionario);
        } else {
            res.status(404).json({ message: "Funcionario não encontrado." });
        }
    } catch (error) {
        console.log("Erro ao buscar Funcionario:", error);
        res.sendStatus(500);
    }
};

module.exports = {
    retornaTodosFuncionarios,
    criaFuncionario,
    atualizaFuncionario,
    deletaFuncionario,
    retornaFuncionarioPorCPF,
};