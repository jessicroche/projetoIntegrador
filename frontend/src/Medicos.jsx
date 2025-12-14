import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export default function Medicos() {
  const [medicos, setMedicos] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({ 
    nome: "", 
    email_usuario: "", 
    crm: "", 
    especialidade: "",
  });

  const columns = [
    { field: "nome", headerName: "Nome", flex: 1, minWidth: 150 },
    { field: "email_usuario", headerName: "Email", flex: 1, minWidth: 200 },
    { field: "crm", headerName: "crm", width: 140 },
    { field: "especialidade", headerName: "Especialidade", width: 140 },
    { 
      field: "acoes", 
      headerName: "Ações", 
      width: 200,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" size="small" color="primary" onClick={() => handleEdit(params.row)}>Editar</Button>
          <Button variant="outlined" size="small" color="error" onClick={() => handleDelete(params.row.crm)}>Excluir</Button>
        </Stack>
      )
    }
  ];

  const fetchMedicos = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3002/medico/todos", {
          headers: { Authorization: `Bearer ${token}` }
      });
      const dados = res.data.medicos || res.data;
      setMedicos(Array.isArray(dados) ? dados : []);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchMedicos(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este médico?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3002/medico/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("Medico excluído com sucesso!");
      fetchMedicos();
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir: " + (error.response?.data?.message || error.message));
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.crm);
    setForm({
      nome: row.nome,
      email_usuario: row.email_usuario, 
      crm: row.crm,
      especialidade: row.especialidade,
    });
    setOpen(true); 
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null); 
    setForm({ nome: "", email_usuario: "", crm: "", especialidade: "" });
  };

  const handleSave = async () => {
    if (!editingId) return;
    try {
      if (!form.nome || !form.crm || !form.email_usuario || !form.especialidade) {
          alert("Preencha todos os campos obrigatórios!");
          return;
      }
      
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:3002/medico/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("Medico atualizado com sucesso!");
      handleClose();
      fetchMedicos();
    } catch (error) { 
        console.error(error);
        const msg = error.response?.data?.message || error.message;
        alert("Erro ao salvar: " + msg); 
    }
  };

  return (
    <Box sx={{ height: 500, width: '100%', p: 2 }}>
      <DataGrid rows={medicos} columns={columns} getRowId={(row) => row.crm || Math.random()} disableSelectionOnClick />
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Editar Médico</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 300 }}>
          <TextField label="Nome Completo" fullWidth value={form.nome} onChange={(e) => setForm({...form, nome: e.target.value})} />
          <TextField label="Email" fullWidth disabled={true} value={form.email_usuario} onChange={(e) => setForm({...form, email_usuario: e.target.value})} />
          <TextField label="CRM" fullWidth value={form.crm} disabled={true} onChange={(e) => setForm({...form, crm: e.target.value})} />
          <TextField label="Especialidade" fullWidth value={form.especialidade} onChange={(e) => setForm({...form, especialidade: e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">Salvar Alterações</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}