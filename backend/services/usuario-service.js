const usuarioRepository = require("../repositories/usuario-repository");
const perfilService = require("./perfil-service");

const retornaTodosUsuarios = async (req, res) => {
    try {
        const usuarios = await usuarioRepository.obterTodosUsuarios();
        res.status(200).json({ usuarios });
    } catch (error) {
        console.log("Erro ao buscar usuários:", error);
        res.sendStatus(500);
    }
};

const criaUsuario = async (req, res) => {
  const { username, nome, senha, tipo_usuario } = req.body;

  if (!email || !nome || !senha || !tipo_usuario) {
    return res.status(400).json({
      message: "Email, nome, senha e tipo de usuário são obrigatórios."
    });
  }

  try {
    const usuario = await usuarioRepository.criarUsuario({
      email,
      nome,
      senha,
      tipo_usuario
    });

    return res.status(201).json(usuario);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

const atualizaUsuario = async (req, res) => {
    const { nome, senha } = req.body;
    const email = req.params.email;

    try {
        const usuarioAtualizado = await usuarioRepository.atualizarUsuario({
            email,
            nome,
            senha,
        });

        if (usuarioAtualizado) {
            res.status(200).json(usuarioAtualizado);
        } else {
            res.status(404).json({ message: "Usuário não encontrado" });
        }
    } catch (error) {
        console.log("Erro ao atualizar usuário:", error);
        res.sendStatus(500);
    }
};

const deletaUsuario = async (req, res) => {
    try {
        const email = req.params.email;
        const usuarioRemovido = await usuarioRepository.deletarUsuario({ email });

        if (usuarioRemovido) {
            res.status(200).json({
                message: "Usuário removido com sucesso.",
                usuario: usuarioRemovido,
            });
        } else {
            res.status(404).json({ message: "Usuário não encontrado" });
        }
    } catch (error) {
        console.error("Erro ao deletar usuário:", error);
        res.status(500).json({ message: "Erro ao deletar usuário" });
    }
};

const retornaUsuarioPorEmail = async (req, res) => {
    try {
        const email = req.params.email;
        const usuario = await usuarioRepository.obterUsuarioPorEmail({ email });

        if (usuario) {
            res.status(200).json(usuario);
        } else {
            res.status(404).json({ message: "Usuário não encontrado." });
        }
    } catch (error) {
        console.log("Erro ao buscar usuário:", error);
        res.sendStatus(500);
    }
};

const retornaUsuarioComPermissoes = async (req, res) => {
    try {
        const email = req.params.email;
        const usuario = await usuarioRepository.obterUsuarioComPermissoes({ email });

        if (usuario) {
            res.status(200).json(usuario);
        } else {
            res.status(404).json({ message: "Usuário não encontrado." });
        }
    } catch (error) {
        console.log("Erro ao buscar usuário com permissões:", error);
        res.sendStatus(500);
    }
};

const retornaTipoDoUsuario = async (req, res) => {
    try {
        const { email } = req.params;
        const usuario = await usuarioRepository.obterUsuarioPorEmail({ email });

        if (!usuario) {
            return res.status(404).json({ message: "Usuário não encontrado." });
        }

        res.status(200).json({
            email: usuario.email,
            tipo: usuario.tipo_usuario
        });
    } catch (error) {
        console.log("Erro ao buscar tipo do usuário:", error);
        res.sendStatus(500);
    }
};

const retornaPerfil = async (req, res) => {
    try {
        const { email } = req.params;
        const perfil = await perfilService.buscarPerfilCompleto(email);
        return res.status(200).json(perfil);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

module.exports = {
    criaUsuario,
    retornaTodosUsuarios,
    atualizaUsuario,
    deletaUsuario,
    retornaUsuarioPorEmail,
    retornaUsuarioComPermissoes,
    retornaTipoDoUsuario,
    retornaPerfil
};
