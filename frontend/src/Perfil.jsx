import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  Box, TextField, Button, Paper, Typography, Avatar, 
  CircularProgress, Alert, Stack, Chip, Divider 
} from "@mui/material";

import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import PersonIcon from '@mui/icons-material/Person';

export default function Perfil() {
  const [dados, setDados] = useState({ 
      nome: "", 
      email: "", 
      foto_url: "", 
      cpf: "", 
      crm: "",
      especialidade: "",
      data_nascimento: "",
      tipo_usuario: "" 
  });
  
  const [backup, setBackup] = useState({});
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false); 
  const [msg, setMsg] = useState({ tipo: '', texto: '' });

  const baseUrl = "http://localhost:3002"; 

  const fetchPerfil = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${baseUrl}/perfil`, {
          headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data) {
          setDados(response.data);
          setBackup(response.data); 
      }
    } catch (error) {
      console.error("Erro ao buscar:", error);
      setMsg({ tipo: 'error', texto: "Erro ao carregar dados do perfil." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPerfil(); }, []);

  const handleEditar = () => {
      setMsg({ tipo: '', texto: '' });
      setIsEditing(true);
  };

  const handleCancelar = () => {
      setDados(backup); 
      setIsEditing(false);
      setMsg({ tipo: '', texto: '' });
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      
      await axios.put(`${baseUrl}/perfil`, dados, { 
          headers: { Authorization: `Bearer ${token}` } 
      });
      
      setMsg({ tipo: 'success', texto: "Foto atualizada com sucesso!" });
      setBackup(dados); 
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      setMsg({ tipo: 'error', texto: "Erro ao salvar alterações." });
    }
  };

  const getCorTipo = (tipo) => {
      if (tipo === 'MEDICO') return 'primary';
      if (tipo === 'PACIENTE') return 'success';
      if (tipo === 'FUNCIONARIO') return 'warning';
      return 'default';
  };

  if (loading) return <CircularProgress sx={{ mt: 5, mx: "auto", display: "block" }} />;

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 4, borderRadius: 3 }}>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PersonIcon color="primary" />
              <Typography variant="h5" fontWeight="bold">Meu Perfil</Typography>
          </Box>
          <Chip 
              label={dados.tipo_usuario || "USUÁRIO"} 
              color={getCorTipo(dados.tipo_usuario)} 
              variant="outlined" 
              fontWeight="bold"
          />
      </Box>

      {msg.texto && <Alert severity={msg.tipo} sx={{ mb: 2 }}>{msg.texto}</Alert>}

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
        <Avatar 
            src={dados.foto_url} 
            sx={{ width: 120, height: 120, mb: 2, border: '4px solid #f0f0f0', boxShadow: 2 }}
        >
            {!dados.foto_url && dados.nome ? dados.nome[0] : ""}
        </Avatar>
        
        {isEditing && (
             <TextField 
                label="Link da sua Foto (Cole a URL aqui)" 
                variant="outlined"
                size="small"
                fullWidth
                autoFocus
                value={dados.foto_url || ""}
                onChange={(e) => setDados({...dados, foto_url: e.target.value})}
                helperText="Cole um link de imagem da internet (ex: Google Imagens)"
                sx={{ maxWidth: 400 }}
             />
        )}
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Stack spacing={3}>
          
          <TextField 
            label="Nome Completo" 
            value={dados.nome || ""} 
            disabled 
            fullWidth 
          />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField 
                label="Email" 
                value={dados.email || dados.email_usuario || ""} 
                disabled 
                fullWidth 
              />
              
              {dados.crm && (
                  <TextField label="CRM" value={dados.crm} disabled fullWidth />
              )}
              {(dados.cpf || dados.cpf_paciente || dados.cpf_funcionario) && (
                   <TextField label="CPF" value={dados.cpf || dados.cpf_paciente || dados.cpf_funcionario} disabled fullWidth />
              )}
          </Stack>

          {dados.tipo_usuario === 'MEDICO' && (
              <TextField 
                label="Especialidade Médica" 
                value={dados.especialidade || ""} 
                disabled 
                fullWidth 
              />
          )}

          {dados.tipo_usuario === 'PACIENTE' && (
               <TextField 
                    label="Data de Nascimento" 
                    type="date"
                    value={dados.data_nascimento ? dados.data_nascimento.split('T')[0] : ""} 
                    disabled 
                    fullWidth 
                />
          )}

      </Stack>

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          {!isEditing ? (
              <Button 
                variant="contained" 
                startIcon={<EditIcon />} 
                onClick={handleEditar}
                sx={{ px: 4 }}
              >
                  Alterar Foto
              </Button>
          ) : (
              <>
                  <Button 
                    variant="outlined" 
                    color="error" 
                    startIcon={<CancelIcon />} 
                    onClick={handleCancelar}
                  >
                      Cancelar
                  </Button>
                  <Button 
                    variant="contained" 
                    color="success" 
                    startIcon={<SaveIcon />} 
                    onClick={handleSave}
                  >
                      Salvar Foto
                  </Button>
              </>
          )}
      </Box>

    </Paper>
  );
}