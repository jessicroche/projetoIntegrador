import React from "react";
import axios from "axios";
import { Alert, Box, Button, FormControl, InputLabel, MenuItem, Select, Snackbar, Stack, TextField, CircularProgress } from "@mui/material";

export default function Login({ handleLogin }) {
    const [isRegister, setIsRegister] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    
    // Estados Gerais
    const [username, setUsername] = React.useState(""); 
    const [passwd, setPasswd] = React.useState("");
    const [nome, setNome] = React.useState("");
    const [tipo, setTipo] = React.useState("PACIENTE");

    // Estados Específicos
    const [cpf, setCpf] = React.useState("");
    const [crm, setCrm] = React.useState("");
    const [especialidade, setEspecialidade] = React.useState("");
    const [dataNascimento, setDataNascimento] = React.useState("");

    // Feedback visual
    const [openMessage, setOpenMessage] = React.useState(false);
    const [messageText, setMessageText] = React.useState("");
    const [messageSeverity, setMessageSeverity] = React.useState("success");

    const baseUrl = "http://localhost:3002";

    async function descobrirTipoUsuario(email, token) {
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const response = await axios.get(`${baseUrl}/usuario/tipo/${email}`, config);
            if (response.data && response.data.tipo) {
                return response.data.tipo;
            }
        } catch (error) {
            console.error("Erro ao verificar perfil:", error);
        }
        return null;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);

        try {
            let token = "";
            let userType = "";

            if (isRegister) {
                if (tipo === "MEDICO" && (!crm || !especialidade)) {
                    throw new Error("Médicos precisam preencher CRM e Especialidade.");
                }
                if (tipo === "PACIENTE" && (!cpf || !dataNascimento)) {
                    throw new Error("Pacientes precisam preencher CPF e Data de Nascimento.");
                }
                if (tipo === "FUNCIONARIO" && !cpf) {
                    throw new Error("Funcionários precisam preencher CPF.");
                }

                await axios.post(`${baseUrl}/auth/novoUsuario`, { 
                    nome: nome, 
                    email: username, 
                    senha: passwd,
                    tipo_usuario: tipo 
                });
                
                const loginRes = await axios.post(`${baseUrl}/auth/login`, { username, password: passwd });
                token = loginRes.data.token;
                
                const config = { headers: { Authorization: `Bearer ${token}` } };
                const dadosComuns = { 
                    nome: nome, 
                    email_usuario: username, 
                    foto_url: "https://via.placeholder.com/150" 
                };
                
                if (tipo === "PACIENTE") {
                    await axios.post(`${baseUrl}/paciente`, { ...dadosComuns, cpf, data_nascimento: dataNascimento }, config);
                } else if (tipo === "MEDICO") {
                    await axios.post(`${baseUrl}/medico`, { ...dadosComuns, crm, especialidade }, config);
                } else if (tipo === "FUNCIONARIO") {
                    await axios.post(`${baseUrl}/funcionario`, { ...dadosComuns, cpf }, config);
                }
                
                userType = tipo; 
                setMessageText("Conta criada com sucesso!");
                setMessageSeverity("success");
                setOpenMessage(true);

            } else {
                const response = await axios.post(`${baseUrl}/auth/login`, { username, password: passwd });
                token = response.data.token;

                const tipoEncontrado = await descobrirTipoUsuario(username, token);
                userType = tipoEncontrado || "PACIENTE"; 
            }
            
            if (token) {
                console.log("Token recebido com sucesso:", token);
                
                localStorage.setItem("token", token);
                localStorage.setItem("userType", userType);
                localStorage.setItem("userEmail", username);

                if (typeof handleLogin === "function") {
                    handleLogin(true, username, userType, token); 
                } else {
                    window.location.reload(); 
                }
            } else {
                throw new Error("O servidor não retornou um token válido.");
            }

        } catch (error) {
            console.error(error);
            setOpenMessage(true);
            setMessageSeverity("error");
            const msg = error.response?.data?.message || error.message || "Erro desconhecido";
            setMessageText(`Erro: ${msg}`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Box style={{ maxWidth: "400px", margin: "50px auto", padding: "30px", border: "1px solid #ddd", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
            <h2 style={{ textAlign: "center", fontFamily: "Roboto, sans-serif", color: "#333" }}>
                {isRegister ? "Criar Nova Conta" : "Acessar Sistema"}
            </h2>
            
            <Stack spacing={2}>
                {isRegister && (
                    <FormControl fullWidth size="small">
                        <InputLabel>Eu sou:</InputLabel>
                        <Select value={tipo} label="Eu sou:" onChange={(e) => setTipo(e.target.value)}>
                            <MenuItem value="PACIENTE">Paciente</MenuItem>
                            <MenuItem value="MEDICO">Médico</MenuItem>
                            <MenuItem value="FUNCIONARIO">Funcionário</MenuItem>
                        </Select>
                    </FormControl>
                )}
                
                {isRegister && (
                    <TextField required label="Nome Completo" size="small" value={nome} onChange={(e) => setNome(e.target.value)} />
                )}

                {isRegister && tipo === "MEDICO" && (
                    <>
                        <TextField required label="CRM" size="small" value={crm} onChange={(e) => setCrm(e.target.value)} />
                        <TextField required label="Especialidade" size="small" value={especialidade} onChange={(e) => setEspecialidade(e.target.value)} />
                    </>
                )}

                {isRegister && (tipo === "PACIENTE" || tipo === "FUNCIONARIO") && (
                    <TextField required label="CPF" size="small" value={cpf} onChange={(e) => setCpf(e.target.value)} />
                )}

                {isRegister && tipo === "PACIENTE" && (
                    <TextField required label="Data de Nascimento" type="date" size="small" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} />
                )}

                <TextField required label="Email" size="small" value={username} onChange={(e) => setUsername(e.target.value)} />
                <TextField required label="Senha" type="password" size="small" value={passwd} onChange={(e) => setPasswd(e.target.value)} />

                <Button variant="contained" fullWidth onClick={handleSubmit} disabled={loading} size="large">
                    {loading ? <CircularProgress size={24} color="inherit"/> : (isRegister ? "Cadastrar" : "Entrar")}
                </Button>

                <Button variant="text" size="small" onClick={() => setIsRegister(!isRegister)}>
                    {isRegister ? "Já possui conta? Fazer Login" : "Não tem conta? Cadastre-se"}
                </Button>

                <Snackbar open={openMessage} autoHideDuration={6000} onClose={() => setOpenMessage(false)}>
                    <Alert severity={messageSeverity} onClose={() => setOpenMessage(false)}>{messageText}</Alert>
                </Snackbar>
            </Stack>
        </Box>
    );
}