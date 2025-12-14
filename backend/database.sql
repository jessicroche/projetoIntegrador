CREATE DATABASE integrador;
\c integrador
DROP TABLE IF EXISTS exame CASCADE;
DROP TABLE IF EXISTS consulta CASCADE;
DROP TABLE IF EXISTS usuario_permissao CASCADE;
DROP TABLE IF EXISTS medico CASCADE;
DROP TABLE IF EXISTS paciente CASCADE;
DROP TABLE IF EXISTS funcionario CASCADE;
DROP TABLE IF EXISTS permissao CASCADE;
DROP TABLE IF EXISTS usuario CASCADE;

CREATE TABLE permissao (
  id BIGINT NOT NULL,
  descricao VARCHAR NOT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE usuario (
  email VARCHAR(100) NOT NULL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  senha VARCHAR(100) NOT NULL,
  tipo_usuario VARCHAR(100) NOT NULL
);

CREATE TABLE usuario_permissao (
  email VARCHAR(100) NOT NULL,
  id_permissao BIGINT NOT NULL,
  PRIMARY KEY (email, id_permissao),
  CONSTRAINT fk_up_usuario
    FOREIGN KEY (email) REFERENCES usuario(email) ON DELETE CASCADE,
  CONSTRAINT fk_up_permissao
    FOREIGN KEY (id_permissao) REFERENCES permissao(id) ON DELETE CASCADE
);

CREATE TABLE funcionario (
  cpf VARCHAR(20) NOT NULL PRIMARY KEY,
  email_usuario VARCHAR(100) NOT NULL,
  nome VARCHAR(100) NOT NULL,
  foto_url TEXT,
  CONSTRAINT fk_func_usu
    FOREIGN KEY (email_usuario) REFERENCES usuario(email) ON UPDATE CASCADE
);

CREATE TABLE medico (
  crm VARCHAR(20) NOT NULL PRIMARY KEY,
  email_usuario VARCHAR(100) NOT NULL,
  nome VARCHAR(100) NOT NULL,
  especialidade VARCHAR(50) NOT NULL,
  foto_url TEXT,
  CONSTRAINT fk_med_usu
    FOREIGN KEY (email_usuario) REFERENCES usuario(email) ON UPDATE CASCADE
);

CREATE TABLE paciente (
  cpf VARCHAR(20) NOT NULL PRIMARY KEY,
  email_usuario VARCHAR(100) NOT NULL,
  nome VARCHAR(100) NOT NULL,
  data_nascimento DATE NOT NULL,
  foto_url TEXT,
  CONSTRAINT fk_pac_usu
    FOREIGN KEY (email_usuario) REFERENCES usuario(email) ON UPDATE CASCADE
);

CREATE TABLE consulta (
  id SERIAL PRIMARY KEY,
  crm_medico VARCHAR(20) NOT NULL,
  cpf_paciente VARCHAR(20) NOT NULL,
  cpf_funcionario VARCHAR(20),
  data_hora TIMESTAMP NOT NULL,
  estado VARCHAR(20) DEFAULT 'AGENDADA',
  CONSTRAINT fk_con_med FOREIGN KEY (crm_medico) REFERENCES medico(crm),
  CONSTRAINT fk_con_pac FOREIGN KEY (cpf_paciente) REFERENCES paciente(cpf),
  CONSTRAINT fk_con_fun FOREIGN KEY (cpf_funcionario) REFERENCES funcionario(cpf)
);

CREATE TABLE exame (
  id SERIAL PRIMARY KEY,
  crm_medico VARCHAR(20) NOT NULL,
  cpf_paciente VARCHAR(20) NOT NULL,
  cpf_funcionario VARCHAR(20),
  tipo_exame VARCHAR(100) NOT NULL,
  data_solicitacao DATE DEFAULT CURRENT_DATE,
  CONSTRAINT fk_exa_med FOREIGN KEY (crm_medico) REFERENCES medico(crm),
  CONSTRAINT fk_exa_pac FOREIGN KEY (cpf_paciente) REFERENCES paciente(cpf),
  CONSTRAINT fk_exa_fun FOREIGN KEY (cpf_funcionario) REFERENCES funcionario(cpf)

);