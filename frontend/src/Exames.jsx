import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Stack, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export default function Exames({ permissoes, tipoUsuario }) {
  const [exames, setExames] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ 
    nome_exame: "", 
    id_paciente: "", 
    crm_medico: "",       
    cpf_funcionario: ""
  });

  const temPermissaoGerenciar = () => {
      if (!permissoes) return false;
      return permissoes.some(p => p.Permissao.descricao === 'GERENCIAR_EXAMES');
  };

  const podeVisualizar = () => {
      if (!permissoes) return false;
      return permissoes.some(p => 
          p.Permissao.descricao === 'VISUALIZAR_EXAMES' || 
          p.Permissao.descricao === 'VISUALIZAR_EXAMES_PROPRIOS'
      );
  };

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "tipo_exame", headerName: "Exame", width: 200 }, 
    { field: "cpf_paciente", headerName: "CPF Paciente", width: 150 },
    { field: "crm_medico", headerName: "CRM Médico", width: 150 },
    { 
      field: "acoes", 
      headerName: "Ações", 
      width: 200,
      renderCell: (params) => (
        temPermissaoGerenciar() ? (
            <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small" color="primary" onClick={() => handleEdit(params.row)}>Editar</Button>
            <Button variant="outlined" size="small" color="error" onClick={() => handleDelete(params.row.id)}>Excluir</Button>
            </Stack>
        ) : <span>Visualizar</span>
      )
    }
  ];

  const fetchExames = async () => {
    if (!podeVisualizar()) {
        console.log("Usuário sem permissão para ver exames.");
        return;
    }

    try {
      const token = localStorage.getItem("token");
      
      const res = await axios.get("http://localhost:3002/exame/todos", {
          headers: { Authorization: `Bearer ${token}` }
      });

      const dados = res.data.exames || res.data;
      setExames(Array.isArray(dados) ? dados : []);

    } catch (error) { 
        console.error(error); 
        if (error.response && error.response.status === 401) {
            alert("Sessão expirada. Faça login novamente.");
        }
    }
  };

  useEffect(() => { fetchExames(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este exame?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3002/exame/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("Exame excluído com sucesso!");
      fetchExames();
    } catch (error) {
      alert("Erro ao excluir: " + (error.response?.data?.message || error.message));
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.id); 
    setForm({
      nome_exame: row.tipo_exame,
      id_paciente: row.cpf_paciente,
      crm_medico: row.crm_medico,
      cpf_funcionario: row.cpf_funcionario || "" 
    });
    setOpen(true); 
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null); 
    setForm({ nome_exame: "", id_paciente: "", crm_medico: "", cpf_funcionario: "" });
  };

  const handleSave = async () => {
    try {
      if (!form.crm_medico || !form.cpf_funcionario) {
          alert("Informe CRM do Médico e CPF do Funcionário!");
          return;
      }
      const payload = {
          tipo_exame: form.nome_exame,
          cpf_paciente: form.id_paciente,
          crm_medico: form.crm_medico,
          cpf_funcionario: form.cpf_funcionario
      };

      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (editingId) {
        await axios.put(`http://localhost:3002/exame/${editingId}`, payload, config);
        alert("Exame atualizado com sucesso!");
      } else {
        await axios.post("http://localhost:3002/exame", payload, config);
        alert("Exame solicitado com sucesso!");
      }
      handleClose();
      fetchExames();
    } catch (error) { 
        const msg = error.response?.data?.message || error.message;
        alert("Erro ao salvar: " + msg); 
    }
  };

  return (
    <Box sx={{ height: 500, width: '100%', p: 2 }}>
      
      {temPermissaoGerenciar() && tipoUsuario !== 'FUNCIONARIO' ? (
          <Button variant="contained" sx={{ mb: 2 }} onClick={() => { handleClose(); setOpen(true); }}>
            Solicitar Exame
          </Button>
      ) : (
          <Typography variant="body2" sx={{mb: 2, color: 'gray'}}>
              {tipoUsuario === 'MEDICO' 
                ? "Exames marcados" 
                : "Você está apenas visualizando exames."}
          </Typography>
      )}
      
      <DataGrid 
        rows={exames} 
        columns={columns} 
        getRowId={(row) => row.id} 
        disableSelectionOnClick
      />

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editingId ? "Editar Exame" : "Solicitar Exame"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 300 }}>
          <TextField label="Nome do Exame" fullWidth value={form.nome_exame} onChange={(e) => setForm({...form, nome_exame: e.target.value})} />
          <TextField label="CPF do Paciente" fullWidth value={form.id_paciente} onChange={(e) => setForm({...form, id_paciente: e.target.value})} />
          <TextField label="CRM do Médico" fullWidth placeholder="Ex: 12345" value={form.crm_medico} onChange={(e) => setForm({...form, crm_medico: e.target.value})} />
          <TextField label="CPF do Funcionário" fullWidth placeholder="Ex: 69420" value={form.cpf_funcionario} onChange={(e) => setForm({...form, cpf_funcionario: e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">
            {editingId ? "Salvar Alterações" : "Criar Exame"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}