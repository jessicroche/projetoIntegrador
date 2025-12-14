const db = require("./models");
const bcrypt = require("bcrypt");

async function seed() {
    try {
        console.log("🌱 Iniciando o povoamento TURBINADO do banco...");

        // limpa o banco
        await db.sequelize.sync({ force: true }); 
        console.log("📦 Banco limpo.");

        const senhaPadrao = await bcrypt.hash("123456", 10);

        const usuarios = [
            { email: "admin@clinica.com", nome: "Admin Geral", senha: senhaPadrao, tipo_usuario: "FUNCIONARIO" },
            { email: "recepcao@clinica.com", nome: "Ana Recepcionista", senha: senhaPadrao, tipo_usuario: "FUNCIONARIO" },

            { email: "house@clinica.com", nome: "Dr. Gregory House", senha: senhaPadrao, tipo_usuario: "MEDICO" },
            { email: "meredith@clinica.com", nome: "Dra. Meredith Grey", senha: senhaPadrao, tipo_usuario: "MEDICO" },
            { email: "strange@clinica.com", nome: "Dr. Stephen Strange", senha: senhaPadrao, tipo_usuario: "MEDICO" },
            { email: "drake@clinica.com", nome: "Dr. Drake Ramoray", senha: senhaPadrao, tipo_usuario: "MEDICO" },
            { email: "oz@clinica.com", nome: "Dr. Oz", senha: senhaPadrao, tipo_usuario: "MEDICO" },

            { email: "joao@paciente.com", nome: "João da Silva", senha: senhaPadrao, tipo_usuario: "PACIENTE" },     // Paciente 1
            { email: "maria@paciente.com", nome: "Maria Oliveira", senha: senhaPadrao, tipo_usuario: "PACIENTE" },   // Paciente 2
            { email: "pedro@paciente.com", nome: "Pedro Santos", senha: senhaPadrao, tipo_usuario: "PACIENTE" },     // Paciente 3
            { email: "julia@paciente.com", nome: "Julia Roberts", senha: senhaPadrao, tipo_usuario: "PACIENTE" },    // Paciente 4
            { email: "roberto@paciente.com", nome: "Roberto Carlos", senha: senhaPadrao, tipo_usuario: "PACIENTE" }, // Paciente 5
            { email: "luana@paciente.com", nome: "Luana Piovani", senha: senhaPadrao, tipo_usuario: "PACIENTE" },    // Paciente 6
            { email: "silvio@paciente.com", nome: "Silvio Santos", senha: senhaPadrao, tipo_usuario: "PACIENTE" },   // Paciente 7
            { email: "faustao@paciente.com", nome: "Fausto Silva", senha: senhaPadrao, tipo_usuario: "PACIENTE" },   // Paciente 8
            { email: "xuxa@paciente.com", nome: "Xuxa Meneghel", senha: senhaPadrao, tipo_usuario: "PACIENTE" },    // Paciente 9
            { email: "gugu@paciente.com", nome: "Gugu Liberato", senha: senhaPadrao, tipo_usuario: "PACIENTE" }      // Paciente 10
        ];

        const permissoes = [
            { id: 1, descricao: 'VISUALIZAR_PACIENTES' },
            { id: 2, descricao: 'VISUALIZAR_MEDICOS' },
            { id: 3, descricao: 'VISUALIZAR_FUNCIONARIOS' },
            { id: 4, descricao: 'VISUALIZAR_CONSULTAS' },
            { id: 5, descricao: 'VISUALIZAR_EXAMES' },
            { id: 6, descricao: 'VISUALIZAR_CONSULTAS_PROPRIAS' },
            { id: 7, descricao: 'VISUALIZAR_EXAMES_PROPRIOS' },
            { id: 8, descricao: 'GERENCIAR_CONSULTAS' },
            { id: 9, descricao: 'GERENCIAR_EXAMES' },
            { id: 10, descricao: 'GERENCIAR_PACIENTES'},
            { id: 11, descricao: 'GERENCIAR_MEDICOS'}
        ];

        let usuarioPermissoes = [];

        const addPerm = (email, ids) => {
            ids.forEach(id => usuarioPermissoes.push({ email, id_permissao: id }));
        };

        const permsFunc = [1, 2, 3, 4, 5, 8, 9, 10, 11];
        addPerm("admin@clinica.com", permsFunc);
        addPerm("recepcao@clinica.com", permsFunc);

        const permsMed = [1, 2, 6, 7, 9];
        ["house", "meredith", "strange", "drake", "oz"].forEach(user => {
            addPerm(`${user}@clinica.com`, permsMed);
        });

        const permsPac = [6, 7];
        ["joao", "maria", "pedro", "julia", "roberto", "luana", "silvio", "faustao", "xuxa", "gugu"].forEach(user => {
            addPerm(`${user}@paciente.com`, permsPac);
        });

        
        const funcionarios = [
            { cpf: "000.000.000-00", email_usuario: "admin@clinica.com", nome: "Admin Geral", foto_url: "https://i.pravatar.cc/150?img=12" },
            { cpf: "111.222.333-44", email_usuario: "recepcao@clinica.com", nome: "Ana Recepcionista", foto_url: "https://i.pravatar.cc/150?img=5" }
        ];

        const medicos = [
            { crm: "12345-SC", email_usuario: "house@clinica.com", nome: "Dr. Gregory House", especialidade: "Diagnóstico", foto_url: "https://i.pravatar.cc/150?img=11" },
            { crm: "55555-SP", email_usuario: "meredith@clinica.com", nome: "Dra. Meredith Grey", especialidade: "Cirurgia Geral", foto_url: "https://i.pravatar.cc/150?img=5" },
            { crm: "77777-NY", email_usuario: "strange@clinica.com", nome: "Dr. Stephen Strange", especialidade: "Neurocirurgia", foto_url: "https://i.pravatar.cc/150?img=13" },
            { crm: "88888-CA", email_usuario: "drake@clinica.com", nome: "Dr. Drake Ramoray", especialidade: "Neurologia", foto_url: "https://i.pravatar.cc/150?img=33" },
            { crm: "99999-TV", email_usuario: "oz@clinica.com", nome: "Dr. Oz", especialidade: "Cardiologia", foto_url: "https://i.pravatar.cc/150?img=51" }
        ];

        const pacientes = [
            { cpf: "111.111.111-11", email_usuario: "joao@paciente.com", nome: "João da Silva", data_nascimento: "1990-01-01", foto_url: "https://i.pravatar.cc/150?img=3" },
            { cpf: "222.222.222-22", email_usuario: "maria@paciente.com", nome: "Maria Oliveira", data_nascimento: "1985-05-20", foto_url: "https://i.pravatar.cc/150?img=9" },
            { cpf: "333.333.333-33", email_usuario: "pedro@paciente.com", nome: "Pedro Santos", data_nascimento: "2000-12-10", foto_url: "https://i.pravatar.cc/150?img=15" },
            { cpf: "444.444.444-44", email_usuario: "julia@paciente.com", nome: "Julia Roberts", data_nascimento: "1995-07-07", foto_url: "https://i.pravatar.cc/150?img=20" },
            { cpf: "555.555.555-55", email_usuario: "roberto@paciente.com", nome: "Roberto Carlos", data_nascimento: "1960-04-19", foto_url: "https://i.pravatar.cc/150?img=55" },
            { cpf: "666.666.666-66", email_usuario: "luana@paciente.com", nome: "Luana Piovani", data_nascimento: "1980-08-20", foto_url: "https://i.pravatar.cc/150?img=44" },
            { cpf: "777.777.777-77", email_usuario: "silvio@paciente.com", nome: "Silvio Santos", data_nascimento: "1930-12-12", foto_url: "https://i.pravatar.cc/150?img=60" },
            { cpf: "888.888.888-88", email_usuario: "faustao@paciente.com", nome: "Fausto Silva", data_nascimento: "1950-05-02", foto_url: "https://i.pravatar.cc/150?img=61" },
            { cpf: "999.999.999-99", email_usuario: "xuxa@paciente.com", nome: "Xuxa Meneghel", data_nascimento: "1963-03-27", foto_url: "https://i.pravatar.cc/150?img=42" },
            { cpf: "101.101.101-10", email_usuario: "gugu@paciente.com", nome: "Gugu Liberato", data_nascimento: "1959-04-10", foto_url: "https://i.pravatar.cc/150?img=52" }
        ];

        const consultas = [
            { crm_medico: "12345-SC", cpf_paciente: "111.111.111-11", cpf_funcionario: "000.000.000-00", data_hora: new Date("2024-01-10T14:00:00"), estado: "REALIZADA" },
            { crm_medico: "55555-SP", cpf_paciente: "111.111.111-11", cpf_funcionario: "000.000.000-00", data_hora: new Date("2025-12-20T10:00:00"), estado: "AGENDADA" },
            { crm_medico: "77777-NY", cpf_paciente: "111.111.111-11", cpf_funcionario: "111.222.333-44", data_hora: new Date("2024-05-05T09:00:00"), estado: "CANCELADA" },

            { crm_medico: "12345-SC", cpf_paciente: "222.222.222-22", cpf_funcionario: "111.222.333-44", data_hora: new Date("2025-11-21T10:00:00"), estado: "AGENDADA" },

            { crm_medico: "12345-SC", cpf_paciente: "333.333.333-33", cpf_funcionario: "000.000.000-00", data_hora: new Date("2024-01-01T08:00:00"), estado: "REALIZADA" },
            { crm_medico: "55555-SP", cpf_paciente: "333.333.333-33", cpf_funcionario: "000.000.000-00", data_hora: new Date("2024-02-01T08:00:00"), estado: "REALIZADA" },
            { crm_medico: "77777-NY", cpf_paciente: "333.333.333-33", cpf_funcionario: "000.000.000-00", data_hora: new Date("2024-03-01T08:00:00"), estado: "REALIZADA" },
            { crm_medico: "88888-CA", cpf_paciente: "333.333.333-33", cpf_funcionario: "111.222.333-44", data_hora: new Date("2025-12-15T16:00:00"), estado: "AGENDADA" },
            { crm_medico: "99999-TV", cpf_paciente: "333.333.333-33", cpf_funcionario: "111.222.333-44", data_hora: new Date("2025-12-16T16:00:00"), estado: "AGENDADA" },

            { crm_medico: "55555-SP", cpf_paciente: "555.555.555-55", cpf_funcionario: "000.000.000-00", data_hora: new Date("2025-10-01T09:00:00"), estado: "ADIADA" },
            { crm_medico: "55555-SP", cpf_paciente: "555.555.555-55", cpf_funcionario: "000.000.000-00", data_hora: new Date("2025-11-01T09:00:00"), estado: "ADIADA" },

            { crm_medico: "99999-TV", cpf_paciente: "777.777.777-77", cpf_funcionario: "000.000.000-00", data_hora: new Date("2026-01-01T20:00:00"), estado: "AGENDADA" }
        ];

        const exames = [
            { crm_medico: "12345-SC", cpf_paciente: "111.111.111-11", cpf_funcionario: "000.000.000-00", tipo_exame: "Raio-X", data_solicitacao: new Date() },
            { crm_medico: "12345-SC", cpf_paciente: "111.111.111-11", cpf_funcionario: "000.000.000-00", tipo_exame: "Ressonância", data_solicitacao: new Date() },
            { crm_medico: "55555-SP", cpf_paciente: "333.333.333-33", cpf_funcionario: "000.000.000-00", tipo_exame: "Hemograma", data_solicitacao: new Date() },
            { crm_medico: "77777-NY", cpf_paciente: "333.333.333-33", cpf_funcionario: "111.222.333-44", tipo_exame: "Tomografia", data_solicitacao: new Date() },
            { crm_medico: "99999-TV", cpf_paciente: "777.777.777-77", cpf_funcionario: "000.000.000-00", tipo_exame: "Eletrocardiograma", data_solicitacao: new Date() }
        ];

        
        console.log("1. Criando Permissões...");
        await db.Permissao.bulkCreate(permissoes);

        console.log("2. Criando Usuários...");
        await db.Usuario.bulkCreate(usuarios);

        console.log("3. Vinculando Permissões...");
        await db.UsuarioPermissao.bulkCreate(usuarioPermissoes);

        console.log("4. Criando Perfis...");
        await db.Funcionario.bulkCreate(funcionarios);
        await db.Medico.bulkCreate(medicos);
        await db.Paciente.bulkCreate(pacientes);

        console.log("5. Criando Consultas e Exames...");
        await db.Consulta.bulkCreate(consultas);
        await db.Exame.bulkCreate(exames);

        console.log("✅ SEED TURBINADO CONCLUÍDO!");
        
    } catch (error) {
        console.error("❌ Erro ao rodar seed:", error);
    } finally {
        await db.sequelize.close();
    }
}

seed();