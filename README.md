# Projeto Integrador - Sistema de Gerenciamento de Clínica

## 1. Introdução

Este repositório contém o código fonte do Projeto Integrador da disciplina de Programação II, da Universidade Federal da Fronteira Sul (UFFS), Campus Chapecó.

O projeto é um sistema web Fullstack desenvolvido para o gerenciamento de uma clínica médica, implementando operações CRUD (Create, Read, Update, Delete) para as principais entidades do domínio. O diferencial arquitetural é o rigoroso sistema de segurança, baseado em controle de acesso por função (RBAC).

**Discente:** Jéssica Brito da Silva
**Matrícula:** 20240002517
**Docente:** Giancarlo Dondoni Salton

---

## 2. Arquitetura do Sistema

O sistema segue uma arquitetura em camadas desacopladas (Cliente-Servidor).

| Componente | Tecnologia | Função |
| :--- | :--- | :--- |
| **Frontend** | React.js / Material UI (MUI) | Interface do usuário e lógica de visualização. Implementa SPA e renderização condicional. |
| **Backend (API)** | Node.js / Express | API RESTful responsável pela regra de negócio, autenticação JWT e autorização (RBAC). |
| **Banco de Dados** | PostgreSQL | Persistência dos dados relacionais, gerenciada via ORM Sequelize. |

---

## 3. Segurança e Controle de Acesso (RBAC)

A segurança é garantida por:
* **JSON Web Tokens (JWT):** Autenticação e persistência da sessão.
* **RBAC (Role-Based Access Control):** Cada rota do Backend é protegida por um *middleware* que verifica se o usuário autenticado possui a permissão específica (Ex: `VISUALIZAR_PACIENTES`), garantindo que a regra de negócio seja aplicada no servidor.
* **Filtros de Dados no Servidor:** Consultas e Exames são filtrados automaticamente pelo Backend, garantindo que Pacientes vejam apenas seus próprios registros e Médicos vejam apenas os registros que solicitaram.

---

## 4. Como Rodar o Projeto Localmente

Siga os passos abaixo para configurar e executar o sistema:

### 4.1 Pré-requisitos

Você deve ter instalado na sua máquina:
* **Node.js** (versão 18+ recomendada)
* **npm** (instalado junto com o Node.js)
* **PostgreSQL** (servidor de banco de dados)

### 4.2 Preparação e Inicialização do Backend

1.  **Criação do Banco:** Utilizando uma ferramenta de gerenciamento (como pgAdmin ou DBeaver), crie um novo banco de dados no PostgreSQL. É **obrigatório** que o nome do banco seja **`integrador`**.
    
2.  **Navegue e Instale:** Acesse o diretório do Backend e instale as dependências:
    ```bash
    cd "backend"
    npm install
    ```

3.  **Crie as Tabelas e Popule o Banco (Seed):**
    Este comando conecta ao banco `integrador`, cria todas as tabelas e insere os dados iniciais necessários (usuários de teste, permissões, médicos e pacientes):
    ```bash
    node seed.js
    ```
    
4.  **Inicie o Servidor da API:**
    ```bash
    node server.js
    ```
    *(O Backend estará rodando em `http://localhost:3002`)*

---

### 4.3 Instalação e Inicialização do Frontend

1.  Abra um **novo terminal** e navegue até o diretório `front end`:
    ```bash
    cd "../frontend"
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie a aplicação React:
    ```bash
    npm run dev
    ```
    *(O Frontend será aberto em `http://localhost:5173` ou similar)*

---

## 5. Credenciais de Teste

Utilize as seguintes contas para testar os diferentes níveis de permissão. A senha padrão para todos os usuários é: `123456`

| **Funcionário** | funcionario@uffs.br | Gerencia todos os cadastros, vê todas as consultas/exames. |
| **Médico** | medico@uffs.br | Vê seus pacientes, solicita/gerencia exames e consultas que estão vinculados ao seu CRM. |
| **Paciente** | paciente@uffs.br | Vê apenas seu perfil, suas consultas e seus exames. |